/* =========================================
   CORE/UI.JS — экраны, фон, картинки,
   зум графиков, хуки
   ========================================= */
(function (global) {
    const ALL_BG_CLASSES = [
        'bg-main', 'prologue-bg', 'clans-bg', 'bg-final',
        'bg-win-ren', 'bg-win-yuki',
        'bg-ch1', 'bg-ch2', 'bg-ch3', 'bg-ch4', 'bg-ch5', 'bg-ch6', 'bg-ch7'
    ];

    let onScreenChange = null;

    function $(id) { return document.getElementById(id); }

    function setScreenChangeHook(fn) { onScreenChange = fn; }

    function showScreen(screenId) {
        collapseExpandedCharts();
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            s.scrollTop = 0;
        });
        const target = $(screenId);
        if (target) {
            target.classList.add('active');
            target.scrollTop = 0;
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (typeof onScreenChange === 'function') onScreenChange(screenId);
    }

    function setBodyBg(cls) {
        document.body.classList.remove(...ALL_BG_CLASSES);
        if (cls) document.body.classList.add(cls);
    }

    function setImgSafe(img, src) {
        if (!img) return;
        img.onerror = null;
        img.onload = null;
        if (!src) { img.removeAttribute('src'); img.style.display = 'none'; return; }
        img.style.display = '';
        img.onload = function () { this.style.display = ''; };
        img.onerror = function () { this.removeAttribute('src'); img.style.display = 'none'; };
        img.src = src;
    }

    function collapseExpandedCharts(exceptEl = null) {
        document.querySelectorAll('.chart-expanded').forEach(img => {
            if (img !== exceptEl) img.classList.remove('chart-expanded');
        });
    }

    function initChartZoomToggle() {
        ['lesson-img', 'practice-img', 'test-img'].forEach(id => {
            const img = $(id);
            if (!img || img.dataset.chartZoomBound === 'true') return;
            img.dataset.chartZoomBound = 'true';
            img.addEventListener('click', (e) => {
                if (!img.getAttribute('src') || img.style.display === 'none') return;
                e.stopPropagation();
                const isExpanded = img.classList.contains('chart-expanded');
                collapseExpandedCharts(img);
                img.classList.toggle('chart-expanded', !isExpanded);
            });
        });
        if (!document.body.dataset.chartZoomDocBound) {
            document.body.dataset.chartZoomDocBound = 'true';
            document.addEventListener('click', (e) => {
                if (!e.target.closest || !e.target.closest('.chart-expanded')) {
                    collapseExpandedCharts();
                }
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') collapseExpandedCharts();
            });
        }
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    global.UI = {
        $, showScreen, setBodyBg, setImgSafe,
        collapseExpandedCharts, initChartZoomToggle,
        shuffleArray, setScreenChangeHook
    };
})(window);