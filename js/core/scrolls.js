/* =========================================
   CORE/SCROLLS.JS — карточки свитков,
   UI модалки свитков, инфо-модалка
   ========================================= */
(function (global) {
    const LOCKED_SCROLL_IMG = 'img/scroll-locked.jpg';
    const { $ } = global.UI;
    const S = global.Storage;

    function getT() {
        if (typeof CHAPTER_DATA === 'undefined' || !CHAPTER_DATA) return null;
        return CHAPTER_DATA[global.I18n.getLang()] || CHAPTER_DATA.ru || null;
    }

    function applyScrollCardVisual(scrollItemEl, statusEl, isUnlocked, scrollKey = '') {
        if (!scrollItemEl || !statusEl) return;
        if (scrollKey) scrollItemEl.dataset.scroll = scrollKey;
        const imgEl = scrollItemEl.querySelector('.scroll-img');
        if (imgEl) {
            if (!imgEl.dataset.unlockedSrc && imgEl.getAttribute('src')) {
                imgEl.dataset.unlockedSrc = imgEl.getAttribute('src');
            }
            const unlockedSrc = imgEl.dataset.unlockedSrc;
            imgEl.onerror = () => {
                imgEl.onerror = null;
                if (unlockedSrc) imgEl.src = unlockedSrc;
            };
            if (isUnlocked) {
                if (unlockedSrc && imgEl.getAttribute('src') !== unlockedSrc) {
                    imgEl.src = unlockedSrc;
                }
            } else if (imgEl.getAttribute('src') !== LOCKED_SCROLL_IMG) {
                imgEl.src = LOCKED_SCROLL_IMG;
            }
        }
        const lang = global.I18n.getLang();
        if (isUnlocked) {
            scrollItemEl.classList.add('unlocked');
            statusEl.innerText = lang === 'ru' ? 'Изучен!' : 'Learned!';
        } else {
            scrollItemEl.classList.remove('unlocked');
            statusEl.innerText = lang === 'ru' ? 'Не найден' : 'Not found';
        }
    }

    function updateScrollsUI() {
        S.SCROLL_ORDER.forEach((key, i) => {
            const el = $('scroll-status-' + (i + 1));
            if (!el || !el.parentElement) return;
            applyScrollCardVisual(el.parentElement, el, S.isUnlocked(key), key);
        });
    }

    function getScrollArtSrcByKey(key) {
        const idx = S.SCROLL_ORDER.indexOf(key);
        if (idx !== -1) {
            const statusEl = $('scroll-status-' + (idx + 1));
            const cardImg = statusEl?.parentElement?.querySelector('.scroll-img');
            if (cardImg?.dataset.unlockedSrc) return cardImg.dataset.unlockedSrc;
            if (cardImg?.getAttribute('src') && cardImg.getAttribute('src') !== LOCKED_SCROLL_IMG) {
                return cardImg.getAttribute('src');
            }
        }
        return S.SCROLL_ART[key] || '';
    }

    function openScrollInfo(key, opts = {}) {
        const { showLockedAlert = false } = opts;
        const lang = global.I18n.getLang();
        const t = getT();
        const isUnlocked = S.isUnlocked(key);

        if (!isUnlocked && showLockedAlert) {
            if (typeof window.showAlert === 'function') {
                window.showAlert(t?.scrollLocked || (lang === 'en' ? 'Scroll not found yet.' : 'Свиток ещё не найден.'));
            }
            return;
        }

        const icon = $('info-icon');
        const titleEl = $('info-title');
        const textEl = $('info-text');
        const modal = $('scroll-info-modal');
        if (!modal) return;

        const meta = S.SCROLL_META[lang] || S.SCROLL_META.ru;
        const fallbackTitle = (key === 'raven' || key === 'rhino' || key === 'wisdom') ? meta[key] : '';
        const fallbackInfo = key === 'raven' ? meta.ravenInfo
            : key === 'rhino' ? meta.rhinoInfo
                : key === 'wisdom' ? meta.wisdomInfo : '';

        let artImg = modal.querySelector('#info-scroll-img');
        if (!artImg && icon && icon.parentElement) {
            artImg = document.createElement('img');
            artImg.id = 'info-scroll-img';
            artImg.className = 'scroll-info-img';
            artImg.alt = '';
            icon.insertAdjacentElement('afterend', artImg);
        }

        if (!isUnlocked) {
            delete modal.dataset.scrollGlow;
            if (artImg) { artImg.style.display = 'none'; artImg.removeAttribute('src'); }
            if (icon) { icon.style.display = ''; icon.innerText = '🔒'; }
            if (titleEl) titleEl.innerText = (t?.scrollTitles?.[key]) || fallbackTitle;
            if (textEl) textEl.innerText = t?.scrollLocked || '';
        } else {
            modal.dataset.scrollGlow = key;
            if (titleEl) titleEl.innerText = (t?.scrollTitles?.[key]) || fallbackTitle;
            if (textEl) textEl.innerText = (t?.infoTexts?.[key]) || fallbackInfo;
            const src = getScrollArtSrcByKey(key);
            if (src && artImg) {
                artImg.alt = titleEl ? titleEl.innerText : '';
                artImg.onerror = () => {
                    artImg.style.display = 'none';
                    if (icon) { icon.style.display = ''; icon.innerText = '📜'; }
                };
                artImg.onload = () => {
                    artImg.style.display = 'block';
                    if (icon) icon.style.display = 'none';
                };
                artImg.src = src;
                artImg.style.display = 'block';
                if (icon) icon.style.display = 'none';
            } else if (icon) {
                icon.style.display = '';
                icon.innerText = '📜';
            }
        }
        modal.classList.add('active');
    }

    function closeScrollInfo() {
        const modal = $('scroll-info-modal');
        if (modal) {
            delete modal.dataset.scrollGlow;
            modal.classList.remove('active');
        }
    }

    global.Scrolls = {
        LOCKED_SCROLL_IMG,
        applyScrollCardVisual,
        updateScrollsUI,
        getScrollArtSrcByKey,
        openScrollInfo,
        closeScrollInfo
    };

    // Глобальные алиасы для HTML onclick (главы используют базовый вариант — с замком)
    global.openScrollInfo = openScrollInfo;
    global.closeScrollInfo = closeScrollInfo;
})(window);