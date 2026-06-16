<!doctype html>
<html lang="tr">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="/style.css" />
        <title>WextFlix — Oynatıcı</title>
        <script>window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);</script>
        <script src="https://assets.emergent.sh/scripts/emergent-main.js"></script>
    </head>
    <body>
        <noscript>WextFlix'i kullanmak için JavaScript'i etkinleştirmeniz gerekiyor.</noscript>

        <!-- Glassmorphism Navbar -->
        <nav class="navbar scrolled" id="navbar" data-testid="player-navbar">
            <div class="nav-inner">
                <a href="/" class="logo" data-testid="player-logo">
                    <span class="logo-mark">W</span>
                    <span class="logo-text">Wext<span class="logo-accent">Flix</span></span>
                </a>
                <ul class="nav-links">
                    <li><a href="/" class="nav-link" data-testid="player-nav-home">Ana Sayfa</a></li>
                    <li><a href="/#dizi" class="nav-link" data-testid="player-nav-series">Sikkolik</a></li>
                    <li><a href="/#bolumler" class="nav-link" data-testid="player-nav-episodes">Bölümler</a></li>
                    <li><a href="/#listem" class="nav-link" data-testid="player-nav-mylist">Listem</a></li>
                </ul>
                <div class="nav-actions">
                    <button class="icon-btn" aria-label="Ara" data-search-trigger data-testid="player-search-btn"><i class="fa-solid fa-magnifying-glass"></i></button>
                    <button class="icon-btn" aria-label="Bildirimler" data-testid="player-notif-btn"><i class="fa-solid fa-bell"></i></button>
                    <div class="avatar" data-testid="player-user-avatar">W</div>
                </div>
                <button class="mobile-toggle" id="mobileToggle" aria-label="Menü" data-testid="player-mobile-toggle">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>
        </nav>

        <main class="player-page">
            <div class="player-grid">
                <!-- Main Player Column -->
                <div class="player-main">
                    <div class="player-frame" data-testid="player-frame">
                        <video
                            id="playerVideo"
                            data-testid="player-video"
                            preload="metadata"
                            poster=""
                            playsinline
                        >
                            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                        </video>
                        <div class="player-poster" id="playerPoster" style="background-image:url('https://customer-assets.emergentagent.com/job_cinema-connect-49/artifacts/qv7cqj7u_ChatGPT%20Image%2015%20Haz%202026%2020_54_03.png')"></div>
                        <button class="center-play" id="centerPlay" aria-label="Oynat" data-testid="center-play">
                            <i class="fa-solid fa-play"></i>
                        </button>
                        <div class="player-controls">
                            <div class="progress-row">
                                <span id="timeCurrent">0:00</span>
                                <div class="progress-bar" id="progressBar" data-testid="progress-bar">
                                    <div class="progress-fill" id="progressFill" style="width:0%"></div>
                                </div>
                                <span id="timeTotal">0:00</span>
                            </div>
                            <div class="controls-row">
                                <button class="ctrl-btn play-big" id="playToggle" aria-label="Oynat/Duraklat" data-testid="play-toggle">
                                    <i class="fa-solid fa-play"></i>
                                </button>
                                <button class="ctrl-btn" aria-label="10 sn geri" data-testid="rewind-btn"><i class="fa-solid fa-rotate-left"></i></button>
                                <button class="ctrl-btn" aria-label="10 sn ileri" data-testid="forward-btn"><i class="fa-solid fa-rotate-right"></i></button>
                                <button class="ctrl-btn" id="muteToggle" aria-label="Ses" data-testid="mute-toggle"><i class="fa-solid fa-volume-high"></i></button>
                                <div class="ctrl-spacer"></div>
                                <button class="ctrl-btn" aria-label="Altyazı" data-testid="cc-btn"><i class="fa-solid fa-closed-captioning"></i></button>
                                <button class="ctrl-btn" aria-label="Kalite" data-testid="quality-btn"><i class="fa-solid fa-gear"></i></button>
                                <button class="ctrl-btn" id="fsToggle" aria-label="Tam ekran" data-testid="fullscreen-btn"><i class="fa-solid fa-expand"></i></button>
                            </div>
                        </div>
                    </div>

                    <!-- Series Information Panel -->
                    <section class="series-info" data-testid="series-info">
                        <h1 id="playerTitle">Sikkolik: The New Era</h1>
                        <div class="info-meta">
                            <span class="meta-tag rating"><i class="fa-solid fa-star"></i> 9.8</span>
                            <span class="meta-tag">2026</span>
                            <span class="meta-tag">1. Sezon · 8 Bölüm</span>
                            <span class="meta-tag">HDR · 4K · Dolby Atmos</span>
                            <span class="meta-tag">Suç · Dram · Gerilim</span>
                        </div>
                        <p>
                            Tunahan ve Alp — iki yakın arkadaş, büyük parayı kovalarken her gece daha karanlık bir sokağa düşer. Uyuşturucu, borç, ihanet… Para hep bir adım önde, hep ulaşamadıkları yerde. Bir yandan Apo Abi ve eniştesinin etrafındaki gizem büyür: kim kimin için çalışıyor, kimse bilmiyor. Sonunda anlarlar ki parayı asla bulamayacaklar — ama parayı kovalayan, kendini kaybeder.
                        </p>
                        <div class="info-stats">
                            <div class="stat-item">
                                <div class="stat-label">Başrol</div>
                                <div class="stat-value">Tunahan, Alp</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Yan Roller</div>
                                <div class="stat-value">Apo Abi, Enişte</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Yapım</div>
                                <div class="stat-value">WextFlix Original</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-label">Dil</div>
                                <div class="stat-value">Türkçe · İngilizce</div>
                            </div>
                        </div>
                    </section>

                    <!-- Episode Selector -->
                    <section class="episodes-section" data-testid="episodes-section">
                        <div class="episodes-head">
                            <h3>Bölümler</h3>
                            <select class="season-select" data-testid="season-select">
                                <option>1. Sezon</option>
                                <option>2. Sezon</option>
                                <option>3. Sezon</option>
                                <option>4. Sezon</option>
                            </select>
                        </div>
                        <div class="episodes-list" id="episodesList" data-testid="episodes-list"></div>
                    </section>
                </div>

                <!-- Sidebar -->
                <aside class="player-sidebar" data-testid="player-sidebar">
                    <h3 class="sidebar-title"><i class="fa-solid fa-fire" style="color:var(--red)"></i> Önerilenler</h3>
                    <div class="recommendations" id="recList"></div>
                </aside>
            </div>
        </main>

        <!-- Search Overlay -->
        <div class="search-overlay" id="searchOverlay" data-testid="player-search-overlay">
            <div class="search-panel" role="dialog" aria-modal="true">
                <div class="search-input-wrap">
                    <i class="fa-solid fa-magnifying-glass search-icon"></i>
                    <input
                        type="text"
                        id="searchInput"
                        class="search-input"
                        placeholder="Dizi, tür veya karakter ara..."
                        autocomplete="off"
                        data-testid="player-search-input"
                    />
                    <button class="search-close" id="searchClose" aria-label="Kapat" data-testid="player-search-close">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="search-hint">Tüm WextFlix kütüphanesinde ara · <kbd>Esc</kbd> ile kapat</div>
                <div class="search-results" id="searchResults" data-testid="player-search-results"></div>
            </div>
        </div>

        <!-- Footer -->
        <footer class="footer" data-testid="player-footer">
            <div class="footer-grid">
                <div class="footer-col footer-brand">
                    <a href="/" class="logo">
                        <span class="logo-mark">W</span>
                        <span class="logo-text">Wext<span class="logo-accent">Flix</span></span>
                    </a>
                    <p class="footer-desc">Sınırsız dizi, sinematik kalite. Her gece yeni bir hikaye. WextFlix ile akışın tam ortasında ol.</p>
                    <div class="socials">
                        <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
                        <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                        <a href="#" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
                        <a href="#" aria-label="Discord"><i class="fa-brands fa-discord"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Keşfet</h4>
                    <ul>
                        <li><a href="/">Ana Sayfa</a></li>
                        <li><a href="/#diziler">Diziler</a></li>
                        <li><a href="/#yeni">Yeni Çıkanlar</a></li>
                        <li><a href="/#populer">Popüler</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Hesap</h4>
                    <ul>
                        <li><a href="#">Profilim</a></li>
                        <li><a href="#">Listem</a></li>
                        <li><a href="#">Abonelik</a></li>
                        <li><a href="#">Ayarlar</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Destek</h4>
                    <ul>
                        <li><a href="#">Yardım Merkezi</a></li>
                        <li><a href="#">İletişim</a></li>
                        <li><a href="#">Gizlilik</a></li>
                        <li><a href="#">Kullanım Şartları</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>© 2026 WextFlix. Tüm hakları saklıdır.</p>
                <p class="footer-small">Premium yayın deneyimi · 4K HDR · Dolby Atmos</p>
            </div>
        </footer>

        <a
            id="emergent-badge"
            target="_blank"
            href="https://app.emergent.sh/?utm_source=emergent-badge"
            style="
                display: inline-flex !important;
                box-sizing: border-box;
                width: 178px;
                height: 40px;
                padding: 8px 12px 8px 12px;
                align-items: center !important;
                gap: 8px;
                border-radius: 50px !important;
                background: #000 !important;
                position: fixed !important;
                bottom: 16px;
                right: 16px;
                text-decoration: none;
                font-family: -apple-system, BlinkMacSystemFont,
                    &quot;Segoe UI&quot;, Roboto, Oxygen, Ubuntu, Cantarell,
                    &quot;Open Sans&quot;, &quot;Helvetica Neue&quot;,
                    sans-serif !important;
                font-size: 12px !important;
                z-index: 9999 !important;
            "
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M15.5702 8.13142C15.7729 8.0412 16.0007 8.18878 15.9892 8.4103C15.8374 11.3192 14.0965 14.0405 11.2531 15.3065C8.40964 16.5725 5.2224 16.0453 2.95912 14.2117C2.78676 14.072 2.82955 13.804 3.03219 13.7137L4.95677 12.8568C5.04866 12.8159 5.15446 12.823 5.24204 12.8725C6.73377 13.7153 8.59176 13.8649 10.2772 13.1145C11.9626 12.3641 13.0947 10.8833 13.4665 9.21075C13.4883 9.11256 13.5539 9.02918 13.6457 8.98827L15.5702 8.13142Z" fill="white"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M15.3066 4.74698L15.5067 5.19653C15.5759 5.35178 15.5061 5.53366 15.3508 5.60278L1.29992 11.8586C1.14467 11.9278 0.962794 11.8579 0.893675 11.7027L0.701732 11.2716L0.693457 11.2531C-1.10317 7.21778 0.711626 2.49007 4.74692 0.693443C8.78221 -1.10318 13.51 0.711693 15.3066 4.74698ZM2.82356 8.55367C2.63552 8.63739 2.41991 8.51617 2.40853 8.31065C2.28373 6.05724 3.53858 3.85787 5.72286 2.88536C7.90715 1.91286 10.3813 2.45199 11.9724 4.05256C12.1175 4.19854 12.0633 4.43988 11.8753 4.5236L2.82356 8.55367Z" fill="white"/>
            </svg>
            <p
                style="
                    color: #FFF !important;
                    font-family: 'Inter', sans-serif !important;
                    font-size: 13px !important;
                    font-style: normal !important;
                    font-weight: 600 !important;
                    line-height: 20px !important;
                    margin: 0 !important;
                    white-space: nowrap !important;
                "
            >
                Made with Emergent
            </p>
        </a>

        <script src="/script.js"></script>
    </body>
</html>
