#!/usr/bin/env python3
"""
audit_v2.py — Kiểm tra chéo Schema v2 & xuất báo cáo HTML trực quan (audit-report.html)
Chạy tại thư mục gốc dự án (cùng cấp với index.html, api/, assets/):
    python audit_v2.py
    python audit_v2.py --no-media
    python audit_v2.py --out tools/audit-report.html
"""

import argparse
import html
import json
import os
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
API_DIR = ROOT / "api"
IMG_DIR = ROOT / "assets" / "images"
VID_DIR = ROOT / "assets" / "videos"

IMAGE_EXTS = (".webp", ".jpg", ".jpeg", ".png")


def load_json(path: Path, errors: list):
    if not path.exists():
        errors.append({
            "severity": "error",
            "source": str(path.relative_to(ROOT)),
            "id": "-",
            "kind": "Thiếu file JSON",
            "detail": "File không tồn tại",
            "path": str(path.relative_to(ROOT)),
        })
        return []
    try:
        with path.open("r", encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, list):
            return data
        if isinstance(data, dict):
            return data.get("data") or data.get("events") or data.get("figures") or []
        return []
    except Exception as exc:
        errors.append({
            "severity": "error",
            "source": str(path.relative_to(ROOT)),
            "id": "-",
            "kind": "Lỗi cú pháp JSON",
            "detail": str(exc),
            "path": str(path.relative_to(ROOT)),
        })
        return []


def resolve_image_exists(rel_path: str) -> tuple[bool, str]:
    clean = str(rel_path or "").strip().replace("\\", "/")
    if not clean:
        return False, ""
    if clean.startswith(("http://", "https://", "data:")):
        return True, clean
    for prefix in ("./assets/images/", "assets/images/", "/"):
        if clean.startswith(prefix):
            clean = clean[len(prefix):]
    base, ext = os.path.splitext(clean)
    if ext.lower() in IMAGE_EXTS:
        rel = f"assets/images/{clean}"
        return (IMG_DIR / clean).exists(), rel
    for e in IMAGE_EXTS:
        if (IMG_DIR / f"{base}{e}").exists():
            return True, f"assets/images/{base}{e}"
    return False, f"assets/images/{base}.(webp|jpg|png)"


def resolve_video_exists(detail_folder: str, vid: dict) -> tuple[bool, str]:
    if not isinstance(vid, dict):
        return True, ""
    if vid.get("youtubeId"):
        return True, f"youtube:{vid.get('youtubeId')}"
    src = str(vid.get("src") or "").strip()
    if src:
        if src.startswith(("http://", "https://")):
            return True, src
        clean = src.lstrip("./")
        if not clean.startswith("assets/"):
            clean = f"assets/{clean}"
        return (ROOT / clean).exists(), clean
    file_name = str(vid.get("file") or "").strip()
    if not file_name:
        return True, ""
    if not os.path.splitext(file_name)[1]:
        file_name = f"{file_name}.mp4"
    folder = str(detail_folder or "").strip().strip("/")
    rel = f"assets/videos/{folder}/{file_name}"
    return (ROOT / rel).exists(), rel


def build_detail_url(kind: str, item_id: str, month: int = 1, day: int = 1) -> str:
    m_str = f"{int(month):02d}" if month else "01"
    d_str = f"{int(day):02d}" if day else "01"
    if kind == "figure":
        return f"./detail.html?type=figures&folder={item_id}&id={item_id}&month={m_str}"
    if kind == "world":
        return f"./detail.html?type=world-events&folder={item_id}&id={item_id}&month={m_str}&day={d_str}"
    return f"./detail.html?type=events&folder={item_id}&id={item_id}&month={m_str}&day={d_str}"


def build_html_report(stats: dict, records: list, generated_at: str) -> str:
    records_json = json.dumps(records, ensure_ascii=False).replace("</", "<\\/")

    return f"""<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Audit Schema v2 — Lịch Phong Thủy</title>
  <style>
    :root {{
      --bg: #f6f4ef;
      --surface: #ffffff;
      --surface-2: #f1ede4;
      --text: #1f2328;
      --muted: #656d76;
      --border: #d8d2c5;
      --accent: #b45309;
      --accent-soft: #fef3c7;
      --err: #b91c1c;
      --err-bg: #fee2e2;
      --warn: #b45309;
      --warn-bg: #fef3c7;
      --media: #0369a1;
      --media-bg: #e0f2fe;
      --ok: #15803d;
      --ok-bg: #dcfce7;
      --radius: 12px;
      --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      --sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: var(--sans);
      background: var(--bg);
      color: var(--text);
      line-height: 1.45;
    }}
    .wrap {{ max-width: 1360px; margin: 0 auto; padding: 24px 20px 64px; }}
    header {{
      display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
      gap: 12px; margin-bottom: 20px;
    }}
    h1 {{ margin: 0; font-size: 24px; letter-spacing: -0.02em; }}
    .meta {{ color: var(--muted); font-size: 13px; }}
    .stats {{
      display: grid; grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
      gap: 12px; margin-bottom: 18px;
    }}
    .stat {{
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 14px 16px;
    }}
    .stat__label {{ font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }}
    .stat__val {{ font-size: 26px; font-weight: 700; margin-top: 4px; }}
    .stat--err .stat__val {{ color: var(--err); }}
    .stat--warn .stat__val {{ color: var(--warn); }}
    .stat--media .stat__val {{ color: var(--media); }}
    .stat--ok .stat__val {{ color: var(--ok); }}

    .toolbar {{
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 12px 14px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
      margin-bottom: 14px; position: sticky; top: 8px; z-index: 10; box-shadow: 0 4px 16px rgba(0,0,0,.05);
    }}
    .filters {{ display: flex; flex-wrap: wrap; gap: 6px; }}
    .chip {{
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 999px; padding: 6px 12px; font-size: 13px; cursor: pointer;
    }}
    .chip.is-active {{ background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; }}
    input[type="search"], select {{
      border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      border-radius: 8px; padding: 7px 11px; font-size: 13px;
    }}
    input[type="search"] {{ min-width: 260px; flex: 1; }}
    .btn {{
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      border-radius: 8px; padding: 7px 12px; font-size: 13px; cursor: pointer; font-weight: 600;
    }}
    .btn:hover {{ border-color: var(--accent); color: var(--accent); }}

    .table-wrap {{
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
      overflow: auto;
    }}
    table {{ width: 100%; border-collapse: collapse; font-size: 13px; }}
    th, td {{ padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }}
    th {{ background: var(--surface-2); font-weight: 700; position: sticky; top: 0; }}
    tr:hover td {{ background: #faf8f3; }}
    code, .mono {{ font-family: var(--mono); font-size: 12px; word-break: break-all; }}
    .badge {{
      display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700;
      white-space: nowrap;
    }}
    .badge--error {{ background: var(--err-bg); color: var(--err); }}
    .badge--warning {{ background: var(--warn-bg); color: var(--warn); }}
    .badge--media {{ background: var(--media-bg); color: var(--media); }}
    .copy-btn {{
      border: 1px solid var(--border); background: var(--surface-2); border-radius: 6px;
      padding: 3px 7px; font-size: 11px; cursor: pointer; margin-left: 6px;
    }}
    .copy-btn.is-copied {{ background: var(--ok-bg); color: var(--ok); border-color: var(--ok); }}
    a.link {{ color: var(--accent); text-decoration: none; font-weight: 600; }}
    a.link:hover {{ text-decoration: underline; }}
    .empty {{ padding: 32px; text-align: center; color: var(--muted); }}
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>Báo cáo Audit Schema v2</h1>
        <div class="meta">
          Tags: <b>{stats["tags"]}</b> · Nhân vật: <b>{stats["figures"]}</b> · Sự kiện (12 tháng + Quốc tế): <b>{stats["events"]}</b> · Xuất lúc: {html.escape(generated_at)}
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn" id="btn-copy-paths">Copy danh sách path đang lọc</button>
        <button type="button" class="btn" id="btn-export-csv">Tải CSV đang lọc</button>
      </div>
    </header>

    <section class="stats" aria-label="Tổng quan">
      <div class="stat stat--err"><div class="stat__label">Lỗi nghiêm trọng</div><div class="stat__val">{stats["errors"]}</div></div>
      <div class="stat stat--warn"><div class="stat__label">Cảnh báo tag</div><div class="stat__val">{stats["warnings"]}</div></div>
      <div class="stat stat--media"><div class="stat__label">Thiếu cover</div><div class="stat__val">{stats["missing_covers"]}</div></div>
      <div class="stat stat--media"><div class="stat__label">Thiếu gallery</div><div class="stat__val">{stats["missing_gallery"]}</div></div>
      <div class="stat stat--media"><div class="stat__label">Thiếu video</div><div class="stat__val">{stats["missing_videos"]}</div></div>
      <div class="stat stat--ok"><div class="stat__label">Tổng mục cần rà</div><div class="stat__val">{len(records)}</div></div>
    </section>

    <div class="toolbar">
      <div class="filters" id="filters">
        <button type="button" class="chip is-active" data-filter="all">Tất cả ({len(records)})</button>
        <button type="button" class="chip" data-filter="error">Lỗi ({stats["errors"]})</button>
        <button type="button" class="chip" data-filter="warning">Tag ({stats["warnings"]})</button>
        <button type="button" class="chip" data-filter="cover">Cover ({stats["missing_covers"]})</button>
        <button type="button" class="chip" data-filter="gallery">Gallery ({stats["missing_gallery"]})</button>
        <button type="button" class="chip" data-filter="video">Video ({stats["missing_videos"]})</button>
      </div>
      <select id="source-select" aria-label="Lọc theo nguồn">
        <option value="">Mọi nguồn dữ liệu</option>
      </select>
      <input type="search" id="search-input" placeholder="Tìm theo ID, nguồn, loại lỗi, đường dẫn..." />
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:92px">Mức</th>
            <th style="width:180px">Nguồn</th>
            <th style="width:220px">ID / Xem nhanh</th>
            <th style="width:140px">Loại</th>
            <th>Đường dẫn / Chi tiết</th>
          </tr>
        </thead>
        <tbody id="rows"></tbody>
      </table>
      <div class="empty" id="empty" hidden>Không có mục nào khớp bộ lọc hiện tại.</div>
    </div>
  </div>

  <script>
    const RECORDS = {records_json};
    let activeFilter = "all";

    const rowsEl = document.getElementById("rows");
    const emptyEl = document.getElementById("empty");
    const searchEl = document.getElementById("search-input");
    const sourceEl = document.getElementById("source-select");

    const sources = [...new Set(RECORDS.map(r => r.source))].sort();
    for (const s of sources) {{
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      sourceEl.appendChild(opt);
    }}

    const badgeText = (sev) => sev === "error" ? "LỖI" : sev === "warning" ? "TAG" : "MEDIA";

    const getFiltered = () => {{
      const q = searchEl.value.trim().toLowerCase();
      const src = sourceEl.value;
      return RECORDS.filter(r => {{
        if (activeFilter === "error" && r.severity !== "error") return false;
        if (activeFilter === "warning" && r.severity !== "warning") return false;
        if (activeFilter === "cover" && r.kind !== "Thiếu cover") return false;
        if (activeFilter === "gallery" && r.kind !== "Thiếu gallery") return false;
        if (activeFilter === "video" && r.kind !== "Thiếu video") return false;
        if (src && r.source !== src) return false;
        if (q) {{
          const hay = `${{r.source}} ${{r.id}} ${{r.kind}} ${{r.detail}} ${{r.path}}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }}
        return true;
      }});
    }};

    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({{ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }}[c]));

    const render = () => {{
      const list = getFiltered();
      emptyEl.hidden = list.length > 0;
      rowsEl.innerHTML = list.map((r, i) => `
        <tr>
          <td><span class="badge badge--${{esc(r.severity)}}">${{badgeText(r.severity)}}</span></td>
          <td class="mono">${{esc(r.source)}}</td>
          <td>
            <div class="mono">${{esc(r.id)}}</div>
            ${{r.detail_url ? `<a class="link" href="${{esc(r.detail_url)}}" target="_blank" rel="noopener">Mở detail.html ↗</a>` : ""}}
          </td>
          <td>${{esc(r.kind)}}</td>
          <td>
            <div>${{esc(r.detail)}}</div>
            ${{r.path ? `<div><code>${{esc(r.path)}}</code><button type="button" class="copy-btn" data-copy-idx="${{i}}">Copy</button></div>` : ""}}
          </td>
        </tr>
      `).join("");

      rowsEl.querySelectorAll("[data-copy-idx]").forEach(btn => {{
        btn.addEventListener("click", async () => {{
          const item = list[Number(btn.dataset.copyIdx)];
          if (!item?.path) return;
          try {{
            await navigator.clipboard.writeText(item.path);
            btn.textContent = "Đã copy";
            btn.classList.add("is-copied");
            setTimeout(() => {{ btn.textContent = "Copy"; btn.classList.remove("is-copied"); }}, 1400);
          }} catch {{}}
        }});
      }});
    }};

    document.getElementById("filters").addEventListener("click", (e) => {{
      const chip = e.target.closest("[data-filter]");
      if (!chip) return;
      activeFilter = chip.dataset.filter;
      document.querySelectorAll("#filters .chip").forEach(c => c.classList.toggle("is-active", c === chip));
      render();
    }});
    sourceEl.addEventListener("change", render);
    searchEl.addEventListener("input", render);

    document.getElementById("btn-copy-paths").addEventListener("click", async (e) => {{
      const paths = [...new Set(getFiltered().map(r => r.path).filter(Boolean))];
      if (!paths.length) return;
      await navigator.clipboard.writeText(paths.join("\\n"));
      const btn = e.currentTarget;
      const old = btn.textContent;
      btn.textContent = `Đã copy ${{paths.length}} path`;
      setTimeout(() => btn.textContent = old, 1600);
    }});

    document.getElementById("btn-export-csv").addEventListener("click", () => {{
      const list = getFiltered();
      const header = ["severity", "source", "id", "kind", "detail", "path", "detail_url"];
      const csvRows = [header.join(",")];
      for (const r of list) {{
        csvRows.push(header.map(k => `"${{String(r[k] ?? "").replace(/"/g, '""')}}"`).join(","));
      }}
      const blob = new Blob(["\\uFEFF" + csvRows.join("\\n")], {{ type: "text/csv;charset=utf-8;" }});
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "audit-schema-v2.csv";
      a.click();
      URL.revokeObjectURL(a.href);
    }});

    render();
  </script>
</body>
</html>
"""


def main():
    parser = argparse.ArgumentParser(description="Audit Schema v2 và xuất báo cáo HTML.")
    parser.add_argument("--no-media", action="store_true", help="Bỏ qua kiểm tra file ảnh/video trên đĩa")
    parser.add_argument("--out", default="audit-report.html", help="Đường dẫn file HTML xuất ra (mặc định: audit-report.html)")
    args = parser.parse_args()

    errors = []
    records = []

    tags_raw = load_json(API_DIR / "tags.json", errors)
    valid_tags = {t["id"] for t in tags_raw if isinstance(t, dict) and t.get("id")}

    figures = load_json(API_DIR / "figures.json", errors)
    figure_ids = set()

    for fig in figures:
        fid = fig.get("id")
        if not fid:
            errors.append({
                "severity": "error", "source": "figures.json", "id": "-",
                "kind": "Thiếu ID", "detail": "Bản ghi thiếu trường id", "path": "",
            })
            continue
        if fid in figure_ids:
            errors.append({
                "severity": "error", "source": "figures.json", "id": fid,
                "kind": "Trùng ID", "detail": f"Trùng id nhân vật '{fid}'", "path": "",
            })
        figure_ids.add(fid)

        ref_date = fig.get("birth") or fig.get("pinned_date") or fig.get("death") or {}
        detail_url = build_detail_url("figure", fid, ref_date.get("month", 1), ref_date.get("day", 1))

        for t in fig.get("tags") or []:
            if t not in valid_tags:
                records.append({
                    "severity": "warning", "source": "figures.json", "id": fid,
                    "kind": "Tag chưa khai báo", "detail": f"Tag '{t}' không có trong api/tags.json",
                    "path": t, "detail_url": detail_url,
                })

        if not args.no_media:
            media = fig.get("media") or {}
            detail_folder = media.get("detail_folder") or f"figures/{fid}"

            cover = media.get("cover")
            if cover:
                ok, rel = resolve_image_exists(cover)
                if not ok:
                    records.append({
                        "severity": "media", "source": "figures.json", "id": fid,
                        "kind": "Thiếu cover", "detail": "Không tìm thấy ảnh bìa",
                        "path": rel, "detail_url": detail_url,
                    })

            for ms in fig.get("milestones") or []:
                ms_cov = ms.get("cover")
                if ms_cov:
                    ok, rel = resolve_image_exists(ms_cov)
                    if not ok:
                        records.append({
                            "severity": "media", "source": "figures.json", "id": fid,
                            "kind": "Thiếu cover", "detail": f"Milestone '{ms.get('id')}' thiếu ảnh",
                            "path": rel, "detail_url": detail_url,
                        })

            for g in media.get("gallery") or []:
                g_file = g.get("file") if isinstance(g, dict) else g
                if not g_file:
                    continue
                g_rel = g_file if "/" in str(g_file) else f"{detail_folder}/{g_file}"
                ok, rel = resolve_image_exists(g_rel)
                if not ok:
                    records.append({
                        "severity": "media", "source": "figures.json", "id": fid,
                        "kind": "Thiếu gallery", "detail": "Thiếu ảnh gallery",
                        "path": rel, "detail_url": detail_url,
                    })

            for v in media.get("videos") or []:
                ok, v_rel = resolve_video_exists(detail_folder, v)
                if not ok:
                    records.append({
                        "severity": "media", "source": "figures.json", "id": fid,
                        "kind": "Thiếu video", "detail": "Thiếu file video",
                        "path": v_rel, "detail_url": detail_url,
                    })

    event_sources = [
        (f"events/month-{m:02d}.json", API_DIR / "events" / f"month-{m:02d}.json", "event", m)
        for m in range(1, 13)
    ]
    event_sources.append(("world-events.json", API_DIR / "world-events.json", "world", 1))

    seen_event_ids = set()
    total_events = 0

    for label, path, kind, fallback_month in event_sources:
        items = load_json(path, errors)
        total_events += len(items)
        default_folder_prefix = "world-events" if kind == "world" else "events"

        for ev in items:
            eid = ev.get("id")
            if not eid:
                errors.append({
                    "severity": "error", "source": label, "id": "-",
                    "kind": "Thiếu ID", "detail": "Bản ghi thiếu trường id", "path": "",
                })
                continue
            if eid in seen_event_ids:
                errors.append({
                    "severity": "error", "source": label, "id": eid,
                    "kind": "Trùng ID", "detail": f"Trùng id sự kiện '{eid}'", "path": "",
                })
            seen_event_ids.add(eid)

            dt = ev.get("date") or {}
            ev_month = dt.get("month") or fallback_month
            ev_day = dt.get("day") or 1
            detail_url = build_detail_url(kind, eid, ev_month, ev_day)

            for t in ev.get("tags") or []:
                if t not in valid_tags:
                    records.append({
                        "severity": "warning", "source": label, "id": eid,
                        "kind": "Tag chưa khai báo", "detail": f"Tag '{t}' không có trong api/tags.json",
                        "path": t, "detail_url": detail_url,
                    })

            for fid in ev.get("figure_ids") or []:
                if fid not in figure_ids:
                    errors.append({
                        "severity": "error", "source": label, "id": eid,
                        "kind": "Sai figure_id", "detail": f"Tham chiếu figure_id không tồn tại: '{fid}'",
                        "path": fid, "detail_url": detail_url,
                    })

            if not args.no_media:
                media = ev.get("media") or {}
                detail_folder = media.get("detail_folder") or f"{default_folder_prefix}/{eid}"

                cover = media.get("cover")
                if cover:
                    ok, rel = resolve_image_exists(cover)
                    if not ok:
                        records.append({
                            "severity": "media", "source": label, "id": eid,
                            "kind": "Thiếu cover", "detail": "Không tìm thấy ảnh bìa",
                            "path": rel, "detail_url": detail_url,
                        })

                for g in media.get("gallery") or []:
                    g_file = g.get("file") if isinstance(g, dict) else g
                    if not g_file:
                        continue
                    g_rel = g_file if "/" in str(g_file) else f"{detail_folder}/{g_file}"
                    ok, rel = resolve_image_exists(g_rel)
                    if not ok:
                        records.append({
                            "severity": "media", "source": label, "id": eid,
                            "kind": "Thiếu gallery", "detail": "Thiếu ảnh gallery",
                            "path": rel, "detail_url": detail_url,
                        })

                for v in media.get("videos") or []:
                    ok, v_rel = resolve_video_exists(detail_folder, v)
                    if not ok:
                        records.append({
                            "severity": "media", "source": label, "id": eid,
                            "kind": "Thiếu video", "detail": "Thiếu file video",
                            "path": v_rel, "detail_url": detail_url,
                        })

    all_records = errors + records

    stats = {
        "tags": len(valid_tags),
        "figures": len(figures),
        "events": total_events,
        "errors": sum(1 for r in all_records if r["severity"] == "error"),
        "warnings": sum(1 for r in all_records if r["severity"] == "warning"),
        "missing_covers": sum(1 for r in all_records if r["kind"] == "Thiếu cover"),
        "missing_gallery": sum(1 for r in all_records if r["kind"] == "Thiếu gallery"),
        "missing_videos": sum(1 for r in all_records if r["kind"] == "Thiếu video"),
    }

    out_path = Path(args.out)
    if not out_path.is_absolute():
        out_path = ROOT / out_path
    out_path.parent.mkdir(parents=True, exist_ok=True)
    generated_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    out_path.write_text(build_html_report(stats, all_records, generated_at), encoding="utf-8")

    print(
        f"Tags: {stats['tags']} | Figures: {stats['figures']} | Events: {stats['events']} | "
        f"Errors: {stats['errors']} | Warnings: {stats['warnings']} | "
        f"Cover: {stats['missing_covers']} | Gallery: {stats['missing_gallery']} | Video: {stats['missing_videos']}"
    )
    print(f"Đã xuất HTML: {out_path}")
    return 1 if stats["errors"] > 0 else 0


if __name__ == "__main__":
    sys.exit(main())

# lệnh chạy: bỏ comment

# python audit_v2.py
# python audit_v2.py --no-media
# python audit_v2.py --out tools/audit-report.html