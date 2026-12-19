# week.html

```html
<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Lịch Tuần Phong Thủy - Lịch Vạn Niên 2026</title>
    <meta name="description"
        content="Theo dõi vận trình 7 ngày trong tuần, lọc ngày vàng khai trương, ký kết, xuất hành và lập ghi chú nhắc việc." />
    <link rel="canonical" href="https://lichphongthuy.vn/week.html" />

    <!-- Open Graph / Social Media -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:site_name" content="Lịch Phong Thủy" />
    <meta property="og:title" content="Lịch Tuần Phong Thủy — Chọn Ngày Vàng Theo Việc | Lịch Phong Thủy" />
    <meta property="og:description"
        content="Theo dõi vận trình 7 ngày trong tuần, lọc ngày vàng khai trương, ký kết, xuất hành và lập ghi chú nhắc việc." />
    <meta property="og:url" content="https://lichphongthuy.vn/week.html" />
    <meta property="og:image" content="https://lichphongthuy.vn/assets/images/og-cover.jpg" />
    <meta name="twitter:card" content="summary_large_image" />

    <!-- Favicon & Manifest -->
    <link rel="icon" type="image/png" href="./assets/favicon/favicon-96x96.png" sizes="96x96" />
    <link rel="icon" type="image/svg+xml" href="./assets/favicon/favicon.svg" />
    <link rel="shortcut icon" href="./assets/favicon/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="./assets/favicon/apple-touch-icon.png" />
    <link rel="manifest" href="./assets/favicon/site.webmanifest" />

    <!-- Styles & Scripts -->
    <link rel="stylesheet" href="./assets/fonts/stylesheet.css" />
    <link rel="stylesheet" href="./assets/css/main.css" />
    <script src="./assets/js/script.js"></script>
</head>


<body>
    <!-- 1. Header dùng chung -->
    <header id="header" class="header"></header>
    <script>
        load("#header", "./templates/header.html");
    </script>

    <!-- 2. Sidebar dùng chung -->
    <div id="sidebar-root"></div>
    <script>
        load("#sidebar-root", "./templates/sidebar.html");
    </script>

    <!-- 3. Main Bento Grid: Lịch Tuần (Nạp động từ templates/week-calendar.html) -->
    <main id="main" class="main week-page">
        <div class="container">
            <div id="week-calendar-root" aria-busy="true"></div>
            <script>
                load("#week-calendar-root", "./templates/week-calendar.html");
            </script>
        </div>
    </main>

    <!-- 4. Footer dùng chung -->
    <footer id="footer" class="footer"></footer>
    <script>
        load("#footer", "./templates/footer.html");
    </script>

    <script src="./assets/js/lunar-engine.js"></script>
    <script src="./assets/js/reminder-engine.js"></script>
    <script src="./assets/js/header.js"></script>
    <script src="./assets/js/auth.js"></script>
    <script src="./assets/js/sidebar.js"></script>
    <script src="./assets/js/footer.js"></script>
    <script src="./assets/js/converter-modal.js"></script>
    <script src="./assets/js/week-calendar.js"></script>

    <script src="./assets/js/tts-reader.js" defer></script>

</body>

</html>
```