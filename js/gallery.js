(function ($) {
    "use strict";

    // Cloudflare R2 public CDN (CLOUDFLARE_CDN_URL)
    const CDN_DOMAIN = "https://pub-24e36a9f438e41f4828cac4a7e159216.r2.dev";

    // Mỗi phần tử là 1 section album. Thêm album mới bằng cách thêm object vào mảng này.
    // w, h: kích thước gốc của ảnh (để tính layout ngay, không phải chờ tải ảnh).
    // Nếu không biết thì có thể bỏ trống, script sẽ tự đo lại khi ảnh tải xong.
    const ALBUMS = [
        {
            id: "album-cuoi",
            subtitle: "Gallery",
            title: "Album Ảnh Cưới",
            images: [
                { url: CDN_DOMAIN + "/upload/webp/2026/12/DQW00485-HINH-CONG-1-copy.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-1.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-2.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-3.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-4.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-5.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-6.webp", w: 1247, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-7.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-8.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-9.webp", w: 1300, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-10.webp", w: 1258, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-11.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-12.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-13.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-14.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-15.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-16.webp", w: 2000, h: 1334 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-17.webp", w: 1306, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-18.webp", w: 1283, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-19.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-20.webp", w: 2000, h: 1334 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-21.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-22.webp", w: 1253, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-23.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-24.webp", w: 1293, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-25.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-26.webp", w: 2000, h: 1334 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-27.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-28.webp", w: 1254, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-29.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-30.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-31.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-32.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-33.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-34.webp", w: 1315, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-35.webp", w: 1284, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-36.webp", w: 1344, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-37.webp", w: 1287, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-38.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-39.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-40.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-41.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-42.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-43.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-44.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery-45.webp", w: 1334, h: 2000 },
                { url: CDN_DOMAIN + "/upload/webp/2026/12/gallery.webp", w: 2000, h: 1334 }
            ]
        }
    ];

    const DEFAULT_RATIO = 2 / 3;

    /* ------------------------------------------------------------------
     * Justified layout (linear partition)
     * Chia dãy ảnh (giữ nguyên thứ tự) thành k hàng sao cho tổng tỉ lệ
     * (w/h) của mỗi hàng gần bằng nhau nhất -> các hàng có chiều cao
     * tương đương, mọi hàng (kể cả hàng cuối) đều lấp đủ chiều ngang.
     * ------------------------------------------------------------------ */
    function linearPartition(ratios, k) {
        const n = ratios.length;
        if (k >= n) return ratios.map((_, i) => [i]);
        if (k <= 1) return [ratios.map((_, i) => i)];

        const prefix = [0];
        ratios.forEach(r => prefix.push(prefix[prefix.length - 1] + r));
        const avg = prefix[n] / k;
        const cost = (a, b) => Math.pow(prefix[b] - prefix[a] - avg, 2);

        // dp[j][i]: chi phí nhỏ nhất khi chia i ảnh đầu tiên thành j hàng
        const dp = [], split = [];
        for (let j = 0; j <= k; j++) {
            dp.push(new Array(n + 1).fill(Infinity));
            split.push(new Array(n + 1).fill(0));
        }
        dp[0][0] = 0;
        for (let j = 1; j <= k; j++) {
            for (let i = j; i <= n; i++) {
                for (let p = j - 1; p < i; p++) {
                    const c = dp[j - 1][p] + cost(p, i);
                    if (c < dp[j][i]) { dp[j][i] = c; split[j][i] = p; }
                }
            }
        }

        const rows = [];
        let i = n;
        for (let j = k; j >= 1; j--) {
            const p = split[j][i];
            const row = [];
            for (let x = p; x < i; x++) row.push(x);
            rows.unshift(row);
            i = p;
        }
        return rows;
    }

    function layoutGrid(grid) {
        const width = grid.clientWidth;
        if (!width) return;

        const items = Array.from(grid.querySelectorAll(".album-item"));
        const ratios = items.map(el => parseFloat(el.dataset.ratio) || DEFAULT_RATIO);
        const isMobile = width < 576;
        const gap = isMobile ? 6 : 12;
        const targetHeight = isMobile ? 190 : width < 992 ? 260 : 340;

        const totalRatio = ratios.reduce((a, b) => a + b, 0);
        const k = Math.max(1, Math.round(totalRatio * targetHeight / width));
        const rows = linearPartition(ratios, k);

        const fragment = document.createDocumentFragment();
        rows.forEach(row => {
            const rowEl = document.createElement("div");
            rowEl.className = "album-row";
            rowEl.style.gap = gap + "px";
            rowEl.style.marginBottom = gap + "px";

            const rowRatio = row.reduce((a, i) => a + ratios[i], 0);
            const height = (width - gap * (row.length - 1)) / rowRatio;
            rowEl.style.height = height.toFixed(2) + "px";

            row.forEach(i => {
                items[i].style.flex = ratios[i] + " 1 0";   // chia đều phần chiều ngang còn lại theo tỉ lệ
                rowEl.appendChild(items[i]);
            });
            fragment.appendChild(rowEl);
        });

        grid.innerHTML = "";
        grid.appendChild(fragment);
    }

    function renderAlbum(album) {
        const items = album.images.map((img, i) => {
            const ratio = img.w && img.h ? img.w / img.h : "";
            return `
            <a class="album-item" href="${img.url}" data-lightbox="${album.id}" data-ratio="${ratio}">
                <img src="${img.url}" alt="${album.title} ${i + 1}" loading="lazy">
                <span class="album-zoom"><i class="fa fa-search-plus"></i></span>
            </a>`;
        }).join("");

        return `
    <div class="container-fluid bg-gallery album-section" id="${album.id}">
        <div class="section-title position-relative text-center" style="margin-bottom: 60px;">
            <h6 class="text-uppercase text-primary mb-3" style="letter-spacing: 3px;">${album.subtitle}</h6>
            <h1 class="font-secondary display-4 text-white">${album.title}</h1>
            <i class="far fa-heart text-white"></i>
        </div>
        <div class="container album-container">
            <div class="album-grid">${items}</div>
        </div>
    </div>`;
    }

    const container = document.getElementById("albums");
    if (!container) return;
    container.innerHTML = ALBUMS.map(renderAlbum).join("");

    const grids = Array.from(container.querySelectorAll(".album-grid"));
    const relayoutAll = () => grids.forEach(layoutGrid);
    relayoutAll();

    // Ảnh chưa có / sai kích thước: đo lại khi tải xong rồi xếp lại
    let relayoutTimer;
    const scheduleRelayout = () => {
        clearTimeout(relayoutTimer);
        relayoutTimer = setTimeout(relayoutAll, 150);
    };
    container.querySelectorAll(".album-item img").forEach(img => {
        const fix = () => {
            if (!img.naturalWidth) return;
            const item = img.parentElement;
            const real = img.naturalWidth / img.naturalHeight;
            const current = parseFloat(item.dataset.ratio);
            if (!current || Math.abs(current - real) / real > 0.02) {
                item.dataset.ratio = real;
                scheduleRelayout();
            }
        };
        img.complete ? fix() : img.addEventListener("load", fix);
    });

    // Xếp lại khi đổi kích thước màn hình (chỉ khi chiều ngang thay đổi)
    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        scheduleRelayout();
    });

    // Lightbox: click ảnh để phóng to, có nút prev/next, lặp vòng
    lightbox.option({
        wrapAround: true,
        albumLabel: "Ảnh %1 / %2",
        fadeDuration: 300,
        imageFadeDuration: 300,
        resizeDuration: 300
    });
})(jQuery);
