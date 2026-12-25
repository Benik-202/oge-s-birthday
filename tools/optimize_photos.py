"""Shrinks photos for phones and strips location data.
Run from the project folder:  pip install pillow  then  python tools/optimize_photos.py
Accepts .jpg .jpeg .png .webp in any letter case and saves each as a lowercase .jpg.
Originals are moved or copied to ../photo-originals and are never overwritten."""
from pathlib import Path
import shutil
from PIL import Image, ImageOps

backup = Path.cwd().parent / "photo-originals"
kinds = {".jpg", ".jpeg", ".png", ".webp"}


def keep_original(path):
    saved = backup / path
    saved.parent.mkdir(parents=True, exist_ok=True)
    number = 1
    while saved.exists():
        saved = (backup / path).with_name(f"{path.stem}-{number}{path.suffix}")
        number += 1
    shutil.copy2(path, saved)


small_list = []
for path in sorted(Path("assets/images").rglob("*")):
    if path.suffix.lower() not in kinds or path.stem.endswith("-small"):
        continue
    target = path.with_name(path.stem.lower() + ".jpg")
    with Image.open(path) as opened:
        done = (path == target and max(opened.size) <= 1600
                and path.stat().st_size <= 600_000 and not opened.getexif())
        photo = ImageOps.exif_transpose(opened).convert("RGB")
    if not done:
        keep_original(path)
        photo.thumbnail((1600, 1600))
        path.unlink()
        photo.save(target, quality=82, optimize=True, progressive=True)
    if target.stem.startswith("gallery-") or (target.stem.startswith("memory-") and target.parent.name == "memories"):
        small = photo.copy()
        small.thumbnail((600, 1800))
        small.save(target.with_name(target.stem + "-small.jpg"), quality=82, optimize=True, progressive=True)
        small_list.append(target.as_posix())
    print("done", target)

Path("js/small-photos.js").write_text(
    "// Written by tools/optimize_photos.py: photos that have a phone-sized copy.\n"
    f"export const smallPhotos = {small_list!r};\n"
)
