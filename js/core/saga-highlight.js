/* =========================================
   CORE/SAGA-HIGHLIGHT.JS — единый словарь подсветки лора
   (мастера, кланы, герои, термины) для story.js и codex.js
   ========================================= */
(function (global) {
    const RULES = [
        [/Мастер\s+Кенджи|Мастер\s+Кендзи|Master\s+Kenji/gi, 'lore-master lore-dragon'],
        [/Мастер\s+Сайто|Master\s+Saito/gi, 'lore-master lore-snake'],
        [/Мастер\s+Тору|Master\s+Toru/gi, 'lore-master lore-bull'],
        [/Мастер\s+Рю|Master\s+Ryu/gi, 'lore-master lore-bear'],
        [/Мастер\s+Куро|Master\s+Kuro/gi, 'lore-master lore-raven'],
        [/Мастер\s+Хаку|Master\s+Haku/gi, 'lore-master lore-rhino'],
        [/Ниндзя клана Тени|Shadow Ninja|Теневой клан|Теневым кланом|Теневого клана|Shadow Clan|Клан Теней|Теневой замок|Тень рынка/gi, 'lore-clan lore-shadow'],
        [/Клан Дракона|Клан Драконов|Дракона|Dragon Clan|Dragon|Дракон/gi, 'lore-clan lore-dragon'],
        [/Клан Змеи|Клан Змей|Snake Clan|Snake|Змея|Змеи|Змей/gi, 'lore-clan lore-snake'],
        [/Клан Быков|Быки|Быка|Быков|Bull Clan|Bull|Бык/gi, 'lore-clan lore-bull'],
        [/Клан Медведей|Медведей|Bear Clan|Bear|Клан Медведя|Медведь|Медведи|Медвежий клан/gi, 'lore-clan lore-bear'],
        [/Клан Ворона|Ворона|Raven Clan|Raven|Ворон/gi, 'lore-clan lore-raven'],
        [/Клан Носорога|Носорога|Rhino Clan|Rhino|Носорог/gi, 'lore-clan lore-rhino'],
        [/(?<![\p{L}])(?:Рен|Ren)(?![\p{L}])/giu, 'lore-hero lore-ren'],
        [/(?<![\p{L}])(?:Юки|Yuki)(?![\p{L}])/giu, 'lore-hero lore-yuki'],
        [/(?:восходящий\s+тренд|нисходящий\s+тренд|боковое\s+движение|флет|uptrend|downtrend|flat|range)/gi, 'lore-term lore-trend'],
        [/(?:треугольники|Треугольники|Треугольник|флаги|флаг|вымпелы|вымпел|голова\s+и\s+плечи|двойное\s+дно|клин|восходящий\s+клин|нисходящий\s+клин|triangle|flag|pennant|head\s+and\s+shoulders|double\s+bottom|wedge)/gi, 'lore-term lore-pattern'],
        [/(?:ложный\s+пробой|снятие\s+ликвидности|снятием\s+ликвидности|false\s+breakout|sweep|liquidity\s+grab)/gi, 'lore-term lore-trap'],
        [/(?:стоп-лоссу|тейк-профиту|размер\s+позиции|управление\s+риском|Стоп-лосс|Тейк-профит|stop-loss|take-profit|position\s+size|risk\s+management)/gi, 'lore-term lore-risk']

    ];

    function collectMatches(text) {
        const matches = [];
        RULES.forEach(function (rule) {
            rule[0].lastIndex = 0;
            let m;
            while ((m = rule[0].exec(text)) !== null) {
                matches.push({ start: m.index, end: m.index + m[0].length, value: m[0], cls: rule[1] });
                if (!m[0].length) rule[0].lastIndex++;
            }
        });
        matches.sort(function (a, b) { return a.start - b.start || (b.end - a.end); });
        return matches;
    }

    function applyToText(value) {
        if (!value) return '';
        const str = String(value);
        return str.split(/(<[^>]+>)/g).map(function (part) {
            if (!part || part.charAt(0) === '<') return part;
            const matches = collectMatches(part);
            if (!matches.length) return part;
            let res = '';
            let cursor = 0;
            matches.forEach(function (m) {
                if (m.start < cursor) return;
                if (m.start > cursor) res += part.slice(cursor, m.start);
                res += '<span class="' + m.cls + '">' + m.value + '</span>';
                cursor = m.end;
            });
            if (cursor < part.length) res += part.slice(cursor);
            return res;
        }).join('');
    }

    function applyToDom(root) {
        if (!root || !document.createTreeWalker) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                if (node.parentNode && /^(H1|H2|H3|H4|H5|H6|BUTTON|A)$/i.test(node.parentNode.tagName)) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (node) {
            const original = node.nodeValue;
            const matches = collectMatches(original);
            if (!matches.length) return;
            const fragment = document.createDocumentFragment();
            let cursor = 0;
            matches.forEach(function (m) {
                if (m.start < cursor) return;
                if (m.start > cursor) fragment.appendChild(document.createTextNode(original.slice(cursor, m.start)));
                const span = document.createElement('span');
                span.className = m.cls;
                span.textContent = m.value;
                fragment.appendChild(span);
                cursor = m.end;
            });
            if (cursor < original.length) fragment.appendChild(document.createTextNode(original.slice(cursor)));
            if (node.parentNode) node.parentNode.replaceChild(fragment, node);
        });
    }

    global.SagaHighlight = { RULES, collectMatches, applyToText, applyToDom };
})(window);
