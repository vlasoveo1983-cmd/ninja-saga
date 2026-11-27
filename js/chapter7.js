/* =========================================
   CHAPTER7.JS — данные главы 7: Теневой Замок
   Финальное испытание
   ========================================= */

window.CHAPTER_CONFIG = {
    chapterNum: 7,
    bodyBg: 'bg-ch7',
    scrollKey: 'scroll_wisdom',
    cutsceneArrival: 'shadow_arrival',
    cutsceneBeforeLesson: 'shadow_before_lesson',
    cutsceneAfterTest: 'shadow_victory',
    musicMenu: 'shadow',
    musicTest: 'shadow-battle',
    musicVictory: 'final-end',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: 'need_cutscene_shadow',
    heroImg: { male: 'img/ren-stage7.jpg', female: 'img/yuki-stage7.jpg' }
};

window.CHAPTER_DATA = {
    ru: {
        title: "Глава 7: Теневой Замок — финальное испытание",
        intro: `Замок Тени. Небо цвета остывшего угля, а вместо стен — графики, уходящие в темноту. <span class="master-name">Тень Рынка</span> ждёт внутри. «Шесть кланов научили тебя видеть. Но видеть — не значит действовать. Здесь каждый график — это решение: открыть, подождать или отказаться. Докажи, что ты не просто ученик. Докажи, что ты — мастер».`,
        startBtn: "Начать обучение",
        practiceTitle: "Практика",
        goPracticeBtn: "К практике",
        goTestBtn: "Испытание Тени",
        testTitle: "Испытание Тени",
        testDesc: "Десять раундов без права на ошибку. Полный анализ графика: направление, структура, уровни, объём, модели, риск и итоговое решение — открыть, подождать или отказаться.",
        round: "Раунд:", livesText: "Жизни:",
        correct: "Верно!",
        error: "Ошибка!",
        winTitle: "Тень Рынка повержена — ты Мастер",
        winText: "Тень Рынка распадается на осколки света. Наставники шести кланов стоят рядом: Дракон, Змея, Бык, Медведь, Ворон и Мастер Носорог. «Свиток Мудрости уже хранит твою защиту, а путь шести кланов завершён. Печати Кодекса ниндзя сняты». Ты — Мастер.",
        getRewardBtn: "Получить Свиток Мудрости",
        loseTitle: "Тень поглотила тебя",
        loseText: "Тень Рынка смеётся: знание без дисциплины — это просто любопытство. Пройди все десять раундов без единой ошибки — и Замок падёт.",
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
            raven: "Свиток Ворона",
            rhino: "Свиток Носорога",
            wisdom: "Свиток Мудрости"
        },
        infoTexts: {
            dragon: "Свиток Дракона. Учит видеть направление рынка: три состояния цены, структуру максимумов и минимумов, зоны поддержки и сопротивления, таймфреймы.",
            snakes: "Свиток Змеи. Учит тактике бокового сражения: границы диапазона, отскоки, объём и свечной контекст.",
            bulls: "Свиток Быков. Учит искусству продолжения движения: импульсы, коррекции, флаги, треугольники, пробой и ретест.",
            bears: "Свиток Медведей. Учит распознавать развороты: ослабление тренда, голова и плечи, двойные вершины и днища, клинья, дивергенция.",
            raven: "Свиток Ворона. Учит распознавать ложные пробои, выносы за уровни, возврат в диапазон и ждать подтверждения.",
            shield: "Свиток Мудрости. Учит защищать капитал: стоп-лосс, размер позиции, риск/прибыль и психология торговли.",
            wisdom: "Свиток Мудрости. Учит защищать капитал: стоп-лосс, размер позиции, риск/прибыль и психология торговли.",
            rhino: "Свиток Носорога. Стойкость, дисциплина и защита капитала перед лицом рыночных испытаний."
        },
        lessons: [
            {
                title: "Урок 1: 10 шагов комплексного анализа — от структуры до SL, TP и R:R",
                img: "img/ch7-lesson1-ru.svg",
                text: `Соединение всех кланов и правил риск-менеджмента в единый чек-лист:<br>• <strong>Структура тренда</strong> (HH/HL или LL/LH) и старший контекст.<br>• <strong>Ключевые уровни и Фибоначчи</strong> для оценки зон реакции.<br>• <strong>Подтверждение объёмом и осциллятором</strong> — есть ли сила за движением.<br>• <strong>Логика отмены сценария (SL)</strong>, <strong>цель (TP)</strong> и соотношение риск/прибыль (<strong>R:R не хуже 1:2</strong>).<br><br>Сначала контекст, структура и фильтрация — затем план риска и само решение.`
            },
            {
                title: "Урок 2: Трендовое продолжение — Фибоначчи, объём и защита стопом",
                img: "img/ch7-lesson2-ru.svg",
                text: `Вход на откате в зону <strong>0.5–0.618</strong> по восходящему тренду:<br>• На коррекции <strong>объём снижается</strong>, давление продавцов ослабевает.<br>• При возобновлении движения вверх появляется <strong>новый импульс с ростом объёма</strong>.<br>• Защитный стоп (<strong>SL</strong>) ставится за коррекцией / уровнем отмены сценария, а цель (<strong>TP</strong>) строится с потенциалом <strong>R:R 1:3</strong>.`
            },
            {
                title: "Урок 3: Разворот у сопротивления — дивергенция RSI и стоп за экстремумом",
                img: "img/ch7-lesson3-ru.svg",
                text: `Реакция цены на сильное сопротивление в сочетании с <strong>медвежьей дивергенцией RSI</strong>:<br>• Цена обновляет максимум (или формирует вершину у сопротивления), а <strong>RSI рисует более низкий пик</strong>.<br>• Защитный стоп размещается <strong>за локальным максимумом</strong> (экстремумом), чтобы отсечь сценарий пробоя.<br>• Цель (<strong>TP</strong>) ориентируется на ближайшую поддержку с учётом приемлемого R:R.`
            },
            {
                title: "Урок 4: Ложный пробой поддержки — вынос ликвидности и возврат",
                img: "img/ch7-lesson4-ru.svg",
                text: `Сценарий ловушки и выноса стопов под поддержкой:<br>• Цена делает <strong>прокол поддержки</strong>, собирая ликвидность, и <strong>быстро возвращается внутрь</strong> диапазона/структуры.<br>• Стоп (<strong>SL</strong>) ставится <strong>за тенью выноса</strong>, а цель (<strong>TP</strong>) — у противоположной границы или ближайшего сопротивления.`
            },
            {
                title: "Урок 5: Дисциплина отказа («NO TRADE») при слабом контексте",
                img: "img/ch7-lesson5-ru.svg",
                text: `Когда лучший вход — это отказ от сделки (<strong>NO TRADE</strong>):<br>• <strong>Пробой на низком объёме</strong> без подтверждения участников.<br>• <strong>Плохое соотношение риск/прибыль</strong> (например, <strong>R:R 1:0.6</strong>) или <strong>противоречие старшему тренду</strong>.<br>• Дисциплинированный отказ сохраняет капитал для качественных сетапов.`
            }
        ],
        practice: {
            img: "img/ch7-practice-ru.svg",
            q: "Цена откатила в зону Фибоначчи 0.618 по тренду при снижении объёма на откате и росте на импульсе, стоп за коррекцией, цель даёт R:R 1:2.5. Какое решение выбрать?",
            opts: [
                "Войти без стопа и увеличить объём в 3 раза",
                "Открыть сделку по плану: Фибо 0.618, объём и стоп за коррекцией дают R:R 1:2.5",
                "Игнорировать объём и уровень отмены — войти наугад"
            ],
            correct: 2,
            ok: "Верно! Совпадение тренда, зоны Фибоначчи 0.618, объёмного подтверждения, защитного стопа за коррекцией и R:R 1:2.5 формирует взвешенный сценарий.",
            no: [
                "Работа без стопа и завышение объёма нарушают базовую защиту капитала.",
                "Верно! Сетап у 0.618 с подтверждением, стопом за коррекцией и R:R 1:2.5 соответствует правилам.",
                "Игнорирование объёма и точки отмены превращает анализ в угадывание."
            ]
        },
        questions: [
            {
                img: "img/ch7-test1-ru.svg",
                q: "Раунд 1. Восходящий тренд, откат к 0.618 и рост объёма. Где ставится SL и как строится TP при R:R 1:2.5?",
                opts: [
                    "SL в случайной точке, TP меньше размера стопа",
                    "Без SL, цель — любой случайный тик",
                    "SL за зоной отмены коррекции, TP на расстоянии 2.5 риска от входа"
                ],
                correct: 3,
                ok: "Верно! SL ставится за зоной отмены коррекции, а TP задаётся с учётом R:R 1:2.5.",
                no: [
                    "Неверный риск-менеджмент: стоп и цель должны опираться на структуру и R:R.",
                    "Торговля без стопа и расчёта цели противоречит правилам главы.",
                    "Верно! SL за зоной отмены и TP с потенциалом R:R 1:2.5 задают чёткий план."
                ]
            },
            {
                img: "img/ch7-test2-ru.svg",
                q: "Раунд 2. Уровень сопротивления и медвежья дивергенция RSI. Каков корректный защитный шаг и цель?",
                opts: [
                    "Стоп за локальной вершиной, цель у ближайшей поддержки вниз",
                    "Стоп прямо внутри сопротивления, цель выше максимума",
                    "Вход без стопа против импульса"
                ],
                correct: 1,
                ok: "Верно! Стоп ставится за вершиной (экстремумом), а цель направлена к ближайшей поддержке.",
                no: [
                    "Верно! Стоп за вершиной защищает от пробоя, а цель — ближайшая поддержка.",
                    "Слишком близкий стоп и цель вопреки направлению сделки ошибочны.",
                    "Вход без стопа при развороте создаёт неконтролируемый риск."
                ]
            },
            {
                img: "img/ch7-test3-ru.svg",
                q: "Раунд 3. Ложный пробой поддержки с быстрым возвратом внутрь. Где разместить стоп и цель?",
                opts: [
                    "Стоп выше верхней границы, цель ниже тени выноса",
                    "Стоп за тенью выноса, цель у верхней границы / сопротивления",
                    "Без стопа, ждать возврата к минимуму"
                ],
                correct: 2,
                ok: "Верно! При ложном пробое поддержки стоп ставят за тенью выноса, а цель нацеливают к верхней границе или сопротивлению.",
                no: [
                    "Направление стопа и цели перепутано.",
                    "Верно! Тень выноса — естественная точка отмены, а цель — верхняя граница/сопротивление.",
                    "Без стопа сценарий не имеет точки отмены при новом провале."
                ]
            },
            {
                img: "img/ch7-test4-ru.svg",
                q: "Раунд 4. Сильный импульс → флаг → пробой и ретест с потенциалом R:R 1:3. Как оценить сетап?",
                opts: [
                    "Обязательный отказ из-за наличия флага",
                    "Покупка до формирования импульса и пробоя",
                    "Качественное продолжение тренда при удержании ретеста и R:R 1:3"
                ],
                correct: 3,
                ok: "Верно! Импульс, флаг, пробой с ретестом и R:R 1:3 — сильный сценарий продолжения при соблюдении условий.",
                no: [
                    "Флаг после импульса — классическая модель продолжения, а не повод для отказа.",
                    "Вход до формирования структуры и подтверждения преждевременен.",
                    "Верно! Удержание ретеста после пробоя флага и R:R 1:3 поддерживают продолжение."
                ]
            },
            {
                img: "img/ch7-test5-ru.svg",
                q: "Раунд 5. Пробой на слабом объёме с соотношением R:R 1:0.5. Какое решение верное?",
                opts: [
                    "Отказаться от сделки (NO TRADE) — слабый объём и плохой R:R",
                    "Открыть сделку на весь депозит",
                    "Перенести стоп подальше, чтобы улучшить R:R"
                ],
                correct: 1,
                ok: "Верно! Пробой без объёма и R:R 1:0.5 — повод отказаться от сделки (NO TRADE).",
                no: [
                    "Верно! При слабом объёме и R:R 1:0.5 правильный выбор — отказ от входа.",
                    "Заходить на весь депозит в слабом сетапе — грубое нарушение риска.",
                    "Отодвигание стопа ради вида R:R разрушает дисциплину."
                ]
            },
            {
                img: "img/ch7-test6-ru.svg",
                q: "Раунд 6. Откат к Фибоначчи 0.5 и подтверждающая свеча. На что опираться при входе и постановке стопа?",
                opts: [
                    "На вход без подтверждения до закрытия свечи",
                    "На подтверждающую свечу у 0.5 и стоп за точкой отмены отката",
                    "На стоп внутри зоны входа без запаса"
                ],
                correct: 2,
                ok: "Верно! Подтверждающая свеча у уровня 0.5 и стоп за структурной точкой отмены формируют надёжный план.",
                no: [
                    "Вход до формирования подтверждающей свечи повышает риск ложного отскока.",
                    "Верно! Подтверждение у 0.5 и стоп за откатом задают логику сделки.",
                    "Слишком близкий стоп часто выбивается рыночным шумом."
                ]
            },
            {
                img: "img/ch7-test7-ru.svg",
                q: "Раунд 7. Отбой от верхней границы диапазона при высоком RSI. Где логично искать цель?",
                opts: [
                    "Далеко за пределами диапазона без подтверждения пробоя",
                    "Цель не требуется при работе в диапазоне",
                    "У нижней границы диапазона (с учётом структуры и риска)"
                ],
                correct: 3,
                ok: "Верно! При отбое от верхней границы диапазона при высоком RSI логичная цель — нижняя граница диапазона.",
                no: [
                    "Ждать выход за диапазон без пробоя часто не оправдано в боковике.",
                    "Цель сделки нужно определять заранее.",
                    "Верно! В диапазоне движение от верхней границы естественно направлено к нижней."
                ]
            },
            {
                img: "img/ch7-test8-ru.svg",
                q: "Раунд 8. Конфликт старшего и младшего таймфреймов. Как поступить с учётом старшего контекста и риска?",
                opts: [
                    "Учесть старший контекст: подождать согласования или снизить/ограничить риск",
                    "Полностью проигнорировать старший таймфрейм",
                    "Увеличить риск при противоречии таймфреймов"
                ],
                correct: 1,
                ok: "Верно! Старший таймфрейм задаёт главный контекст; при конфликте ТФ лучше ждать ясности или жёстко ограничивать риск.",
                no: [
                    "Верно! Старший контекст важнее локального шума, а риск требует строгого контроля.",
                    "Игнорировать старший ТФ — частая ошибка против основного тренда.",
                    "Увеличивать риск в условиях неопределённости недопустимо."
                ]
            },
            {
                img: "img/ch7-test9-ru.svg",
                q: "Раунд 9. Риск 1%, стоп 2 ед., цель +4 ед. Чему равно R:R и как рассчитывается размер позиции?",
                opts: [
                    "R:R 1:0.5; размер позиции = (1% от капитала) × 2 ед.",
                    "R:R 1:2; размер позиции = (1% от капитала) / 2 ед.",
                    "R:R 1:4; размер позиции не зависит от стопа"
                ],
                correct: 2,
                ok: "Верно! При стопе 2 ед. и цели +4 ед. R:R составляет 1:2, а размер позиции равен (денежный риск 1%) / 2.",
                no: [
                    "Неверный расчёт R:R и формулы размера позиции.",
                    "Верно! Цель +4 при стопе 2 даёт R:R 1:2, а размер позиции делится на величину стопа.",
                    "Размер позиции всегда привязан к дистанции стопа и допустимому риску."
                ]
            },
            {
                img: "img/ch7-test10-ru.svg",
                q: "Раунд 10. Тренд, Фибо 0.618, объём, RSI и R:R 1:2.5 сходятся в пользу сценария. Каков финальный синтез?",
                opts: [
                    "Отбросить все индикаторы и уровни на последнем шаге",
                    "Войти без плана выхода при любом исходе",
                    "Все факторы согласованы: действовать по плану с чёткими SL, TP и контролем риска"
                ],
                correct: 3,
                ok: "Верно! Когда структура, Фибо 0.618, объём, RSI и R:R 1:2.5 согласованы, мастер действует дисциплинированно по плану.",
                no: [
                    "Отказ от накопленного анализа на финальном шаге лишает сделку обоснования.",
                    "Отсутствие плана выхода нарушает главный принцип главы.",
                    "Верно! Синтез структуры, уровней, объёма, осциллятора и R:R 1:2.5 задаёт цельное решение."
                ]
            }
        ]
    },
    en: {
        title: "Chapter 7: The Shadow Castle — the Final Trial",
        intro: `The Shadow Castle. A sky the color of cooled coal, and instead of walls — charts sinking into darkness. The <span class="master-name">Shadow of the Market</span> waits inside. "Six clans taught you to see. But seeing is not acting. Here every chart is a decision: open, wait or decline. Prove that you are not merely a student. Prove that you are a master."`,
        startBtn: "Start Training",
        practiceTitle: "Practice",
        goPracticeBtn: "To Practice",
        goTestBtn: "Trial of the Shadow",
        testTitle: "Trial of the Shadow",
        testDesc: "Ten rounds, no mistakes allowed. Full chart analysis: direction, structure, levels, volume, patterns, risk and the final decision — open, wait or decline.",
        round: "Round:", livesText: "Lives:",
        correct: "Correct!",
        error: "Wrong!",
        winTitle: "The Market Shadow is defeated — You are a Master",
        winText: `The Market Shadow breaks into shards of light. The mentors of the six clans stand side by side: Dragon, Snake, Bull, Bear, Raven — and the Rhino Master. "The Scroll of Wisdom already guards your protection, and the path of the six clans is complete. The seals of the Ninja Codex are broken." You are a Master.`,
        getRewardBtn: "Get Scroll of Wisdom",
        loseTitle: "The shadow has swallowed you",
        loseText: "The Shadow of the Market laughs: knowledge without discipline is mere curiosity. Complete all ten rounds without a single mistake — and the Castle will fall.",
        retry: "Try Again",
        modalScrollsTitle: "Scrolls of Knowledge",
        btnOpenMap: "World Map",
        btnBack: "Back",
        scrollLocked: "This scroll has not been found yet. Complete the corresponding chapter to earn it.",
        scrollTitles: {
            dragon: 'Dragon Scroll',
            snakes: 'Snake Scroll',
            bulls: 'Bull Scroll',
            bears: 'Bear Scroll',
            raven: 'Raven Scroll',
            rhino: 'Rhino Scroll',
            wisdom: 'Scroll of Wisdom'
        },
        infoTexts: {
            dragon: "The Dragon Scroll. Teaches you to see the market's direction: three states of price, the structure of highs and lows, support and resistance zones, timeframes.",
            snakes: "The Snake Scroll. Teaches range tactics: boundaries, rebounds, volume and candle context.",
            bulls: "The Bull Scroll. Teaches the art of continuation: impulses, corrections, flags, triangles, breakouts and retests.",
            bears: "The Bear Scroll. Teaches you to recognize reversals: weakening trends, head and shoulders, double tops and bottoms, wedges, divergence.",
            raven: "The Raven Scroll. Teaches you to spot false breakouts, sweeps beyond levels, returns into range and waiting for confirmation.",
            shield: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position sizing, risk/reward and trading psychology.",
            wisdom: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position sizing, risk/reward and trading psychology.",
            rhino: "The Rhino Scroll. Resilience, discipline and capital protection through market trials."
        },
        lessons: [
            {
                title: "Lesson 1: 10 Steps of Comprehensive Analysis — From Structure to SL, TP and R:R",
                img: "img/ch7-lesson1-en.svg",
                text: `Combining all clans and risk-management rules into one checklist:<br>• <strong>Trend structure</strong> (HH/HL or LL/LH) and higher-timeframe context.<br>• <strong>Key levels and Fibonacci</strong> to map reaction zones.<br>• <strong>Volume and oscillator confirmation</strong> behind the move.<br>• <strong>Invalidation logic (SL)</strong>, <strong>target (TP)</strong> and risk/reward ratio (<strong>R:R at least 1:2</strong>).<br><br>Context, structure and filters come first — risk plan and final decision follow.`
            },
            {
                title: "Lesson 2: Trend Continuation — Fibonacci, Volume and Stop Protection",
                img: "img/ch7-lesson2-en.svg",
                text: `Pullback entry into the <strong>0.5–0.618</strong> zone in an uptrend:<br>• <strong>Volume fades</strong> during the pullback as selling pressure eases.<br>• A <strong>new impulse with rising volume</strong> confirms trend resumption.<br>• Protective stop (<strong>SL</strong>) sits beyond the pullback / invalidation level, with target (<strong>TP</strong>) aiming for <strong>R:R 1:3</strong>.`
            },
            {
                title: "Lesson 3: Resistance Reversal — RSI Divergence and Stop Beyond Extreme",
                img: "img/ch7-lesson3-en.svg",
                text: `Price reaction at strong resistance paired with <strong>bearish RSI divergence</strong>:<br>• Price makes a higher/test high at resistance while <strong>RSI prints a lower peak</strong>.<br>• Protective stop is placed <strong>beyond the local high</strong> (extreme) against breakout continuation.<br>• Target (<strong>TP</strong>) aims toward nearby support with a sound R:R.`
            },
            {
                title: "Lesson 4: False Support Breakdown — Liquidity Sweep and Reclaim",
                img: "img/ch7-lesson4-en.svg",
                text: `Liquidity sweep below support followed by a quick reclaim:<br>• Price <strong>pierces support</strong>, sweeps stops, and <strong>quickly returns inside</strong> the range or structure.<br>• Stop (<strong>SL</strong>) goes <strong>beyond the sweep wick</strong>, with target (<strong>TP</strong>) toward the opposite range boundary or resistance.`
            },
            {
                title: "Lesson 5: Discipline of Passing («NO TRADE») in Weak Context",
                img: "img/ch7-lesson5-en.svg",
                text: `When the right move is standing aside (<strong>NO TRADE</strong>):<br>• <strong>Low-volume breakout</strong> lacking participation.<br>• <strong>Poor risk/reward</strong> (such as <strong>R:R 1:0.6</strong>) or <strong>higher-timeframe conflict</strong>.<br>• Disciplined refusal preserves capital for high-quality setups.`
            }
        ],
        practice: {
            img: "img/ch7-practice-en.svg",
            q: "Price pulls back to the 0.618 Fibonacci zone in a trend with lower pullback volume, rising impulse volume, stop beyond the pullback, and R:R 1:2.5. Which action is best?",
            opts: [
                "Enter without a stop and triple the position size",
                "Enter per plan: 0.618 Fibonacci, volume, stop beyond pullback and R:R 1:2.5",
                "Ignore volume and invalidation and enter at random"
            ],
            correct: 2,
            ok: "Correct! Trend alignment, 0.618 Fibonacci, volume confirmation, a stop beyond the pullback and R:R 1:2.5 make a disciplined setup.",
            no: [
                "Trading without a stop and tripling size violates capital protection.",
                "Correct! A 0.618 setup with confirmation, stop beyond the pullback and R:R 1:2.5 fits the rules.",
                "Ignoring volume and invalidation turns analysis into guesswork."
            ]
        },
        questions: [
            {
                img: "img/ch7-test1-en.svg",
                q: "Round 1. Uptrend, pullback to 0.618 and rising volume. Where does SL go and how is TP set for R:R 1:2.5?",
                opts: [
                    "SL at a random spot, TP smaller than the stop",
                    "No SL and an arbitrary tick target",
                    "SL beyond the pullback invalidation zone, TP at 2.5x risk from entry"
                ],
                correct: 3,
                ok: "Correct! SL sits beyond the pullback invalidation zone, and TP targets 2.5x risk (R:R 1:2.5).",
                no: [
                    "Stops and targets should follow structure and risk/reward, not arbitrary rules.",
                    "Trading without a stop or structured target breaks risk discipline.",
                    "Correct! SL beyond invalidation and TP at R:R 1:2.5 define a clear plan."
                ]
            },
            {
                img: "img/ch7-test2-en.svg",
                q: "Round 2. Resistance level and bearish RSI divergence. What is the proper protective stop and target?",
                opts: [
                    "Stop beyond the local high, target at nearby support below",
                    "Stop right inside resistance, target above the high",
                    "No stop against momentum"
                ],
                correct: 1,
                ok: "Correct! Place the stop beyond the high (extreme) and aim the target toward nearby support.",
                no: [
                    "Correct! Stop beyond the high protects against a breakout, with target at support.",
                    "Placing a stop inside resistance or targeting against the short plan is flawed.",
                    "Entering a reversal without a stop leaves risk uncapped."
                ]
            },
            {
                img: "img/ch7-test3-en.svg",
                q: "Round 3. False support breakdown with a fast reclaim inside. Where should stop and target be placed?",
                opts: [
                    "Stop above the upper boundary, target below the sweep wick",
                    "Stop beyond the sweep wick, target at the upper boundary / resistance",
                    "No stop, wait for a return to the low"
                ],
                correct: 2,
                ok: "Correct! For a false support breakdown, place the stop beyond the sweep wick and target the upper boundary or resistance.",
                no: [
                    "Stop and target placement are reversed.",
                    "Correct! The sweep wick is the invalidation point; the upper range/resistance is the target.",
                    "Without a stop, there is no invalidation if breakdown continues."
                ]
            },
            {
                img: "img/ch7-test4-en.svg",
                q: "Round 4. Strong impulse → flag → breakout and retest with R:R 1:3. How do you evaluate the setup?",
                opts: [
                    "Automatic no-trade solely because a flag appeared",
                    "Buying before impulse and breakout complete",
                    "Solid trend continuation when retest holds with R:R 1:3"
                ],
                correct: 3,
                ok: "Correct! An impulse, flag, confirmed breakout/retest and R:R 1:3 support continuation when rules are met.",
                no: [
                    "A flag after an impulse is a continuation structure, not a reason to reject by default.",
                    "Entering before structure and confirmation form is premature.",
                    "Correct! Retest holding after a flag breakout with R:R 1:3 supports continuation."
                ]
            },
            {
                img: "img/ch7-test5-en.svg",
                q: "Round 5. Low-volume breakout with R:R 1:0.5. What is the right decision?",
                opts: [
                    "Pass on the trade (NO TRADE) — weak volume and poor R:R",
                    "Go all-in on the position",
                    "Widen the stop to make R:R look better"
                ],
                correct: 1,
                ok: "Correct! Weak breakout volume and R:R 1:0.5 call for passing on the trade (NO TRADE).",
                no: [
                    "Correct! Low volume and R:R 1:0.5 mean passing on the setup.",
                    "Going all-in on a weak setup violates risk management.",
                    "Moving the stop further just to alter R:R undermines discipline."
                ]
            },
            {
                img: "img/ch7-test6-en.svg",
                q: "Round 6. Pullback to 0.5 Fibonacci and confirming candle. What anchors entry and stop placement?",
                opts: [
                    "Entering before the candle closes with no confirmation",
                    "Confirming candle at 0.5 and stop beyond pullback invalidation",
                    "Placing stop inside the entry zone with no buffer"
                ],
                correct: 2,
                ok: "Correct! A confirming candle at 0.5 with a stop beyond pullback invalidation builds a clear setup.",
                no: [
                    "Entering before candle confirmation increases false-bounce risk.",
                    "Correct! Confirmation at 0.5 and a stop past the pullback define the trade.",
                    "An overly tight stop inside the zone invites noise stop-outs."
                ]
            },
            {
                img: "img/ch7-test7-en.svg",
                q: "Round 7. Rejection from upper range boundary with high RSI. Where is a logical target?",
                opts: [
                    "Far beyond the range without a confirmed breakout",
                    "No target is needed when trading a range",
                    "Near the lower range boundary (respecting structure and risk)"
                ],
                correct: 3,
                ok: "Correct! On a rejection from the upper range boundary with high RSI, the lower boundary is the logical target.",
                no: [
                    "Expecting a breakout extension without confirmation is risky in a range.",
                    "Every trade should define its target beforehand.",
                    "Correct! In a range, a move from the top edge naturally aims toward the bottom edge."
                ]
            },
            {
                img: "img/ch7-test8-en.svg",
                q: "Round 8. Conflict between higher and lower timeframes. How should you handle higher context and risk?",
                opts: [
                    "Respect higher context: wait for alignment or strictly limit risk",
                    "Ignore the higher timeframe completely",
                    "Increase risk when timeframes conflict"
                ],
                correct: 1,
                ok: "Correct! Higher timeframe sets primary context; when timeframes conflict, wait for alignment or cap risk tightly.",
                no: [
                    "Correct! Higher-timeframe context guides structure, and risk must stay controlled.",
                    "Ignoring the higher timeframe often leads to trading against the main trend.",
                    "Increasing risk during conflicting signals is unsound."
                ]
            },
            {
                img: "img/ch7-test9-en.svg",
                q: "Round 9. Risk 1%, stop 2 units, target +4 units. What is R:R and how is position size calculated?",
                opts: [
                    "R:R is 1:0.5; position size = (1% cash risk) × 2 units",
                    "R:R is 1:2; position size = (1% cash risk) / 2 units",
                    "R:R is 1:4; position size is independent of stop distance"
                ],
                correct: 2,
                ok: "Correct! With a 2-unit stop and +4 target, R:R is 1:2 and position size equals (1% cash risk) / 2.",
                no: [
                    "Incorrect R:R and position-size calculation.",
                    "Correct! A +4 target against a 2-unit stop gives R:R 1:2, with size = cash risk / 2.",
                    "Position size always depends on stop distance and allowed risk."
                ]
            },
            {
                img: "img/ch7-test10-en.svg",
                q: "Round 10. Trend, 0.618 Fib, volume, RSI and R:R 1:2.5 align. What is the final synthesis?",
                opts: [
                    "Discard levels and indicators on the final step",
                    "Enter without an exit plan under any outcome",
                    "All factors align: execute the plan with clear SL, TP and risk control"
                ],
                correct: 3,
                ok: "Correct! When structure, 0.618 Fibonacci, volume, RSI and R:R 1:2.5 align, execute the plan with discipline.",
                no: [
                    "Dropping your analysis at the final step leaves the trade ungrounded.",
                    "Entering without an exit plan violates core risk discipline.",
                    "Correct! Combining structure, levels, volume, oscillator and R:R 1:2.5 forms a complete decision."
                ]
            }
        ]
    }
};

/* GENDER_FIX: Ren / Yuki */
(function () {
    if (localStorage.getItem('playerGender') !== 'female') return;
    var pairs = [
        ['не просто ученик.', 'не просто ученица.'],
        ['повержен', 'повержена']
    ];
    I18n.applyTextPatch(window.CHAPTER_DATA, pairs);
    I18n.applyTextPatch(window.CHAPTER_CONFIG, pairs);
})();
