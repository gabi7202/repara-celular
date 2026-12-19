"""Reutiliza y recorta las imágenes del proyecto original ReparaCel Tapachula.

- Recorta los márgenes transparentes de cada imagen de modelo iPhone.
- Recorta la imagen del hero (la roja tenía mucho espacio vacío).
- Recorta el logotipo y lo optimiza para web (PNG cuadrado de 192x192).

La imagen Open Graph (`public/og-reparacel-tapachula.jpg`, 1200x630) se genera
aparte a partir del hero de la home; este script no la sobrescribe.

Uso:
    python scripts/prepare-assets.py

Requiere Pillow con soporte WebP. La carpeta de origen se puede cambiar con
la variable de entorno REPARACEL_SOURCE.
"""

from __future__ import annotations

import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = Path(
    os.environ.get("REPARACEL_SOURCE", ROOT.parent / "reparacel-tapachula")
).resolve()
SOURCE_IMAGES = SOURCE / "src" / "assets" / "images"
OUT_IMAGES = ROOT / "src" / "assets" / "images"

ALPHA_THRESHOLD = 24


def alpha_bbox(image: Image.Image, threshold: int = ALPHA_THRESHOLD) -> tuple[int, int, int, int]:
    """Devuelve el rectángulo que contiene los píxeles visibles de la imagen."""
    alpha = image.getchannel("A")
    bbox = alpha.point(lambda value: 255 if value > threshold else 0).getbbox()
    if bbox is None:
        raise ValueError("La imagen está completamente transparente.")
    return bbox


def padded_crop(image: Image.Image, padding: int) -> Image.Image:
    rgba = image.convert("RGBA")
    left, top, right, bottom = alpha_bbox(rgba)
    box = (
        max(0, left - padding),
        max(0, top - padding),
        min(rgba.width, right + padding),
        min(rgba.height, bottom + padding),
    )
    return rgba.crop(box)


def save_webp(image: Image.Image, target: Path, *, quality: int = 90, max_height: int | None = None) -> None:
    if max_height and image.height > max_height:
        ratio = max_height / image.height
        image = image.resize((round(image.width * ratio), max_height), Image.Resampling.LANCZOS)
    target.parent.mkdir(parents=True, exist_ok=True)
    image.save(target, "WEBP", quality=quality, method=6, exact=True)


def prepare_model_images() -> None:
    source_dir = SOURCE_IMAGES / "iphone-models"
    files = sorted(source_dir.glob("*.webp"))
    if not files:
        raise FileNotFoundError(f"No se encontraron imágenes en {source_dir}")
    for source in files:
        image = Image.open(source)
        cropped = padded_crop(image, padding=14)
        target = OUT_IMAGES / "iphone-models" / source.name
        save_webp(cropped, target, quality=90)
        print(
            f"modelo  {source.name:24s} {image.width}x{image.height} -> "
            f"{cropped.width}x{cropped.height} ({target.stat().st_size // 1024} KB)"
        )


def prepare_hero_images() -> None:
    source = SOURCE_IMAGES / "iphone 18 pro rojo.png"
    image = Image.open(source)
    cropped = padded_crop(image, padding=26)
    target = OUT_IMAGES / "hero" / "hero-iphone-18-pro-rojo.webp"
    save_webp(cropped, target, quality=88, max_height=1200)
    print(
        f"hero    {source.name:24s} {image.width}x{image.height} -> "
        f"{cropped.width}x{cropped.height} ({target.stat().st_size // 1024} KB)"
    )


def prepare_logo() -> None:
    source = SOURCE / "public" / "logo-reparacel.png"
    image = Image.open(source).convert("RGBA")
    cropped = padded_crop(image, padding=28)
    cropped.thumbnail((192, 192), Image.Resampling.LANCZOS)
    # Lienzo cuadrado transparente: sirve como favicon y apple-touch-icon.
    logo = Image.new("RGBA", (192, 192), (0, 0, 0, 0))
    logo.alpha_composite(
        cropped,
        ((logo.width - cropped.width) // 2, (logo.height - cropped.height) // 2),
    )
    target = ROOT / "public" / "logo-reparacel.png"
    target.parent.mkdir(parents=True, exist_ok=True)
    logo.save(target, "PNG", optimize=True)
    print(
        f"logo    {'logo-reparacel.png':24s} {image.width}x{image.height} -> "
        f"{logo.width}x{logo.height} ({target.stat().st_size // 1024} KB)"
    )


def main() -> None:
    if not SOURCE.exists():
        raise FileNotFoundError(f"No existe la carpeta de origen: {SOURCE}")
    print(f"Origen: {SOURCE}")
    prepare_model_images()
    prepare_hero_images()
    prepare_logo()
    print("Listo.")


if __name__ == "__main__":
    main()
