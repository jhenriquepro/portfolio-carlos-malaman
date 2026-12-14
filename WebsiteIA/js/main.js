/* =========================================
   MAIN.JS — Ponto de entrada do site público (ES Module)
========================================= */

import { initClientsSection } from './clients.js';
import { EXTERNAL_LINKS } from './config.js';
import { initI18n } from './i18n.js';
import { initNavigation, initReveal } from './navigation.js';
import { initPlayerModal } from './player.js';
import { initPortfolio, renderPortfolioError } from './portfolio.js';
import { initShortsCarousel, renderShortsError } from './shorts.js';
import { initHeroShowreel } from './showreel.js';
import { isSafeHttpsUrl } from './video-utils.js';
import { INITIAL_VIDEOS } from './videos.data.js';
import { subscribePublishedVideos } from './videos.repository.js';

let unsubscribeVideos = null;
let hasRenderedVideos = false;

function configureExternalLinks() {
    const ytjobsLinks = [
        document.getElementById('cta-ytjobs'),
        document.getElementById('cta-contact-ytjobs'),
    ].filter(Boolean);

    const hasYtjobs = isSafeHttpsUrl(EXTERNAL_LINKS.ytjobs);
    ytjobsLinks.forEach((link) => {
        if (hasYtjobs) {
            link.href = EXTERNAL_LINKS.ytjobs;
            link.hidden = false;
        } else {
            link.hidden = true;
        }
    });

    const discordLinks = [
        document.getElementById('cta-hero-contact'),
        document.getElementById('cta-contact-discord'),
    ].filter(Boolean);

    if (isSafeHttpsUrl(EXTERNAL_LINKS.discord)) {
        discordLinks.forEach((link) => {
            link.href = EXTERNAL_LINKS.discord;
        });
    }
}

async function connectVideosStream() {
    if (typeof unsubscribeVideos === 'function') {
        unsubscribeVideos();
        unsubscribeVideos = null;
    }

    // Renderiza catálogo inicial imediatamente para evitar skeletons vazios e atrasos em redes móveis
    if (!hasRenderedVideos && Array.isArray(INITIAL_VIDEOS) && INITIAL_VIDEOS.length > 0) {
        initPortfolio(INITIAL_VIDEOS);
        initShortsCarousel(INITIAL_VIDEOS);
        hasRenderedVideos = true;
    }

    unsubscribeVideos = await subscribePublishedVideos({
        onData: ({ videos }) => {
            initPortfolio(videos);
            initShortsCarousel(videos);
            hasRenderedVideos = true;
        },
        onError: () => {
            if (!hasRenderedVideos) {
                renderPortfolioError(() => connectVideosStream());
                renderShortsError(() => connectVideosStream());
            }
        },
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initI18n();
    configureExternalLinks();
    initHeroShowreel();
    initClientsSection();
    initPlayerModal();
    initNavigation();
    initReveal();
    connectVideosStream();
});

window.addEventListener('beforeunload', () => {
    if (typeof unsubscribeVideos === 'function') {
        unsubscribeVideos();
        unsubscribeVideos = null;
    }
});
