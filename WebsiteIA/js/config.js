/* =========================================
   CONFIG.JS — Constantes públicas e recursos opcionais
   (Sem segredos ou credenciais privadas)
========================================= */

export const STORAGE_KEYS = Object.freeze({
    language: 'malaman_portfolio_lang',
});

export const DEFAULT_LANG = 'en';
export const SUPPORTED_LANGS = Object.freeze(['en', 'pt']);

export const CAROUSEL_CONFIG = Object.freeze({
    speedPxPerSec: 50,
    maxDeltaSec: 0.05,
});

export const BREAKPOINTS = Object.freeze({
    desktopNav: 900,
});

/**
 * Links externos oficiais validados.
 */
export const EXTERNAL_LINKS = Object.freeze({
    discord: 'https://discord.com/users/339684592829202443',
    email: 'malamancontato@gmail.com',
    twitter: 'https://x.com/MalamanOficial',
    ytjobs: 'https://ytjobs.co/talent/profile/460813',
});

/**
 * Configuração do showreel silencioso de fundo restrito ao Hero (#apresentacao).
 */
export const SHOWREEL_CONFIG = Object.freeze({
    enabled: true,
    webmSrc: 'assets/videos/showreel.webm',
    mp4Src: 'assets/videos/showreel.mp4',
    posterSrc: 'assets/images/showreel-poster.webp',
});

/**
 * Canais/clientes com autorização expressa de divulgação.
 * Permanece vazio (`[]`) enquanto não houver permissões formais; a seção fica oculta.
 */
export const AUTHORIZED_CLIENTS = Object.freeze([]);

/**
 * Ferramentas sugeridas para o cadastro de vídeos no /admin.
 */
export const SUGGESTED_TOOLS = Object.freeze([
    'Premiere Pro',
    'After Effects',
    'Photoshop',
    'Frame.io',
    'Sound Design',
    'DaVinci Resolve',
]);
