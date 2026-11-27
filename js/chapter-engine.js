/* =========================================
   CHAPTER-ENGINE.JS — движок глав
   Зависимости: core/*.js, cutscene.js, story.js
   ========================================= */

const { $, showScreen, setBodyBg, setImgSafe, shuffleArray, initChartZoomToggle } = UI;
const S = Storage;

let playerData = {
    gender: localStorage.getItem('playerGender') || 'male',
    name: null
};

let lessonIndex = 0;
let currentRoundIndex = 0;
let testSequence = [];
let lives = 3;
let currentQuestion = null;

function getT() {
    if (typeof CHAPTER_DATA === 'undefined' || !CHAPTER_DATA) return null;
    return CHAPTER_DATA[I18n.getLang()] || CHAPTER_DATA.ru || null;
}

function playStory(key, onEnd) {
    if (key && typeof playCutscene === 'function'
        && typeof STORY !== 'undefined'
        && STORY[I18n.getLang()]
        && STORY[I18n.getLang()][key]) {
        playCutscene(key, onEnd);
    } else if (typeof onEnd === 'function') {
        onEnd();
    }
}

function applyLanguage() {
    I18n.applyHeadLanguage(
        null, null,
        getT()?.title
    );
    const t = getT();
    if (!t) return;

    const dec = (typeof decorateSagaText === 'function') ? decorateSagaText : (s => s);

    if ($('chapter-title')) $('chapter-title').innerHTML = dec(t.title);
    if ($('chapter-text')) $('chapter-text').innerHTML = dec(t.intro);
    if ($('btn-start-lesson')) $('btn-start-lesson').innerText = t.startBtn;
    if ($('test-title')) $('test-title').innerText = t.testTitle;
    if ($('test-desc')) $('test-desc').innerText = t.testDesc;
    if ($('practice-title')) $('practice-title').innerText = t.practiceTitle;
    if ($('scroll-modal-title')) $('scroll-modal-title').innerText = t.modalScrollsTitle;

    S.SCROLL_ORDER.forEach((key, i) => {
        const el = $('scroll-title-' + (i + 1));
        if (!el) return;
        const title = (t.scrollTitles && t.scrollTitles[key])
            || (S.SCROLL_META[I18n.getLang()] && S.SCROLL_META[I18n.getLang()][key]);
        if (title) el.innerText = title;
    });

    if ($('btn-lesson-prev')) $('btn-lesson-prev').innerText = t.btnBack || (I18n.getLang() === 'en' ? 'Back' : 'Назад');
    if ($('btn-lesson-next')) $('btn-lesson-next').innerText = I18n.getLang() === 'en' ? 'Next' : 'Далее';
    if ($('btn-go-practice') && t.goPracticeBtn) $('btn-go-practice').innerText = t.goPracticeBtn;
    if ($('btn-go-test') && t.goTestBtn) $('btn-go-test').innerText = t.goTestBtn;
    if ($('btn-replay-dialog')) $('btn-replay-dialog').innerText = I18n.getLang() === 'en' ? '💬 Dialogue' : '💬 Диалог';
    if ($('btn-scrolls-map')) $('btn-scrolls-map').innerText = t.btnOpenMap;
    if ($('btn-scroll-info-back')) $('btn-scroll-info-back').innerText = t.btnBack;

    updateTestHeader();
    showLessonSlide(lessonIndex);
    renderPractice();
}

function startLesson() {
    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : {};
    playStory(cfg.cutsceneBeforeLesson, () => {
        showScreen('screen-lesson');
        showLessonSlide(0);
    });
}

function showLessonSlide(i) {
    const t = getT();
    const lessons = t && t.lessons;
    if (!lessons || !lessons.length) return;
    lessonIndex = Math.max(0, Math.min(i, lessons.length - 1));
    const screen = $('screen-lesson');
    if (screen) screen.scrollTop = 0;
    const l = lessons[lessonIndex];
    const dec = (typeof decorateSagaText === 'function') ? decorateSagaText : (s => s);
    if ($('lesson-title')) $('lesson-title').innerText = l.title || '';
    if ($('lesson-text')) $('lesson-text').innerHTML = dec(l.text || '');
    setImgSafe($('lesson-img'), l.img || '');
    if ($('lesson-progress')) $('lesson-progress').innerText = `${lessonIndex + 1} / ${lessons.length}`;
    const prevBtn = $('btn-lesson-prev');
    if (prevBtn) prevBtn.disabled = lessonIndex === 0;
    const nextBtn = $('btn-lesson-next');
    const goBtn = $('btn-go-practice');
    const isLast = lessonIndex === lessons.length - 1;
    if (nextBtn) nextBtn.classList.toggle('hidden', isLast);
    if (goBtn) {
        if (t.goPracticeBtn) goBtn.innerText = t.goPracticeBtn;
        goBtn.classList.toggle('hidden', !isLast);
    }
}

function lessonPrev() { showLessonSlide(lessonIndex - 1); }
function lessonNext() { showLessonSlide(lessonIndex + 1); }

function goToPractice() { showScreen('screen-practice'); renderPractice(); }

function renderPractice() {
    const t = getT();
    const p = t && t.practice;
    if (!p) return;
    if ($('practice-question')) $('practice-question').innerText = p.q || '';
    setImgSafe($('practice-img'), p.img || '');
    for (let n = 1; n <= 3; n++) {
        const btn = $('btn-practice-' + n);
        if (btn) { btn.innerText = p.opts?.[n - 1] || ''; btn.disabled = false; }
    }
    const res = $('practice-result');
    if (res) { res.classList.add('hidden'); res.classList.remove('correct', 'incorrect'); }
    const goTest = $('btn-go-test');
    if (goTest) goTest.classList.add('hidden');
}

function checkPractice(n, event) {
    if (event) event.stopPropagation();
    const t = getT();
    const p = t && t.practice;
    if (!p) return;
    document.querySelectorAll('.btn-practice').forEach(btn => btn.disabled = true);
    const res = $('practice-result');
    const title = $('practice-result-title');
    const text = $('practice-result-text');

    setTimeout(() => {
        if (res) {
            res.classList.remove('hidden');
            res.classList.remove('correct', 'incorrect');
            if (window.innerWidth <= 900) {
                requestAnimationFrame(() => res.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
            }
        }
        if (n === p.correct) {
            if (res) res.classList.add('correct');
            if (title) title.innerText = t.correct;
            const ready = I18n.getLang() === 'en' ? 'You are ready for the trial!' : 'Ты готов к испытанию!';
            if (text) text.innerHTML = (p.ok || '') + '<br><br><span class="highlight-gold">' + ready + '</span>';
            const goTest = $('btn-go-test');
            if (goTest) {
                if (t.goTestBtn) goTest.innerText = t.goTestBtn;
                goTest.classList.remove('hidden');
                if (res && !res.contains(goTest)) res.appendChild(goTest);
            }
        } else {
            if (res) res.classList.add('incorrect');
            if (title) title.innerText = t.error;
            if (text) text.innerText = p.no?.[n - 1] || '';
            setTimeout(() => {
                document.querySelectorAll('.btn-practice').forEach(btn => btn.disabled = false);
                if (res) { res.classList.add('hidden'); res.classList.remove('correct', 'incorrect'); }
            }, 2500);
        }
    }, 300);
}

function goToTest() {
    const t = getT();
    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : {};
    if (!t || !t.questions) return;
    if (cfg.bodyBg) setBodyBg(cfg.bodyBg);
    showScreen('screen-test');
    Audio.changeMusic(cfg.musicTest, true);
    Audio.ensureMusic();
    testSequence = shuffleArray(t.questions.map((_, i) => i));
    currentRoundIndex = 0;
    lives = 3;
    updateTestHeader();
    const result = $('test-result');
    if (result) { result.classList.add('hidden'); result.classList.remove('correct', 'incorrect'); }
    startTestRound();
}

function updateTestHeader() {
    const t = getT();
    if (!t) return;
    const total = t.questions ? t.questions.length : 0;
    const roundEl = $('test-round');
    if (roundEl) roundEl.innerText = `${t.round || ''} ${currentRoundIndex + 1} / ${total}`;
    let hearts = '';
    for (let i = 0; i < lives; i++) hearts += '❤️ ';
    for (let i = lives; i < 3; i++) hearts += '🖤 ';
    const livesEl = $('test-lives');
    if (livesEl) livesEl.innerText = `${t.livesText || ''} ${hearts}`;
}

function startTestRound() {
    if (document.activeElement?.blur) document.activeElement.blur();
    const t = getT();
    if (!t || !t.questions || !testSequence.length) return;
    currentQuestion = t.questions[testSequence[currentRoundIndex]];
    if (!currentQuestion) return;
    setImgSafe($('test-img'), currentQuestion.img || '');
    if ($('test-question')) $('test-question').innerText = currentQuestion.q || '';
    for (let n = 1; n <= 3; n++) {
        const btn = $('btn-option-' + n);
        if (btn) { btn.innerText = currentQuestion.opts?.[n - 1] || ''; btn.disabled = false; }
    }
}

function checkAnswer(answerId, event) {
    if (event) event.stopPropagation();
    if (!currentQuestion) return;
    document.querySelectorAll('.btn-test').forEach(btn => {
        btn.disabled = true;
        if (btn.blur) btn.blur();
    });
    if (document.activeElement?.blur) document.activeElement.blur();

    const t = getT() || {};
    const resultDiv = $('test-result');
    const title = $('result-title');
    const text = $('result-text');
    if (resultDiv) { resultDiv.classList.add('hidden'); resultDiv.classList.remove('correct', 'incorrect'); }

    setTimeout(() => {
        if (resultDiv) {
            resultDiv.classList.remove('hidden');
            if (window.innerWidth <= 900) {
                requestAnimationFrame(() => resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
            }
        }
        if (answerId === currentQuestion.correct) {
            if (resultDiv) resultDiv.classList.add('correct');
            if (title) title.innerText = t.correct || '';
            if (text) text.innerText = currentQuestion.ok || '';
            setTimeout(() => {
                currentRoundIndex++;
                const total = (getT()?.questions)?.length || 0;
                if (currentRoundIndex >= total) endTest(lives > 0);
                else {
                    updateTestHeader();
                    if (resultDiv) { resultDiv.classList.add('hidden'); resultDiv.classList.remove('correct', 'incorrect'); }
                    document.querySelectorAll('.btn-test').forEach(btn => btn.disabled = false);
                    startTestRound();
                }
            }, 5000);
        } else {
            if (resultDiv) resultDiv.classList.add('incorrect');
            if (title) title.innerText = t.error || '';
            if (text) text.innerText = currentQuestion.no?.[answerId - 1] || '';
            lives--;
            setTimeout(() => {
                currentRoundIndex++;
                const total = (getT()?.questions)?.length || 0;
                if (lives <= 0 || currentRoundIndex >= total) endTest(false);
                else {
                    updateTestHeader();
                    if (resultDiv) { resultDiv.classList.add('hidden'); resultDiv.classList.remove('correct', 'incorrect'); }
                    document.querySelectorAll('.btn-test').forEach(btn => btn.disabled = false);
                    startTestRound();
                }
            }, 5000);
        }
    }, 500);
}

function openScrollsModal() {
    Scrolls.updateScrollsUI();
    const modal = $('scroll-modal');
    if (modal) modal.classList.add('active');

    const mapBtn = $('btn-scrolls-map');
    if (mapBtn) {
        mapBtn.onclick = () => { window.location.href = 'index.html?openMap=true'; };
    }

    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : {};
    const isFinalChapter = Number(cfg.chapterNum) === 7 || S.isUnlocked('wisdom');
    const existingCertBtn = document.getElementById('btn-get-certificate');

    if (isFinalChapter && typeof showCertificate === 'function' && mapBtn) {
        const parent = mapBtn.parentElement;
        if (parent) {
            const certBtn = existingCertBtn || document.createElement('button');
            certBtn.id = 'btn-get-certificate';
            certBtn.className = 'btn-start';
            certBtn.style.borderColor = '#FFD700';
            certBtn.style.background = 'linear-gradient(135deg, rgba(58, 50, 30, 0.97) 0%, rgba(22, 25, 36, 0.99) 100%)';
            certBtn.innerText = I18n.getLang() === 'en'
                ? '🏆 Get Master Certificate'
                : '🏆 Получить сертификат Мастера';
            certBtn.onclick = () => {
                if (modal) modal.classList.remove('active');
                showCertificate();
            };
            if (!existingCertBtn) parent.appendChild(certBtn);
        }
    } else if (existingCertBtn) {
        existingCertBtn.remove();
    }
}

function renderWinScreen(t, cfg) {
    showScreen('screen-test-end');
    setBodyBg(playerData.gender === 'male' ? 'bg-win-ren' : 'bg-win-yuki');

    const isChapter7 = Number(cfg.chapterNum) === 7 || cfg.scrollKey === 'scroll_wisdom';
    if (cfg.scrollKey) S.set(cfg.scrollKey, 'true');
    if (isChapter7) {
        S.set('scroll_wisdom', 'true');
        S.set('scroll_shadow', 'true');
        S.set('codex_unlocked', 'true');
        S.set('map_received', 'true');
        addCertificateButton();
    }
    const finishedChapter = Number(cfg.chapterNum) || 1;
    S.set('currentChapter', finishedChapter + 1);
    if (cfg.scrollKey === 'scroll_bears') S.set('map_received', 'true');

    Audio.changeMusic(cfg.musicVictory, true);
    Audio.ensureMusic();

    const title = $('end-title');
    const text = $('end-text');
    const btn = $('btn-end-action');

    if (title) { title.innerText = t.winTitle || ''; title.style.color = '#4CAF50'; }
    if (text) text.innerText = t.winText || '';
    if (btn) {
        btn.disabled = false;
        btn.innerText = t.getRewardBtn || '';
        btn.onclick = () => {
            if (isChapter7) {
                S.set('scroll_wisdom', 'true');
                S.set('codex_unlocked', 'true');
            }
            openScrollsModal();
        };
    }
}

function endTest(isWin) {
    const t = getT() || {};
    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : {};
    const isFinal = Number(cfg.chapterNum) === 7 && cfg.scrollKey === 'scroll_wisdom';

    if (isWin) {
        if (isFinal) {
            S.set('scroll_wisdom', 'true');
            S.set('codex_unlocked', 'true');
        }
        if (cfg.musicVictory) {
            Audio.changeMusic(cfg.musicVictory, true);
            Audio.ensureMusic();
        }
        const showWin = () => renderWinScreen(t, cfg);
        if (cfg.cutsceneAfterTest) playStory(cfg.cutsceneAfterTest, showWin);
        else showWin();
        return;
    }

    showScreen('screen-test-end');
    setBodyBg('bg-final');
    Audio.changeMusic(cfg.musicDefeat, true);
    Audio.ensureMusic();

    const title = $('end-title');
    const text = $('end-text');
    const btn = $('btn-end-action');

    if (title) { title.innerText = t.loseTitle || ''; title.style.color = '#F44336'; }
    if (text) text.innerText = t.loseText || '';
    if (btn) {
        btn.disabled = false;
        btn.innerText = t.retry || '';
        btn.onclick = () => { btn.disabled = false; restartTest(); };
    }
}

function addCertificateButton() {
    if (document.getElementById('btn-get-certificate')) return;
    const container = document.querySelector('#screen-test-end .chapter-text-container');
    if (!container) return;
    const btn = document.createElement('button');
    btn.id = 'btn-get-certificate';
    btn.className = 'btn-start';
    btn.style.marginTop = '18px';
    btn.style.borderColor = '#FFD700';
    btn.style.background = 'linear-gradient(135deg, rgba(58, 50, 30, 0.97) 0%, rgba(22, 25, 36, 0.99) 100%)';
    btn.innerText = I18n.getLang() === 'en'
        ? '🏆 Get Master Certificate'
        : '🏆 Получить сертификат Мастера';
    btn.onclick = () => {
        if (typeof showCertificate === 'function') showCertificate();
    };
    container.appendChild(btn);
}

function restartTest() {
    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : {};
    setBodyBg(cfg.bodyBg || 'bg-main');
    goToTest();
}

// ---------- настройки ----------
function openSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) modal.classList.add('active');
}
function closeSettings() {
    const modal = document.getElementById('settings-modal');
    if (modal) modal.classList.remove('active');
}

// ---------- инициализация ----------
document.addEventListener('DOMContentLoaded', () => {
    Storage.checkSaveVersion();
    Audio.initAudio();

    const cfg = (typeof CHAPTER_CONFIG !== 'undefined') ? CHAPTER_CONFIG : {};
    if (cfg.bodyBg) setBodyBg(cfg.bodyBg);

    const heroImg = $('hero-img');
    if (heroImg && cfg.heroImg) {
        setImgSafe(heroImg, playerData.gender === 'male' ? cfg.heroImg.male : cfg.heroImg.female);
    }
    if (cfg.needCutsceneFlag && S.get(cfg.needCutsceneFlag) === 'true') {
        S.remove(cfg.needCutsceneFlag);
        window.__CHAPTER_INTRO_STARTED__ = true;
        playStory(cfg.cutsceneArrival, null);
    }

    applyLanguage();
    Scrolls.updateScrollsUI();
    initChartZoomToggle();

    Audio.changeMusic(cfg.musicMenu, true);
    if (!Audio.isUserMuted() && document.getElementById('bg-music')?.getAttribute('src')) {
        Audio.ensureMusic();
    }
});