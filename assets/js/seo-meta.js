// assets/js/seo-meta.js
// Cập nhật động Meta Description, Canonical, Open Graph & JSON-LD (Article + Person/Event + BreadcrumbList)
(() => {
    const SITE_NAME = "Lịch Phong Thủy";

    const toAbsoluteUrl = (rawUrl) => {
        if (!rawUrl || String(rawUrl).startsWith("data:")) return "";
        try {
            return new URL(rawUrl, window.location.href).href;
        } catch {
            return "";
        }
    };

    const setMetaTag = (attrName, attrValue, content) => {
        if (!content) return;
        let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
        if (!el) {
            el = document.createElement("meta");
            el.setAttribute(attrName, attrValue);
            document.head.appendChild(el);
        }
        el.setAttribute("content", content);
    };

    const truncateText = (str, maxLen = 160) => {
        const clean = String(str || "")
            .replace(/\s+/g, " ")
            .trim();
        if (clean.length <= maxLen) return clean;
        return `${clean.slice(0, maxLen - 1).trim()}…`;
    };

    const updateDetailSeo = ({
        item = null,
        title = "",
        occasion = "",
        description = "",
        coverUrl = "",
        mediaType = "figures",
        eventDay = 1,
        eventMonth = 1,
        sources = [],
    } = {}) => {
        const cleanTitle = String(title || "Tư liệu Lịch sử").trim();
        const pageTitle = `${cleanTitle} - ${SITE_NAME}`;
        const rawSummary = occasion ? `${occasion} ${description}` : description;
        const metaDesc = truncateText(rawSummary || `Tìm hiểu chi tiết về ${cleanTitle} trên ${SITE_NAME}.`, 165);
        const pageUrl = window.location.href;
        const absCoverUrl = toAbsoluteUrl(coverUrl);

        document.title = pageTitle;

        const canonicalEl =
            document.getElementById("seo-canonical-link") || document.querySelector('link[rel="canonical"]');
        if (canonicalEl) canonicalEl.setAttribute("href", pageUrl);

        setMetaTag("name", "description", metaDesc);
        setMetaTag("property", "og:title", pageTitle);
        setMetaTag("property", "og:description", metaDesc);
        setMetaTag("property", "og:url", pageUrl);
        if (absCoverUrl) setMetaTag("property", "og:image", absCoverUrl);

        setMetaTag("name", "twitter:title", pageTitle);
        setMetaTag("name", "twitter:description", metaDesc);
        if (absCoverUrl) setMetaTag("name", "twitter:image", absCoverUrl);

        // Chuyển nguồn sử liệu thành danh sách trích dẫn cho Schema.org
        const citations = (Array.isArray(sources) ? sources : [])
            .map((src) => {
                if (typeof src === "string") return src.trim();
                const name = src?.name || src?.ten_nguon || src?.title || "";
                const url = src?.url && /^https?:\/\//i.test(src.url) ? src.url.trim() : "";
                if (!name) return null;
                return url ? { "@type": "CreativeWork", name, url } : name;
            })
            .filter(Boolean);

        const isFigure = mediaType === "figures";
        const categoryLabel =
            mediaType === "world-events"
                ? "Sự kiện Quốc tế"
                : mediaType === "events"
                  ? "Sự kiện Lịch sử"
                  : "Danh nhân Việt Nam";

        const entityNode = isFigure
            ? {
                  "@type": "Person",
                  "@id": `${pageUrl}#subject`,
                  name: cleanTitle,
                  description: truncateText(description || occasion, 300),
                  ...(absCoverUrl ? { image: absCoverUrl } : {}),
                  ...(item?.linh_vuc && !/^không/i.test(item.linh_vuc) ? { jobTitle: item.linh_vuc } : {}),
              }
            : {
                  "@type": "Event",
                  "@id": `${pageUrl}#subject`,
                  name: cleanTitle,
                  description: truncateText(description || occasion, 300),
                  ...(absCoverUrl ? { image: absCoverUrl } : {}),
              };

        const jsonLdPayload = {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        {
                            "@type": "ListItem",
                            position: 1,
                            name: "Trang chủ",
                            item: toAbsoluteUrl("./index.html"),
                        },
                        {
                            "@type": "ListItem",
                            position: 2,
                            name: categoryLabel,
                            item: toAbsoluteUrl(`./index.html?month=${String(eventMonth).padStart(2, "0")}`),
                        },
                        {
                            "@type": "ListItem",
                            position: 3,
                            name: cleanTitle,
                            item: pageUrl,
                        },
                    ],
                },
                {
                    "@type": "Article",
                    headline: cleanTitle,
                    alternativeHeadline: occasion || undefined,
                    description: metaDesc,
                    inLanguage: "vi-VN",
                    mainEntityOfPage: pageUrl,
                    about: { "@id": `${pageUrl}#subject` },
                    ...(absCoverUrl ? { image: [absCoverUrl] } : {}),
                    publisher: {
                        "@type": "Organization",
                        name: SITE_NAME,
                    },
                    ...(citations.length ? { citation: citations } : {}),
                },
                entityNode,
            ],
        };

        let ldScript = document.getElementById("detail-jsonld");
        if (!ldScript) {
            ldScript = document.createElement("script");
            ldScript.type = "application/ld+json";
            ldScript.id = "detail-jsonld";
            document.head.appendChild(ldScript);
        }
        ldScript.textContent = JSON.stringify(jsonLdPayload, null, 2);
    };

    window.addEventListener("detail-rendered", (e) => {
        if (e?.detail) updateDetailSeo(e.detail);
    });

    window.SeoMeta = { updateDetailSeo };
})();
