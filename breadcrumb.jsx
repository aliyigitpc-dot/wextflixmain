/* ============================================================
   WextFlix — Premium Streaming Platform Styles
   Static HTML/CSS/JS · 2026 Cinematic Dark UI
============================================================ */

:root {
    /* Core palette */
    --bg-0: #07070a;
    --bg-1: #0d0d12;
    --bg-2: #14141b;
    --bg-3: #1c1c25;
    --bg-card: #16161e;
    --line: rgba(255, 255, 255, 0.07);
    --line-strong: rgba(255, 255, 255, 0.14);

    /* Accent */
    --red: #e50914;
    --red-hot: #ff0f3a;
    --red-glow: rgba(229, 9, 20, 0.55);
    --purple: #8b5cf6;
    --purple-glow: rgba(139, 92, 246, 0.45);
    --gold: #ffc83a;
    --green: #46d369;

    /* Text */
    --text-0: #ffffff;
    --text-1: #e7e7ee;
    --text-2: #a6a6b3;
    --text-3: #6b6b78;

    /* Effects */
    --radius-sm: 10px;
    --radius: 16px;
    --radius-lg: 22px;
    --shadow-card: 0 18px 40px -16px rgba(0, 0, 0, 0.75);
    --shadow-deep: 0 30px 80px -20px rgba(0, 0, 0, 0.85);
    --blur-glass: blur(22px) saturate(140%);

    /* Type — Netflix-inspired typography */
    --font-display: "Anton", "Inter", "Helvetica Neue", sans-serif;
    --font-body: "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", sans-serif;
    --font-brand: "Inter", -apple-system, sans-serif;

    /* Brand */
    --brand-red: #e50914; /* Netflix-class red */
    --brand-red-dark: #b80710;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html,
body {
    background: var(--bg-0);
    color: var(--text-1);
    font-family: var(--font-body);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    scroll-behavior: smooth;
}

body {
    background:
        radial-gradient(1200px 600px at 80% -10%, rgba(139, 92, 246, 0.08), transparent 60%),
        radial-gradient(900px 500px at 0% 0%, rgba(255, 39, 71, 0.06), transparent 55%),
        var(--bg-0);
    min-height: 100vh;
}

/* Subtle film grain */
body::before {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9990;
    opacity: 0.035;
    background-image: url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='1'/></svg>");
    mix-blend-mode: overlay;
}

a {
    color: inherit;
    text-decoration: none;
}

img {
    display: block;
    max-width: 100%;
}

::selection {
    background: var(--red);
    color: #fff;
}

/* ============================================================
   Navbar — Glassmorphism
============================================================ */
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 14px 0;
    transition: background 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease, padding 0.35s ease;
    border-bottom: 1px solid transparent;
}

.navbar.scrolled {
    background: rgba(7, 7, 10, 0.55);
    backdrop-filter: var(--blur-glass);
    -webkit-backdrop-filter: var(--blur-glass);
    border-bottom: 1px solid var(--line);
    padding: 10px 0;
}

.nav-inner {
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 48px;
    display: flex;
    align-items: center;
    gap: 40px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 0;
    font-family: var(--font-brand);
    letter-spacing: -1px;
    user-select: none;
}

.logo-mark {
    display: none;
}

.logo-text {
    font-size: 28px;
    font-weight: 900;
    color: var(--red);
    letter-spacing: -1.2px;
    text-transform: uppercase;
    text-shadow: 0 0 32px rgba(229, 9, 20, 0.4);
    font-stretch: 110%;
}

.logo-accent {
    color: var(--red);
}

.nav-links {
    list-style: none;
    display: flex;
    gap: 28px;
    align-items: center;
    margin-left: 12px;
}

.nav-link {
    color: var(--text-2);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.3px;
    position: relative;
    padding: 6px 0;
    transition: color 0.25s ease;
}

.nav-link:hover {
    color: var(--text-0);
}

.nav-link.active {
    color: var(--text-0);
}

.nav-link.active::after {
    content: "";
    position: absolute;
    bottom: -4px;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--red);
    border-radius: 2px;
    box-shadow: 0 0 12px var(--red-glow);
}

.nav-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 14px;
}

.icon-btn {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.03);
    color: var(--text-1);
    cursor: pointer;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s ease, border-color 0.25s ease, background 0.25s ease;
}

.icon-btn:hover {
    border-color: var(--red);
    background: rgba(255, 39, 71, 0.08);
    transform: translateY(-1px);
}

.avatar {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--purple) 0%, var(--red) 100%);
    color: #fff;
    font-weight: 700;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 0 18px rgba(139, 92, 246, 0.35);
}

.mobile-toggle {
    display: none;
    background: transparent;
    border: 1px solid var(--line);
    color: var(--text-0);
    width: 40px;
    height: 40px;
    border-radius: 10px;
    cursor: pointer;
    margin-left: auto;
}

/* ============================================================
   Hero
============================================================ */
.hero {
    position: relative;
    height: 92vh;
    min-height: 640px;
    overflow: hidden;
    display: flex;
    align-items: center;
}

.hero-bg {
    position: absolute;
    inset: 0;
    background-image: url("https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1920&q=80&auto=format&fit=crop");
    background-size: cover;
    background-position: center;
    filter: saturate(0.9) contrast(1.05);
    transform: scale(1.05);
    animation: kenburns 22s ease-in-out infinite alternate;
}

@keyframes kenburns {
    0% {
        transform: scale(1.05) translateX(0);
    }
    100% {
        transform: scale(1.12) translateX(-2%);
    }
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(90deg, rgba(7, 7, 10, 0.95) 0%, rgba(7, 7, 10, 0.55) 45%, rgba(7, 7, 10, 0.15) 80%),
        linear-gradient(180deg, rgba(7, 7, 10, 0.35) 0%, transparent 30%, rgba(7, 7, 10, 0.85) 100%);
}

.hero-content {
    position: relative;
    z-index: 2;
    max-width: 1600px;
    width: 100%;
    margin: 0 auto;
    padding: 0 48px;
}

.hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 12px;
    border: none;
    background: var(--red);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2.5px;
    border-radius: 4px;
    text-transform: uppercase;
    margin-bottom: 22px;
    box-shadow: 0 4px 20px -4px var(--red-glow);
}

.pulse {
    width: 8px;
    height: 8px;
    background: var(--red);
    border-radius: 999px;
    box-shadow: 0 0 0 0 var(--red);
    animation: pulse 1.6s infinite;
}

@keyframes pulse {
    0% {
        box-shadow: 0 0 0 0 rgba(255, 39, 71, 0.7);
    }
    70% {
        box-shadow: 0 0 0 12px rgba(255, 39, 71, 0);
    }
    100% {
        box-shadow: 0 0 0 0 rgba(255, 39, 71, 0);
    }
}

.hero-title {
    font-family: var(--font-display);
    font-size: clamp(54px, 7.2vw, 118px);
    line-height: 0.9;
    color: var(--text-0);
    max-width: 980px;
    letter-spacing: -1px;
    text-shadow: 0 6px 60px rgba(0, 0, 0, 0.6);
    margin-bottom: 22px;
    font-weight: 400;
}

.hero-tagline {
    font-style: italic;
    color: var(--text-1);
    font-size: clamp(16px, 1.6vw, 22px);
    font-weight: 400;
    margin-bottom: 18px;
    max-width: 720px;
    text-shadow: 0 2px 20px rgba(0, 0, 0, 0.6);
    letter-spacing: 0.2px;
}

.hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 22px;
}

.meta-tag {
    padding: 6px 12px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--line);
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.4px;
    color: var(--text-1);
    backdrop-filter: blur(8px);
}

.meta-tag.rating {
    background: rgba(255, 200, 58, 0.12);
    border-color: rgba(255, 200, 58, 0.4);
    color: var(--gold);
}

.meta-tag.rating i {
    color: var(--gold);
    margin-right: 4px;
}

.hero-desc {
    max-width: 620px;
    color: var(--text-2);
    font-size: 16px;
    line-height: 1.65;
    margin-bottom: 30px;
}

.hero-actions {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
}

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 13px 26px;
    border-radius: 8px;
    font-family: var(--font-body);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: -0.1px;
    cursor: pointer;
    border: none;
    transition: transform 0.18s ease, box-shadow 0.25s ease, background 0.25s ease, color 0.25s ease, opacity 0.2s ease;
}

.btn-primary {
    background: #ffffff;
    color: #111;
    box-shadow:
        0 6px 20px -10px rgba(0, 0, 0, 0.5),
        0 0 0 1px rgba(255, 255, 255, 0.08) inset;
}

.btn-primary:hover {
    background: rgba(255, 255, 255, 0.78);
    color: #111;
}

.btn.btn-locked {
    background: rgba(40, 40, 50, 0.85);
    color: var(--text-1);
    cursor: not-allowed;
    border: 1px solid var(--line);
}

.btn.btn-locked:hover {
    transform: none;
    background: rgba(40, 40, 50, 0.85);
}

.btn-ghost {
    background: rgba(109, 109, 110, 0.7);
    color: #fff;
    backdrop-filter: blur(10px);
    border: none;
}

.btn-ghost:hover {
    background: rgba(109, 109, 110, 0.5);
}

.btn-icon {
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 999px;
    background: rgba(42, 42, 42, 0.6);
    color: var(--text-0);
    border: 2px solid rgba(255, 255, 255, 0.5);
    font-size: 16px;
    backdrop-filter: blur(10px);
}

.btn-icon:hover {
    border-color: rgba(255, 255, 255, 0.9);
    background: rgba(42, 42, 42, 0.8);
}

.hero-bottom-fade {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 140px;
    background: linear-gradient(180deg, transparent, var(--bg-0));
    z-index: 1;
    pointer-events: none;
}

/* ============================================================
   Rows
============================================================ */
.row {
    position: relative;
    padding: 36px 0 12px;
    max-width: 1600px;
    margin: 0 auto;
}

.row:first-of-type {
    margin-top: -100px;
    z-index: 5;
}

.row-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 0 48px;
    margin-bottom: 20px;
}

.row-title {
    font-family: var(--font-body);
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.4px;
    color: var(--text-0);
    display: flex;
    align-items: center;
    gap: 12px;
}

.row-accent {
    display: inline-block;
    color: var(--red);
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1.5px;
    padding: 4px 8px;
    border: 1px solid var(--red);
    border-radius: 6px;
    background: rgba(255, 39, 71, 0.08);
}

.gold {
    color: var(--gold);
    filter: drop-shadow(0 0 10px rgba(255, 200, 58, 0.5));
}

.row-link {
    color: var(--text-2);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.4px;
    transition: color 0.2s ease, gap 0.2s ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
}

.row-link:hover {
    color: var(--red);
    gap: 10px;
}

.row-rail {
    position: relative;
}

.rail-track {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    overflow-y: visible;
    padding: 20px 48px 30px;
    scroll-behavior: smooth;
    scrollbar-width: none;
}

.rail-track::-webkit-scrollbar {
    display: none;
}

.rail-nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 6;
    width: 44px;
    height: 64px;
    background: rgba(7, 7, 10, 0.7);
    backdrop-filter: blur(8px);
    color: #fff;
    border: 1px solid var(--line);
    border-radius: 10px;
    cursor: pointer;
    font-size: 16px;
    opacity: 0;
    transition: opacity 0.25s ease, background 0.25s ease, transform 0.25s ease;
}

.row-rail:hover .rail-nav {
    opacity: 1;
}

.rail-nav.left {
    left: 12px;
}

.rail-nav.right {
    right: 12px;
}

.rail-nav:hover {
    background: var(--red);
    border-color: var(--red);
    transform: translateY(-50%) scale(1.05);
}

/* ============================================================
   Cards
============================================================ */
.card {
    position: relative;
    flex: 0 0 240px;
    aspect-ratio: 2 / 3;
    border-radius: var(--radius);
    overflow: hidden;
    cursor: pointer;
    background: var(--bg-card);
    box-shadow: var(--shadow-card);
    border: 1px solid var(--line);
    transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease, border-color 0.3s ease;
    will-change: transform;
}

.card:hover {
    transform: translateY(-8px) scale(1.04);
    border-color: var(--red);
    box-shadow:
        0 30px 60px -20px rgba(0, 0, 0, 0.8),
        0 0 0 1px var(--red),
        0 0 40px -10px var(--red-glow);
    z-index: 5;
}

.card-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease, filter 0.4s ease;
}

.card:hover .card-img {
    transform: scale(1.08);
    filter: brightness(0.7);
}

.card-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 40%, rgba(7, 7, 10, 0.95) 100%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 16px;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.card:hover .card-overlay {
    opacity: 1;
}

.card-title {
    font-family: var(--font-body);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.2px;
    color: var(--text-0);
    margin-bottom: 6px;
    line-height: 1.15;
}

.card-meta {
    display: flex;
    gap: 8px;
    font-size: 11px;
    color: var(--text-2);
    font-weight: 600;
    letter-spacing: 0.4px;
    margin-bottom: 10px;
    text-transform: uppercase;
}

.card-meta span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.card-play {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--red);
    color: #fff;
    padding: 8px 14px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    align-self: flex-start;
    text-transform: uppercase;
    box-shadow: 0 8px 22px -8px var(--red-glow);
}

.card-rating {
    position: absolute;
    top: 10px;
    left: 10px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 9px;
    background: rgba(7, 7, 10, 0.78);
    backdrop-filter: blur(8px);
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    color: var(--gold);
    z-index: 2;
}

.card-rating i {
    font-size: 10px;
}

.card-episodes {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 4px 9px;
    background: rgba(255, 39, 71, 0.85);
    backdrop-filter: blur(8px);
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    color: #fff;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    z-index: 2;
}

.card-new {
    position: absolute;
    bottom: 10px;
    left: 10px;
    padding: 4px 8px;
    background: linear-gradient(135deg, var(--purple), var(--red));
    border-radius: 6px;
    font-size: 10px;
    font-weight: 800;
    color: #fff;
    letter-spacing: 1px;
    z-index: 2;
    text-transform: uppercase;
}

.card-progress {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: rgba(255, 255, 255, 0.15);
    z-index: 2;
}

.card-progress-bar {
    height: 100%;
    background: linear-gradient(90deg, var(--red), var(--red-hot));
    box-shadow: 0 0 12px var(--red-glow);
}

/* ============================================================
   Genre Strip
============================================================ */
.genre-strip {
    max-width: 1600px;
    margin: 60px auto 40px;
    padding: 0 48px;
}

.genre-title {
    font-family: var(--font-body);
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.4px;
    color: var(--text-0);
    margin-bottom: 24px;
}

.genre-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 16px;
}

.genre-card {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: var(--radius);
    overflow: hidden;
    cursor: pointer;
    border: 1px solid var(--line);
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 16px;
    font-family: var(--font-body);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.2px;
    color: var(--text-0);
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.genre-card:hover {
    transform: translateY(-4px);
    border-color: var(--red);
}

.genre-card i {
    font-size: 24px;
    opacity: 0.85;
}

.genre-card.g1 { background: linear-gradient(135deg, #1a0814, #3b0a1a); }
.genre-card.g1 i { color: var(--red); }
.genre-card.g2 { background: linear-gradient(135deg, #0e0a1f, #2a1640); }
.genre-card.g2 i { color: var(--purple); }
.genre-card.g3 { background: linear-gradient(135deg, #0a1320, #14304a); }
.genre-card.g3 i { color: #4cc9ff; }
.genre-card.g4 { background: linear-gradient(135deg, #1a0e0a, #3a1d0d); }
.genre-card.g4 i { color: #ff8a3a; }
.genre-card.g5 { background: linear-gradient(135deg, #1f1a08, #4a3a0d); }
.genre-card.g5 i { color: var(--gold); }
.genre-card.g6 { background: linear-gradient(135deg, #0a1f14, #0d4a2a); }
.genre-card.g6 i { color: #5ce0a0; }

/* ============================================================
   Footer
============================================================ */
.footer {
    margin-top: 80px;
    padding: 60px 0 30px;
    background: linear-gradient(180deg, transparent, var(--bg-1));
    border-top: 1px solid var(--line);
}

.footer-grid {
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 48px;
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr 1fr;
    gap: 60px;
}

.footer-brand .logo {
    margin-bottom: 20px;
}

.footer-desc {
    color: var(--text-2);
    font-size: 14px;
    line-height: 1.7;
    max-width: 360px;
    margin-bottom: 22px;
}

.socials {
    display: flex;
    gap: 10px;
}

.socials a {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.03);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--text-1);
    font-size: 15px;
    transition: transform 0.2s ease, border-color 0.25s ease, background 0.25s ease, color 0.25s ease;
}

.socials a:hover {
    border-color: var(--red);
    color: var(--red);
    background: rgba(255, 39, 71, 0.08);
    transform: translateY(-2px);
}

.footer-col h4 {
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--text-0);
    margin-bottom: 18px;
}

.footer-col ul {
    list-style: none;
}

.footer-col li {
    margin-bottom: 10px;
}

.footer-col a {
    color: var(--text-2);
    font-size: 13px;
    transition: color 0.2s ease;
}

.footer-col a:hover {
    color: var(--red);
}

.footer-bottom {
    max-width: 1600px;
    margin: 50px auto 0;
    padding: 24px 48px 0;
    border-top: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--text-3);
    font-size: 12px;
}

.footer-small {
    letter-spacing: 1px;
}

/* ============================================================
   Player Page
============================================================ */
.player-page {
    padding-top: 84px;
    padding-bottom: 60px;
    max-width: 1600px;
    margin: 0 auto;
}

.player-grid {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 28px;
    padding: 0 48px;
}

.player-main {
    min-width: 0;
}

.player-frame {
    position: relative;
    aspect-ratio: 16 / 9;
    background: #000;
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow-deep);
    border: 1px solid var(--line);
}

.player-frame video {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.player-poster {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    transition: opacity 0.4s ease;
}

.player-controls {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20px 24px 16px;
    background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.92));
    z-index: 4;
}

.progress-row {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--text-2);
    font-size: 12px;
    font-weight: 600;
}

.progress-bar {
    flex: 1;
    height: 5px;
    background: rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    width: 38%;
    background: linear-gradient(90deg, var(--red), var(--red-hot));
    box-shadow: 0 0 14px var(--red-glow);
    border-radius: inherit;
}

.controls-row {
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 18px;
    color: var(--text-0);
}

.ctrl-btn {
    background: transparent;
    color: var(--text-0);
    border: none;
    cursor: pointer;
    font-size: 18px;
    transition: color 0.2s ease, transform 0.2s ease;
}

.ctrl-btn:hover {
    color: var(--red);
    transform: scale(1.08);
}

.ctrl-btn.play-big {
    width: 46px;
    height: 46px;
    border-radius: 999px;
    background: var(--red);
    color: #fff;
    box-shadow: 0 10px 24px -8px var(--red-glow);
}

.ctrl-btn.play-big:hover {
    color: #fff;
    transform: scale(1.06);
    background: var(--red-hot);
}

.ctrl-spacer {
    flex: 1;
}

.center-play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90px;
    height: 90px;
    border-radius: 999px;
    background: rgba(255, 39, 71, 0.92);
    color: #fff;
    border: none;
    cursor: pointer;
    font-size: 30px;
    box-shadow:
        0 20px 60px -10px var(--red-glow),
        0 0 0 14px rgba(255, 39, 71, 0.15);
    transition: transform 0.25s ease;
    z-index: 5;
}

.center-play:hover {
    transform: translate(-50%, -50%) scale(1.08);
}

/* Series info panel */
.series-info {
    margin-top: 28px;
    padding: 28px;
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
}

.series-info h1 {
    font-family: var(--font-body);
    font-size: clamp(32px, 3.5vw, 48px);
    font-weight: 800;
    letter-spacing: -0.8px;
    color: var(--text-0);
    line-height: 1.05;
    margin-bottom: 14px;
}

.series-info .info-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
}

.series-info p {
    color: var(--text-2);
    line-height: 1.7;
    font-size: 15px;
    max-width: 820px;
}

.info-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    margin-top: 22px;
    padding-top: 22px;
    border-top: 1px solid var(--line);
}

.stat-item {
    min-width: 140px;
}

.stat-label {
    color: var(--text-3);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 6px;
}

.stat-value {
    color: var(--text-0);
    font-weight: 600;
    font-size: 14px;
}

/* Episode selector */
.episodes-section {
    margin-top: 28px;
    padding: 28px;
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
}

.episodes-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    gap: 14px;
    flex-wrap: wrap;
}

.episodes-head h3 {
    font-family: var(--font-body);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.3px;
    color: var(--text-0);
}

.season-select {
    background: var(--bg-2);
    color: var(--text-0);
    border: 1px solid var(--line-strong);
    border-radius: 10px;
    padding: 10px 16px;
    font-family: var(--font-body);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    letter-spacing: 0.5px;
}

.episodes-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.episode-item {
    display: grid;
    grid-template-columns: 48px 160px 1fr auto;
    align-items: center;
    gap: 18px;
    padding: 14px;
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.02);
    cursor: pointer;
    transition: background 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
}

.episode-item:hover {
    background: rgba(255, 39, 71, 0.06);
    border-color: var(--red);
    transform: translateX(4px);
}

.episode-item.active {
    background: rgba(255, 39, 71, 0.1);
    border-color: var(--red);
}

.ep-num {
    font-family: var(--font-body);
    font-size: 22px;
    font-weight: 800;
    color: var(--text-3);
    text-align: center;
}

.episode-item.active .ep-num,
.episode-item:hover .ep-num {
    color: var(--red);
}

.ep-thumb {
    aspect-ratio: 16 / 9;
    background-size: cover;
    background-position: center;
    border-radius: 8px;
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
}

.ep-thumb::after {
    content: "\f04b";
    font-family: "Font Awesome 6 Free";
    font-weight: 900;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #fff;
    background: rgba(255, 39, 71, 0.9);
    width: 30px;
    height: 30px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    opacity: 0;
    transition: opacity 0.25s ease;
}

.episode-item:hover .ep-thumb::after,
.episode-item.active .ep-thumb::after {
    opacity: 1;
}

.ep-info h4 {
    color: var(--text-0);
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 4px;
}

.ep-info p {
    color: var(--text-2);
    font-size: 13px;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.ep-duration {
    color: var(--text-3);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.5px;
}

/* Sidebar */
.player-sidebar {
    background: var(--bg-card);
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    padding: 24px;
    align-self: flex-start;
    position: sticky;
    top: 100px;
}

.sidebar-title {
    font-family: var(--font-body);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--text-0);
    margin-bottom: 18px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.recommendations {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.rec-item {
    display: grid;
    grid-template-columns: 80px 1fr;
    gap: 12px;
    padding: 8px;
    border-radius: var(--radius-sm);
    border: 1px solid transparent;
    cursor: pointer;
    transition: background 0.25s ease, border-color 0.25s ease;
}

.rec-item:hover {
    background: rgba(255, 39, 71, 0.06);
    border-color: var(--red);
}

.rec-thumb {
    aspect-ratio: 2 / 3;
    border-radius: 8px;
    overflow: hidden;
    background-size: cover;
    background-position: center;
    border: 1px solid var(--line);
}

.rec-meta h5 {
    color: var(--text-0);
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 6px;
    line-height: 1.3;
}

.rec-tags {
    color: var(--text-3);
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
}

.rec-rating {
    color: var(--gold);
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

/* ============================================================
   Responsive
============================================================ */
@media (max-width: 1100px) {
    .player-grid {
        grid-template-columns: 1fr;
    }
    .player-sidebar {
        position: static;
    }
    .genre-grid {
        grid-template-columns: repeat(3, 1fr);
    }
    .footer-grid {
        grid-template-columns: 1fr 1fr;
        gap: 40px;
    }
}

@media (max-width: 860px) {
    .nav-inner {
        padding: 0 20px;
        gap: 16px;
    }
    .nav-links {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(7, 7, 10, 0.97);
        backdrop-filter: blur(20px);
        flex-direction: column;
        padding: 18px 24px;
        gap: 16px;
        border-bottom: 1px solid var(--line);
    }
    .nav-links.open {
        display: flex;
    }
    .nav-actions {
        gap: 8px;
        margin-left: 0;
    }
    .nav-actions .icon-btn:nth-child(2) {
        display: none;
    }
    .mobile-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }
    .hero {
        height: 86vh;
        min-height: 540px;
    }
    .hero-content,
    .row-header,
    .rail-track,
    .footer-grid,
    .footer-bottom,
    .genre-strip,
    .player-grid {
        padding-left: 20px;
        padding-right: 20px;
    }
    .hero-title {
        font-size: clamp(46px, 12vw, 72px);
    }
    .card {
        flex: 0 0 160px;
    }
    .row-title {
        font-size: 22px;
    }
    .genre-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    .episode-item {
        grid-template-columns: 36px 110px 1fr;
    }
    .ep-duration {
        grid-column: 2 / -1;
        margin-left: 124px;
    }
    .footer-bottom {
        flex-direction: column;
        gap: 8px;
        text-align: center;
    }
}

@media (max-width: 520px) {
    .footer-grid {
        grid-template-columns: 1fr;
    }
    .hero-actions {
        gap: 10px;
    }
    .btn {
        padding: 12px 20px;
        font-size: 12px;
    }
    .card {
        flex: 0 0 140px;
    }
    .row-link {
        font-size: 11px;
    }
}

/* Loading skeleton */
.skeleton {
    background: linear-gradient(90deg, var(--bg-2) 0%, var(--bg-3) 50%, var(--bg-2) 100%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

/* Entrance animations */
.fade-up {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeUp 0.7s forwards;
}

.fade-up.delay-1 { animation-delay: 0.1s; }
.fade-up.delay-2 { animation-delay: 0.2s; }
.fade-up.delay-3 { animation-delay: 0.3s; }
.fade-up.delay-4 { animation-delay: 0.4s; }
.fade-up.delay-5 { animation-delay: 0.5s; }

@keyframes fadeUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}


/* ============================================================
   Detail Modal — Netflix-style series detail
============================================================ */
.modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(8px);
    z-index: 200;
    display: none;
    overflow-y: auto;
    padding: 60px 20px;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.modal-backdrop.open {
    display: block;
    opacity: 1;
}

.modal {
    max-width: 920px;
    margin: 0 auto;
    background: #181818;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 40px 100px -10px rgba(0, 0, 0, 0.9);
    transform: scale(0.96) translateY(20px);
    transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
    border: 1px solid rgba(255, 255, 255, 0.06);
}

.modal-backdrop.open .modal {
    transform: scale(1) translateY(0);
}

.modal-hero {
    position: relative;
    aspect-ratio: 16 / 9;
    background-size: cover;
    background-position: center top;
    background-color: #000;
}

.modal-hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
        linear-gradient(180deg, transparent 40%, #181818 100%),
        linear-gradient(90deg, rgba(24, 24, 24, 0.6) 0%, transparent 50%);
}

.modal-close {
    position: absolute;
    top: 18px;
    right: 18px;
    z-index: 5;
    width: 38px;
    height: 38px;
    border-radius: 999px;
    background: rgba(24, 24, 24, 0.85);
    border: none;
    color: #fff;
    font-size: 16px;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;
}

.modal-close:hover {
    background: rgba(60, 60, 60, 0.95);
    transform: rotate(90deg);
}

.modal-hero-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 0 48px 32px;
    z-index: 3;
}

.modal-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 11px;
    background: var(--red);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 2px;
    border-radius: 4px;
    text-transform: uppercase;
    margin-bottom: 14px;
    box-shadow: 0 4px 16px -4px rgba(229, 9, 20, 0.5);
}

.modal-title {
    font-family: var(--font-body);
    font-size: clamp(36px, 5vw, 64px);
    font-weight: 900;
    letter-spacing: -1.5px;
    line-height: 1;
    color: #fff;
    text-shadow: 0 4px 30px rgba(0, 0, 0, 0.8);
    margin-bottom: 14px;
}

.modal-tagline {
    font-style: italic;
    color: #d6d6d6;
    font-size: 16px;
    font-weight: 400;
    margin-bottom: 22px;
    max-width: 600px;
    text-shadow: 0 2px 18px rgba(0, 0, 0, 0.8);
}

.modal-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    align-items: center;
}

.modal-body {
    padding: 28px 48px 40px;
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 36px;
}

.modal-meta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    align-items: center;
    color: var(--text-2);
    font-size: 14px;
    margin-bottom: 18px;
}

.modal-match {
    color: var(--green);
    font-weight: 700;
}

.modal-age {
    border: 1px solid var(--text-2);
    padding: 1px 6px;
    font-size: 12px;
    color: var(--text-1);
    border-radius: 3px;
}

.modal-desc {
    color: var(--text-1);
    line-height: 1.65;
    font-size: 15px;
    margin-bottom: 18px;
}

.modal-status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--green);
    font-size: 14px;
    font-weight: 500;
}

.modal-status i {
    color: var(--green);
}

.modal-info-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 14px;
}

.modal-info-list .info-row {
    line-height: 1.5;
}

.modal-info-list .info-label {
    color: var(--text-3);
    margin-right: 6px;
}

.modal-info-list .info-value {
    color: var(--text-1);
}

.modal-info-list .info-tag {
    color: var(--text-1);
    font-weight: 500;
}

.modal-section {
    padding: 0 48px 40px;
}

.modal-section-title {
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: var(--font-body);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.3px;
    color: var(--text-0);
    margin-bottom: 20px;
    text-transform: uppercase;
}

.modal-section-title::before {
    content: "";
    width: 4px;
    height: 22px;
    background: var(--red);
    border-radius: 2px;
}

.character-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
}

.character-card {
    background: #232323;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.04);
    transition: transform 0.25s ease, border-color 0.25s ease;
}

.character-card:hover {
    transform: translateY(-4px);
    border-color: var(--red);
}

.character-img {
    aspect-ratio: 1 / 1;
    background-size: cover;
    background-position: center top;
    background-color: #2a0a0e;
}

.character-info {
    padding: 12px 14px 14px;
}

.character-name {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #fff;
    margin-bottom: 4px;
}

.character-trait {
    color: var(--text-2);
    font-size: 12px;
    line-height: 1.45;
}

@media (max-width: 760px) {
    .modal-hero-overlay {
        padding: 0 24px 22px;
    }
    .modal-body {
        grid-template-columns: 1fr;
        padding: 22px 24px 30px;
        gap: 22px;
    }
    .modal-section {
        padding: 0 24px 30px;
    }
    .character-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    .modal-backdrop {
        padding: 20px 10px;
    }
}

/* Coming soon ribbon for cards */
.card-soon {
    position: absolute;
    bottom: 10px;
    left: 10px;
    padding: 4px 10px;
    background: rgba(229, 9, 20, 0.95);
    border-radius: 4px;
    font-size: 10px;
    font-weight: 800;
    color: #fff;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    z-index: 2;
    box-shadow: 0 4px 12px -2px rgba(229, 9, 20, 0.5);
}

/* Featured big card variant — first card stays bigger */
.card.card-featured {
    flex: 0 0 270px;
}

.card.card-featured .card-img {
    object-position: center;
}

/* ============================================================
   Search Overlay
============================================================ */
.search-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(14px);
    z-index: 220;
    display: none;
    padding: 80px 20px 40px;
    opacity: 0;
    transition: opacity 0.25s ease;
}

.search-overlay.open {
    display: block;
    opacity: 1;
}

.search-panel {
    max-width: 760px;
    margin: 0 auto;
    transform: translateY(-10px);
    transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.search-overlay.open .search-panel {
    transform: translateY(0);
}

.search-input-wrap {
    position: relative;
    display: flex;
    align-items: center;
    background: #1a1a22;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 14px;
    padding: 6px 8px 6px 56px;
    box-shadow: 0 22px 60px -20px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(229, 9, 20, 0.15);
}

.search-icon {
    position: absolute;
    left: 22px;
    color: var(--text-2);
    font-size: 17px;
}

.search-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-0);
    font-family: var(--font-body);
    font-size: 18px;
    font-weight: 500;
    padding: 16px 6px;
    letter-spacing: -0.2px;
}

.search-input::placeholder {
    color: var(--text-3);
    font-weight: 400;
}

.search-close {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.06);
    border: none;
    color: var(--text-1);
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.search-close:hover {
    background: var(--red);
    color: #fff;
    transform: rotate(90deg);
}

.search-hint {
    margin: 14px 4px 0;
    color: var(--text-3);
    font-size: 12px;
    font-weight: 500;
}

.search-hint kbd {
    background: #2a2a35;
    color: var(--text-1);
    padding: 2px 7px;
    border-radius: 5px;
    font-family: var(--font-body);
    font-size: 11px;
    font-weight: 700;
    border: 1px solid rgba(255, 255, 255, 0.08);
    margin: 0 2px;
}

.search-results {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-height: 65vh;
    overflow-y: auto;
}

.search-result {
    display: grid;
    grid-template-columns: 90px 1fr;
    gap: 16px;
    padding: 12px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.search-result:hover {
    background: rgba(229, 9, 20, 0.08);
    border-color: var(--red);
    transform: translateX(4px);
}

.search-result-thumb {
    aspect-ratio: 16 / 9;
    background-size: cover;
    background-position: center;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.08);
}

.search-result-info h4 {
    color: var(--text-0);
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 6px;
    letter-spacing: -0.2px;
}

.search-result-meta {
    color: var(--text-2);
    font-size: 12px;
    font-weight: 500;
    margin-bottom: 6px;
}

.search-result-rating {
    color: var(--gold);
    font-size: 13px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}

.search-empty {
    text-align: center;
    padding: 50px 20px;
    color: var(--text-3);
}

.search-empty i {
    font-size: 42px;
    margin-bottom: 14px;
    opacity: 0.5;
}

.search-empty p {
    font-size: 14px;
    font-weight: 500;
}

/* ============================================================
   Toast notifications
============================================================ */
.toast-container {
    position: fixed;
    bottom: 76px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 300;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    pointer-events: none;
}

.toast {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #1d1d27;
    color: var(--text-0);
    border: 1px solid rgba(255, 255, 255, 0.08);
    padding: 12px 20px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.1px;
    box-shadow: 0 18px 50px -18px rgba(0, 0, 0, 0.7);
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    max-width: 90vw;
}

.toast.show {
    opacity: 1;
    transform: translateY(0);
}

.toast i {
    font-size: 14px;
}

.toast-success {
    border-color: var(--green);
}

.toast-success i {
    color: var(--green);
}

.toast-error {
    border-color: var(--red);
}

.toast-error i {
    color: var(--red);
}

.toast-info i {
    color: var(--text-2);
}

/* ============================================================
   List badge in navbar
============================================================ */
.list-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    background: var(--red);
    color: #fff;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 800;
    margin-left: 6px;
    box-shadow: 0 0 14px rgba(229, 9, 20, 0.5);
}

/* ============================================================
   Card list button (top-right)
============================================================ */
.card-list-btn {
    position: absolute;
    top: 50px;
    right: 10px;
    width: 30px;
    height: 30px;
    border-radius: 999px;
    background: rgba(7, 7, 10, 0.78);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.14);
    color: var(--text-0);
    font-size: 11px;
    cursor: pointer;
    z-index: 3;
    transition: background 0.25s ease, border-color 0.25s ease, transform 0.2s ease, color 0.25s ease;
    opacity: 0;
}

.card:hover .card-list-btn {
    opacity: 1;
}

.card-list-btn:hover {
    background: var(--red);
    border-color: var(--red);
    transform: scale(1.1);
}

.card-list-btn.active {
    background: var(--green);
    border-color: var(--green);
    opacity: 1;
}

/* Reset card-episodes override - keep at original top-right position */
.card .card-episodes {
    top: 10px;
    bottom: auto;
    right: 10px;
}

/* ============================================================
   Episode preview cards (rail-episodes)
============================================================ */
.row-eps .rail-track {
    gap: 14px;
}

.row-sub {
    color: var(--text-2);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.2px;
    margin-left: 4px;
}

.card-episode {
    flex: 0 0 320px;
    aspect-ratio: 16 / 9;
    position: relative;
    border-radius: var(--radius);
    overflow: hidden;
    background: #16161e;
    border: 1px solid rgba(255, 255, 255, 0.06);
    cursor: pointer;
    transition: transform 0.3s ease, border-color 0.3s ease;
    text-decoration: none;
    display: block;
}

.card-episode:hover {
    transform: translateY(-4px);
    border-color: var(--red);
}

.ep-card-thumb {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background-color: #1a0a0e;
}

.ep-card-num {
    position: absolute;
    top: 12px;
    left: 12px;
    background: var(--red);
    color: #fff;
    padding: 4px 10px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    z-index: 2;
    box-shadow: 0 4px 14px -2px rgba(229, 9, 20, 0.5);
}

.ep-card-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 16px;
    background: linear-gradient(180deg, transparent 0%, rgba(7, 7, 10, 0.95) 75%);
    z-index: 2;
}

.ep-card-title {
    font-family: var(--font-body);
    font-size: 17px;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.2px;
    margin-bottom: 6px;
    text-transform: uppercase;
}

.ep-card-desc {
    color: var(--text-1);
    font-size: 12px;
    line-height: 1.5;
    margin-bottom: 8px;
    opacity: 0;
    max-height: 0;
    transition: opacity 0.3s ease, max-height 0.3s ease;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.card-episode:hover .ep-card-desc {
    opacity: 1;
    max-height: 60px;
}

.ep-card-meta {
    color: var(--text-2);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.4px;
    text-transform: uppercase;
}

.ep-card-meta i {
    margin-right: 4px;
    color: var(--red);
}

@media (max-width: 760px) {
    .card-episode {
        flex: 0 0 240px;
    }
}

/* ============================================================
   Rail empty state (My List)
============================================================ */
.rail-empty {
    margin: 0 48px;
    padding: 30px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px dashed rgba(255, 255, 255, 0.1);
    border-radius: 14px;
    color: var(--text-2);
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 14px;
}

.rail-empty i {
    font-size: 24px;
    color: var(--red);
}

/* ============================================================
   Hero content positioned left (avoid overlap with cover title)
============================================================ */
.hero-content {
    max-width: 720px;
}

.hero-overlay {
    background:
        linear-gradient(90deg, rgba(7, 7, 10, 0.98) 0%, rgba(7, 7, 10, 0.85) 30%, rgba(7, 7, 10, 0.4) 60%, rgba(7, 7, 10, 0.2) 80%),
        linear-gradient(180deg, rgba(7, 7, 10, 0.35) 0%, transparent 35%, rgba(7, 7, 10, 0.85) 100%);
}

.hero-bg {
    background-position: right center !important;
}

