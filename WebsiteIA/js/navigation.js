/* =========================================
   NAVIGATION.JS — Header, Drawer Mobile com Focus Trap e Smooth Scroll
========================================= */

import { BREAKPOINTS } from './config.js';
import { t } from './i18n.js';

const ALL_SECTION_IDS = ['#apresentacao', '#clientes', '#portfolio', '#shorts', '#contatos'];

const FOCUSABLE_SELECTOR = [
    'a[href]:not([hidden])',
    'button:not([disabled]):not([hidden])',
    '[tabindex]:not([tabindex="-1"])',
].join(', ');

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getScrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
}

function getHeaderHeight() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 64;
}

function getActiveSectionSelectors() {
    return ALL_SECTION_IDS.filter((sel) => {
        const el = document.querySelector(sel);
        return Boolean(el && !el.hidden);
    });
}

function setBackgroundRegionsInert(inertState) {
    document.querySelectorAll('main, footer').forEach((region) => {
        if (inertState) {
            region.setAttribute('aria-hidden', 'true');
            region.inert = true;
        } else {
            region.removeAttribute('aria-hidden');
            region.inert = false;
        }
    });
}

export function initNavigation() {
    const cabecalho = document.getElementById('cabecalho');
    const btnTopoMobile = document.getElementById('btn-topo-mobile');
    const headerLinks = Array.from(document.querySelectorAll('.cabecalho__menu__link'));

    const getCurrentSectionIndex = (selectors) => {
        const midpoint = window.scrollY + window.innerHeight * 0.4;
        let current = 0;
        selectors.forEach((selector, idx) => {
            const el = document.querySelector(selector);
            if (el && el.getBoundingClientRect().top + window.scrollY <= midpoint) {
                current = idx;
            }
        });
        return current;
    };

    let scrollTicking = false;
    const syncScrollState = () => {
        scrollTicking = false;

        if (cabecalho) {
            cabecalho.classList.toggle('scrollado', window.scrollY > 16);
        }

        const selectors = getActiveSectionSelectors();
        const idx = getCurrentSectionIndex(selectors);
        const activeSelector = selectors[idx] || '#apresentacao';

        headerLinks.forEach((link) => {
            const isCurrent = link.getAttribute('href') === activeSelector;
            link.classList.toggle('ativo', isCurrent);
            if (isCurrent) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };

    const onScroll = () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(syncScrollState);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    syncScrollState();

    if (btnTopoMobile) {
        btnTopoMobile.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        });
    }

    // Smooth scroll controlado para âncoras internas
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target || target.hidden) return;

            e.preventDefault();
            if (href === '#conteudo-principal') {
                target.focus({ preventScroll: false });
                return;
            }
            const y = target.getBoundingClientRect().top + window.scrollY - getHeaderHeight();
            window.scrollTo({ top: Math.max(0, y), behavior: getScrollBehavior() });
        });
    });

    // Menu mobile hambúrguer com focus trap e inert no fundo
    const hamburguer = document.getElementById('hamburguer');
    const menu = document.getElementById('menu');
    const menuOverlay = document.getElementById('menu-overlay');

    if (hamburguer && menu && menuOverlay) {
        const getDrawerFocusables = () => {
            const links = Array.from(menu.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
                (el) => !el.hidden && getComputedStyle(el).display !== 'none'
            );
            return [hamburguer, ...links];
        };

        const setMenuOpen = (open, { restoreFocus = false } = {}) => {
            hamburguer.classList.toggle('ativo', open);
            menu.classList.toggle('aberto', open);
            menuOverlay.classList.toggle('ativo', open);
            hamburguer.setAttribute('aria-expanded', String(open));
            hamburguer.setAttribute('aria-label', t(open ? 'nav.ariaCloseMenu' : 'nav.ariaOpenMenu'));
            document.body.style.overflow = open ? 'hidden' : '';
            setBackgroundRegionsInert(open);

            if (open) {
                const firstLink = menu.querySelector('.cabecalho__menu__link:not([hidden])');
                if (firstLink) firstLink.focus();
            } else if (restoreFocus) {
                hamburguer.focus();
            }
        };

        hamburguer.addEventListener('click', () => {
            const isOpen = menu.classList.contains('aberto');
            setMenuOpen(!isOpen, { restoreFocus: isOpen });
        });

        menuOverlay.addEventListener('click', () => setMenuOpen(false, { restoreFocus: true }));

        menu.querySelectorAll('.cabecalho__menu__link').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= BREAKPOINTS.desktopNav && menu.classList.contains('aberto')) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!menu.classList.contains('aberto')) return;

            if (e.key === 'Escape') {
                e.preventDefault();
                setMenuOpen(false, { restoreFocus: true });
                return;
            }

            if (e.key === 'Tab') {
                const focusables = getDrawerFocusables();
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        window.addEventListener('portfolio:languagechange', () => {
            const isOpen = menu.classList.contains('aberto');
            hamburguer.setAttribute('aria-label', t(isOpen ? 'nav.ariaCloseMenu' : 'nav.ariaOpenMenu'));
        });
    }
}

// Mantido como no-op seguro (conteúdo visível por padrão sem opacity: 0 bloqueante)
export function observeReveals() {}
export function initReveal() {}
