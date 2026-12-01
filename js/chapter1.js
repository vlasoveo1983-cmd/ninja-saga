/* =========================================
   CHAPTER1.JS — данные главы 1: Клан Дракона
   Искусство видеть рынок
   ========================================= */

window.CHAPTER_CONFIG = {
    chapterNum: 1,
    scrollKey: 'scroll_dragon',
    cutsceneArrival: 'dragon_tutorial',
    cutsceneBeforeLesson: null,
    cutsceneAfterTest: 'dragon_after_test',
    musicMenu: 'master-kenji',
    musicTest: 'music-battle-1',
    musicVictory: 'music-victory',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: null,
    heroImg: { male: 'img/ren-stage1.jpg', female: 'img/yuki-stage1.jpg' }
};

window.CHAPTER_DATA = {
    ru: {
        title: "Глава 1: Клан Дракона — искусство видеть рынок",
        intro: `Ты стоишь перед храмом Дракона. Над храмом кружит огромный дракон. Мастер клана <strong>Дракона</strong>, старец <span class="master-name">Кэндзи</span>, смотрит на тебя. Прежде чем искать врага, научись видеть его следы: куда движется ветер рынка.`,
        startBtn: "Начать обучение",
        practiceTitle: "Практика",
        goPracticeBtn: "К практике",
        goTestBtn: "Испытание Дракона",
        testTitle: "Испытание Дракона",
        testDesc: "Шесть графиков. Определи тренд и флэт, найди максимумы и минимумы, отметь поддержку и сопротивление, выбери старший таймфрейм и не прими случайный откат за разворот.",
        round: "Раунд:", livesText: "Жизни:",
        correct: "Верно!",
        error: "Ошибка!",
        winTitle: "Ты видишь путь цены",
        winText: "Испытание пройдено без единой ошибки. Кэндзи вручает тебе Свиток Дракона. Но предупреждает: иногда рынок замирает перед движением, а иногда заманивает тех, кто торопится. Отправляйся к Змее — она покажет, как выглядит обман.",
        getRewardBtn: "Получить Свиток Дракона",
        loseTitle: "Направление ускользнуло",
        loseText: "Рынок не прощает невнимательности. Пройди все раунды испытания без ошибок, чтобы получить Свиток Дракона.",
        retry: "Пройти заново",
        modalScrollsTitle: "Свитки Знаний",
        btnOpenMap: "Карта Мира",
        btnBack: "Назад",
        scrollLocked: "Свиток ещё не найден. Пройди соответствующую главу, чтобы получить его.",
        scrollTitles: {
            dragon: "Свиток Дракона",
            snakes: "Свиток Змеи",
            bulls: "Свиток Быков",
            bears: "Свиток Медведей",
            shield: "Свиток Мудрости",
            rhino: "Свиток Носорога"
        },
        infoTexts: {
            dragon: "Свиток Дракона. Учит видеть направление рынка: три состояния цены, структуру максимумов и минимумов, зоны поддержки и сопротивления, таймфреймы.",
            snakes: "Свиток Змеи. Учит тактике бокового сражения: границы диапазона, отскоки, объём и свечной контекст.",
            bulls: "Свиток Быков. Учит искусству продолжения движения: импульсы, коррекции, флаги, треугольники, пробой и ретест.",
            bears: "Свиток Медведей. Учит распознавать развороты: ослабление тренда, голова и плечи, двойные вершины и днища, клинья, дивергенция.",
            shield: "Свиток Мудрости. Учит защищать капитал: стоп-лосс, размер позиции, риск/прибыль и психология торговли.",
            rhino: "Свиток Носорога. Стойкость, дисциплина и защита капитала перед лицом рыночных испытаний."
        },
        lessons: [
            {
                title: "Урок 1: Три состояния рынка",
                img: "img/ch1-lesson1-ru.svg",
                text: `Перед тобой три пути. <strong>Восходящий тренд</strong> — ветер, поднимающийся к небесам: последовательность более высоких максимумов и минимумов. Клан Быков наступает — Клан Быков давят вверх. <strong>Нисходящий тренд</strong> — ветер, несущий всё в бездну: последовательность более низких максимумов и минимумов. Клан Медведей сильнее — Клан Медведей давят вниз. <strong>Флэт</strong> — ветер, застывший между горами: цена движется в диапазоне без выраженного направления.<br><br><em>«Цена подобна ветру. Но ветер никогда не движется бесследно».</em><br><br>Запомни: один случайный скачок ещё не меняет направление всего пути. Смотри на характер движения, а не на отдельную свечу.`
            },
            {
                title: "Урок 2: Структура рынка",
                img: "img/ch1-lesson2-ru.svg",
                text: `Дерево растёт не одним рывком: шаг вверх, отдых, снова рост. Так же движется и цена.<br><br><strong>Higher High (HH)</strong> — более высокий максимум.<br><strong>Higher Low (HL)</strong> — более высокий минимум.<br><strong>Lower High (LH)</strong> — более низкий максимум.<br><strong>Lower Low (LL)</strong> — более низкий минимум.<br><br>Смена структуры — возможный признак изменения направления. Отмечай максимумы и минимумы, прежде чем делать выводы.`
            },
            {
                title: "Урок 3: Поддержка и сопротивление",
                img: "img/ch1-lesson3-ru.svg",
                text: `<strong>Поддержка</strong> — область, где Клан Быков ранее проявлял активность. <strong>Сопротивление</strong> — область, где Клан Медведей ранее проявлял активность.<br><br>Уровни лучше рассматривать как <strong>зоны</strong>, а не как идеально точные линии. Чем чаще цена реагировала на область, тем важнее она может быть.<br><br><em>«Камень не останавливает реку навсегда. Но иногда он меняет её течение».</em> Пробой уровня не всегда означает, что движение продолжится.`
            },
            {
                title: "Урок 4: Таймфреймы",
                img: "img/ch1-lesson4-ru.svg",
                text: `<strong>Старший таймфрейм</strong> показывает общую картину. <strong>Младший</strong> помогает рассмотреть детали. Направление на разных таймфреймах может не совпадать.<br><br><em>«Если смотреть на гору с земли, ты увидишь лишь камни. Если подняться выше — увидишь весь путь».</em><br><br>Сначала смотри на большую картину, потом ищи детали. Не принимай локальное движение за глобальный разворот.`
            }
            ,
            { title: 'Индикаторы направления', img: "img/ch1-lesson5-ru.svg", text: 'Скользящие средние сглаживают колебания и помогают увидеть направление. Цена выше растущей средней подтверждает преимущество наступления Быков; ниже падающей — натиск Медведей. ADX оценивает силу тренда, но сам по себе не показывает направление. Используй индикаторы как подтверждение структуры, а не как самостоятельный приказ входить.' },
            { title: 'Стратегии торговли по тренду', img: "img/ch1-extra1-ru.svg", text: 'В восходящем тренде не гонись за свечой. Дождись отката к зоне поддержки или растущей скользящей средней, затем ищи подтверждение возобновления движения. В нисходящем тренде рассматривай откат к сопротивлению и признаки того, что Медведи возвращают инициативу. Стоп размещают там, где торговая идея теряет смысл; размер позиции рассчитывают заранее. Не торгуй против сильного движения без отдельного плана.' },
            { title: 'Сила тренда и ADX', img: "img/ch1-extra2-ru.svg", text: 'ADX помогает отличить направленное движение от слабого рынка. Низкие значения часто сопровождают диапазон, растущий ADX — усиление трендового движения. Линии +DI и −DI дают дополнительную подсказку о стороне, которая активнее. Пороговые значения не универсальны: проверяй их на выбранном инструменте и таймфрейме.' }
            ,
            { title: 'Волновой анализ: импульс и коррекция', img: 'img/ch1-advanced1-ru.svg', text: 'Рынок часто движется чередованием направленного импульса и отката. В классической модели Эллиотта импульсная структура обычно состоит из пяти волн по направлению основного движения, а коррекция — из трёхчастной структуры против него. Это модель для чтения вероятных сценариев, а не точный календарь будущих движений. Сначала определи старший тренд и ключевые экстремумы; не подгоняй разметку под желаемый результат.' },
            { title: 'Волны Эллиотта: правила и альтернативный сценарий', img: 'img/ch1-advanced2-ru.svg', text: 'В импульсе волны 1, 3 и 5 направлены по тренду, а 2 и 4 являются откатами. В базовой импульсной модели волна 2 не должна полностью отменять волну 1; волна 3 не бывает самой короткой из движущих волн; волна 4 обычно не заходит в ценовую область волны 1 в стандартном импульсе. На практике встречаются диагонали и сложные коррекции. Всегда держи альтернативную разметку и уровень отмены сценария.' },
            { title: 'Фибоначчи: сетка коррекции 0.382–0.786', img: 'img/ch1-advanced3-ru.svg', text: 'Построй сетку по заметному импульсу: от начала движения к его вершине для восходящего участка (для нисходящего — в обратном направлении). Зоны 0.382, 0.5 и 0.618 часто используют как ориентиры глубины отката; 0.786 — более глубокая коррекция. В цветовой карте каждый уровень показан в двух форматах: 0.618 = 61,8%, 0.5 = 50%, 0.382 = 38,2%, 0.786 = 78,6%. Один уровень всегда сохраняет свой цвет. Это не магические линии и не гарантированные развороты. Ищи совпадение уровня с поддержкой/сопротивлением, структурой и свечным подтверждением.' },
            { title: 'Расширения Фибоначчи: цели 1.272 и 1.618', img: 'img/ch1-advanced4-ru.svg', text: 'После подтверждённого возобновления движения можно измерять возможные цели расширениями 1.272 и 1.618. В трёхточечной разметке отметь начало импульса, его конец и окончание коррекции; уровни проецируют вероятные области цели. Уровень 1.618 — ориентир, а не обещание достижения. Частично фиксируй прибыль по плану, подтягивай защиту только по заранее выбранному правилу и учитывай ближайшие зоны предложения или спроса.' }
        ],
        practice: {
            img: "img/ch1-practice-ru.svg",
            q: "Взгляни на график: максимумы и минимумы последовательно повышаются (HH и HL). Какое это состояние рынка?",
            opts: ["Восходящий тренд", "Нисходящий тренд", "Флэт"],
            correct: 1,
            ok: "Это восходящий тренд: Клан Быков наступает, максимумы и минимумы растут. Кэндзи одобрительно кивает.",
            no: [
                "Верно! Максимумы и минимумы повышаются — это восходящий тренд.",
                "Это не нисходящий тренд: при нисходящем максимумы и минимумы понижаются (LH и LL).",
                "Это не флэт: при флэте цена движется в диапазоне без выраженного направления."
            ]
        },
        questions: [
            {
                img: "img/ch1-test1-ru.svg",
                q: "Максимумы и минимумы последовательно повышаются (HH, HL). Какой это тренд?",
                opts: ["Восходящий", "Нисходящий", "Флэт"],
                correct: 1,
                ok: "Верно! Клан Быков наступает: каждый максимум и минимум выше предыдущего.",
                no: [
                    "Это восходящий тренд: максимумы и минимумы растут.",
                    "Это восходящий тренд, а не нисходящий: здесь HH и HL.",
                    "Это восходящий тренд, а не флэт: цена идёт вверх, а не в диапазоне."
                ]
            },
            {
                img: "img/ch1-test2-ru.svg",
                q: "Максимумы и минимумы последовательно понижаются (LH, LL). Какой это тренд?",
                opts: ["Восходящий", "Флэт", "Нисходящий"],
                correct: 3,
                ok: "Верно! Клан Медведей сильнее: каждый максимум и минимум ниже предыдущего.",
                no: [
                    "Это нисходящий тренд, а не восходящий: здесь LH и LL.",
                    "Это нисходящий тренд, а не флэт: цена идёт вниз, а не в диапазоне.",
                    "Верно! Это нисходящий тренд."
                ]
            },
            {
                img: "img/ch1-test3-ru.svg",
                q: "Цена движется между горизонтальными границами, ни одна сторона не может захватить преимущество. Что это?",
                opts: ["Восходящий тренд", "Флэт", "Нисходящий тренд"],
                correct: 2,
                ok: "Верно! Это флэт: движение в диапазоне без выраженного направления.",
                no: [
                    "Это флэт: при восходящем тренде максимумы и минимумы растут.",
                    "Верно! Это флэт — боковое движение в диапазоне.",
                    "Это флэт: при нисходящем тренде максимумы и минимумы падают."
                ]
            },
            {
                img: "img/ch1-test4-ru.svg",
                q: "Цена много раз отскакивала вверх от одной и той же области снизу. Что это за область?",
                opts: ["Поддержка", "Сопротивление", "Случайный уровень без значения"],
                correct: 1,
                ok: "Верно! Это поддержка — область, где Клан Быков ранее проявлял активность. Уровни лучше рассматривать как зоны.",
                no: [
                    "Верно! Это поддержка — зона активности Клана Быков.",
                    "Это поддержка: сопротивление — область, где активность проявлял Клан Медведей.",
                    "Чем чаще цена реагировала на область, тем важнее она может быть. Это поддержка."
                ]
            },
            {
                img: "img/ch1-test5-ru.svg",
                q: "На младшем таймфрейме — резкое падение, но на старшем таймфрейме восходящий тренд сохраняется. Как поступить?",
                opts: ["Считать это глобальным разворотом", "Игнорировать старший таймфрейм полностью", "Смотреть старший таймфрейм: локальное движение — не разворот"],
                correct: 3,
                ok: "Верно! Сначала смотри на большую картину. Не принимай локальное движение за глобальный разворот.",
                no: [
                    "Локальное движение на младшем ТФ — ещё не глобальный разворот. Сначала посмотри старший ТФ.",
                    "Младший ТФ помогает рассмотреть детали, но общее направление определяют по старшему ТФ.",
                    "Верно! Старший таймфрейм показывает общую картину, младший — лишь детали."
                ]
            }
            ,
            { img: 'img/ch1-advanced4-ru.svg', q: 'Что показывает расширение Фибоначчи 1.618?', opts: ['Гарантированную цену разворота', 'Возможную область цели, а не гарантию', 'Обязательный уровень входа'], correct: 2, ok: 'Верно! Уровень — ориентир, а решение требует подтверждения.', no: ['Неверно.', 'Верно!', 'Неверно.'] }
        ]
    },
    en: {
        title: "Chapter 1: Dragon Clan — the Art of Seeing the Market",
        intro: `You stand before the Dragon Temple. A huge dragon circles above it. The master of the <strong>Dragon Clan</strong>, elder <span class="master-name">Kenji</span>, looks at you. Before seeking the enemy, learn to see his traces: where the wind of the market blows.`,
        startBtn: "Begin Training",
        practiceTitle: "Practice",
        goPracticeBtn: "To Practice",
        goTestBtn: "Dragon's Trial",
        testTitle: "Dragon's Trial",
        testDesc: "Six charts. Define trend or range, find highs and lows, mark support and resistance, choose the higher timeframe, and do not mistake a random pullback for a reversal.",
        round: "Round:", livesText: "Lives:",
        correct: "Correct!",
        error: "Error!",
        winTitle: "You See the Path of Price",
        winText: "The trial is passed without a single mistake. Kenji hands you the Dragon Scroll. But he warns: sometimes the market freezes before a move, and sometimes it lures those who hurry. Go to the Snake — she will show you what deceit looks like.",
        getRewardBtn: "Receive the Dragon Scroll",
        loseTitle: "Direction Slipped Away",
        loseText: "The market does not forgive carelessness. Pass every round of the trial without mistakes to receive the Dragon Scroll.",
        retry: "Try Again",
        modalScrollsTitle: "Scrolls of Knowledge",
        btnOpenMap: "World Map",
        btnBack: "Back",
        scrollLocked: "Scroll not found yet. Complete the corresponding chapter to receive it.",
        scrollTitles: {
            dragon: "Dragon Scroll",
            snakes: "Snake Scroll",
            bulls: "Bull Scroll",
            bears: "Bear Scroll",
            shield: "Scroll of Wisdom",
            rhino: "Rhino Scroll"
        },
        infoTexts: {
            dragon: "The Dragon Scroll. Teaches you to see market direction: three states of price, the structure of highs and lows, support and resistance zones, timeframes.",
            snakes: "The Snake Scroll. Teaches range tactics: boundaries, rebounds, volume and candle context.",
            bulls: "The Bull Scroll. Teaches the art of continuation: impulses, corrections, flags, triangles, breakouts and retests.",
            bears: "The Bear Scroll. Teaches you to recognize reversals: weakening trends, head and shoulders, double tops and bottoms, wedges, divergence.",
            shield: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position size, risk/reward, and trading psychology.",
            rhino: "The Rhino Scroll. Resilience, discipline and capital protection through market trials."
        },
        lessons: [
            {
                title: "Lesson 1: Three States of the Market",
                img: "img/ch1-lesson1-en.svg",
                text: `Before you are three paths. <strong>Uptrend</strong> — a wind rising to the skies: a sequence of higher highs and higher lows. The Bull Clan advances — the Bull Clan push up. <strong>Downtrend</strong> — a wind carrying everything into the abyss: a sequence of lower highs and lower lows. The Bear Clan is stronger — the Bear Clan push down. <strong>Range (flat)</strong> — a wind frozen between the mountains: price moves sideways without a clear direction.<br><br><em>"Price is like the wind. But the wind never moves without a trace."</em><br><br>Remember: one random spike does not change the direction of the whole path. Look at the character of the movement, not a single candle.`
            },
            {
                title: "Lesson 2: Market Structure",
                img: "img/ch1-lesson2-en.svg",
                text: `A tree does not grow in one leap: a step up, a rest, growth again. Price moves the same way.<br><br><strong>Higher High (HH)</strong> — a higher high.<br><strong>Higher Low (HL)</strong> — a higher low.<br><strong>Lower High (LH)</strong> — a lower high.<br><strong>Lower Low (LL)</strong> — a lower low.<br><br>A change of structure is a possible sign of a change in direction. Mark highs and lows before drawing conclusions.`
            },
            {
                title: "Lesson 3: Support and Resistance",
                img: "img/ch1-lesson3-en.svg",
                text: `<strong>Support</strong> — an area where the Bull Clan (the Bull Clan) was previously active. <strong>Resistance</strong> — an area where the Bear Clan (the Bear Clan) was previously active.<br><br>It is better to treat levels as <strong>zones</strong>, not perfectly precise lines. The more often price reacted to an area, the more important it may be.<br><br><em>"A stone does not stop a river forever. But sometimes it changes its course."</em> A breakout of a level does not always mean the move will continue.`
            },
            {
                title: "Lesson 4: Timeframes",
                img: "img/ch1-lesson4-en.svg",
                text: `The <strong>higher timeframe</strong> shows the big picture. The <strong>lower</strong> one helps you see details. Direction on different timeframes may not match.<br><br><em>"Look at the mountain from the ground and you see only stones. Climb higher and you see the whole path."</em><br><br>Look at the big picture first, then search for details. Do not mistake a local move for a global reversal.`
            }
            ,
            { title: 'Trend indicators', img: "img/ch1-lesson5-en.svg", text: 'Moving averages smooth price noise and help reveal direction. Price above a rising average supports the Bulls’ advance; below a falling one supports the Bears’ pressure. ADX estimates trend strength but does not show direction by itself. Use indicators to confirm market structure, never as an automatic entry command.' },
            { title: 'Trend trading strategies', img: "img/ch1-extra1-en.svg", text: 'In an uptrend, do not chase an extended candle. Wait for a pullback toward support or a rising moving average, then look for confirmation that the move is resuming. In a downtrend, watch a pullback toward resistance and signs that the Bears are regaining the initiative. Place the stop where the idea is invalidated and calculate position size in advance. Do not countertrend trade without a separate plan.' },
            { title: 'Trend strength and ADX', img: "img/ch1-extra2-en.svg", text: 'ADX helps distinguish directional movement from a weak market. Low readings often accompany ranges, while a rising ADX can indicate a strengthening trend. The +DI and −DI lines add clues about which side is more active. Thresholds are not universal; test them on the instrument and timeframe you use.' }
            ,
            { title: 'Wave analysis: impulse and correction', img: 'img/ch1-advanced1-en.svg', text: 'Markets often alternate between directional impulses and pullbacks. In the classic Elliott model, an impulse commonly contains five waves in the direction of the larger move, while a correction often unfolds in three parts against it. This is a framework for scenario analysis, not a precise forecast. Start with the higher-timeframe trend and clear swing points; never force a count to fit your bias.' },
            { title: 'Elliott waves: rules and alternate count', img: 'img/ch1-advanced2-en.svg', text: 'In an impulse, waves 1, 3 and 5 move with the trend while waves 2 and 4 are pullbacks. In a standard impulse, wave 2 does not fully retrace wave 1, wave 3 is not the shortest motive wave, and wave 4 usually does not overlap wave 1 price territory. Diagonals and complex corrections also occur. Keep an alternate count and define the invalidation level.' },
            { title: 'Fibonacci: retracement grid 0.382–0.786', img: 'img/ch1-advanced3-en.svg', text: 'Anchor the grid to a clear impulse: from the swing low to swing high for an upswing (reverse the anchors for a downswing). The 0.382, 0.5 and 0.618 areas are commonly watched for pullback depth; 0.786 marks a deeper retracement. The color key shows each level in both notations: 0.618 = 61.8%, 0.5 = 50%, 0.382 = 38.2%, and 0.786 = 78.6%. The same level always keeps the same color. These are reference zones, not guaranteed reversals. Look for confluence with structure, support/resistance and candle confirmation.' },
            { title: 'Fibonacci extensions: 1.272 and 1.618 targets', img: 'img/ch1-advanced4-en.svg', text: 'After a confirmed resumption, extensions such as 1.272 and 1.618 can frame possible objectives. With a three-point tool, mark the impulse start, impulse end and correction end; projected levels estimate potential target areas. 1.618 is a reference, not a promise. Plan partial exits, manage protection by predefined rules and respect nearby supply or demand zones.' }
        ],
        practice: {
            img: "img/ch1-practice-en.svg",
            q: "Look at the chart: highs and lows rise one after another (HH and HL). What state of the market is this?",
            opts: ["Uptrend", "Downtrend", "Range (flat)"],
            correct: 1,
            ok: "This is an uptrend: the Bull Clan advances, highs and lows rise. Kenji nods approvingly.",
            no: [
                "Correct! Rising highs and lows mean an uptrend.",
                "This is not a downtrend: in a downtrend, highs and lows fall (LH and LL).",
                "This is not a range: in a range, price moves sideways without a clear direction."
            ]
        },
        questions: [
            {
                img: "img/ch1-test1-en.svg",
                q: "Highs and lows rise one after another (HH, HL). What trend is this?",
                opts: ["Uptrend", "Downtrend", "Range (flat)"],
                correct: 1,
                ok: "Correct! The Bull Clan advances: every high and low is higher than the previous one.",
                no: [
                    "This is an uptrend: highs and lows are rising.",
                    "This is an uptrend, not a downtrend: here we see HH and HL.",
                    "This is an uptrend, not a range: price is climbing, not moving sideways."
                ]
            },
            {
                img: "img/ch1-test2-en.svg",
                q: "Highs and lows fall one after another (LH, LL). What trend is this?",
                opts: ["Uptrend", "Range (flat)", "Downtrend"],
                correct: 3,
                ok: "Correct! The Bear Clan is stronger: every high and low is lower than the previous one.",
                no: [
                    "This is a downtrend, not an uptrend: here we see LH and LL.",
                    "This is a downtrend, not a range: price is falling, not moving sideways.",
                    "Correct! This is a downtrend."
                ]
            },
            {
                img: "img/ch1-test3-en.svg",
                q: "Price moves between horizontal bounds, and neither side can seize the advantage. What is this?",
                opts: ["Uptrend", "Range (flat)", "Downtrend"],
                correct: 2,
                ok: "Correct! This is a range: sideways movement without a clear direction.",
                no: [
                    "This is a range: in an uptrend, highs and lows rise.",
                    "Correct! This is a range — sideways movement within bounds.",
                    "This is a range: in a downtrend, highs and lows fall."
                ]
            },
            {
                img: "img/ch1-test4-en.svg",
                q: "Price bounced upward from the same area from below many times. What is this area?",
                opts: ["Support", "Resistance", "A random level without meaning"],
                correct: 1,
                ok: "Correct! This is support — an area where the Bull Clan was previously active. Levels are best treated as zones.",
                no: [
                    "Correct! This is support — a zone of Bull Clan activity.",
                    "This is support: resistance is an area where the Bear Clan was active.",
                    "The more often price reacted to an area, the more important it may be. This is support."
                ]
            },
            {
                img: "img/ch1-test5-en.svg",
                q: "On the lower timeframe there is a sharp drop, but the higher timeframe still shows an uptrend. What should you do?",
                opts: ["Call it a global reversal", "Ignore the higher timeframe completely", "Look at the higher timeframe: a local move is not a reversal"],
                correct: 3,
                ok: "Correct! Look at the big picture first. Do not mistake a local move for a global reversal.",
                no: [
                    "A local move on the lower TF is not yet a global reversal. Check the higher TF first.",
                    "The lower TF helps you see details, but the overall direction is defined by the higher TF.",
                    "Correct! The higher timeframe shows the big picture; the lower one shows only details."
                ]
            }
            ,
            { img: 'img/ch1-advanced4-en.svg', q: 'What does the 1.618 Fibonacci extension show?', opts: ['A guaranteed reversal price', 'A possible target area, not a guarantee', 'A mandatory entry level'], correct: 2, ok: 'Correct! A level is a reference; a decision still needs confirmation.', no: ['Not quite.', 'Correct!', 'Not quite.'] }
        ]
    }
};