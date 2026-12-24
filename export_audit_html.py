import glob
import html
import json
import os
from difflib import get_close_matches

IMG_ROOT = os.path.join("assets", "images")
EXTS = (".webp", ".jpg", ".jpeg", ".png")

# 1. Quét toàn bộ ảnh thực tế trên máy
existing = {}
for root, _, files in os.walk(IMG_ROOT):
    for f in files:
        if f.lower().endswith(EXTS):
            rel = os.path.relpath(os.path.join(root, f), IMG_ROOT).replace("\\", "/")
            existing[os.path.splitext(rel)[0].lower()] = rel

all_keys = list(existing.keys())

def check_cover(cover_path):
    if not cover_path:
        return "MISSING", "", ""
    key = cover_path.strip().lstrip("/").lower()
    for ext in EXTS:
        if key.endswith(ext):
            key = key[: -len(ext)]
    if key in existing:
        return "OK", existing[key], ""
    guess = get_close_matches(key, all_keys, n=1, cutoff=0.6)
    return "MISSING", "", existing[guess[0]] if guess else ""

items = []

# 2. Đọc api/figures.json
with open("api/figures.json", encoding="utf-8") as f:
    for fig in json.load(f):
        cover = fig.get("media", {}).get("cover", "")
        st, real, guess = check_cover(cover)
        b, d, p = fig.get("birth") or {}, fig.get("death") or {}, fig.get("pinned_date") or {}
        if b.get("day") and b.get("month"):
            m, day = b["month"], b["day"]
        elif p.get("day") and p.get("month"):
            m, day = p["month"], p["day"]
        elif d.get("day") and d.get("month"):
            m, day = d["month"], d["day"]
        else:
            m, day = 0, 0
        items.append({
            "month": m, "day": day, "type": "Nhân vật", "id": fig["id"],
            "name": fig.get("name", ""), "cover": cover, "slug": os.path.basename(cover),
            "status": st, "real": real, "guess": guess
        })
        for ms in fig.get("milestones", []):
            mc = ms.get("cover", "")
            mst, mreal, mguess = check_cover(mc)
            items.append({
                "month": ms.get("month", 0), "day": ms.get("day", 0), "type": "Milestone",
                "id": f"{fig['id']}/{ms['id']}", "name": ms.get("title", ""), "cover": mc,
                "slug": os.path.basename(mc), "status": mst, "real": mreal, "guess": mguess
            })

# 3. Đọc api/events/month-01..12.json
for path in sorted(glob.glob("api/events/month-*.json")):
    with open(path, encoding="utf-8") as f:
        for ev in json.load(f):
            dt = ev.get("date") or {}
            cover = ev.get("media", {}).get("cover", "")
            st, real, guess = check_cover(cover)
            items.append({
                "month": dt.get("month", 0), "day": dt.get("day", 0), "type": "Sự kiện",
                "id": ev["id"], "name": ev.get("title", ""), "cover": cover,
                "slug": os.path.basename(cover), "status": st, "real": real, "guess": guess
            })

items.sort(key=lambda x: (x["month"], x["day"], x["type"]))
total = len(items)
ok_count = sum(1 for x in items if x["status"] == "OK")
miss_count = total - ok_count

# 4. Tạo bảng HTML
rows_html = []
for it in items:
    is_ok = it["status"] == "OK"
    thumb = (
        f'<img src="./assets/images/{html.escape(it["real"])}" loading="lazy" alt="">'
        if is_ok else '<span class="no-img">404</span>'
    )
    badge = '<span class="badge ok">OK</span>' if is_ok else '<span class="badge miss">THIẾU</span>'
    guess_html = (
        f'<div class="guess">Gợi ý trên máy: <code>{html.escape(os.path.splitext(it["guess"])[0])}</code></div>'
        if it["guess"] else ""
    )
    rows_html.append(f"""
    <tr data-month="{it['month']}" data-status="{it['status']}" data-search="{html.escape((it['name'] + ' ' + it['slug'] + ' ' + it['cover']).lower())}">
        <td class="c-date">{it['day']:02d}/{it['month']:02d}</td>
        <td class="c-thumb">{thumb}</td>
        <td>
            <div class="name">{html.escape(it['name'])}</div>
            <div class="meta">{it['type']} • <code>{html.escape(it['cover'])}</code></div>
            {guess_html}
        </td>
        <td class="c-slug">
            <code>{html.escape(it['slug'])}</code>
            <button class="copy-btn" onclick="copySlug(this, '{html.escape(it['slug'])}')">Copy</button>
        </td>
        <td class="c-status">{badge}</td>
    </tr>""")

month_btns = '<button class="m-btn active" onclick="setMonth(0, this)">Tất cả</button>' + "".join(
    f'<button class="m-btn" onclick="setMonth({m}, this)">T{m:02d}</button>' for m in range(1, 13)
)

page = f"""<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>Kiểm tra ảnh bìa 12 tháng</title>
<style>
    body {{ font-family: system-ui, -apple-system, sans-serif; margin: 0; background: #f5f6f8; color: #1f2937; }}
    .wrap {{ max-width: 1280px; margin: 0 auto; padding: 20px; }}
    .top {{ position: sticky; top: 0; background: #fff; padding: 14px 18px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.06); z-index: 10; margin-bottom: 16px; }}
    .stats {{ display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; font-size: 14px; }}
    .stats b {{ font-size: 16px; }}
    .ok-txt {{ color: #059669; }} .miss-txt {{ color: #dc2626; }}
    .controls {{ display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }}
    .m-btn, .f-btn {{ border: 1px solid #d1d5db; background: #fff; padding: 6px 10px; border-radius: 8px; cursor: pointer; font-size: 13px; }}
    .m-btn.active {{ background: #111827; color: #fff; border-color: #111827; }}
    .f-btn.active {{ background: #dc2626; color: #fff; border-color: #dc2626; }}
    #q {{ padding: 6px 12px; border: 1px solid #d1d5db; border-radius: 8px; min-width: 220px; font-size: 13px; margin-left: auto; }}
    table {{ width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 6px rgba(0,0,0,.05); }}
    th, td {{ padding: 10px 12px; border-bottom: 1px solid #eef0f3; text-align: left; vertical-align: middle; font-size: 13px; }}
    th {{ background: #f9fafb; font-weight: 600; color: #4b5563; }}
    .c-date {{ font-weight: 700; white-space: nowrap; width: 64px; }}
    .c-thumb {{ width: 96px; }}
    .c-thumb img {{ width: 88px; height: 50px; object-fit: cover; border-radius: 6px; display: block; border: 1px solid #e5e7eb; }}
    .no-img {{ display: grid; place-items: center; width: 88px; height: 50px; border-radius: 6px; background: #fee2e2; color: #b91c1c; font-weight: 700; font-size: 12px; }}
    .name {{ font-weight: 600; font-size: 14px; margin-bottom: 3px; }}
    .meta {{ color: #6b7280; font-size: 12px; }}
    .guess {{ margin-top: 4px; color: #b45309; font-size: 12px; background: #fef3c7; padding: 3px 6px; border-radius: 4px; display: inline-block; }}
    code {{ background: #f3f4f6; padding: 2px 5px; border-radius: 4px; font-size: 12px; }}
    .c-slug {{ white-space: nowrap; }}
    .copy-btn {{ margin-left: 6px; padding: 3px 8px; border: 1px solid #d1d5db; background: #fff; border-radius: 6px; cursor: pointer; font-size: 12px; }}
    .copy-btn:hover {{ background: #f3f4f6; }}
    .badge {{ padding: 3px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }}
    .badge.ok {{ background: #d1fae5; color: #065f46; }}
    .badge.miss {{ background: #fee2e2; color: #991b1b; }}
    tr.hidden {{ display: none; }}
</style>
</head>
<body>
<div class="wrap">
    <div class="top">
        <div class="stats">
            <span>Tổng: <b>{total}</b></span>
            <span class="ok-txt">Có ảnh: <b>{ok_count}</b></span>
            <span class="miss-txt">Thiếu / Sai tên: <b>{miss_count}</b></span>
            <span id="shown" style="color:#6b7280;margin-left:auto"></span>
        </div>
        <div class="controls">
            {month_btns}
            <button class="f-btn" id="missBtn" onclick="toggleMissing(this)">Chỉ hiện THIẾU</button>
            <input id="q" type="search" placeholder="Tìm tên hoặc slug..." oninput="applyFilter()">
        </div>
    </div>
    <table>
        <thead><tr><th>Ngày</th><th>Ảnh</th><th>Nhân vật / Sự kiện</th><th>Tên file (Slug)</th><th>Trạng thái</th></tr></thead>
        <tbody id="tb">{''.join(rows_html)}</tbody>
    </table>
</div>
<script>
let curMonth = 0, onlyMissing = false;
function setMonth(m, btn) {{
    curMonth = m;
    document.querySelectorAll('.m-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyFilter();
}}
function toggleMissing(btn) {{
    onlyMissing = !onlyMissing;
    btn.classList.toggle('active', onlyMissing);
    applyFilter();
}}
function applyFilter() {{
    const q = document.getElementById('q').value.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll('#tb tr').forEach(tr => {{
        const okM = !curMonth || Number(tr.dataset.month) === curMonth;
        const okS = !onlyMissing || tr.dataset.status !== 'OK';
        const okQ = !q || tr.dataset.search.includes(q);
        const show = okM && okS && okQ;
        tr.classList.toggle('hidden', !show);
        if (show) count++;
    }});
    document.getElementById('shown').textContent = 'Đang hiện: ' + count + ' mục';
}}
function copySlug(btn, txt) {{
    navigator.clipboard.writeText(txt);
    btn.textContent = 'Đã copy!';
    setTimeout(() => btn.textContent = 'Copy', 1000);
}}
applyFilter();
</script>
</body>
</html>"""

with open("audit-covers.html", "w", encoding="utf-8") as f:
    f.write(page)

print(f"Xong! Đã tạo audit-covers.html ({ok_count}/{total} có ảnh, {miss_count} thiếu).")

#copy dòng code bên phải và dán vào terminal + enter: python export_audit_html.py
