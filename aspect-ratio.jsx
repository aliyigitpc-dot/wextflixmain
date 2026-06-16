<!doctype html>
<html lang="tr">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="description" content="WextFlix - Premium dizi izleme platformu" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="/style.css" />
        <title>WextFlix — Premium Dizi Platformu</title>
        <script>window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);</script>
        <script src="https://assets.emergent.sh/scripts/emergent-main.js"></script>
    </head>
    <body>
        <noscript>WextFlix'i kullanmak için JavaScript'i etkinleştirmeniz gerekiyor.</noscript>

        <!-- Glassmorphism Navbar -->
        <nav class="navbar" id="navbar" data-testid="main-navbar">
            <div class="nav-inner">
                <a href="/" class="logo" data-testid="logo-link">
                    <span class="logo-mark">W</span>
                    <span class="logo-text">Wext<span class="logo-accent">Flix</span></span>
                </a>
                <ul class="nav-links">
                    <li><a href="#anasayfa" class="nav-link active" data-testid="nav-home">Ana Sayfa</a></li>
                    <li><a href="#dizi" class="nav-link" data-testid="nav-series">Sikkolik</a></li>
                    <li><a href="#bolumler" class="nav-link" data-testid="nav-episodes">Bölümler</a></li>
                    <li><a href="#listem" class="nav-link" data-testid="nav-mylist">Listem <span class="list-badge" id="listCountBadge" style="display:none">0</span></a></li>
                </ul>
                <div class="nav-actions">
                    <button class="icon-btn" aria-label="Ara" data-search-trigger data-testid="search-btn"><i class="fa-solid fa-magnifying-glass"></i></button>
                    <button class="icon-btn" aria-label="Bildirimler" data-testid="notif-btn"><i class="fa-solid fa-bell"></i></button>
                    <div class="avatar" data-testid="user-avatar">W</div>
                </div>
                <button class="mobile-toggle" id="mobileToggle" aria-label="Menü" data-testid="mobile-toggle">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>
        </nav>

        <!-- Hero Banner -->
        <section class="hero" id="hero" data-testid="hero-section">
            <div class="hero-bg" id="heroBg"></div>
            <div class="hero-overlay"></div>
            <div class="hero-content">
                <div class="hero-badge" id="heroBadge"><span class="pulse"></span> ÇOK YAKINDA</div>
                <h1 class="hero-title" id="heroTitle" style="display:none"></h1>
                <p class="hero-tagline" id="heroTagline">"Parayı kovaladılar. Asla bulamayacaklar."</p>
                <div class="hero-meta">
                    <span class="meta-tag rating"><i class="fa-solid fa-star"></i> <span id="heroRating">9.8</span></span>
                    <span class="meta-tag" id="heroYear">2026</span>
                    <span class="meta-tag" id="heroSeasons">2 Sezon</span>
                    <span class="meta-tag">HDR · 4K</span>
                    <span class="meta-tag" id="heroGenre">Suç · Dram · Gerilim</span>
                </div>
                <p class="hero-desc" id="heroDesc">
                    Tunahan ve Alp — iki yakın arkadaş, büyük parayı kovalarken her gece daha karanlık bir sokağa düşer. Para hep bir adım önde, hep ulaşamadıkları yerde. Sonunda anlarlar ki parayı asla bulamayacaklar — ama parayı kovalayan, kendini kaybeder.
                </p>
                <div class="hero-actions" id="heroActions">
                    <button class="btn btn-locked" data-testid="hero-soon-btn">
                        <i class="fa-solid fa-lock"></i> Çok Yakında
                    </button>
                    <button class="btn btn-ghost" data-testid="hero-info-btn-2" id="heroInfoBtn">
                        <i class="fa-solid fa-circle-info"></i> Daha Fazla Bilgi
                    </button>
                </div>
            </div>
            <div class="hero-bottom-fade"></div>
        </section>

        <!-- Continue Watching -->
        <section class="row" id="devam" data-testid="row-continue">
            <div class="row-header">
                <h2 class="row-title">İzlemeye Devam Et</h2>
            </div>
            <div class="row-rail" data-rail="continue">
                <button class="rail-nav left" aria-label="Sol" data-rail-prev><i class="fa-solid fa-chevron-left"></i></button>
                <div class="rail-track" id="rail-continue"></div>
                <button class="rail-nav right" aria-label="Sağ" data-rail-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </section>

        <!-- My List (only shown when populated) -->
        <section class="row" id="section-mylist" data-testid="row-mylist" style="display:none">
            <div class="row-header">
                <h2 class="row-title">Listem <i class="fa-solid fa-bookmark" style="color:var(--red); font-size:18px"></i></h2>
            </div>
            <div class="row-rail">
                <button class="rail-nav left" data-rail-prev><i class="fa-solid fa-chevron-left"></i></button>
                <div class="rail-track" id="rail-mylist"></div>
                <button class="rail-nav right" data-rail-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </section>

        <!-- WEXTFLIX ORIGINALS -->
        <section class="row" id="dizi" data-testid="row-originals">
            <div class="row-header">
                <h2 class="row-title">WextFlix Originals <span class="row-accent">ORIGINAL</span></h2>
            </div>
            <div class="row-rail">
                <button class="rail-nav left" data-rail-prev><i class="fa-solid fa-chevron-left"></i></button>
                <div class="rail-track" id="rail-originals"></div>
                <button class="rail-nav right" data-rail-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </section>

        <!-- COMING SOON -->
        <section class="row" id="yakinda" data-testid="row-coming-soon">
            <div class="row-header">
                <h2 class="row-title">Yakında Gelecekler <i class="fa-regular fa-clock" style="color:var(--red); font-size:18px"></i></h2>
            </div>
            <div class="row-rail">
                <button class="rail-nav left" data-rail-prev><i class="fa-solid fa-chevron-left"></i></button>
                <div class="rail-track" id="rail-coming-soon"></div>
                <button class="rail-nav right" data-rail-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </section>

        <!-- EPISODE PREVIEWS -->
        <section class="row row-eps" id="bolumler" data-testid="row-episodes">
            <div class="row-header">
                <h2 class="row-title">Bölüm Önizlemeleri</h2>
                <span class="row-sub">Sikkolik: The New Era · 1. Sezon</span>
            </div>
            <div class="row-rail">
                <button class="rail-nav left" data-rail-prev><i class="fa-solid fa-chevron-left"></i></button>
                <div class="rail-track" id="rail-episodes"></div>
                <button class="rail-nav right" data-rail-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </section>

        <!-- Footer -->
        <footer class="footer" data-testid="footer">
            <div class="footer-grid">
                <div class="footer-col footer-brand">
                    <a href="/" class="logo">
                        <span class="logo-mark">W</span>
                        <span class="logo-text">Wext<span class="logo-accent">Flix</span></span>
                    </a>
                    <p class="footer-desc">Sınırsız dizi, sinematik kalite. Her gece yeni bir hikaye. WextFlix ile akışın tam ortasında ol.</p>
                    <div class="socials">
                        <a href="#" aria-label="Twitter" data-testid="social-twitter"><i class="fa-brands fa-x-twitter"></i></a>
                        <a href="#" aria-label="Instagram" data-testid="social-instagram"><i class="fa-brands fa-instagram"></i></a>
                        <a href="#" aria-label="YouTube" data-testid="social-youtube"><i class="fa-brands fa-youtube"></i></a>
                        <a href="#" aria-label="TikTok" data-testid="social-tiktok"><i class="fa-brands fa-tiktok"></i></a>
                        <a href="#" aria-label="Discord" data-testid="social-discord"><i class="fa-brands fa-discord"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Keşfet</h4>
                    <ul>
                        <li><a href="#anasayfa">Ana Sayfa</a></li>
                        <li><a href="#dizi">Sikkolik</a></li>
                        <li><a href="#bolumler">Bölümler</a></li>
                        <li><a href="#yakinda">Yakında</a></li>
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

        <!-- Search Overlay -->
        <div class="search-overlay" id="searchOverlay" data-testid="search-overlay">
            <div class="search-panel" role="dialog" aria-modal="true">
                <div class="search-input-wrap">
                    <i class="fa-solid fa-magnifying-glass search-icon"></i>
                    <input
                        type="text"
                        id="searchInput"
                        class="search-input"
                        placeholder="Dizi, tür veya karakter ara..."
                        autocomplete="off"
                        data-testid="search-input"
                    />
                    <button class="search-close" id="searchClose" aria-label="Kapat" data-testid="search-close">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="search-hint">
                    Tüm WextFlix kütüphanesinde ara · <kbd>Esc</kbd> ile kapat
                </div>
                <div class="search-results" id="searchResults" data-testid="search-results"></div>
            </div>
        </div>

        <!-- Detail Modal -->
        <div class="modal-backdrop" id="detailModal" data-testid="detail-modal">
            <div class="modal" role="dialog" aria-modal="true">
                <button class="modal-close" id="modalClose" aria-label="Kapat" data-testid="modal-close">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <div class="modal-hero" id="modalHero">
                    <div class="modal-hero-overlay">
                        <div class="modal-badge" id="modalBadge">WEXTFLIX ORIGINAL</div>
                        <h1 class="modal-title" id="modalTitle">Sikkolik: The New Era</h1>
                        <p class="modal-tagline" id="modalTagline">"Parayı kovaladılar. Asla bulamayacaklar."</p>
                        <div class="modal-actions" id="modalActions">
                            <button class="btn btn-locked" data-testid="modal-soon-btn">
                                <i class="fa-solid fa-lock"></i> Çok Yakında
                            </button>
                            <button class="btn btn-icon" aria-label="Listeme Ekle" data-testid="modal-add-btn"><i class="fa-solid fa-plus"></i></button>
                            <button class="btn btn-icon" aria-label="Beğen" data-testid="modal-like-btn"><i class="fa-regular fa-heart"></i></button>
                        </div>
                    </div>
                </div>
                <div class="modal-body">
                    <div>
                        <div class="modal-meta-row" id="modalMetaRow">
                            <span class="modal-match" id="modalMatch">%98 eşleşme</span>
                            <span id="modalYear">2026</span>
                            <span class="modal-age" id="modalAge">18+</span>
                            <span id="modalSeasons">2 Sezon</span>
                        </div>
                        <p class="modal-desc" id="modalDesc">
                            Tunahan ve Alp — iki yakın arkadaş, büyük parayı kovalarken her gece daha karanlık bir sokağa düşer. Uyuşturucu, borç, ihanet… Para hep bir adım önde, hep ulaşamadıkları yerde. Bir yandan Apo Abi ve eniştesinin etrafındaki gizem büyür: kim kimin için çalışıyor, kimse bilmiyor. Sonunda anlarlar ki parayı asla bulamayacaklar — ama parayı kovalayan, kendini kaybeder.
                        </p>
                        <div class="modal-status" id="modalStatus">
                            <i class="fa-solid fa-check"></i>
                            <span>2 sezon kesinleşti. Çekimler başlıyor.</span>
                        </div>
                    </div>
                    <div class="modal-info-list" id="modalInfoList">
                        <div class="info-row">
                            <span class="info-label">Oyuncular:</span>
                            <span class="info-value" id="modalCast">Tunahan, Alp, Apo Abi, Enişte</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Türler:</span>
                            <span class="info-tag" id="modalGenres">Suç, Dram, Gerilim</span>
                        </div>
                        <div class="info-row">
                            <span class="info-label">Yapım:</span>
                            <span class="info-value">WextFlix Original</span>
                        </div>
                    </div>
                </div>
                <div class="modal-section" id="modalCharacterSection">
                    <h3 class="modal-section-title">Karakterler</h3>
                    <div class="character-grid" id="characterGrid"></div>
                </div>
            </div>
        </div>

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
        <script>
            !(function (t, e) {
                var o, n, p, r;
                e.__SV ||
                    ((window.posthog = e),
                    (e._i = []),
                    (e.init = function (i, s, a) {
                        function g(t, e) {
                            var o = e.split(".");
                            2 == o.length && ((t = t[o[0]]), (e = o[1])),
                                (t[e] = function () {
                                    t.push(
                                        [e].concat(
                                            Array.prototype.slice.call(
                                                arguments,
                                                0,
                                            ),
                                        ),
                                    );
                                });
                        }
                        ((p = t.createElement("script")).type =
                            "text/javascript"),
                            (p.crossOrigin = "anonymous"),
                            (p.async = !0),
                            (p.src =
                                s.api_host.replace(
                                    ".i.posthog.com",
                                    "-assets.i.posthog.com",
                                ) + "/static/array.js"),
                            (r =
                                t.getElementsByTagName(
                                    "script",
                                )[0]).parentNode.insertBefore(p, r);
                        var u = e;
                        for (
                            void 0 !== a ? (u = e[a] = []) : (a = "posthog"),
                                u.people = u.people || [],
                                u.toString = function (t) {
                                    var e = "posthog";
                                    return (
                                        "posthog" !== a && (e += "." + a),
                                        t || (e += " (stub)"),
                                        e
                                    );
                                },
                                u.people.toString = function () {
                                    return u.toString(1) + ".people (stub)";
                                },
                                o =
                                    "init me ws ys ps bs capture je Di ks register register_once register_for_session unregister unregister_for_session Ps getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty Es $s createPersonProfile Is opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing Ss debug xs getPageViewId captureTraceFeedback captureTraceMetric".split(
                                        " ",
                                    ),
                                n = 0;
                            n < o.length;
                            n++
                        )
                            g(u, o[n]);
                        e._i.push([i, s, a]);
                    }),
                    (e.__SV = 1));
            })(document, window.posthog || []);
            posthog.init("phc_xAvL2Iq4tFmANRE7kzbKwaSqp1HJjN7x48s3vr0CMjs", {
                api_host: "https://us.i.posthog.com",
                person_profiles: "identified_only",
                session_recording: {
                    recordCrossOriginIframes: true,
                    capturePerformance: false,
                },
            });
        </script>
    </body>
</html>
