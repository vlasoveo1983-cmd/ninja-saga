/* =========================================
   CHAPTER4.JS — данные главы 4: Клан Медведя
   Искусство видеть развороты
   ========================================= */

window.CHAPTER_CONFIG = {
    chapterNum: 4,
    scrollKey: 'scroll_bears',
    bodyBg: 'bg-ch4',
    cutsceneArrival: 'bear_arrival',
    cutsceneBeforeLesson: 'bear_before_lesson',
    cutsceneAfterTest: 'bear_after_test',
    musicMenu: 'master-ryu',
    musicTest: 'music-battle-4',
    musicVictory: 'music-victory',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: 'need_cutscene_bear',
    heroImg: { male: 'img/ren-stage4.jpg', female: 'img/yuki-stage4.jpg' }
};

window.CHAPTER_DATA = {
    ru: {
        title: "Глава 4: Клан Медведя — искусство видеть развороты",
        intro: `Снежные горы. Тишина, в которой слышно дыхание. Из снежной мглы выходит <span class="master-name">Рю</span>, мастер клана <strong>Медведя</strong>. «Всё, что растёт, однажды устаёт. Медведь не спешит — он ждёт, когда тренд выдохнется. Научись видеть усталость раньше падения».`,
        startBtn: "Начать обучение",
        practiceTitle: "Практика",
        goPracticeBtn: "К практике",
        goTestBtn: "Испытание Медведя",
        testTitle: "Испытание Медведя",
        testDesc: "Шесть раундов. Увидь ослабление тренда, узнай голову и плечи, двойные вершины и днища, клинья и дивергенцию — и помни: предупреждение не равно команде.",
        round: "Раунд:", livesText: "Жизни:",
        correct: "Верно!",
        error: "Ошибка!",
        winTitle: "Ты видишь усталость тренда",
        winText: "«Ты научился ждать», — говорит Рю и вручает тебе Свиток Медведей. «Разворот — это не мгновение, а процесс. Но помни: у медведя есть и тёмный брат. Теневой Замок уже собирает силы. Прежде чем идти туда, отправляйся на Тропу Ворона — там тебя научат отличать настоящий прорыв от ложной атаки».",
        getRewardBtn: "Получить Свиток Медведей",
        loseTitle: "Ты увидел разворот там, где его не было",
        loseText: "Медведь молчит: поспешный вывод дороже долгого ожидания. Разворот нужно подтверждать, а не угадывать. Пройди все раунды испытания без ошибок.",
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
                title: "Урок 1: Ослабление тренда",
                img: "img/ch4-lesson1-ru.svg",
                text: `Тренд умирает не сразу. Сначала меняется его поведение: импульсы становятся короче, откаты — глубже, объём на движениях по тренду — меньше.<br><br>Это ещё не разворот. Это только сигнал, что сила уходит. После ослабления тренд может и продолжиться — поэтому наблюдай, а не предугадывай.<br><br><em>«Медведь слышит, как тренд тяжело дышит. Но он выходит из берлоги лишь тогда, когда дыхание становится хрипом».</em>`
            },
            {
                title: "Урок 2: Голова и плечи",
                img: "img/ch4-lesson2-ru.svg",
                text: `Классическая разворотная фигура после роста: <strong>левое плечо</strong> — вершина, <strong>голова</strong> — более высокая вершина, <strong>правое плечо</strong> — вершина ниже головы.<br><br><strong>Линия шеи</strong> — уровень через минимумы между вершинами. Пробой линии шеи (особенно с объёмом) считается подтверждением фигуры. Зеркальная фигура «перевёрнутая голова и плечи» встречается после падения.<br><br><em>«Голова выше плеч — но сила уже не в высоте, а в том, что правое плечо не дотягивается».</em>`
            },
            {
                title: "Урок 3: Двойная вершина и двойное дно",
                img: "img/ch4-lesson3-ru.svg",
                text: `<strong>Двойная вершина</strong>: цена дважды упирается примерно в один уровень и не может пройти выше. <strong>Двойное дно</strong>: дважды отскакивает от одного уровня внизу.<br><br>Фигуру подтверждает <strong>линия подтверждения</strong>: для двойной вершины — пробой минимума между двумя вершинами, для двойного дна — пробой максимума между двумя минимумами.<br><br><em>«Две попытки — и обе на одном месте. Это не случайность. Это граница чьих-то возможностей».</em>`
            },
            {
                title: "Урок 4: Клинья",
                img: "img/ch4-lesson4-ru.svg",
                text: `<strong>Клин</strong> — фигура, у которой обе границы наклонены в одну сторону, а ширина сужается. <strong>Восходящий клин</strong> после роста чаще означает истощение Клана Быков. <strong>Нисходящий клин</strong> после падения — истощение Клана Медведей.<br><br>Клин — не гарантия разворота: он может быть и фигурой продолжения. Смотри, откуда он вырос, и жди пробоя границы.<br><br><em>«Даже поднимаясь, медведь чувствует: гора становится уже. Значит, подъём близится к концу».</em>`
            },
            {
                title: "Урок 5: Дивергенция — предупреждение, не команда",
                img: "img/ch4-lesson5-ru.svg",
                text: `<strong>Дивергенция</strong> — расхождение между ценой и индикатором (например, RSI): цена обновляет максимум, а индикатор — нет. Это признак ослабления движения.<br><br>Важно: дивергенция — <strong>предупреждение, а не команда</strong>. В сильном тренде дивергенции могут повторяться много раз, пока тренд наконец не развернётся.<br><br><em>«Медведь чует слабость добычи. Но чуять — не значит бросаться. Сначала подтверждение. Потом действие».</em>`
            }
        ,
            { title: 'Ослабление движения', img: "img/ch4-extra1-ru.svg", text: 'Перед разворотом прежний тренд иногда теряет темп: импульсы становятся короче, коррекции глубже, новые экстремумы даются труднее. Это предупреждение, а не доказательство разворота. Не путай усталость движения с подтверждённой сменой структуры.' },
            { title: 'Дивергенция как предупреждение', img: "img/ch4-extra2-ru.svg", text: 'Если цена обновляет максимум, а осциллятор не подтверждает его новым максимумом, возникает медвежья дивергенция. Обратная ситуация может указывать на бычью дивергенцию. Она предупреждает об ослаблении импульса, но может долго сохраняться в сильном тренде. Нужны контекст и подтверждение ценой.' }
        ,
            { title: 'Коррекции Эллиотта: зигзаг, флэт и треугольник', img: 'img/ch4-advanced1-ru.svg', text: 'После импульса рынок может корректироваться по-разному. Зигзаг часто выглядит как резкий ход против тренда; флэт — как более горизонтальная структура; треугольник — как сужение колебаний. Сложные комбинации встречаются часто, поэтому не нужно насильно присваивать каждой коррекции название. Важнее определить, сохраняется ли старшая структура и где сценарий будет отменён.' },
            { title: 'Фибоначчи и признаки завершения коррекции', img: 'img/ch4-advanced2-ru.svg', text: 'Коррекция может завершаться около 0.5, 0.618 или 0.786, но ни один уровень не подтверждает разворот сам по себе. Ищи сочетание: зона Фибоначчи, предыдущая поддержка/сопротивление, завершение волновой структуры и реакция цены. Подтверждением может стать пробой локальной линии тренда или возврат выше/ниже ключевого экстремума. Не входи только по касанию.' },
            { title: 'Дивергенция, RSI и волновой контекст', img: 'img/ch4-advanced3-ru.svg', text: 'RSI или MACD могут показать, что импульс ослабевает, когда цена обновляет экстремум без подтверждения индикатора. На предполагаемой пятой волне это может быть предупреждением, но тренд способен продолжиться. Сначала проверь структуру и ключевые уровни, затем жди ценового подтверждения. Дивергенция — повод внимательнее наблюдать, а не команда немедленно открывать сделку.' }
        ],
        practice: {
            img: "img/ch4-practice-ru.svg",
            q: "Цена обновляет новый максимум, а осциллятор (RSI) — нет: он ниже, чем на предыдущем пике. Как это называется и что это значит?",
            opts: ["Медвежья дивергенция — возможное ослабление роста", "Бычья дивергенция — рост ускорится", "Ничего, индикатор сломан"],
            correct: 1,
            ok: "Верно! Цена растёт, а индикатор нет — это медвежья дивергенция, предупреждение об ослаблении роста. Но это не команда продавать: жди подтверждения.",
            no: [
                "Верно! Это медвежья дивергенция — предупреждение об ослаблении роста, не команда.",
                "Бычья дивергенция — это когда цена падает или обновляет минимум, а индикатор уже не подтверждает падение.",
                "Расхождение цены и индикатора — известный сигнал, а не поломка."
            ]
        },
        questions: [
            {
                img: "img/ch4-test1-ru.svg",
                q: "Импульсы в восходящем тренде стали короче, откаты — глубже, объём падает. Как называется эта стадия?",
                opts: ["Ускорение тренда", "Ослабление тренда", "Идеальный тренд"],
                correct: 2,
                ok: "Верно! Короткие импульсы, глубокие откаты и падающий объём — признаки ослабления тренда.",
                no: [
                    "Ускорение — это усиление движения, а не его выдыхание.",
                    "Верно! Это ослабление тренда — сила уходит.",
                    "В идеальном тренде импульсы длинные, а откаты мелкие."
                ]
            },
            {
                img: "img/ch4-test2-ru.svg",
                q: "После роста: вершина, более высокая вершина, затем вершина ниже головы. Пробита линия шеи. Как называется и что означает фигура?",
                opts: ["Голова и плечи — медвежий сигнал разворота", "Двойное дно — бычий сигнал", "Флаг — продолжение роста"],
                correct: 1,
                ok: "Верно! Это голова и плечи, а пробой линии шеи подтверждает медвежий сигнал разворота.",
                no: [
                    "Верно! Это голова и плечи — медвежья разворотная фигура.",
                    "Двойное дно — два минимума на одном уровне, здесь картина иная.",
                    "Флаг — фигура продолжения, а пробой линии шеи здесь говорит о развороте."
                ]
            },
            {
                img: "img/ch4-test3-ru.svg",
                q: "Цена дважды упирается примерно в один уровень сверху и не может пройти выше. Как называется эта фигура?",
                opts: ["Двойное дно", "Восходящий треугольник", "Двойная вершина"],
                correct: 3,
                ok: "Верно! Два неудачных подхода к одному уровню сверху — двойная вершина. Подтверждение — пробой минимума между вершинами.",
                no: [
                    "Двойное дно образуется внизу, после падения.",
                    "Восходящий треугольник — фигура продолжения с растущими минимумами.",
                    "Верно! Это двойная вершина — неудачные попытки пройти уровень выше."
                ]
            },
            {
                img: "img/ch4-test4-ru.svg",
                q: "После падения цена дважды отскакивает примерно от одного уровня снизу. Затем пробивается максимум между минимумами. Что это означает?",
                opts: ["Двойная вершина — падение продолжится", "Двойное дно — возможный бычий разворот", "Медвежий клин"],
                correct: 2,
                ok: "Верно! Два минимума на одном уровне и пробой максимума между ними — двойное дно, возможный бычий разворот.",
                no: [
                    "Двойная вершина образуется на вершине, а не на дне.",
                    "Верно! Это двойное дно — возможный бычий разворот.",
                    "Клин — сужающаяся фигура с наклонными границами, здесь её нет."
                ]
            },
            {
                img: "img/ch4-test5-ru.svg",
                q: "Ты увидел дивергенцию в сильном восходящем тренде. Что это значит и что делать?",
                opts: ["Это предупреждение об ослаблении, но не команда — жди подтверждения", "Немедленно продавать всё", "Дивергенций в тренде не бывает"],
                correct: 1,
                ok: "Верно! Дивергенция — предупреждение об ослаблении, а не команда. В сильном тренде она может повторяться много раз перед настоящим разворотом.",
                no: [
                    "Верно! Дивергенция — предупреждение, а не команда. Жди подтверждения.",
                    "Дивергенция не даёт гарантий: в сильном тренде она может не сработать много раз.",
                    "В сильном тренде дивергенции встречаются нередко — именно поэтому их не считают командой."
                ]
            }
        ,
            { img: 'img/ch4-advanced3-ru.svg', q: 'Что означает дивергенция RSI возле предполагаемой пятой волны?', opts: ['Гарантированный разворот', 'Немедленный сигнал увеличить позицию', 'Предупреждение об ослаблении импульса, требующее подтверждения'], correct: 3, ok: 'Верно! Уровень — ориентир, а решение требует подтверждения.', no: ['Неверно.', 'Неверно.', 'Верно!'] }
        ]
    },
    en: {
        title: "Chapter 4: Bear Clan — the Art of Seeing Reversals",
        intro: `Snowy mountains. A silence in which you can hear breathing. Out of the snowy haze comes <span class="master-name">Ryu</span>, master of the <strong>Bear</strong> clan. "Everything that grows grows tired one day. The bear is in no hurry — he waits for the trend to run out of breath. Learn to see the fatigue before the fall."`,
        startBtn: "Start Training",
        practiceTitle: "Practice",
        goPracticeBtn: "To Practice",
        goTestBtn: "Trial of the Bear",
        testTitle: "Trial of the Bear",
        testDesc: "Six rounds. Spot a weakening trend, recognize head and shoulders, double tops and bottoms, wedges and divergence — and remember: a warning is not an order.",
        round: "Round:", livesText: "Lives:",
        correct: "Correct!",
        error: "Wrong!",
        winTitle: "You see the trend's fatigue",
        winText: "\"You have learned to wait,\" says Ryu and hands you the Bear Scroll. \"A reversal is not a moment but a process. But remember: the bear has a dark brother. The Shadow Castle is already gathering strength. Before you go there, find the Keeper of the Rhino Armor — without capital protection, do not step into the shadow.\"",
        getRewardBtn: "Receive the Bear Scroll",
        loseTitle: "You saw a reversal where there was none",
        loseText: "The Bear stays silent: a hasty conclusion costs more than a long wait. A reversal must be confirmed, not guessed. Complete every round of the trial without a mistake.",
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
                title: "Lesson 1: A Weakening Trend",
                img: "img/ch4-lesson1-en.svg",
                text: `A trend does not die at once. First its behavior changes: impulses become shorter, pullbacks deeper, volume on trend moves smaller.<br><br>This is not yet a reversal. It is only a sign that strength is leaving. After a weakening, the trend may still continue — so observe instead of predicting.<br><br><em>"The bear hears the trend breathing heavily. But he leaves his den only when the breath becomes a wheeze."</em>`
            },
            {
                title: "Lesson 2: Head and Shoulders",
                img: "img/ch4-lesson2-en.svg",
                text: `A classic reversal pattern after a rise: the <strong>left shoulder</strong> — a peak, the <strong>head</strong> — a higher peak, the <strong>right shoulder</strong> — a peak lower than the head.<br><br>The <strong>neckline</strong> is a level drawn through the lows between the peaks. A break of the neckline (especially with volume) is considered confirmation of the pattern. The mirror pattern, the inverse head and shoulders, appears after a decline.<br><br><em>"The head is above the shoulders — but the strength is no longer in height: it is that the right shoulder cannot reach."</em>`
            },
            {
                title: "Lesson 3: Double Top and Double Bottom",
                img: "img/ch4-lesson3-en.svg",
                text: `A <strong>double top</strong>: the price pushes into roughly the same level twice and cannot go higher. A <strong>double bottom</strong>: it bounces off one level twice at the bottom.<br><br>The pattern is confirmed by a <strong>confirmation line</strong>: for a double top — a break of the low between the two peaks; for a double bottom — a break of the high between the two lows.<br><br><em>"Two attempts — and both at the same place. That is not a coincidence. That is the border of someone's strength."</em>`
            },
            {
                title: "Lesson 4: Wedges",
                img: "img/ch4-lesson4-en.svg",
                text: `A <strong>wedge</strong> is a pattern whose both bounds slope in the same direction while the width narrows. A <strong>rising wedge</strong> after a growth more often means the Bulls (the Bull Clan) are exhausting. A <strong>falling wedge</strong> after a decline — the Bears (the Bear Clan) are exhausting.<br><br>A wedge is not a guarantee of reversal: it can also be a continuation pattern. Look at where it grew from and wait for the bound to break.<br><br><em>"Even climbing, the bear feels the mountain growing narrower. So the climb is nearing its end."</em>`
            },
            {
                title: "Lesson 5: Divergence — a Warning, Not an Order",
                img: "img/ch4-lesson5-en.svg",
                text: `A <strong>divergence</strong> is a mismatch between price and an indicator (for example, RSI): the price makes a new high while the indicator does not. It is a sign of a weakening move.<br><br>Important: a divergence is a <strong>warning, not an order</strong>. In a strong trend divergences may repeat many times before the trend finally turns.<br><br><em>"The bear senses the prey's weakness. But to sense is not to lunge. First confirmation. Then action."</em>`
            }
        ,
            { title: 'Loss of momentum', img: "img/ch4-extra1-en.svg", text: 'Before a reversal, a trend may lose pace: impulses shorten, pullbacks deepen and new extremes become harder to reach. This is a warning, not proof of reversal. Do not confuse fading momentum with a confirmed structural change.' },
            { title: 'Divergence as a warning', img: "img/ch4-extra2-en.svg", text: 'If price makes a higher high while an oscillator fails to confirm with a higher high, bearish divergence may be forming. The reverse can suggest bullish divergence. It warns of weakening momentum but can persist during a strong trend. Context and price confirmation are essential.' }
        ,
            { title: 'Elliott corrections: zigzag, flat and triangle', img: 'img/ch4-advanced1-en.svg', text: 'After an impulse, the market can correct in different ways. A zigzag often looks like a sharp move against the trend; a flat is more sideways; a triangle shows contracting swings. Complex combinations are common, so do not force a label onto every correction. Focus on whether the larger structure remains intact and where the scenario is invalidated.' },
            { title: 'Fibonacci and signs that a correction may be ending', img: 'img/ch4-advanced2-en.svg', text: 'A correction may end near 0.5, 0.618 or 0.786, but no level confirms a reversal by itself. Look for confluence: a Fibonacci area, prior support/resistance, a completed wave structure and a price reaction. Confirmation may come from a break of a local trendline or a reclaim/loss of a key swing. Do not enter on a touch alone.' },
            { title: 'Divergence, RSI and wave context', img: 'img/ch4-advanced3-en.svg', text: 'RSI or MACD may show fading momentum when price makes a new extreme without indicator confirmation. Near a suspected fifth wave this can be a warning, but the trend may continue. Check structure and key levels first, then wait for price confirmation. Divergence is a reason to watch more carefully, not an instruction to enter immediately.' }
        ],
        practice: {
            img: "img/ch4-practice-en.svg",
            q: "The price makes a new high, but the oscillator (RSI) does not: it is lower than at the previous peak. What is this called and what does it mean?",
            opts: ["A bearish divergence — a possible weakening of the rise", "A bullish divergence — the rise will accelerate", "Nothing, the indicator is broken"],
            correct: 1,
            ok: "Correct! Price rises while the indicator does not — a bearish divergence, a warning of a weakening rise. But it is not an order to sell: wait for confirmation.",
            no: [
                "Correct! This is a bearish divergence — a warning of weakening, not an order.",
                "A bullish divergence is when the price falls or makes a new low while the indicator no longer confirms the fall.",
                "A mismatch between price and indicator is a known signal, not a malfunction."
            ]
        },
        questions: [
            {
                img: "img/ch4-test1-en.svg",
                q: "Impulses in an uptrend have become shorter, pullbacks deeper, volume falls. What is this stage called?",
                opts: ["Trend acceleration", "A weakening trend", "A perfect trend"],
                correct: 2,
                ok: "Correct! Short impulses, deep pullbacks and falling volume are signs of a weakening trend.",
                no: [
                    "Acceleration is a strengthening of the move, not its exhaustion.",
                    "Correct! This is a weakening trend — the strength is leaving.",
                    "In a perfect trend impulses are long and pullbacks are shallow."
                ]
            },
            {
                img: "img/ch4-test2-en.svg",
                q: "After a rise: a peak, a higher peak, then a peak below the head. The neckline is broken. What is the pattern and what does it mean?",
                opts: ["Head and shoulders — a bearish reversal signal", "A double bottom — a bullish signal", "A flag — continuation of the rise"],
                correct: 1,
                ok: "Correct! This is head and shoulders, and the neckline break confirms the bearish reversal signal.",
                no: [
                    "Correct! This is head and shoulders — a bearish reversal pattern.",
                    "A double bottom is two lows at the same level — a different picture.",
                    "A flag is a continuation pattern, while the neckline break here speaks of a reversal."
                ]
            },
            {
                img: "img/ch4-test3-en.svg",
                q: "The price pushes into roughly the same level twice from below the top and cannot go higher. What is this pattern called?",
                opts: ["A double bottom", "An ascending triangle", "A double top"],
                correct: 3,
                ok: "Correct! Two failed approaches to one level from the top side — a double top. Confirmation is a break of the low between the peaks.",
                no: [
                    "A double bottom forms at the bottom, after a decline.",
                    "An ascending triangle is a continuation pattern with rising lows.",
                    "Correct! This is a double top — failed attempts to move above the level."
                ]
            },
            {
                img: "img/ch4-test4-en.svg",
                q: "After a decline the price bounces off roughly the same level twice. Then the high between the lows is broken. What does this mean?",
                opts: ["A double top — the fall will continue", "A double bottom — a possible bullish reversal", "A bearish wedge"],
                correct: 2,
                ok: "Correct! Two lows at one level and a break of the high between them — a double bottom, a possible bullish reversal.",
                no: [
                    "A double top forms at the top, not at the bottom.",
                    "Correct! This is a double bottom — a possible bullish reversal.",
                    "A wedge is a narrowing pattern with sloped bounds — it is not present here."
                ]
            },
            {
                img: "img/ch4-test5-en.svg",
                q: "You have spotted a divergence in a strong uptrend. What does it mean and what should you do?",
                opts: ["It is a warning of weakening, not an order — wait for confirmation", "Sell everything immediately", "Divergences do not happen in trends"],
                correct: 1,
                ok: "Correct! A divergence is a warning of weakening, not an order. In a strong trend it may repeat many times before the true reversal.",
                no: [
                    "Correct! A divergence is a warning, not an order. Wait for confirmation.",
                    "A divergence gives no guarantees: in a strong trend it may fail many times.",
                    "Divergences happen in strong trends quite often — that is exactly why they are not treated as orders."
                ]
            }
        ,
            { img: 'img/ch4-advanced3-en.svg', q: 'What can RSI divergence near a suspected fifth wave mean?', opts: ['A guaranteed reversal', 'An immediate signal to increase size', 'A warning of weakening momentum that needs confirmation'], correct: 3, ok: 'Correct! A level is a reference; a decision still needs confirmation.', no: ['Not quite.', 'Not quite.', 'Correct!'] }
        ]
    }
};