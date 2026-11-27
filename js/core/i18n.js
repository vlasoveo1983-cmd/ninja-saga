/* =========================================
   CORE/I18N.JS — язык, head-мета
   ========================================= */
(function (global) {
    let currentLang = (localStorage.getItem('gameLang') === 'en') ? 'en' : 'ru';

    function getLang() { return currentLang; }

    function setLang(lang) {
        currentLang = (lang === 'en') ? 'en' : 'ru';
        try { localStorage.setItem('gameLang', currentLang); } catch (_) { }
    }

    function applyHeadLanguage(titleData, descData, fallbackTitle) {
        document.documentElement.lang = currentLang;
        const titleEl = document.querySelector('title');
        const descEl = document.querySelector('meta[name="description"]');
        if (titleEl && titleData && titleData[currentLang]) {
            document.title = titleData[currentLang];
        } else if (titleEl && fallbackTitle) {
            document.title = fallbackTitle;
        }
        if (descEl && descData && descData[currentLang]) {
            descEl.setAttribute('content', descData[currentLang]);
        }
    }

    function applyTextPatch(obj, pairs) {
        if (typeof obj === 'string') {
            for (var i = 0; i < pairs.length; i++) {
                obj = obj.split(pairs[i][0]).join(pairs[i][1]);
            }
            return obj;
        }
        if (obj && typeof obj === 'object') {
            for (var k in obj) { obj[k] = applyTextPatch(obj[k], pairs); }
        }
        return obj;
    }

    global.I18n = { getLang, setLang, applyHeadLanguage, applyTextPatch };
})(window);