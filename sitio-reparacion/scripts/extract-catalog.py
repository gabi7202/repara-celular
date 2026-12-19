"""Extrae el catálogo de reparación de iPhone desde el proyecto original.

Lee `data/store.json` de `reparacel-tapachula`, descarta cualquier registro que
no sea iPhone (Samsung, Motorola, Xiaomi, etc.) y escribe un JSON limpio en
`src/data/iphone-catalog.json` que la app consume en tiempo de compilación.

Uso:
    python scripts/extract-catalog.py

La carpeta de origen se puede cambiar con la variable de entorno
REPARACEL_SOURCE.
"""

from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = Path(
    os.environ.get("REPARACEL_SOURCE", ROOT.parent / "reparacel-tapachula")
).resolve()
SOURCE_JSON = SOURCE / "data" / "store.json"
TARGET = ROOT / "src" / "data" / "iphone-catalog.json"

# Campos del catálogo que la landing necesita. Se excluyen FAQs y metadatos
# internos (folios, recolección, ofertas) que no aplican a este sitio.
PRICE_FIELDS = (
    "id",
    "model",
    "fault",
    "faultSlug",
    "priceMxn",
    "batteryVariantPrices",
    "turnaroundMinHours",
    "turnaroundMaxHours",
    "partAvailability",
    "summary",
    "description",
    "includedItems",
)


def is_iphone(price: dict) -> bool:
    brand = str(price.get("brand") or "").strip().lower()
    brand_slug = str(price.get("brandSlug") or "").strip().lower()
    return brand == "iphone" and brand_slug == "iphone"


def clean_text(value: object) -> str | None:
    if not isinstance(value, str):
        return value  # type: ignore[return-value]
    text = re.sub(r"\s+", " ", value).strip()
    return text or None


def main() -> None:
    if not SOURCE_JSON.exists():
        raise FileNotFoundError(f"No existe el catálogo de origen: {SOURCE_JSON}")

    data = json.loads(SOURCE_JSON.read_text(encoding="utf-8"))
    settings = data.get("settings") or {}

    all_prices = data.get("prices") or []
    iphone_prices: list[dict] = []
    skipped: dict[str, int] = {}

    for price in all_prices:
        if not price.get("active", True):
            continue
        if not is_iphone(price):
            key = str(price.get("brand") or "desconocida")
            skipped[key] = skipped.get(key, 0) + 1
            continue
        item = {field: price.get(field) for field in PRICE_FIELDS}
        for text_field in ("model", "fault", "summary", "description"):
            item[text_field] = clean_text(item.get(text_field))
        if item.get("includedItems"):
            item["includedItems"] = [
                cleaned
                for cleaned in (clean_text(entry) for entry in item["includedItems"])
                if cleaned
            ]
        elif item.get("includedItems") == []:
            item["includedItems"] = None
        iphone_prices.append(item)

    if not iphone_prices:
        raise RuntimeError("No se encontraron precios activos de iPhone.")

    # Validación: todo registro debe pertenecer a un modelo iPhone.
    for item in iphone_prices:
        if not str(item["model"]).startswith("iPhone"):
            raise RuntimeError(f"Modelo no válido en el catálogo: {item['model']!r}")

    # Orden estable: por modelo y luego por tarifa.
    iphone_prices.sort(
        key=lambda item: (
            str(item["model"]),
            int(item.get("priceMxn") or 0),
            str(item.get("fault") or ""),
        )
    )

    payload = {
        "settings": {
            "workshopName": settings.get("workshopName") or "ReparaCel Tapachula",
            # Número confirmado por ReparaCel (el store.json de origen conserva el anterior).
            "phoneWhatsapp": "9834066176",
        },
        "prices": iphone_prices,
    }

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    models = sorted({item["model"] for item in iphone_prices})
    faults: dict[str, dict[str, int]] = {}
    for item in iphone_prices:
        bucket = faults.setdefault(item["fault"], {"count": 0, "min": 10**9, "max": 0})
        bucket["count"] += 1
        bucket["min"] = min(bucket["min"], int(item["priceMxn"]))
        bucket["max"] = max(bucket["max"], int(item["priceMxn"]))

    print(f"Origen : {SOURCE_JSON}")
    print(f"Destino: {TARGET}")
    print(f"Tarifas iPhone activas: {len(iphone_prices)} en {len(models)} modelos")
    if skipped:
        print("Descartados (no iPhone): " + ", ".join(f"{k}={v}" for k, v in sorted(skipped.items())))
    print("Fallas incluidas:")
    for fault, info in sorted(faults.items(), key=lambda kv: (-kv[1]["count"], kv[0] or "")):
        print(f"  - {fault}: {info['count']} modelos (${info['min']:,} – ${info['max']:,})")


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    main()
