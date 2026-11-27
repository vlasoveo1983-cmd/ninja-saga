/* =========================================
   CHAPTER3.JS — данные главы 3: Клан Быка
   Искусство продолжения движения
   ========================================= */

window.CHAPTER_CONFIG = {
    chapterNum: 3,
    scrollKey: 'scroll_bulls',
    bodyBg: 'bg-ch3',
    cutsceneArrival: 'bull_arrival',
    cutsceneBeforeLesson: 'bull_before_lesson',
    cutsceneAfterTest: 'bull_after_test',
    musicMenu: 'master-toru',
    musicTest: 'music-battle-3',
    musicVictory: 'music-victory',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: 'need_cutscene_bull',
    heroImg: { male: 'img/ren-stage3.jpg', female: 'img/yuki-stage3.jpg' }
};

window.CHAPTER_DATA = {
    ru: {
        title: "Глава 3: Клан Быка — искусство продолжения движения",
        intro: `Горное плато. Рёв ветра. На краю скалы стоит <span class="master-name">Тору</span>, мастер клана <strong>Быка</strong>. «Тренд — это дорога. Импульс — это шаг. Научись отличать шаги от отдыха, и ты пойдёшь вместе с рынком, а не против него».`,
        startBtn: "Начать обучение",
        practiceTitle: "Практика",
        goPracticeBtn: "К практике",
        goTestBtn: "Испытание Быка",
        testTitle: "Испытание Быка",
        testDesc: "Шесть раундов. Отличи импульс от коррекции, распознай флаг и треугольник, пойми смысл ретеста и не обманись ложным пробоем.",
        round: "Раунд:", livesText: "Жизни:",
        correct: "Верно!",
        error: "Ошибка!",
        winTitle: "Ты движешься вместе с трендом",
        winText: "«Хорошо. Ты понял: сила — это не спешка, а движение в ту же сторону, куда идёт рынок», — говорит Тору и вручает тебе Свиток Быков. «Но бык поднимает цену лишь до поры. Иди к Медведю — он покажет, как тренд выдыхается и разворачивается».",
        getRewardBtn: "Получить Свиток Быков",
        loseTitle: "Ты пошёл против потока",
        loseText: "Бык качает головой: ты пытался бежать быстрее тренда. Импульс и коррекция — это ритм рынка. Пройди все раунды испытания без ошибок.",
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
                title: "Урок 1: Импульс и коррекция",
                img: "img/ch3-lesson1-ru.svg",
                text: `Тренд редко движется по прямой. <strong>Импульс</strong> — сильное движение в направлении тренда. <strong>Коррекция</strong> — временный откат против него.<br><br>Здоровая коррекция не ломает структуру: в восходящем тренде цена не уходит ниже предыдущего значимого минимума. Если структура ломается — это уже не коррекция, а сигнал смены характера.<br><br><em>«Бык не бежит без остановки. Он делает шаг — потом вдыхает. Смотри не на скорость, а на то, не сломан ли ритм».</em>`
            },
            {
                title: "Урок 2: Флаги и вымпелы",
                img: "img/ch3-lesson2-ru.svg",
                text: `<strong>Флаг</strong> — после сильного импульса цена движется в узком наклонном канале против тренда. <strong>Вымпел</strong> — маленький сходящийся треугольник после импульса.<br><br>Обычно объём падает внутри фигуры и растёт на пробое её границы. Фигуры продолжения — не обещание, а вероятность: пробой против тренда означает, что фигура не сработала.<br><br><em>«Флаг — это отдых быка на ходу. Но если отдых затянулся и превратился в сон — бык уже не бежит».</em>`
            },
            {
                title: "Урок 3: Треугольники",
                img: "img/ch3-lesson3-ru.svg",
                text: `<strong>Восходящий треугольник</strong>: плоская верхняя граница и растущие минимумы — давление Клана Быков. <strong>Нисходящий</strong>: плоская нижняя граница и падающие максимумы — давление Клана Медведей. <strong>Симметричный</strong>: обе границы сходятся.<br><br>Треугольник чаще пробивается в сторону предыдущего тренда, но рынок умеет обманывать: жди подтверждения, а не угадывай направление.<br><br><em>«Сжимается пружина — растёт напряжение. Но не всякая пружина выстреливает вверх».</em>`
            },
            {
                title: "Урок 4: Пробой и ретест",
                img: "img/ch3-lesson4-ru.svg",
                text: `<strong>Пробой</strong> — цена выходит за границу фигуры или уровня. <strong>Ретест</strong> — возврат цены к пробитой границе, после которого движение продолжается.<br><br>Пробой без объёма и ретест, превратившийся в возврат внутрь фигуры, — признаки ловушки. Вход после ретеста часто безопаснее входа «на опережении».<br><br><em>«Дверь, в которую вбежали, но из которой тут же вышли обратно — это не дверь. Это ловушка».</em>`
            }
            ,
            { title: 'Импульс и коррекция', img: "img/ch3-extra1-ru.svg", text: 'Импульс — сильное направленное движение, коррекция — временное движение против него. Задача воина Быков — отличить здоровую передышку от разрушения структуры. Сравни глубину откатов, скорость движения и обновление максимумов.' },
            { title: 'Пробой, ретест и продолжение', img: "img/ch3-extra2-ru.svg", text: 'Пробой важной зоны показывает попытку захватить новую территорию. Но ложные пробои случаются. Дождись закрытия свечи за уровнем, оцени объём и поведение цены при ретесте. Вход после подтверждения может уменьшить число поспешных решений, хотя не устраняет риск.' }
            ,
            { title: 'Фибоначчи внутри тренда: сетка коррекции', img: 'img/fib-level-colors-ru.svg', text: 'В тренде сетка Фибоначчи помогает оценить глубину отката после импульса. Наблюдай зоны 0.382, 0.5, 0.618 и 0.786, но не выставляй лимитный ордер только потому, что цена коснулась числа. На цветовой карте коэффициент и процент — два обозначения одной линии: 0.618 = 61,8%; цвет уровня постоянен. Дождись замедления отката, реакции на уровне и подтверждения в сторону тренда. Если структура ломается, пересмотри разметку.' },
            { title: 'Торговля по сетке Фибоначчи: от 0.382 до 1.618', img: 'img/ch3-advanced1-ru.svg', text: 'Сетка задаёт карту сценария: 0.382–0.786 — возможные зоны завершения коррекции; после подтверждения продолжения цели можно оценивать расширениями 1.0, 1.272 и 1.618. Не путай уровни коррекции с расширениями. Для сделки заранее определи точку отмены, риск на позицию и зоны частичной фиксации. Если цена не подтверждает продолжение, пропусти вход.' },
            { title: 'Флаг, вымпел и волновой импульс', img: 'img/ch3-advanced2-ru.svg', text: 'Флаг или вымпел часто формируется как пауза после сильной волны движения. Сравни размер импульса с коррекцией: короткая, упорядоченная передышка может поддерживать сценарий продолжения, но глубокий откат и слом структуры требуют осторожности. Пробой границы с удержанием и ретестом даёт больше информации, чем попытка угадать выход заранее.' }
        ],
        practice: {
            img: "img/ch3-practice-ru.svg",
            q: "После сильного роста цена движется в узком канале, наклонённом вниз. Объём внутри канала падает. Как называется такая фигура и что она обычно означает?",
            opts: ["Флаг — возможное продолжение роста", "Голова и плечи — разворот", "Флэт без какого-либо смысла"],
            correct: 1,
            ok: "Верно! Узкий наклонный канал после импульса с падающим объёмом — классический флаг, фигура возможного продолжения. Подтверждение — пробой верхней границы.",
            no: [
                "Верно! Это флаг — фигура возможного продолжения после импульса.",
                "Голова и плечи — разворотная фигура из трёх вершин, а не узкий наклонный канал после роста.",
                "Падающий объём и наклонный канал после импульса складываются в осмысленную фигуру — флаг."
            ]
        },
        questions: [
            {
                img: "img/ch3-test1-ru.svg",
                q: "Что такое импульс в тренде?",
                opts: ["Сильное движение в направлении тренда", "Долгий боковик без направления", "Откат против тренда"],
                correct: 1,
                ok: "Верно! Импульс — сильное движение в направлении тренда, за которым обычно следует коррекция.",
                no: [
                    "Верно! Импульс — это сильное движение в направлении тренда.",
                    "Боковик — отсутствие направления, а импульс — его проявление.",
                    "Откат против тренда — это коррекция, а не импульс."
                ]
            },
            {
                img: "img/ch3-test2-ru.svg",
                q: "В восходящем тренде цена откатывает, но остаётся выше предыдущего значимого минимума. Как это можно описать?",
                opts: ["Слом структуры — тренд закончился", "Гарантированный разворот вниз", "Здоровая коррекция — структура сохраняется"],
                correct: 3,
                ok: "Верно! Пока предыдущий минимум не пробит, структура восходящего тренда сохраняется — это описывается как здоровая коррекция.",
                no: [
                    "Пока минимум не пробит, о сломе структуры говорить рано.",
                    "Никакой график не даёт гарантий разворота. Структура пока цела.",
                    "Верно! Структура сохраняется — это похоже на здоровую коррекцию."
                ]
            },
            {
                img: "img/ch3-test3-ru.svg",
                q: "После сильного импульса вверх цена движется в узком канале против тренда, объём падает. Что это за фигура?",
                opts: ["Разворотная фигура «двойная вершина»", "Флаг — фигура продолжения", "Нисходящий треугольник"],
                correct: 2,
                ok: "Верно! Узкий канал против тренда после импульса — флаг, фигура возможного продолжения. Жди пробой границы с ростом объёма.",
                no: [
                    "Двойная вершина — две вершины примерно на одном уровне, это иная картина.",
                    "Верно! Это флаг — фигура возможного продолжения.",
                    "Нисходящий треугольник — плоская нижняя граница и падающие максимумы, здесь картина иная."
                ]
            },
            {
                img: "img/ch3-test4-ru.svg",
                q: "У фигуры плоская верхняя граница и последовательно растущие минимумы. Что это и о чём это говорит?",
                opts: ["Восходящий треугольник — давление Клана Быков", "Вымпел — гарантированный обвал", "Двойное дно"],
                correct: 1,
                ok: "Верно! Плоская верхняя граница и растущие минимумы — восходящий треугольник: Быки давят на сопротивление.",
                no: [
                    "Верно! Это восходящий треугольник — давление Быков на уровень.",
                    "Вымпел — сходящиеся обе границы, и ничего он не гарантирует.",
                    "Двойное дно — разворотная фигура с двумя минимумами, здесь её нет."
                ]
            },
            {
                img: "img/ch3-test5-ru.svg",
                q: "Цена пробила границу фигуры вверх, затем вернулась к пробитой границе и оттолкнулась от неё. Как называется возврат к границе?",
                opts: ["Ложный пробой", "Дивергенция", "Ретест"],
                correct: 3,
                ok: "Верно! Возврат к пробитой границе с отскоком — ретест. Он может подтвердить пробой и давать более безопасный вход.",
                no: [
                    "Ложный пробой — это возврат цены внутрь фигуры без продолжения движения.",
                    "Дивергенция — расхождение цены и индикатора, здесь речь о другом.",
                    "Верно! Это ретест — возврат к пробитой границе."
                ]
            }
            ,
            { img: 'img/ch3-advanced1-ru.svg', q: 'Цена откатила к 0.618. Что нужно сделать перед входом по тренду?', opts: ['Войти сразу при касании', 'Дождаться реакции и подтверждения продолжения', 'Увеличить риск, потому что уровень точный'], correct: 2, ok: 'Верно! Уровень — ориентир, а решение требует подтверждения.', no: ['Неверно.', 'Верно!', 'Неверно.'] }
        ]
    },
    en: {
        title: "Chapter 3: Bull Clan — the Art of Continuation",
        intro: `A mountain plateau. The roar of the wind. On the edge of the cliff stands <span class="master-name">Toru</span>, master of the <strong>Bull</strong> clan. "A trend is a road. An impulse is a step. Learn to tell steps from rest, and you will walk with the market instead of against it."`,
        startBtn: "Start Training",
        practiceTitle: "Practice",
        goPracticeBtn: "To Practice",
        goTestBtn: "Trial of the Bull",
        testTitle: "Trial of the Bull",
        testDesc: "Six rounds. Tell an impulse from a correction, recognize a flag and a triangle, understand the meaning of a retest and do not fall for a false breakout.",
        round: "Round:", livesText: "Lives:",
        correct: "Correct!",
        error: "Wrong!",
        winTitle: "You move with the trend",
        winText: "\"Good. You understood: strength is not haste, but moving the same way the market moves,\" says Toru and hands you the Bull Scroll. \"But the bull lifts the price only so far. Go to the Bear — he will show you how a trend runs out of breath and turns around.\"",
        getRewardBtn: "Receive the Bull Scroll",
        loseTitle: "You went against the flow",
        loseText: "The Bull shakes his head: you tried to outrun the trend. Impulse and correction are the market's rhythm. Complete every round of the trial without a mistake.",
        retry: "Try Again",
        modalScrollsTitle: "Scrolls of Knowledge",
        btnOpenMap: "World Map",
        btnBack: "Back",
        scrollLocked: "This scroll has not been found yet. Complete the corresponding chapter to earn it.",
        scrollTitles: {
            dragon: "Dragon Scroll",
            snakes: "Snake Scroll",
            bulls: "Bull Scroll",
            bears: "Bear Scroll",
            shield: "Scroll of Wisdom",
            rhino: "Rhino Scroll"
        },
        infoTexts: {
            dragon: "The Dragon Scroll. Teaches you to see the market's direction: three states of price, the structure of highs and lows, support and resistance zones, timeframes.",
            snakes: "The Snake Scroll. Teaches range tactics: boundaries, rebounds, volume and candle context.",
            bulls: "The Bull Scroll. Teaches the art of continuation: impulses, corrections, flags, triangles, breakouts and retests.",
            bears: "The Bear Scroll. Teaches you to recognize reversals: weakening trends, head and shoulders, double tops and bottoms, wedges, divergence.",
            shield: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position sizing, risk/reward and trading psychology.",
            rhino: "The Rhino Scroll. Resilience, discipline and capital protection through market trials."
        },
        lessons: [
            {
                title: "Lesson 1: Impulse and Correction",
                img: "img/ch3-lesson1-en.svg",
                text: `A trend rarely moves in a straight line. An <strong>impulse</strong> is a strong move in the direction of the trend. A <strong>correction</strong> is a temporary pullback against it.<br><br>A healthy correction does not break the structure: in an uptrend the price does not fall below the previous significant low. If the structure breaks, it is no longer a correction but a signal of a changed character.<br><br><em>"The bull does not run without stopping. He takes a step — then breathes. Watch not the speed, but whether the rhythm is broken."</em>`
            },
            {
                title: "Lesson 2: Flags and Pennants",
                img: "img/ch3-lesson2-en.svg",
                text: `A <strong>flag</strong>: after a strong impulse the price moves in a narrow channel tilted against the trend. A <strong>pennant</strong>: a small converging triangle after an impulse.<br><br>Usually volume falls inside the pattern and rises on the breakout. Continuation patterns are a probability, not a promise: a breakout against the trend means the pattern failed.<br><br><em>"A flag is the bull resting on the run. But if the rest drags on and turns into sleep, the bull is no longer running."</em>`
            },
            {
                title: "Lesson 3: Triangles",
                img: "img/ch3-lesson3-en.svg",
                text: `An <strong>ascending triangle</strong>: a flat upper bound and rising lows — the Bull Clan pressing. A <strong>descending</strong> one: a flat lower bound and falling highs — pressure from the Bear Clan. A <strong>symmetrical</strong> one: both bounds converge.<br><br>A triangle most often breaks in the direction of the previous trend, but the market knows how to deceive: wait for confirmation instead of guessing.<br><br><em>"A spring compresses — tension grows. But not every spring fires upward."</em>`
            },
            {
                title: "Lesson 4: Breakout and Retest",
                img: "img/ch3-lesson4-en.svg",
                text: `A <strong>breakout</strong> — the price leaves the pattern or level. A <strong>retest</strong> — the price returns to the broken bound, after which the move continues.<br><br>A breakout without volume and a retest that turns back inside the pattern are signs of a trap. Entering after a retest is often safer than entering early.<br><br><em>"A door they rushed through and immediately walked back out of is not a door. It is a trap."</em>`
            }
            ,
            { title: 'Impulse and pullback', img: "img/ch3-extra1-en.svg", text: 'An impulse is a strong directional move; a correction is a temporary move against it. The Bulls must distinguish a healthy pause from a damaged structure. Compare pullback depth, movement speed and the ability to make new highs.' },
            { title: 'Breakout, retest and continuation', img: "img/ch3-extra2-en.svg", text: 'A breakout of an important zone is an attempt to capture new territory, but false breaks happen. Wait for a candle close beyond the level, assess volume and observe the retest. Waiting for confirmation may reduce impulsive decisions, but it does not remove risk.' }
            ,
            { title: 'Fibonacci within a trend: retracement grid', img: 'img/fib-level-colors-en.svg', text: 'In a trend, a Fibonacci grid helps estimate the depth of a pullback after an impulse. Watch 0.382, 0.5, 0.618 and 0.786, but do not place an order merely because price touched a number. Wait for the pullback to slow, a reaction at the area and confirmation in the trend direction. If structure breaks, reassess the count.' },
            { title: 'Trading the Fibonacci grid: from 0.382 to 1.618', img: 'img/ch3-advanced1-en.svg', text: 'The grid maps a scenario: 0.382–0.786 are potential correction areas; after continuation is confirmed, extensions 1.0, 1.272 and 1.618 can frame objectives. Do not confuse retracement levels with extensions. Define invalidation, position risk and partial-profit areas before entry. If price does not confirm continuation, skip the trade.' },
            { title: 'Flags, pennants and impulse waves', img: 'img/ch3-advanced2-en.svg', text: 'A flag or pennant often forms as a pause after a strong price wave. Compare the impulse with the correction: a short, orderly pause may support continuation, while a deep retracement and broken structure call for caution. A breakout that holds and retests provides more information than trying to predict the direction in advance.' }
        ],
        practice: {
            img: "img/ch3-practice-en.svg",
            q: "After a strong rise, the price moves in a narrow channel tilted downward. Volume falls inside the channel. What is this pattern and what does it usually mean?",
            opts: ["A flag — a possible continuation of the rise", "Head and shoulders — a reversal", "A meaningless range"],
            correct: 1,
            ok: "Correct! A narrow tilted channel after an impulse with falling volume is a classic flag, a possible continuation pattern. Confirmation is a breakout of the upper bound.",
            no: [
                "Correct! This is a flag — a possible continuation pattern after an impulse.",
                "Head and shoulders is a reversal pattern of three peaks, not a narrow tilted channel after a rise.",
                "Falling volume and a tilted channel after an impulse add up to a meaningful pattern — a flag."
            ]
        },
        questions: [
            {
                img: "img/ch3-test1-en.svg",
                q: "What is an impulse in a trend?",
                opts: ["A strong move in the direction of the trend", "A long directionless range", "A pullback against the trend"],
                correct: 1,
                ok: "Correct! An impulse is a strong move in the direction of the trend, usually followed by a correction.",
                no: [
                    "Correct! An impulse is a strong move in the direction of the trend.",
                    "A range is an absence of direction; an impulse is its expression.",
                    "A pullback against the trend is a correction, not an impulse."
                ]
            },
            {
                img: "img/ch3-test2-en.svg",
                q: "In an uptrend the price pulls back but stays above the previous significant low. How can this be described?",
                opts: ["A broken structure — the trend is over", "A guaranteed reversal downward", "A healthy correction — the structure holds"],
                correct: 3,
                ok: "Correct! As long as the previous low is not broken, the uptrend structure holds — this is described as a healthy correction.",
                no: [
                    "While the low is not broken, it is too early to speak of a broken structure.",
                    "No chart guarantees a reversal. The structure is still intact.",
                    "Correct! The structure holds — this looks like a healthy correction."
                ]
            },
            {
                img: "img/ch3-test3-en.svg",
                q: "After a strong upward impulse, the price moves in a narrow channel against the trend, volume falls. What pattern is this?",
                opts: ["The reversal pattern 'double top'", "A flag — a continuation pattern", "A descending triangle"],
                correct: 2,
                ok: "Correct! A narrow channel against the trend after an impulse is a flag, a possible continuation pattern. Wait for a bound breakout with rising volume.",
                no: [
                    "A double top is two peaks at roughly the same level — a different picture.",
                    "Correct! This is a flag — a possible continuation pattern.",
                    "A descending triangle is a flat lower bound with falling highs — a different picture."
                ]
            },
            {
                img: "img/ch3-test4-en.svg",
                q: "A pattern has a flat upper bound and consistently rising lows. What is it and what does it say?",
                opts: ["An ascending triangle — the Bull Clan pressing", "A pennant — a guaranteed crash", "A double bottom"],
                correct: 1,
                ok: "Correct! A flat upper bound and rising lows form an ascending triangle: the Bulls press against resistance.",
                no: [
                    "Correct! This is an ascending triangle — the Bulls pressing the resistance.",
                    "A pennant has both bounds converging, and it guarantees nothing.",
                    "A double bottom is a reversal pattern with two lows — it is not present here."
                ]
            },
            {
                img: "img/ch3-test5-en.svg",
                q: "The price broke the pattern's bound upward, then returned to the broken bound and bounced off it. What is the return to the bound called?",
                opts: ["A false breakout", "A divergence", "A retest"],
                correct: 3,
                ok: "Correct! A return to the broken bound with a bounce is a retest. It can confirm the breakout and offer a safer entry.",
                no: [
                    "A false breakout is a return inside the pattern without continuation of the move.",
                    "A divergence is a mismatch between price and an indicator; that is not the case here.",
                    "Correct! This is a retest — a return to the broken bound."
                ]
            }
            ,
            { img: 'img/ch3-advanced1-en.svg', q: 'Price retraces to 0.618. What should you do before entering with the trend?', opts: ['Enter immediately on touch', 'Wait for a reaction and continuation confirmation', 'Increase risk because the level is exact'], correct: 2, ok: 'Correct! A level is a reference; a decision still needs confirmation.', no: ['Not quite.', 'Correct!', 'Not quite.'] }
        ]
    }
};