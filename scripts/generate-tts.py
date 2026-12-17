# scripts/generate-tts.py
# Tạo hàng loạt file MP3 giọng đọc Tiếng Việt Neural (Nữ: HoaiMyNeural & Nam: NamMinhNeural)
# Tự động cập nhật api/audio-manifest.json để web phát ngay không bị 404
#
# Cách chạy:
#   python scripts/generate-tts.py --limit 3
#   python scripts/generate-tts.py --slug tran-nhan-tong-07-12-1258-16-12-1308
#   python scripts/generate-tts.py --gender female
#   python scripts/generate-tts.py --overwrite

import argparse
import asyncio
import json
import re
from pathlib import Path

import edge_tts

ROOT_DIR = Path(__file__).resolve().parent.parent
API_DIR = ROOT_DIR / "api"
AUDIO_BASE_DIR = ROOT_DIR / "assets" / "audio"
MANIFEST_PATH = API_DIR / "audio-manifest.json"

VOICES = {
    "female": "vi-VN-HoaiMyNeural",
    "male": "vi-VN-NamMinhNeural",
}

ROMAN_MAP = {
    "I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "VI": 6, "VII": 7,
    "VIII": 8, "IX": 9, "X": 10, "XI": 11, "XII": 12, "XIII": 13,
    "XIV": 14, "XV": 15, "XVI": 16, "XVII": 17, "XVIII": 18, "XIX": 19,
    "XX": 20, "XXI": 21,
}


def clean_slug(raw: str) -> str:
    name = str(raw or "").split("/")[-1].strip()
    return re.sub(r"\.(webp|jpg|jpeg|png)$", "", name, flags=re.IGNORECASE)


def folder_from_slug(raw: str) -> str:
    c = clean_slug(raw)
    return re.sub(r"-\d{2}-\d{2}-\d{4}.*$", "", c) or c


def normalize_vi_speech(text: str) -> str:
    s = str(text or "")
    s = re.sub(r"[✦•▪▸►→←⇄↗✕✓⚠]", ", ", s)
    s = re.sub(r"\s*\|\s*", ", ", s)
    s = re.sub(r"\(\s*(\d{3,4})\s*[-–—]\s*(\d{3,4})\s*\)", r", từ năm \1 đến năm \2,", s)
    s = re.sub(r"(\d{1,2})/(\d{1,2})/(\d{4})", r"ngày \1 tháng \2 năm \3", s)
    s = re.sub(r"(^|\s|\()(\d{1,2})/(\d{1,2})(?=$|\s|\)|[.,;!?])", r"\1ngày \2 tháng \3", s)

    def replace_roman(match: re.Match) -> str:
        prefix, roman = match.group(1), match.group(2).upper()
        num = ROMAN_MAP.get(roman)
        return f"{prefix} {num}" if num else match.group(0)

    s = re.sub(
        r"\b(thế kỷ|thế chiến|lần thứ|giai đoạn|chương|phần|tập|đại hội|quốc tế thứ)\s+"
        r"(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|X|IX|VIII|VII|VI|V|IV|III|II|I)\b",
        replace_roman,
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(r"\bTP\.?\s*HCM\b", "Thành phố Hồ Chí Minh", s, flags=re.IGNORECASE)
    s = re.sub(r"\bÂL\b", "Âm lịch", s)
    s = re.sub(r"\bDL\b", "Dương lịch", s)
    s = re.sub(r"\bDNA\b", "D N A", s)
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r",\s*,+", ", ", s)
    return s.strip()


def build_narration_script(entry: dict) -> str:
    title = str(entry.get("ten") or "").strip()
    occasion = str(entry.get("hien_thi_nhan_dip") or "").strip()
    quote = str(entry.get("quote") or entry.get("danh_ngon") or "").strip()
    desc = str(entry.get("mo_ta") or entry.get("noi_dung") or "").strip()

    parts = []
    if title:
        parts.append(f"{title}.")
    if occasion and occasion != title:
        parts.append(occasion)
    if quote:
        parts.append(f"Danh ngôn tiêu biểu: {quote}.")
    if desc:
        parts.append(desc)

    return normalize_vi_speech(" ".join(parts))


def collect_records(slug_filter: str = "") -> list[dict]:
    records = []
    seen = set()

    for m in range(1, 13):
        p = API_DIR / f"thang-{m:02d}.json"
        if not p.exists():
            continue
        raw = json.loads(p.read_text(encoding="utf-8"))
        items = raw if isinstance(raw, list) else raw.get("data") or raw.get("events") or []
        for entry in items:
            if not isinstance(entry, dict):
                continue
            slug = str(entry.get("image_slug") or entry.get("slug") or "").strip()
            if not slug or slug in seen:
                continue
            if slug_filter and slug_filter not in slug:
                continue
            seen.add(slug)
            cat = str(entry.get("category_id") or entry.get("loai") or "").lower()
            media_type = "events" if ("event" in cat or "su-kien" in cat) else "figures"
            records.append({"media_type": media_type, "slug": slug, "entry": entry})

    world_path = API_DIR / "world-events.json"
    if world_path.exists():
        world_items = json.loads(world_path.read_text(encoding="utf-8"))
        if isinstance(world_items, list):
            for entry in world_items:
                if not isinstance(entry, dict):
                    continue
                slug = str(entry.get("image_slug") or entry.get("slug") or "").strip()
                if not slug or slug in seen:
                    continue
                if slug_filter and slug_filter not in slug:
                    continue
                seen.add(slug)
                records.append({"media_type": "world-events", "slug": slug, "entry": entry})

    return records


def scan_manifest() -> dict:
    manifest = {}
    if not AUDIO_BASE_DIR.exists():
        return manifest

    for media_type in ("figures", "events", "world-events"):
        type_dir = AUDIO_BASE_DIR / media_type
        if not type_dir.exists():
            continue
        for folder_dir in sorted(type_dir.iterdir()):
            if not folder_dir.is_dir():
                continue
            genders = [g for g in ("female", "male") if (folder_dir / f"{g}.mp3").exists()]
            if genders:
                manifest[f"{media_type}/{folder_dir.name}"] = genders

    return manifest


async def synthesize_one(text: str, voice: str, out_path: Path, rate: str = "+0%") -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    await communicate.save(str(out_path))


async def main() -> None:
    parser = argparse.ArgumentParser(description="Tạo audio MP3 2 giọng Nam/Nữ cho kho Lịch sử.")
    parser.add_argument("--gender", choices=["both", "female", "male"], default="both", help="Giọng cần xuất")
    parser.add_argument("--slug", default="", help="Chỉ xuất bài chứa chuỗi slug này")
    parser.add_argument("--limit", type=int, default=0, help="Giới hạn số bài xử lý (0 = tất cả)")
    parser.add_argument("--overwrite", action="store_true", help="Ghi đè file MP3 đã tồn tại")
    args = parser.parse_args()

    records = collect_records(args.slug.strip())
    if args.limit > 0:
        records = records[: args.limit]

    target_genders = ["female", "male"] if args.gender == "both" else [args.gender]
    print(f"• Tìm thấy {len(records)} bài | Chế độ giọng: {args.gender}")

    created = 0
    skipped = 0

    for item in records:
        media_type = item["media_type"]
        folder = folder_from_slug(item["slug"])
        script = build_narration_script(item["entry"])
        if not script:
            continue

        for gender in target_genders:
            out_file = AUDIO_BASE_DIR / media_type / folder / f"{gender}.mp3"
            if out_file.exists() and not args.overwrite:
                skipped += 1
                continue

            try:
                await synthesize_one(script, VOICES[gender], out_file)
                created += 1
                print(f"✓ [{gender}] {media_type}/{folder}/{gender}.mp3")
            except Exception as exc:
                print(f"✗ Lỗi [{gender}] {media_type}/{folder}: {exc}")

    manifest = scan_manifest()
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\nHoàn tất: tạo mới {created} file, bỏ qua {skipped} file.")
    print(f"Đã cập nhật manifest: {MANIFEST_PATH} ({len(manifest)} mục có audio).")


if __name__ == "__main__":
    asyncio.run(main())