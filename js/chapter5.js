/* =========================================
   CHAPTER5.JS — данные главы 5: Клан Ворона
   Искусство распознавать ложные пробои и ловушки
   ========================================= */
window.CHAPTER_CONFIG = {
    chapterNum: 5,
    bodyBg: 'bg-ch5',
    scrollKey: 'scroll_raven',
    cutsceneArrival: 'raven_arrival',
    cutsceneBeforeLesson: 'raven_before_lesson',
    cutsceneAfterTest: 'raven_after_test',
    musicMenu: 'master-saito',
    musicTest: 'music-battle-5',
    musicVictory: 'music-victory',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: 'need_cutscene_raven',
    heroImg: { male: 'img/ren-stage5.jpg', female: 'img/yuki-stage5.jpg' }
};
window.CHAPTER_DATA = {
    ru: {
        title: "Глава 5: Клан Ворона — искусство распознавать ловушки",
        intro: `За Бамбуковым лесом начинается перевал. Здесь нет широких дорог: узкие тропы ведут к воротам, которые то открываются, то захлопываются. Мастер Куро из Клана Ворона знает, как заманить противника за ложную границу и заставить его потерять строй.`,
        startBtn: "Начать обучение", practiceTitle: "Практика", goPracticeBtn: "К практике", goTestBtn: "Испытание Ворона",
        testTitle: "Испытание Ворона", testDesc: "Шесть раундов. Распознай ложный пробой, вынос за уровень и возвращение цены. Не принимай первый рывок за победу.",
        round: "Раунд:", livesText: "Жизни:", correct: "Верно!", error: "Ошибка!",
        winTitle: "Ты раскрыл ловушку", winText: "«Ты не бросился за первой тенью», — говорит Куро. «Теперь ты знаешь: выход за границу ещё не означает, что крепость захвачена. Возьми Свиток Ворона и отправляйся в земли Носорога». ",
        getRewardBtn: "Получить Свиток Ворона", loseTitle: "Ты попался на приманку", loseText: "Ворон исчезает в тумане. Ты принял короткий выпад за настоящий прорыв. Изучи подтверждение и попробуй снова.", retry: "Повторить испытание",
        modalScrollsTitle: "Свитки Знаний", btnOpenMap: "Карта Мира", btnBack: "Назад", scrollLocked: "Свиток ещё не найден. Пройди соответствующую главу, чтобы получить его.",
        scrollTitles: {
            dragon: "Свиток Дракона", snakes: "Свиток Змеи", bulls: "Свиток Быков", bears: "Свиток Медведей", raven: "Свиток Ворона", shield: "Свиток Мудрости",
            rhino: "Свиток Носорога"
        },
        infoTexts: {
            dragon: "Направление и структура рынка.", snakes: "Торговля внутри диапазона: границы, отскоки, объём и свечной контекст.", bulls: "Продолжение движения: импульсы, коррекции, флаги и треугольники.", bears: "Ослабление и возможные развороты тренда.", raven: "Ложные пробои, выносы за уровни, возврат в диапазон и подтверждение.", shield: "Защита капитала: стоп-лосс, тейк-профит, размер позиции и риск.",
            rhino: "Свиток Носорога. Стойкость, дисциплина и защита капитала перед лицом рыночных испытаний."
        },
        lessons: [
            { title: "Урок 1: Ложный пробой", img: "img/ch5-lesson1-ru.svg", text: `Иногда цена выходит за важную границу, но не может там удержаться и возвращается обратно. Это <strong>ложный пробой</strong>. В нашей саге Ворон открывает ворота лишь на мгновение, чтобы заманить атакующий отряд в ловушку.<br><br>Сам факт выхода за уровень ещё не подтверждает захват территории. Смотри, где закрылась свеча и что цена делает после выхода.<br><br><em>«Не всякая открытая дверь ведёт к победе».</em>` },
            { title: "Урок 2: Вынос за границу", img: "img/ch5-lesson2-ru.svg", text: `Цена может ненадолго выйти выше сопротивления или ниже поддержки, собрать стоп-приказы за уровнем и быстро вернуться. Такое движение часто называют <strong>снятием ликвидности</strong> или выносом за уровень.<br><br>Не приписывай рынку намерения. График показывает только движение цены и реакцию после него. Один вынос сам по себе не доказывает, кто именно действовал за границей.<br><br><em>«Ворон оставляет следы, но не раскрывает, кто стоял за засадой».</em>` },
            { title: "Урок 3: Подтверждение", img: "img/ch5-lesson3-ru.svg", text: `После выхода за границу дождись ответа рынка. Цена может закрыться обратно внутри диапазона, сформировать сильную свечу в обратную сторону или повторно проверить уровень и не пройти его.<br><br><strong>Подтверждение снижает неопределённость, но не даёт гарантии.</strong> Если картина неясна, правильное решение — остаться вне боя.<br><br><em>«Не атакуй по одному шороху. Дождись, пока противник покажет своё положение».</em>` },
            { title: "Урок 4: Ловушка или настоящий прорыв", img: "img/ch5-lesson4-ru.svg", text: `При настоящем пробое цена чаще удерживается за прежней границей, а уровень может стать опорой при ретесте. При ложном пробое цена возвращается обратно и не закрепляется снаружи.<br><br>Сравнивай закрытие свечи, последующее движение и объём. Ни один признак не работает без контекста. Не нужно входить в каждое движение — пропущенная сделка не является поражением.<br><br><em>«Ворон силён, пока ты торопишься. Терпение лишает его преимущества».</em>` }
            ,
            { title: 'Ложный пробой', img: "img/ch5-extra1-ru.svg", text: 'Цена выходит за границу уровня, привлекает участников, а затем быстро возвращается обратно. Это может быть ловушка, но не каждый возврат означает манипуляцию. Смотри на закрытие свечи, скорость возврата, объём и повторный тест уровня.' },
            { title: 'Подтверждение перед входом', img: "img/ch5-extra2-ru.svg", text: 'Не входи только потому, что цена коснулась уровня. Дождись признака отказа от продолжения: возврата за уровень, сильной встречной свечи или неудачного повторного пробоя. Заранее определи точку отмены сценария и не увеличивай риск из желания отыграться.' }
            ,
            { title: 'Ложный пробой уровня Фибоначчи', img: 'img/ch5-advanced1-ru.svg', text: 'Цена может ненадолго выйти за уровень коррекции или локальный экстремум, собрать стопы и вернуться обратно. Ворон ищет не само касание, а неудачу закрепления: возврат внутрь зоны, закрытие свечи и подтверждение последующим движением. Сильнее всего сценарий, когда ложный пробой совпадает с важной структурной зоной или уровнем Фибоначчи.' },
            { title: 'Слияние сигналов: структура, объём и Фибоначчи', img: 'img/ch5-advanced2-ru.svg', text: 'Не собирай индикаторы ради количества. Выбери несколько независимых подтверждений: направление старшего таймфрейма, структуру максимумов и минимумов, реакцию у уровня Фибоначчи, объём и свечной сигнал. Если все признаки зависят от одного и того же движения цены, они не являются полностью независимыми. Отсутствие подтверждения — тоже результат анализа.' },
            { title: 'Тактика Ворона: ждать возврата в диапазон', img: 'img/ch5-advanced3-ru.svg', text: 'После выноса за границу диапазона не преследуй цену. Отметь экстремум выноса, дождись возврата внутрь и проверь, удерживает ли рынок прежнюю границу с обратной стороны. Возможный вход рассматривают после подтверждения, а стоп размещают за экстремумом ложного пробоя. Если цена закрепилась снаружи, гипотеза ловушки теряет силу.' }
        ],
        practice: { img: "img/ch5-practice-ru.svg", q: "Цена вышла выше сопротивления, но свеча закрылась обратно внутри диапазона. Какой сценарий нужно рассмотреть?", opts: ["Возможный ложный пробой", "Подтверждённый восходящий тренд", "Гарантированный разворот"], correct: 1, ok: "Верно! Возврат внутрь диапазона после выхода за уровень может указывать на ложный пробой. Дождись дополнительного подтверждения.", no: ["Верно! Это возможный ложный пробой, но нужен контекст и подтверждение.", "Одного выхода за уровень недостаточно, особенно если закрытие вернулось внутрь.", "Ни один отдельный сигнал не гарантирует разворот."] },
        questions: [
            { img: "img/ch5-test1-ru.svg", q: "Цена вышла выше сопротивления, но закрылась обратно под ним. Что это может быть?", opts: ["Ложный пробой", "Подтверждённый пробой", "Таймфрейм"], correct: 1, ok: "Верно! Возврат под сопротивление после выхода выше него может быть ложным пробоем.", no: ["Верно! Это возможный ложный пробой.", "Для подтверждения важно удержание цены за границей, а не возврат под неё.", "Таймфрейм — это период графика, а не тип движения."] },
            { img: "img/ch5-test2-ru.svg", q: "Цена ненадолго опустилась ниже поддержки и быстро вернулась выше. Что важно проверить?", opts: ["Только цвет фона графика", "Сразу увеличить позицию", "Закрытие свечи и дальнейшую реакцию цены"], correct: 3, ok: "Верно! Нужно оценить закрытие и дальнейшее поведение цены. Один вынос не даёт готового сигнала.", no: ["Цвет фона не помогает оценить пробой.", "Увеличивать позицию на неподтверждённом движении опасно.", "Верно! Закрытие и последующая реакция помогают оценить, был ли пробой принят рынком."] },
            { img: "img/ch5-test3-ru.svg", q: "Что означает снятие ликвидности за уровнем?", opts: ["Тренд гарантированно меняется", "Цена кратко проходит за уровень, где могут находиться стоп-приказы", "Объём всегда становится нулевым"], correct: 2, ok: "Верно! За очевидными уровнями могут располагаться стоп-приказы. Краткий выход за границу называют выносом или снятием ликвидности.", no: ["Такое движение не гарантирует разворот.", "Верно! Это краткий выход за область, где могут быть скоплены стоп-приказы.", "Объём не обязан становиться нулевым."] },
            { img: "img/ch5-test4-ru.svg", q: "После пробоя цена вернулась к прежнему сопротивлению сверху и удержалась над ним. Как это называют?", opts: ["Ретест", "Дивергенция", "Доджи"], correct: 1, ok: "Верно! Возврат к пробитому уровню и удержание над ним — ретест.", no: ["Верно! Это ретест уровня.", "Дивергенция — расхождение цены и индикатора.", "Доджи — свеча с близкими ценами открытия и закрытия."] },
            { img: "img/ch5-test5-ru.svg", q: "Ты не уверен, был ли пробой настоящим. Какое решение допустимо?", opts: ["Убрать защитный стоп", "Войти на максимальный объём", "Подождать подтверждения или пропустить сделку"], correct: 3, ok: "Верно! Ожидание и отказ от неясной сделки — полноценные решения.", no: ["Отказ от стопа не делает сценарий безопаснее.", "Максимальный объём усиливает риск без подтверждения.", "Верно! Неопределённость — повод ждать или отказаться от входа."] },
            { img: 'img/ch5-advanced1-ru.svg', q: 'Цена вышла за уровень Фибоначчи и быстро вернулась. Что важно проверить?', opts: ['Только значение уровня без графика', 'Закрепление за уровнем и дальнейшую реакцию', 'Немедленно войти против движения'], correct: 2, ok: 'Верно! Уровень — ориентир, а решение требует подтверждения.', no: ['Неверно.', 'Верно!', 'Неверно.'] }
        ]
    },
    en: {
        title: "Chapter 5: Raven Clan — the Art of Spotting Traps",
        intro: `Beyond the Bamboo Forest lies a mountain pass. Narrow paths lead to gates that open and close in an instant. Master Kuro of the Raven Clan knows how to lure an opponent beyond a false boundary and break its formation.`,
        startBtn: "Start Training", practiceTitle: "Practice", goPracticeBtn: "To Practice", goTestBtn: "Trial of the Raven", testTitle: "Trial of the Raven", testDesc: "Six rounds. Recognize a false breakout, a sweep beyond a level and a return in range. Do not mistake the first lunge for victory.",
        round: "Round:", livesText: "Lives:", correct: "Correct!", error: "Wrong!", winTitle: "You exposed the trap", winText: `"You did not chase the first shadow," says Kuro. "Now you know that crossing a boundary does not mean the fortress has been captured. Take the Raven Scroll and seek the Rhino Lands."`, getRewardBtn: "Receive the Raven Scroll", loseTitle: "You fell for the bait", loseText: "The Raven disappears into the mist. You mistook a brief feint for a true breakthrough. Study confirmation and try again.", retry: "Try Again",
        modalScrollsTitle: "Scrolls of Knowledge", btnOpenMap: "World Map", btnBack: "Back", scrollLocked: "This scroll has not been found yet. Complete the corresponding chapter to earn it.",
        scrollTitles: {
            dragon: "Dragon Scroll", snakes: "Snake Scroll", bulls: "Bull Scroll", bears: "Bear Scroll", raven: "Raven Scroll", shield: "Scroll of Wisdom",
            rhino: "Rhino Scroll"
        },
        infoTexts: {
            dragon: "Market direction and structure.", snakes: "Range trading: boundaries, rebounds, volume and candle context.", bulls: "Continuation: impulses, corrections, flags and triangles.", bears: "Trend weakness and possible reversals.", raven: "False breakouts, sweeps beyond levels, return into range and confirmation.", shield: "Capital protection: stop-loss, take-profit, position size and risk.",
            rhino: "The Rhino Scroll. Resilience, discipline and capital protection through market trials."
        },
        lessons: [
            { title: "Lesson 1: False Breakout", img: "img/ch5-lesson1-en.svg", text: `Sometimes price moves beyond an important boundary but cannot hold there and returns inside. This is a <strong>false breakout</strong>. In our saga, the Raven opens the gate for a moment to lure an attacking squad into a trap.<br><br>A move beyond a level does not prove that the territory has been captured. Watch where the candle closes and what price does next.<br><br><em>"Not every open gate leads to victory."</em>` },
            { title: "Lesson 2: Sweep Beyond a Boundary", img: "img/ch5-lesson2-en.svg", text: `Price may briefly move above resistance or below support, reach stop orders beyond the level and quickly return. This is often called a <strong>liquidity sweep</strong>.<br><br>Do not assign intentions to the market. A chart only shows price movement and the reaction that follows. One sweep alone does not prove who acted beyond the boundary.<br><br><em>"The Raven leaves tracks, but does not reveal who waited in the ambush."</em>` },
            { title: "Lesson 3: Confirmation", img: "img/ch5-lesson3-en.svg", text: `After a move beyond a boundary, wait for the market's response. Price may close back inside the range, form a strong candle in the opposite direction or retest the level and fail to pass it.<br><br><strong>Confirmation reduces uncertainty but does not guarantee an outcome.</strong> If the picture is unclear, staying out of the fight is a valid decision.<br><br><em>"Do not attack at the first rustle. Wait until the opponent reveals its position."</em>` },
            { title: "Lesson 4: Trap or Real Breakout", img: "img/ch5-lesson4-en.svg", text: `In a genuine breakout, price more often holds beyond the former boundary, and the level may act as support or resistance on a retest. In a false breakout, price returns inside and fails to establish itself outside.<br><br>Compare the candle close, subsequent movement and volume. No single clue works without context. You do not need to enter every move — a missed trade is not a defeat.<br><br><em>"The Raven is strongest while you hurry. Patience takes away its advantage."</em>` }
            ,
            { title: 'False breakout', img: "img/ch5-extra1-en.svg", text: 'Price moves beyond a level, attracts participants, then quickly returns inside. This may be a trap, but not every failed move is manipulation. Watch the candle close, speed of return, volume and the next test of the level.' },
            { title: 'Confirmation before entry', img: "img/ch5-extra2-en.svg", text: 'Do not enter merely because price touched a level. Wait for evidence that continuation failed: a close back inside, a strong opposing candle or a failed second breakout. Define invalidation in advance and never increase risk to recover a loss.' }
            ,
            { title: 'False break of a Fibonacci level', img: 'img/ch5-advanced1-en.svg', text: 'Price can briefly move beyond a retracement level or local swing, trigger stops and return. The Raven watches for failure to hold: a move back into the area, a candle close and follow-through confirmation. The setup is more meaningful when the false break occurs at an important structural zone or Fibonacci confluence.' },
            { title: 'Confluence: structure, volume and Fibonacci', img: 'img/ch5-advanced2-en.svg', text: 'Do not stack indicators just to increase their number. Choose a few distinct checks: higher-timeframe direction, swing structure, reaction at a Fibonacci area, volume and candle confirmation. If all clues depend on the same price movement, they are not fully independent. Lack of confirmation is also a valid analytical outcome.' },
            { title: 'Raven tactic: wait for the return into the range', img: 'img/ch5-advanced3-en.svg', text: 'After a sweep beyond a range boundary, do not chase price. Mark the sweep extreme, wait for a return inside and check whether the market holds the former boundary from the other side. Consider an entry only after confirmation, with invalidation beyond the false-break extreme. If price establishes itself outside, the trap hypothesis weakens.' }
        ],
        practice: { img: "img/ch5-practice-en.svg", q: "Price moves above resistance, but the candle closes back inside the range. Which scenario should you consider?", opts: ["A possible false breakout", "A confirmed uptrend", "A guaranteed reversal"], correct: 1, ok: "Correct! A return into the range after moving beyond a level may indicate a false breakout. Wait for additional confirmation.", no: ["Correct! This may be a false breakout, but context and confirmation matter.", "One move beyond a level is not enough, especially if the close returns inside.", "No single signal guarantees a reversal."] },
        questions: [
            { img: "img/ch5-test1-en.svg", q: "Price moves above resistance but closes back below it. What could this be?", opts: ["A false breakout", "A confirmed breakout", "A timeframe"], correct: 1, ok: "Correct! A return below resistance after moving above it may be a false breakout.", no: ["Correct! This may be a false breakout.", "Confirmation requires price to hold beyond the boundary, not return below it.", "A timeframe is a chart period, not a type of move."] },
            { img: "img/ch5-test2-en.svg", q: "Price briefly falls below support and quickly returns above it. What should you check?", opts: ["Only the chart background", "Immediately increase position size", "The candle close and the next price reaction"], correct: 3, ok: "Correct! Assess the close and subsequent price behavior. One sweep is not a complete signal.", no: ["The background color does not help assess a breakout.", "Increasing position size on an unconfirmed move is dangerous.", "Correct! The close and following reaction help assess whether the breakout was accepted."] },
            { img: "img/ch5-test3-en.svg", q: "What does a liquidity sweep beyond a level mean?", opts: ["The trend is guaranteed to reverse", "Price briefly moves beyond a level where stop orders may be located", "Volume always becomes zero"], correct: 2, ok: "Correct! Stop orders may gather beyond obvious levels. A brief move beyond the boundary is often called a sweep.", no: ["Such a move does not guarantee a reversal.", "Correct! It is a brief move into an area where stop orders may be clustered.", "Volume does not have to become zero."] },
            { img: "img/ch5-test4-en.svg", q: "After a breakout, price returns to the former resistance from above and holds. What is this called?", opts: ["A retest", "A divergence", "A doji"], correct: 1, ok: "Correct! A return to a broken level and holding above it is a retest.", no: ["Correct! This is a retest.", "A divergence is a mismatch between price and an indicator.", "A doji is a candle with similar open and close prices."] },
            { img: "img/ch5-test5-en.svg", q: "You are not sure whether a breakout is genuine. What is a valid decision?", opts: ["Remove the protective stop", "Enter with maximum size", "Wait for confirmation or skip the trade"], correct: 3, ok: "Correct! Waiting or declining an unclear trade are both valid decisions.", no: ["Removing a stop does not make the scenario safer.", "Maximum size increases risk without confirmation.", "Correct! Uncertainty is a reason to wait or skip the entry."] },
            { img: 'img/ch5-advanced1-en.svg', q: 'Price moves beyond a Fibonacci level and quickly returns. What should you check?', opts: ['Only the level value without the chart', 'Whether price holds beyond the level and its follow-through', 'Immediately enter against the move'], correct: 2, ok: 'Correct! A level is a reference; a decision still needs confirmation.', no: ['Not quite.', 'Correct!', 'Not quite.'] }
        ]
    }
};
(function () {
    if (localStorage.getItem('playerGender') !== 'female') return;
    var pairs = [
        ['Ты раскрыл ловушку', 'Ты раскрыла ловушку'],

    ];
    if (window.I18n && typeof window.I18n.applyTextPatch === 'function') {
        window.I18n.applyTextPatch(window.CHAPTER_DATA, pairs);
        window.I18n.applyTextPatch(window.CHAPTER_CONFIG, pairs);
    }
})();
