/* =========================================
   CUTSCENE.JS — универсальный движок кат-сцен
   ========================================= */
let currentCutscene = null;
let currentCutsceneKey = null;
let cutsceneIndex = 0;
let cutsceneOnEnd = null;
let isCutsceneTransitioning = false;
const preloadedCutsceneUrls = new Set();

function getCutsceneLang() {
    if (typeof I18n !== 'undefined' && typeof I18n.getLang === 'function') {
        return I18n.getLang();
    }
    if (typeof currentLang !== 'undefined' && (currentLang === 'ru' || currentLang === 'en')) {
        return currentLang;
    }
    const stored = localStorage.getItem('gameLang');
    return stored === 'en' ? 'en' : 'ru';
}

function localizeSvgSrc(rawSrc, lang) {
    if (!rawSrc || typeof rawSrc !== 'string') return rawSrc;
    const clean = rawSrc.split('?')[0].split('#')[0];
    if (!/\.svg$/i.test(clean)) return rawSrc;
    if (/-(?:ru|en)\.svg$/i.test(clean)) return rawSrc;
    const suffixLang = (lang === 'en' || lang === 'ru') ? lang : getCutsceneLang();
    return clean.replace(/\.svg$/i, `-${suffixLang}.svg`);
}

function preloadImageUrl(url) {
    if (!url || typeof url !== 'string') return;
    const trimmed = url.trim();
    if (!trimmed || preloadedCutsceneUrls.has(trimmed)) return;
    preloadedCutsceneUrls.add(trimmed);
    const preImg = new Image();
    preImg.decoding = 'async';
    preImg.src = trimmed;
}

function preloadSlideAssets(slide) {
    if (!slide || typeof slide !== 'object') return;
    const lang = getCutsceneLang();
    if (slide.img) {
        const mainSrc = localizeSvgSrc(String(slide.img).trim(), lang);
        preloadImageUrl(mainSrc);
        if (mainSrc !== String(slide.img).trim()) preloadImageUrl(slide.img);
    }
    if (slide.fallbackImg) {
        preloadImageUrl(slide.fallbackImg);
    }
    if (slide.portrait) {
        preloadImageUrl(slide.portrait);
    }
    if (slide.heroPortrait) {
        preloadImageUrl(slide.heroPortrait);
    }
}

function preloadUpcomingSlides(slides, startIdx) {
    if (!Array.isArray(slides)) return;
    for (let i = startIdx; i < Math.min(slides.length, startIdx + 2); i++) {
        preloadSlideAssets(slides[i]);
    }
}

function clearAssetEl(imgEl, containerEl) {
    if (!imgEl) return;
    imgEl.onerror = null;
    imgEl.onload = null;
    imgEl.removeAttribute('src');
    imgEl.classList.add('is-empty-media');
    imgEl.style.display = 'none';
    imgEl.style.visibility = 'hidden';
    if (containerEl) {
        containerEl.classList.add('is-empty-media');
        containerEl.classList.remove('is-loading-media');
    }
}

function setAssetSrc(imgEl, rawSrc, fallbackSrc, containerEl) {
    if (!imgEl) return;
    imgEl.onerror = null;
    imgEl.onload = null;

    const trimmed = (typeof rawSrc === 'string') ? rawSrc.trim() : '';
    if (!trimmed) {
        clearAssetEl(imgEl, containerEl);
        return;
    }

    const localizedSrc = localizeSvgSrc(trimmed, getCutsceneLang());
    const chainFallback = (fallbackSrc && fallbackSrc !== trimmed) ? fallbackSrc : null;

    // Если картинка уже загружена в кэше, показываем сразу без мигания
    const preloader = new Image();
    const applyLoadedSrc = (finalSrc) => {
        imgEl.classList.remove('is-empty-media');
        imgEl.style.display = 'block';
        imgEl.style.visibility = 'visible';
        if (containerEl) {
            containerEl.classList.remove('is-empty-media');
            containerEl.classList.remove('is-loading-media');
        }
        imgEl.onerror = function () {
            imgEl.onerror = null;
            if (chainFallback && imgEl.getAttribute('src') !== chainFallback) {
                imgEl.src = chainFallback;
            } else {
                clearAssetEl(imgEl, containerEl);
            }
        };
        if (imgEl.getAttribute('src') !== finalSrc) {
            imgEl.src = finalSrc;
        }
    };

    if (preloadedCutsceneUrls.has(localizedSrc)) {
        applyLoadedSrc(localizedSrc);
        return;
    }

    if (containerEl) {
        containerEl.classList.remove('is-empty-media');
        containerEl.classList.add('is-loading-media');
    }
    imgEl.style.visibility = 'hidden';

    preloader.onload = function () {
        preloadedCutsceneUrls.add(localizedSrc);
        applyLoadedSrc(localizedSrc);
    };

    preloader.onerror = function () {
        if (localizedSrc !== trimmed) {
            const rawLoader = new Image();
            rawLoader.onload = function () {
                preloadedCutsceneUrls.add(trimmed);
                applyLoadedSrc(trimmed);
            };
            rawLoader.onerror = function () {
                if (chainFallback) {
                    const fbLoader = new Image();
                    fbLoader.onload = function () {
                        preloadedCutsceneUrls.add(chainFallback);
                        applyLoadedSrc(chainFallback);
                    };
                    fbLoader.onerror = function () {
                        clearAssetEl(imgEl, containerEl);
                    };
                    fbLoader.src = chainFallback;
                } else {
                    clearAssetEl(imgEl, containerEl);
                }
            };
            rawLoader.src = trimmed;
        } else if (chainFallback) {
            const fbLoader = new Image();
            fbLoader.onload = function () {
                preloadedCutsceneUrls.add(chainFallback);
                applyLoadedSrc(chainFallback);
            };
            fbLoader.onerror = function () {
                clearAssetEl(imgEl, containerEl);
            };
            fbLoader.src = chainFallback;
        } else {
            clearAssetEl(imgEl, containerEl);
        }
    };

    preloader.src = localizedSrc;
}

function getHeroStageCardSrc(slide) {
    const gender = (typeof playerData !== 'undefined' && playerData.gender)
        ? playerData.gender
        : (localStorage.getItem('playerGender') || 'male');
    const isVictoryCutscene = currentCutsceneKey === 'shadow_victory'
        || Boolean(typeof document !== 'undefined' && document.body && (document.body.classList.contains('bg-win-ren') || document.body.classList.contains('bg-win-yuki')));

    if (isVictoryCutscene) {
        return gender === 'female' ? 'img/yuki-stage8.jpg' : 'img/ren-stage8.jpg';
    }

    if (slide && slide.heroPortrait) {
        return slide.heroPortrait;
    }

    const base = gender === 'female' ? 'img/yuki-stage1.jpg' : 'img/ren-stage1.jpg';
    if (typeof CHAPTER_CONFIG !== 'undefined' && CHAPTER_CONFIG.heroImg) {
        return gender === 'female'
            ? (CHAPTER_CONFIG.heroImg.female || base)
            : (CHAPTER_CONFIG.heroImg.male || base);
    }
    return base;
}

function isHeroSpeakerName(speaker) {
    if (!speaker) return false;
    return /^(?:Игрок|Player|Рен|Юки|Ren|Yuki)$/i.test(String(speaker).trim());
}

function shouldSwapDialogSides(slide) {
    if (slide && typeof slide.swapSides === 'boolean') return slide.swapSides;
    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : null;
    const isShadowChapter = cfg && (cfg.chapterNum === 7 || cfg.scrollKey === 'scroll_shadow');
    const isWinState = currentCutsceneKey === 'shadow_victory'
        || (typeof lives !== 'undefined' && lives > 0 && typeof currentRoundIndex !== 'undefined' && typeof getT === 'function' && getT().questions && currentRoundIndex >= getT().questions.length)
        || (typeof document !== 'undefined' && document.body && (document.body.classList.contains('bg-win-ren') || document.body.classList.contains('bg-win-yuki')));
    return Boolean(isShadowChapter && !isWinState);
}

function renderDialogSlots(slide) {
    const leftSlot = document.getElementById('cutscene-slot-left');
    const rightSlot = document.getElementById('cutscene-slot-right');
    const leftImg = document.getElementById('cutscene-portrait-left');
    const rightImg = document.getElementById('cutscene-portrait');

    const speaker = (slide && slide.speaker) ? String(slide.speaker).trim() : '';
    const isHeroSpeaking = isHeroSpeakerName(speaker);
    const isMasterOrGuestSpeaking = Boolean(speaker && !isHeroSpeaking);
    const rawPortrait = slide && slide.portrait ? String(slide.portrait).trim() : '';

    let heroSrc = '';
    let guestSrc = '';

    if (isHeroSpeaking) {
        if (currentCutsceneKey === 'shadow_victory') {
            heroSrc = getHeroStageCardSrc(slide);
        } else if (rawPortrait && !/master-|demon-shadow/i.test(rawPortrait) && !/stage6\.jpg$/i.test(rawPortrait)) {
            heroSrc = rawPortrait;
        } else if (slide && slide.heroPortrait) {
            heroSrc = slide.heroPortrait;
        } else {
            heroSrc = getHeroStageCardSrc(slide);
        }
    } else if (isMasterOrGuestSpeaking) {
        guestSrc = rawPortrait;
    }

    const swapped = shouldSwapDialogSides(slide);
    const firstCard = swapped ? guestSrc : heroSrc;
    const secondCard = swapped ? heroSrc : guestSrc;

    const applyCardToSlot = (slotEl, imgEl, rawSrc, fallbackSrc) => {
        if (!slotEl || !imgEl) return;
        if (rawSrc) {
            setAssetSrc(imgEl, rawSrc, fallbackSrc, slotEl);
            slotEl.style.visibility = 'visible';
            slotEl.style.opacity = '1';
            slotEl.classList.remove('is-empty');
        } else {
            clearAssetEl(imgEl, slotEl);
            slotEl.style.visibility = 'hidden';
            slotEl.style.opacity = '0';
            slotEl.classList.remove('is-speaking');
            slotEl.classList.add('is-empty');
        }
    };

    applyCardToSlot(leftSlot, leftImg, firstCard, firstCard ? 'img/ren-stage1.jpg' : null);
    applyCardToSlot(rightSlot, rightImg, secondCard, secondCard ? 'img/ren-stage1.jpg' : null);

    if (leftSlot) {
        leftSlot.classList.toggle('is-speaking', Boolean(firstCard) && (swapped ? isMasterOrGuestSpeaking : isHeroSpeaking));
    }
    if (rightSlot) {
        rightSlot.classList.toggle('is-speaking', Boolean(secondCard) && (swapped ? isHeroSpeaking : isMasterOrGuestSpeaking));
    }
}

function playCutscene(slidesKey, onEnd) {
    const lang = getCutsceneLang();
    const slides = (typeof STORY !== 'undefined' && STORY[lang]) ? STORY[lang][slidesKey] : null;

    if (!slides || slides.length === 0) {
        if (typeof onEnd === 'function') onEnd();
        return;
    }
    const modal = document.getElementById('cutscene-modal');
    if (!modal) {
        if (typeof onEnd === 'function') onEnd();
        return;
    }
    window.__CHAPTER_INTRO_STARTED__ = true;
    currentCutscene = slides;
    currentCutsceneKey = slidesKey;
    cutsceneIndex = 0;
    cutsceneOnEnd = onEnd;
    isCutsceneTransitioning = false;
    preloadUpcomingSlides(slides, 0);
    showCutsceneSlide();
}

function showCutsceneSlide() {
    if (!currentCutscene) return;
    const slide = currentCutscene[cutsceneIndex];
    if (!slide) return;

    preloadUpcomingSlides(currentCutscene, cutsceneIndex + 1);

    const lang = getCutsceneLang();
    const modal = document.getElementById('cutscene-modal');
    const stage = modal ? modal.querySelector('.cutscene-stage') : null;
    const img = document.getElementById('cutscene-img');
    const text = document.getElementById('cutscene-text');
    const speaker = document.getElementById('cutscene-speaker');
    const counter = document.getElementById('cutscene-counter');
    const btn = document.getElementById('cutscene-next-btn');

    setAssetSrc(img, slide.img || '', slide.fallbackImg || null, stage);
    renderDialogSlots(slide);

    if (speaker) {
        if (slide.speaker) {
            speaker.innerText = slide.speaker;
            speaker.className = 'cutscene-speaker ' + speakerClass(slide.speaker);
            speaker.style.display = 'block';
        } else {
            speaker.style.display = 'none';
            speaker.innerText = '';
        }
    }

    if (text) {
        text.innerHTML = (typeof decorateSagaText === 'function') ? decorateSagaText(slide.text || '') : (slide.text || '');
    }

    if (counter) {
        counter.innerText = `${cutsceneIndex + 1} / ${currentCutscene.length}`;
    }

    if (btn) {
        const isLast = cutsceneIndex === currentCutscene.length - 1;
        btn.innerText = isLast ? (lang === 'en' ? 'Continue' : 'Продолжить') : (lang === 'en' ? 'Next' : 'Далее');
        requestAnimationFrame(() => {
            btn.disabled = false;
            isCutsceneTransitioning = false;
        });
    }

    if (modal) {
        modal.classList.add('active');
        const box = modal.querySelector('.cutscene-box');
        if (box) box.scrollTop = 0;
    }
}

function nextCutsceneSlide() {
    if (isCutsceneTransitioning) return;
    if (!currentCutscene) return;
    isCutsceneTransitioning = true;
    const btn = document.getElementById('cutscene-next-btn');
    if (btn) btn.disabled = true;
    cutsceneIndex++;
    if (cutsceneIndex >= currentCutscene.length) {
        closeCutscene();
        const callback = cutsceneOnEnd;
        cutsceneOnEnd = null;
        currentCutscene = null;
        currentCutsceneKey = null;
        cutsceneIndex = 0;
        isCutsceneTransitioning = false;
        if (typeof callback === 'function') callback();
    } else {
        showCutsceneSlide();
    }
}

function closeCutscene() {
    const modal = document.getElementById('cutscene-modal');
    if (modal) modal.classList.remove('active');
    const btn = document.getElementById('cutscene-next-btn');
    if (btn) btn.disabled = false;
    isCutsceneTransitioning = false;
}

/** Повторно открыть вводный диалог текущей главы. */
function replayDialog() {
    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : null;
    if (!cfg) return;
    const key = cfg.cutsceneArrival || cfg.cutsceneBeforeLesson || (cfg.chapterNum === 1 ? 'dragon_arrival' : null);
    if (!key) return;
    playCutscene(key, null);
}

function speakerClass(name) {
    if (!name) return '';
    if (/Юки|Yuki/.test(name)) return 'speaker-yuki';
    if (/Рен|Ren/.test(name)) return 'speaker-ren';
    if (/Хаос|Тени|Shadow|Chaos/.test(name)) return 'speaker-shadow';
    if (/Кенджи|Kenji/.test(name)) return 'speaker-dragon';
    if (/Сайто|Saito/.test(name)) return 'speaker-snake';
    if (/Тору|Toru/.test(name)) return 'speaker-bull';
    if (/Рю|Ryu/.test(name)) return 'speaker-bear';
    if (/Куро|Kuro/.test(name)) return 'speaker-raven';
    if (/Хаку|Haku/.test(name)) return 'speaker-rhino';
    return '';
}

function skipCutscene() {
    if (!currentCutscene) return;

    // Останавливаем текущую кат-сцену
    closeCutscene();

    // Забираем callback и очищаем состояние
    const callback = cutsceneOnEnd;
    cutsceneOnEnd = null;
    currentCutscene = null;
    currentCutsceneKey = null;
    cutsceneIndex = 0;
    isCutsceneTransitioning = false;

    // Вызываем то, что должно было произойти после окончания диалога
    if (typeof callback === 'function') {
        callback();
    }
}

document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    const modal = document.getElementById('cutscene-modal');
    if (modal && modal.classList.contains('active') && currentCutscene) {
        skipCutscene();
    }
});

/* Автозапуск вводной кат-сцены главы при первом заходе; при повторном — остаёмся на экране выбора */
(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.__CHAPTER_AUTO_INTRO_INSTALLED__) return;
    window.__CHAPTER_AUTO_INTRO_INSTALLED__ = true;

    function getIntroSceneKey() {
        var cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : null;
        if (cfg) {
            return cfg.cutsceneArrival || cfg.cutsceneBeforeLesson || (cfg.chapterNum === 1 ? 'dragon_arrival' : null);
        }
        var m = (window.location.pathname || '').match(/chapter(\d+)\.html/i);
        var map = {
            '1': 'dragon_arrival',
            '2': 'snake_arrival',
            '3': 'bull_arrival',
            '4': 'bear_arrival',
            '5': 'raven_arrival',
            '6': 'rhino_arrival',
            '7': 'shadow_arrival'
        };
        return m ? (map[m[1]] || null) : null;
    }

    function getSeenStorageKey(sceneKey) {
        var gender = localStorage.getItem('playerGender') || 'male';
        var ch = (typeof CHAPTER_CONFIG !== 'undefined' && CHAPTER_CONFIG.chapterNum)
            ? CHAPTER_CONFIG.chapterNum
            : ((window.location.pathname.match(/chapter(\d+)/i) || [])[1] || '0');
        return 'saga_intro_seen_ch' + ch + '_' + (sceneKey || 'default') + '_' + gender;
    }

    document.addEventListener('DOMContentLoaded', function () {
        if (window.__CHAPTER_INTRO_STARTED__) return;
        var sceneKey = getIntroSceneKey();
        if (!sceneKey || typeof playCutscene !== 'function') return;

        var seenKey = getSeenStorageKey(sceneKey);
        var alreadySeen = localStorage.getItem(seenKey) === '1';

        if (!alreadySeen) {
            localStorage.setItem(seenKey, '1');
            setTimeout(function () {
                if (window.__CHAPTER_INTRO_STARTED__) return;
                playCutscene(sceneKey);
            }, 120);
        }
    });
})();
