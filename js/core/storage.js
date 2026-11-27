/* =========================================
   CORE/STORAGE.JS — ключи localStorage,
   версии сохранений, миграции, списки глав
   ========================================= */
(function (global) {
    const SAVE_VERSION = 1;

    const SCROLL_KEYS = {
        dragon: 'scroll_dragon',
        snakes: 'scroll_snakes',
        bulls: 'scroll_bulls',
        bears: 'scroll_bears',
        raven: 'scroll_raven',
        rhino: 'scroll_rhino',
        wisdom: 'scroll_wisdom'
    };

    const SCROLL_ORDER = ['dragon', 'snakes', 'bulls', 'bears', 'raven', 'rhino', 'wisdom'];

    const SCROLL_ART = {
        dragon: 'img/scroll-dragon.jpg',
        snakes: 'img/scroll-snakes.jpg',
        bulls: 'img/scroll-bulls.jpg',
        bears: 'img/scroll-bears.jpg',
        raven: 'img/scroll-raven.jpg',
        rhino: 'img/scroll-rhino.jpg',
        wisdom: 'img/scroll-wisdom.jpg'
    };

    const SCROLL_META = {
        ru: {
            raven: 'Свиток Ворона',
            ravenInfo: 'Ложные пробои, выносы за уровни, возврат в диапазон и подтверждение.',
            rhino: 'Свиток Носорога',
            rhinoInfo: 'Стойкость, дисциплина и защита капитала перед лицом рыночных испытаний.',
            wisdom: 'Свиток Мудрости',
            wisdomInfo: 'Учит защите капитала: стоп-лосс, тейк-профит, размер позиции, риск/прибыль и дисциплина.'
        },
        en: {
            raven: 'Raven Scroll',
            ravenInfo: 'False breakouts, sweeps beyond levels, returns into ranges and confirmation.',
            rhino: 'Rhino Scroll',
            rhinoInfo: 'Resilience, discipline and capital protection through market trials.',
            wisdom: 'Scroll of Wisdom',
            wisdomInfo: 'Teaches capital protection: stop-loss, take-profit, position sizing, risk/reward and discipline.'
        }
    };

    const CHAPTERS = [
        { key: 'dragon', url: 'chapter1.html', flag: null, scroll: 'dragon' },
        { key: 'snake', url: 'chapter2.html', flag: 'need_cutscene_arrival', scroll: 'snakes' },
        { key: 'bull', url: 'chapter3.html', flag: 'need_cutscene_bull', scroll: 'bulls' },
        { key: 'bear', url: 'chapter4.html', flag: 'need_cutscene_bear', scroll: 'bears' },
        { key: 'raven', url: 'chapter5.html', flag: 'need_cutscene_raven', scroll: 'raven' },
        { key: 'rhino', url: 'chapter6.html', flag: 'need_cutscene_rhino', scroll: 'rhino' },
        { key: 'shadow', url: 'chapter7.html', flag: 'need_cutscene_shadow', scroll: 'wisdom' }
    ];

    const RESET_KEYS = [
        'playerGender', 'prologueDone', 'currentChapter',
        ...Object.values(SCROLL_KEYS),
        'scroll_shadow', 'scroll_shield',
        'codex_unlocked', 'map_received', 'show_cert_pending',
        ...CHAPTERS.map(c => c.flag).filter(Boolean)
    ];

    function get(key, fallback = null) {
        try {
            const v = localStorage.getItem(key);
            return v === null ? fallback : v;
        } catch (_) { return fallback; }
    }

    function set(key, value) {
        try { localStorage.setItem(key, String(value)); } catch (_) { }
    }

    function remove(key) {
        try { localStorage.removeItem(key); } catch (_) { }
    }

    function isUnlocked(scrollKey) {
        return get(SCROLL_KEYS[scrollKey]) === 'true';
    }

    function markUnlocked(scrollKey) {
        if (SCROLL_KEYS[scrollKey]) set(SCROLL_KEYS[scrollKey], 'true');
    }

    function checkSaveVersion() {
        try {
            const raw = localStorage.getItem('save_version');
            if (raw === null) {
                localStorage.setItem('save_version', String(SAVE_VERSION));
                return;
            }
            const parsed = Number(raw);
            if (!Number.isFinite(parsed) || parsed < SAVE_VERSION) {
                localStorage.removeItem('scroll_shield');
                localStorage.setItem('save_version', String(SAVE_VERSION));
                console.log('Сохранения мигрированы до версии ' + SAVE_VERSION);
            }
        } catch (_) { }
    }

    function resetAll() {
        try {
            RESET_KEYS.forEach(k => localStorage.removeItem(k));
            Object.keys(localStorage).forEach(k => {
                if (k.indexOf('saga_intro_seen_') === 0) localStorage.removeItem(k);
            });
        } catch (_) { }
    }

    global.Storage = {
        SAVE_VERSION,
        SCROLL_KEYS, SCROLL_ORDER, SCROLL_ART, SCROLL_META, CHAPTERS, RESET_KEYS,
        get, set, remove,
        isUnlocked, markUnlocked,
        checkSaveVersion, resetAll
    };
})(window);