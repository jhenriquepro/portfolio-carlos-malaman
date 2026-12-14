/* =========================================
   SHOWREEL.JS — Vídeo silencioso restrito ao Hero (#apresentacao)
   - Pôster imediato + vídeo montado após primeira pintura (sem atrasar LCP)
   - Fallback seguro via erro no último <source> e networkState
   - Pausa automática fora do viewport (IntersectionObserver) e com aba oculta
   - Respeita prefers-reduced-motion, saveData e conexões lentas (2G)
========================================= */

import { SHOWREEL_CONFIG } from './config.js';

function shouldSkipAutoplayVideo() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    const slowConnection = ['slow-2g', '2g'].includes(navigator.connection?.effectiveType);
    return reducedMotion || saveData || slowConnection;
}

function mountStaticPoster(host) {
    host.replaceChildren();
    if (!SHOWREEL_CONFIG.posterSrc) return;

    const poster = document.createElement('img');
    poster.className = 'hero__showreel__poster';
    poster.src = SHOWREEL_CONFIG.posterSrc;
    poster.alt = '';
    poster.setAttribute('aria-hidden', 'true');
    poster.decoding = 'async';
    poster.fetchPriority = 'low';
    poster.addEventListener('error', () => poster.remove());
    host.appendChild(poster);
}

export function initHeroShowreel() {
    const host = document.getElementById('hero-showreel-host');
    const heroSection = document.getElementById('apresentacao');
    if (!host || !heroSection || !SHOWREEL_CONFIG.enabled) return;

    // Se movimento reduzido, economia de dados ou 2G estiverem ativos, renderiza apenas o pôster estático
    if (shouldSkipAutoplayVideo()) {
        mountStaticPoster(host);
        return;
    }

    // Mostra o pôster leve primeiro para não competir com o H1 no LCP
    mountStaticPoster(host);

    const mountVideo = () => {
        if (!document.contains(host) || shouldSkipAutoplayVideo()) return;

        const video = document.createElement('video');
        video.className = 'hero__showreel__video';
        video.muted = true;
        video.autoplay = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.setAttribute('aria-hidden', 'true');
        if (SHOWREEL_CONFIG.posterSrc) {
            video.poster = SHOWREEL_CONFIG.posterSrc;
        }

        const sources = [];
        if (SHOWREEL_CONFIG.webmSrc) {
            const sWebm = document.createElement('source');
            sWebm.src = SHOWREEL_CONFIG.webmSrc;
            sWebm.type = 'video/webm';
            video.appendChild(sWebm);
            sources.push(sWebm);
        }
        if (SHOWREEL_CONFIG.mp4Src) {
            const sMp4 = document.createElement('source');
            sMp4.src = SHOWREEL_CONFIG.mp4Src;
            sMp4.type = 'video/mp4';
            video.appendChild(sMp4);
            sources.push(sMp4);
        }

        if (!sources.length) return;

        let observer = null;
        let isInViewport = true;
        let disposed = false;

        const fallbackToPoster = () => {
            if (disposed) return;
            disposed = true;
            if (observer) observer.disconnect();
            document.removeEventListener('visibilitychange', syncPlayback);
            mountStaticPoster(host);
        };

        const syncPlayback = () => {
            if (disposed) return;
            if (document.hidden || !isInViewport) {
                video.pause();
                return;
            }
            const p = video.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    video.controls = false;
                });
            }
        };

        // Correção do bug: erros de <source> disparam no último <source>, não no <video>
        const lastSource = sources[sources.length - 1];
        lastSource.addEventListener('error', fallbackToPoster);
        video.addEventListener('error', fallbackToPoster);
        video.addEventListener('stalled', () => {
            if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
                fallbackToPoster();
            }
        });

        host.replaceChildren(video);

        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver(
                (entries) => {
                    const entry = entries[0];
                    isInViewport = Boolean(entry && entry.isIntersecting);
                    syncPlayback();
                },
                { threshold: 0.05 }
            );
            observer.observe(heroSection);
        }

        document.addEventListener('visibilitychange', syncPlayback);

        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        motionQuery.addEventListener('change', (e) => {
            if (e.matches) fallbackToPoster();
        });

        syncPlayback();
    };

    // Monta o vídeo somente após window.load para não competir com fontes/LCP em redes 4G
    const scheduleMount = () => {
        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(mountVideo, { timeout: 1000 });
        } else {
            setTimeout(mountVideo, 150);
        }
    };

    if (document.readyState === 'complete') {
        scheduleMount();
    } else {
        window.addEventListener('load', scheduleMount, { once: true });
    }
}
