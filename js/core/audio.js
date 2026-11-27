/* =========================================
   CORE/AUDIO.JS — музыка, mute, громкость,
   звук клика, обработка ошибок аудио
   ========================================= */
(function (global) {
    const MUSIC_MUTED_KEY = 'music_muted';
    let bgMusic = null;
    let musicToggle = null;
    let isMusicPlaying = false;
    let initialized = false;

    function getSavedVolume() {
        try {
            const v = parseFloat(localStorage.getItem('gameVolume') || '0.4');
            return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.4;
        } catch (_) { return 0.4; }
    }

    function isUserMuted() {
        try { return localStorage.getItem(MUSIC_MUTED_KEY) === 'true'; }
        catch (_) { return false; }
    }

    function setMutedMusicUI() {
        isMusicPlaying = false;
        if (musicToggle) {
            musicToggle.innerText = '🔇';
            musicToggle.classList.add('muted');
        }
    }

    function setUserMuted(muted) {
        try { localStorage.setItem(MUSIC_MUTED_KEY, muted ? 'true' : 'false'); }
        catch (_) { }
        if (muted) {
            if (bgMusic) bgMusic.pause();
            setMutedMusicUI();
        } else if (musicToggle) {
            musicToggle.classList.remove('muted');
        }
    }

    function attachMusicErrorHandler() {
        if (!bgMusic || bgMusic.dataset.errorFallbackAttached === 'true') return;
        bgMusic.dataset.errorFallbackAttached = 'true';
        bgMusic.addEventListener('error', () => {
            try {
                bgMusic.pause();
                bgMusic.removeAttribute('src');
                bgMusic.load();
            } catch (_) { }
            setMutedMusicUI();
        });
    }

    function changeMusic(trackName, isLoop = true) {
        if (!bgMusic || !trackName) return;
        attachMusicErrorHandler();
        const target = `audio/${trackName}.mp3`;
        if (bgMusic.src && bgMusic.src.includes(target)) {
            bgMusic.loop = isLoop;
            if (!isUserMuted() && isMusicPlaying && bgMusic.paused) {
                bgMusic.play().catch(() => setMutedMusicUI());
            }
            return;
        }
        try {
            bgMusic.pause();
            bgMusic.currentTime = 0;
            bgMusic.loop = isLoop;
            bgMusic.src = target;
            if (isMusicPlaying && !isUserMuted()) {
                bgMusic.play().catch(() => setMutedMusicUI());
            }
        } catch (_) { setMutedMusicUI(); }
    }

    function ensureMusic() {
        if (isUserMuted()) return;
        if (!isMusicPlaying && bgMusic) {
            attachMusicErrorHandler();
            if (!bgMusic.getAttribute('src')) return;
            bgMusic.volume = getSavedVolume();
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                if (musicToggle) {
                    musicToggle.innerText = '🔊';
                    musicToggle.classList.remove('muted');
                }
            }).catch(() => setMutedMusicUI());
        }
    }

    function getClickSoundAudio() {
        let audio = document.getElementById('click-sound');
        if (!audio) {
            audio = document.createElement('audio');
            audio.id = 'click-sound';
            audio.src = 'audio/click.mp3';
            audio.preload = 'auto';
            document.body.appendChild(audio);
        }
        return audio;
    }

    function playClickSound() {
        if (isUserMuted()) return;
        const clickAudio = getClickSoundAudio();
        if (!clickAudio) return;
        const vol = bgMusic ? bgMusic.volume : getSavedVolume();
        clickAudio.volume = Number.isFinite(vol) ? Math.min(1, Math.max(0, vol)) : 0.4;
        try {
            clickAudio.currentTime = 0;
            const p = clickAudio.play();
            if (p && typeof p.catch === 'function') p.catch(() => { });
        } catch (_) { }
    }

    function initButtonClickSound() {
        if (document.body.dataset.clickSoundBound === 'true') return;
        document.body.dataset.clickSoundBound = 'true';
        getClickSoundAudio();
        document.body.addEventListener('click', (e) => {
            if (!e.target || !e.target.closest) return;
            const target = e.target.closest(
                'button, .btn-start, .btn-test, .character-card, .clan-card, .scroll-item, .map-point'
            );
            if (!target) return;
            if (target.disabled || target.classList.contains('disabled')) return;
            playClickSound();
        });
    }

    function onToggleClick() {
        if (!bgMusic) return;
        if (isMusicPlaying) {
            setUserMuted(true);
        } else {
            setUserMuted(false);
            attachMusicErrorHandler();
            if (!bgMusic.getAttribute('src')) return;
            bgMusic.volume = getSavedVolume();
            bgMusic.play().then(() => {
                musicToggle.classList.remove('muted');
                musicToggle.innerText = '🔊';
                isMusicPlaying = true;
            }).catch(() => setMutedMusicUI());
        }
    }

    function initVolumeSlider() {
        const slider = document.getElementById('volume-slider');
        if (!slider) return;
        slider.value = bgMusic ? bgMusic.volume : getSavedVolume();
        slider.addEventListener('input', (e) => {
            const vol = parseFloat(e.target.value);
            const clamped = Number.isFinite(vol) ? Math.min(1, Math.max(0, vol)) : 0.4;
            if (bgMusic) bgMusic.volume = clamped;
            const click = document.getElementById('click-sound');
            if (click) click.volume = clamped;
            try { localStorage.setItem('gameVolume', String(clamped)); } catch (_) { }
        });
    }

    function initAudio() {
        if (initialized) return;
        initialized = true;
        bgMusic = document.getElementById('bg-music');
        musicToggle = document.getElementById('music-toggle');
        if (bgMusic) bgMusic.volume = getSavedVolume();
        attachMusicErrorHandler();
        if (musicToggle) musicToggle.addEventListener('click', onToggleClick);
        initButtonClickSound();
        initVolumeSlider();
    }

    global.Audio = {
        initAudio,
        isUserMuted, setUserMuted, setMutedMusicUI,
        attachMusicErrorHandler,
        changeMusic, ensureMusic,
        playClickSound, initButtonClickSound,
        getSavedVolume,
        get isMusicPlaying() { return isMusicPlaying; }
    };
})(window);