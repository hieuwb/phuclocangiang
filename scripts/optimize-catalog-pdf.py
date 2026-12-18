import os
import sys
from pathlib import Path
from PIL import Image
from pypdf import PdfReader, PdfWriter

DEFAULT_PDF = Path("public/downloads/Phuc-Loc-An-Giang-Company-Profile-Catalog-2026.pdf")
MAX_DIMENSION = 1400
JPEG_QUALITY = 82


def to_rgb_or_l(pil_img: Image.Image) -> Image.Image:
    """Convert RGBA/palette/other image modes safely to RGB or L."""
    if pil_img.mode in ("RGB", "L"):
        return pil_img
    if pil_img.mode in ("RGBA", "LA") or (
        pil_img.mode == "P" and "transparency" in pil_img.info
    ):
        rgba = pil_img.convert("RGBA")
        background = Image.new("RGB", rgba.size, (255, 255, 255))
        background.paste(rgba, mask=rgba.split()[3])
        return background
    return pil_img.convert("RGB")


def optimize_pdf(pdf_path: Path) -> None:
    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF not found: {pdf_path}")

    before_bytes = pdf_path.stat().st_size
    writer = PdfWriter(clone_from=str(pdf_path))

    for page in writer.pages:
        for im in page.images:
            pil_img = to_rgb_or_l(im.image)
            w, h = pil_img.size
            if max(w, h) > MAX_DIMENSION:
                scale = MAX_DIMENSION / float(max(w, h))
                new_size = (max(1, int(round(w * scale))), max(1, int(round(h * scale))))
                pil_img = pil_img.resize(new_size, Image.Resampling.LANCZOS)
            im.replace(pil_img, quality=JPEG_QUALITY)

        try:
            page.compress_content_streams()
        except Exception as exc:
            print(f"Warning: compress_content_streams skipped on page: {exc}", file=sys.stderr)

    writer.compress_identical_objects(remove_duplicates=True, remove_unreferenced=True)

    tmp_path = pdf_path.with_suffix(".pdf.tmp")
    with open(tmp_path, "wb") as f:
        writer.write(f)

    os.replace(tmp_path, pdf_path)

    after_bytes = pdf_path.stat().st_size
    reduction = ((before_bytes - after_bytes) / before_bytes * 100.0) if before_bytes > 0 else 0.0
    reader = PdfReader(str(pdf_path))

    print(
        f"Before: {before_bytes / 1024:.1f} KB ({before_bytes / (1024 * 1024):.2f} MB)"
    )
    print(
        f"After:  {after_bytes / 1024:.1f} KB ({after_bytes / (1024 * 1024):.2f} MB)"
    )
    print(f"Reduction: {reduction:.1f}%")
    print(f"PDF_PAGES: {len(reader.pages)}")


def main() -> None:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PDF
    optimize_pdf(target.resolve())


if __name__ == "__main__":
    main()
