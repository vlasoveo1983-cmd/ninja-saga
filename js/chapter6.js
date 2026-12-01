/* =========================================
   CHAPTER6.JS — данные главы 6: Клан Носорога
   Защита капитала
   ========================================= */

window.CHAPTER_CONFIG = {
    chapterNum: 6,
    bodyBg: 'bg-ch6',
    scrollKey: 'scroll_rhino',
    cutsceneArrival: 'rhino_arrival',
    cutsceneBeforeLesson: 'rhino_before_lesson',
    cutsceneAfterTest: 'rhino_after_test',
    musicMenu: 'master-shield',
    musicTest: 'music-battle-5',
    musicVictory: 'music-victory',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: 'need_cutscene_rhino',
    heroImg: { male: 'img/ren-stage6.jpg', female: 'img/yuki-stage6.jpg' }
};

window.CHAPTER_DATA = {
    ru: {
        title: "Глава 6: Клан Носорога — защита капитала",
        intro: `У подножия гор раскинулась каменная долина. Посреди неё стоит огромный Носорог, укрытый толстыми броневыми пластинами. Рядом — <span class="master-name">Мастер Хаку</span>, наставник клана. Его зрение слабо: вдали он различает лишь силуэты. Но это не мешает ему. Мощная броня выдерживает удары, масса удерживает позицию, а чуткий слух и вибрации земли помогают заметить приближение врага. «Ты научился читать поле боя. Теперь научись беречь силы, рассчитывать риск и не бросаться за каждым движением».`,
        startBtn: "Начать обучение",
        practiceTitle: "Практика",
        goPracticeBtn: "К практике",
        goTestBtn: "Испытание Носорога",
        testTitle: "Испытание Носорога",
        testDesc: "Шесть раундов. Определи стоп-лосс и размер позиции, оцени риск/прибыль, распознай ловушки собственной психологии — и иногда откажись от сделки.",
        round: "Раунд:", livesText: "Жизни:",
        correct: "Верно!",
        error: "Ошибка!",
        winTitle: "Твоя броня крепка",
        winText: "«Победа — это не только взятый бой. Иногда победа — это бой, в который ты не вступил», — говорит Мастер Хаку и вручает тебе Свиток Носорога. «Пять кланов научили тебя читать разные стороны сражения. Носорог научил выдержке и защите. Теневой Замок уже ждёт тебя — и теперь ты готов к последнему испытанию».",
        getRewardBtn: "Получить Свиток Носорога",
        loseTitle: "Носорог пошатнулся",
        loseText: "Мастер Хаку качает головой: даже самая крепкая броня не спасёт того, кто не рассчитал риск и бросился в бой без плана. Пересчитай риск, найди ловушки психологии и пройди все раунды без ошибок.",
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
            shield: "Свиток Мудрости. Учит защищать капитал: стоп-лосс, размер позиции, риск/прибыль и психология торговли.",
            wisdom: "Свиток Мудрости. Учит защищать капитал: стоп-лосс, размер позиции, риск/прибыль и психология торговли.",
            rhino: "Свиток Носорога. Стойкость, дисциплина и защита капитала перед лицом рыночных испытаний."
        },
        lessons: [
            {
                title: "Урок 1: Стоп-лосс",
                img: "img/ch6-lesson1-ru.svg",
                text: `<strong>Стоп-лосс</strong> — заранее определённый уровень выхода из убыточной сделки. Он ставится <strong>до входа</strong>, рядом с логикой сделки: за уровнем, разрушающим твою идею.<br><br>Стоп нельзя бесконечно двигать дальше в надежде, что цена «вернётся». Перенос стопа превращает маленький запланированный убыток в большой незапланированный.<br><br><em>«Броня не спасёт, если воин сам отвернётся от опасности».</em>`
            },
            {
                title: "Урок 2: Размер позиции",
                img: "img/ch6-lesson2-ru.svg",
                text: `Риск на одну сделку обычно ограничивают долей капитала — например, <strong>1%</strong>. При капитале <strong>1000</strong> это <strong>10 единиц</strong>.<br><br>Размер позиции считают от расстояния до стопа: чем дальше стоп, тем <strong>меньше</strong> позиция. Чем ближе стоп, тем больше можно войти — при том же риске.<br><br><em>«Носорог силён не только бронёй. Он крепче тем, что воин не подставляет его под каждый удар».</em>`
            },
            {
                title: "Урок 3: Риск/прибыль",
                img: "img/ch6-lesson3-ru.svg",
                text: `<strong>Риск/прибыль</strong> — отношение расстояния до стопа к расстоянию до цели. Соотношение <strong>1:2</strong> означает: рискуешь 1, чтобы заработать 2.<br><br>Но высокое соотношение само по себе не делает сделку прибыльной: если вероятность достижения цели мала, даже 1:5 будет убытком. Соотношение и вероятность работают вместе.<br><br><em>«Броня помогает выдержать удар, но не гарантирует победу. Решение всё равно принимает воин».</em>`
            },
            {
                title: "Урок 4: Психология",
                img: "img/ch6-lesson4-ru.svg",
                text: `<strong>FOMO</strong> — страх упустить движение заставляет входить без сигнала. <strong>Revenge trading</strong> — попытка «отыграться» после убытка удваивает риск в худший момент.<br><br>Жадность не даёт забирать прибыль по плану, страх не даёт входить по плану. <strong>Переторговка</strong> съедает и капитал, и голову.<br><br>Умение <strong>пропустить</strong> сделку — тоже навык. Не каждая ситуация — твоя ситуация.<br><br><em>«Носорог не бросается на каждый шорох. Он бережёт силы и выбирает момент для удара».</em>`
            },
            {
                title: 'Риск на сделку и размер позиции',
                img: "img/ch6-extra1-ru.svg",
                text: 'Сначала определи сумму, которую готов потерять при срабатывании стопа. Затем рассчитай размер позиции по расстоянию до стопа и стоимости движения инструмента. Чем дальше стоп при неизменном денежном риске, тем меньше должна быть позиция. Комиссии и проскальзывание тоже влияют на результат.'
            },
            {
                title: 'Торговый план и журнал',
                img: "img/ch6-extra2-ru.svg",
                text: 'Перед сделкой запиши сценарий входа, уровень отмены идеи, цель и допустимый риск. После сделки отметь, следовал ли ты плану, а не только заработал ли деньги. Журнал помогает увидеть повторяющиеся ошибки и проверить, работает ли метод на серии сделок.'
            },
            {
                title: 'Риск в волновой разметке и по Фибоначчи',
                img: 'img/ch6-advanced1-ru.svg',
                text: 'Волновой счёт и уровни Фибоначчи субъективны: два аналитика могут выбрать разные экстремумы. Поэтому риск задаётся не уверенностью в красивой разметке, а размером позиции и точкой отмены сценария. Стоп размещай за структурным уровнем, который действительно опровергает идею; затем рассчитай объём позиции от допустимого денежного риска.'
            },
            {
                title: 'План сделки: вход, стоп, цели 1.0 / 1.272 / 1.618',
                img: 'img/ch6-advanced2-ru.svg',
                text: 'До входа запиши условие активации, уровень отмены, размер риска и несколько целей. Расширения 1.0, 1.272 и 1.618 можно использовать как ориентиры для частичной фиксации, если они согласуются со структурой рынка. Не передвигай стоп дальше от входа ради надежды. Если цена достигает первой цели, действуй по заранее подготовленному плану, а не под влиянием эмоций.'
            },
            {
                title: 'Психология: не превращай уровни в пророчество',
                img: 'img/ch6-advanced3-ru.svg',
                text: 'Ни волны, ни индикаторы, ни Фибоначчи не дают гарантии. Пропущенная сделка лучше импульсивного входа без подтверждения. Веди журнал: скриншот до входа, причина сделки, риск, результат и ошибка. Оценивай серию сделок, а не одну удачу. Главная задача Носорога — сохранить возможность продолжать обучение и торговлю.'
            }
        ],
        practice: {
            img: "img/ch6-practice-ru.svg",
            q: "Твой капитал — 1000 единиц. Правило риска — 1% на сделку. Каков максимальный убыток на одну сделку?",
            opts: ["1 единица", "10 единиц", "100 единиц"],
            correct: 2,
            ok: "Верно! 1% от 1000 — это 10 единиц. Именно столько ты готов потерять на одной сделке, и размер позиции подстраивается под это.",
            no: [
                "1 единица — это 0,1% от капитала, слишком мало для правила 1%.",
                "Верно! 1% от 1000 — это 10 единиц.",
                "100 единиц — это 10% капитала. Уже десять таких сделок уничтожают половину депозита."
            ]
        },
        questions: [
            {
                img: "img/ch6-test1-ru.svg",
                q: "Что такое стоп-лосс?",
                opts: ["Уровень, на котором фиксируют прибыль", "Заранее определённый уровень выхода из убыточной сделки", "Индикатор направления тренда"],
                correct: 2,
                ok: "Верно! Стоп-лосс — заранее определённый уровень выхода из убыточной сделки, определённый до входа.",
                no: [
                    "Уровень фиксации прибыли — это тейк-профит, а не стоп-лосс.",
                    "Верно! Стоп-лосс — заранее определённый уровень выхода из убыточной сделки.",
                    "Стоп-лосс — это не индикатор, а заранее определённый уровень выхода из убыточной сделки."
                ]
            },
            {
                img: "img/ch6-test2-ru.svg",
                q: "Капитал — 1000 единиц, риск на сделку — 1%. Стоп стоит далеко от входа. Что произойдёт с размером позиции?",
                opts: ["Позицию нужно уменьшить, чтобы риск остался 10 единиц", "Позицию нужно увеличить", "Размер позиции не зависит от стопа"],
                correct: 1,
                ok: "Верно! Чем дальше стоп, тем меньше позиция — иначе риск превысит 1% (10 единиц от 1000).",
                no: [
                    "Верно! Чем дальше стоп, тем меньше позиция — риск остаётся 10 единиц.",
                    "Увеличив позицию при дальнем стопе, ты превысишь допустимый риск 1%.",
                    "Размер позиции считают именно от расстояния до стопа."
                ]
            },
            {
                img: "img/ch6-test3-ru.svg",
                q: "Стоп в 10 единицах от входа, цель — в 20. Каково соотношение риск/прибыль?",
                opts: ["1:1", "2:1", "1:2"],
                correct: 3,
                ok: "Верно! Рискуешь 10, чтобы заработать 20 — соотношение 1:2.",
                no: [
                    "1:1 было бы при равных стопе и цели.",
                    "2:1 — это когда риск вдвое больше прибыли, здесь наоборот.",
                    "Верно! Риск 10 против прибыли 20 — это 1:2."
                ]
            },
            {
                img: "img/ch6-test4-ru.svg",
                q: "После убытка трейдер немедленно входит снова с удвоенным объёмом, чтобы «отыграться». Как называется эта ловушка?",
                opts: ["FOMO", "Revenge trading", "Дивергенция"],
                correct: 2,
                ok: "Верно! Это revenge trading — попытка отомстить рынку. Она удваивает риск именно в худший момент.",
                no: [
                    "FOMO — страх упустить движение, а не желание отыграться после убытка.",
                    "Верно! Это revenge trading — «месть» рынку после убытка.",
                    "Дивергенция — расхождение цены и индикатора, здесь речь о психологии."
                ]
            },
            {
                img: "img/ch6-test5-ru.svg",
                q: "Сигнал есть, но соотношение риск/прибыль — 1:0,5. Что разумно сделать?",
                opts: ["Отказаться от сделки — риск больше возможной прибыли", "Войти с максимальным объёмом", "Убрать стоп, чтобы улучшить соотношение"],
                correct: 1,
                ok: "Верно! При 1:0,5 ты рискуешь вдвое больше, чем можешь заработать. Умение пропустить сделку — тоже навык.",
                no: [
                    "Верно! При 1:0,5 риск больше прибыли — разумно отказаться от сделки.",
                    "Максимальный объём при плохом соотношении — путь к разорению.",
                    "Убрав стоп, ты не улучшаешь сделку — ты снимаешь заранее установленное ограничение убытка."
                ]
            },
            {
                img: 'img/ch6-test6-ru.svg',
                q: 'От чего рассчитывают размер позиции?',
                opts: ['От уверенности в волновой разметке', 'От желаемой прибыли без учёта стопа', 'От допустимого денежного риска и расстояния до стопа'],
                correct: 3,
                ok: 'Верно! Размер позиции рассчитывают исходя из допустимого денежного риска и расстояния до стопа.',
                no: ['Неверно.', 'Неверно.', 'Верно!']
            }
        ]
    },
    en: {
        title: "Chapter 6: Rhino Clan — Protecting Capital",
        intro: `A rocky valley lies beneath the mountains. At its center stands a massive rhinoceros covered in thick armor plates. Beside it waits <span class="master-name">Master Haku</span>, mentor of the clan. His eyesight is poor; at a distance he sees only blurred shapes. But that does not stop him. His armor withstands blows, his mass holds the line, and keen hearing and ground vibrations warn him of approaching danger. "You have learned to read the battlefield. Now learn to preserve your strength, calculate risk and stop chasing every movement."`,
        startBtn: "Start Training",
        practiceTitle: "Practice",
        goPracticeBtn: "To Practice",
        goTestBtn: "Trial of the Rhino",
        testTitle: "Trial of the Rhino",
        testDesc: "Six rounds. Define a stop-loss and position size, weigh risk/reward, recognize the traps of your own psychology — and sometimes decline the trade.",
        round: "Round:", livesText: "Lives:",
        correct: "Correct!",
        error: "Wrong!",
        winTitle: "Your armor holds firm",
        winText: `"Victory is not only a battle won. Sometimes victory is a battle you never entered," says Master Haku and hands you the Rhino Scroll. "The five clans taught you to read the battlefield in different ways. The Rhino taught you endurance and protection. The Shadow Castle already waits for you — and now you are ready."`,
        getRewardBtn: "Get Rhino Scroll",
        loseTitle: "The Rhino has staggered",
        loseText: "Master Haku shakes his head: even the strongest armor cannot save a warrior who miscalculates risk and charges without a plan. Recount your risk, find the traps of psychology and complete every round without a mistake.",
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
            shield: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position sizing, risk/reward and trading psychology.",
            wisdom: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position sizing, risk/reward and trading psychology.",
            rhino: "The Rhino Scroll. Resilience, discipline and capital protection through market trials."
        },
        lessons: [
            {
                title: "Lesson 1: Stop-Loss",
                img: "img/ch6-lesson1-en.svg",
                text: `A <strong>stop-loss</strong> is a pre-defined exit level for a losing trade. It is set <strong>before entry</strong>, next to the logic of the trade: beyond the level that would destroy your idea.<br><br>A stop must not be moved farther and farther away in the hope that the price "will come back". Moving the stop turns a small planned loss into a large unplanned one.<br><br><em>"Even the strongest armor cannot save a warrior who turns away from danger."</em>`
            },
            {
                title: "Lesson 2: Position Size",
                img: "img/ch6-lesson2-en.svg",
                text: `The risk per trade is usually limited to a share of capital — for example, <strong>1%</strong>. With capital of <strong>1000</strong>, that is <strong>10 units</strong>.<br><br>Position size is calculated from the distance to the stop: the farther the stop, the <strong>smaller</strong> the position. The closer the stop, the larger you may enter — with the same risk.<br><br><em>"The Rhino is strong not only in armor. It is stronger because the warrior does not expose it to every blow."</em>`
            },
            {
                title: "Lesson 3: Risk / Reward",
                img: "img/ch6-lesson3-en.svg",
                text: `<strong>Risk/reward</strong> is the ratio of the distance to the stop to the distance to the target. A ratio of <strong>1:2</strong> means: you risk 1 to earn 2.<br><br>But a high ratio by itself does not make a trade profitable: if the probability of reaching the target is low, even 1:5 will be a loss. The ratio and the probability work together.<br><br><em>"Armor helps withstand a blow, but it does not guarantee victory. The decision still belongs to the warrior."</em>`
            },
            {
                title: "Lesson 4: Psychology",
                img: "img/ch6-lesson4-en.svg",
                text: `<strong>FOMO</strong> — the fear of missing a move makes you enter without a signal. <strong>Revenge trading</strong> — trying to "win it back" after a loss doubles your risk at the worst moment.<br><br>Greed will not let you take profit according to plan; fear will not let you enter according to plan. <strong>Overtrading</strong> devours both capital and mind.<br><br>The ability to <strong>skip</strong> a trade is also a skill. Not every situation is your situation.<br><br><em>"The Rhino does not charge at every rustle. It preserves its strength and chooses the moment to strike."</em>`
            },
            {
                title: 'Risk per trade and position size',
                img: "img/ch6-extra1-en.svg",
                text: 'First decide how much you are willing to lose if the stop is triggered. Then calculate position size using stop distance and the instrument value per move. With the same cash risk, a wider stop requires a smaller position. Fees and slippage also affect the result.'
            },
            {
                title: 'Trading plan and journal',
                img: "img/ch6-extra2-en.svg",
                text: 'Before a trade, record the entry scenario, invalidation level, target and acceptable risk. Afterward, note whether you followed the plan, not only whether you made money. A journal helps reveal repeated mistakes and evaluate a method across a series of trades.'
            },
            {
                title: 'Risk in Elliott counts and Fibonacci setups',
                img: 'img/ch6-advanced1-en.svg',
                text: 'Wave counts and Fibonacci anchors are subjective: two analysts may choose different swing points. Risk should be based not on confidence in an attractive chart, but on position size and scenario invalidation. Place the stop beyond a structural level that truly disproves the idea, then size the position from the cash risk you can afford.'
            },
            {
                title: 'Trade plan: entry, stop and 1.0 / 1.272 / 1.618 targets',
                img: 'img/ch6-advanced2-en.svg',
                text: 'Before entry, record the trigger, invalidation, risk size and several objectives. Extensions 1.0, 1.272 and 1.618 can guide partial exits when they align with market structure. Do not move a stop farther away out of hope. If price reaches the first target, follow the plan you prepared rather than reacting emotionally.'
            },
            {
                title: 'Psychology: do not turn levels into prophecy',
                img: 'img/ch6-advanced3-en.svg',
                text: 'Waves, indicators and Fibonacci provide no guarantees. Missing a trade is better than an impulsive entry without confirmation. Keep a journal: pre-entry chart, setup rationale, risk, outcome and mistake. Evaluate a series of trades, not one lucky result. The Rhino’s priority is preserving the ability to keep learning and trading.'
            }
        ],
        practice: {
            img: "img/ch6-practice-en.svg",
            q: "Your capital is 1000 units. Your risk rule is 1% per trade. What is the maximum loss per trade?",
            opts: ["1 unit", "10 units", "100 units"],
            correct: 2,
            ok: "Correct! 1% of 1000 is 10 units. That is exactly how much you are ready to lose on one trade, and the position size adjusts to it.",
            no: [
                "1 unit is 0.1% of capital — far below the 1% rule.",
                "Correct! 1% of 1000 is 10 units.",
                "100 units is 10% of capital. Ten such trades would destroy half the deposit."
            ]
        },
        questions: [
            {
                img: "img/ch6-test1-en.svg",
                q: "What is a stop-loss?",
                opts: ["A level where profit is taken", "A pre-defined exit level for a losing trade", "A trend direction indicator"],
                correct: 2,
                ok: "Correct! A stop-loss is a pre-defined exit level for a losing trade, set before entry.",
                no: [
                    "A level where profit is taken is a take-profit, not a stop-loss.",
                    "Correct! A stop-loss is a pre-defined exit level for a losing trade.",
                    "A stop-loss is not an indicator — it is a pre-defined exit level for a losing trade."
                ]
            },
            {
                img: "img/ch6-test2-en.svg",
                q: "Capital is 1000 units, risk per trade is 1%. The stop sits far from the entry. What happens to the position size?",
                opts: ["The position must be reduced so the risk stays 10 units", "The position must be increased", "Position size does not depend on the stop"],
                correct: 1,
                ok: "Correct! The farther the stop, the smaller the position — otherwise the risk would exceed 1% (10 units of 1000).",
                no: [
                    "Correct! The farther the stop, the smaller the position — the risk stays 10 units.",
                    "Increasing the position with a far stop would exceed the allowed risk of 1%.",
                    "Position size is calculated precisely from the distance to the stop."
                ]
            },
            {
                img: "img/ch6-test3-en.svg",
                q: "The stop is 10 units from the entry, the target is 20. What is the risk/reward ratio?",
                opts: ["1:1", "2:1", "1:2"],
                correct: 3,
                ok: "Correct! You risk 10 to earn 20 — a ratio of 1:2.",
                no: [
                    "1:1 would be an equal stop and target.",
                    "2:1 would mean the risk is twice the profit — here it is the opposite.",
                    "Correct! Risk 10 against profit 20 — that is 1:2."
                ]
            },
            {
                img: "img/ch6-test4-en.svg",
                q: "After a loss, a trader immediately enters again with double the volume to 'win it back'. What is this trap called?",
                opts: ["FOMO", "Revenge trading", "A divergence"],
                correct: 2,
                ok: "Correct! This is revenge trading — an attempt to take revenge on the market. It doubles the risk at the worst possible moment.",
                no: [
                    "FOMO is the fear of missing a move, not the urge to win back a loss.",
                    "Correct! This is revenge trading — 'revenge' on the market after a loss.",
                    "A divergence is a mismatch of price and indicator; this is about psychology."
                ]
            },
            {
                img: "img/ch6-test5-en.svg",
                q: "There is a signal, but the risk/reward ratio is 1:0.5. What is the sensible move?",
                opts: ["Decline the trade — the risk is greater than the possible profit", "Enter with maximum volume", "Remove the stop to improve the ratio"],
                correct: 1,
                ok: "Correct! At 1:0.5 you risk twice as much as you can earn. The ability to skip a trade is also a skill.",
                no: [
                    "Correct! At 1:0.5 the risk is greater than the profit — it is sensible to decline the trade.",
                    "Maximum volume with a poor ratio is the road to ruin.",
                    "Removing the stop does not improve the trade — it removes the boundary that limits the loss."
                ]
            },
            {
                img: 'img/ch6-test6-en.svg',
                q: 'What should position size be based on?',
                opts: ['Confidence in the wave count', 'Desired profit without considering a stop', 'Acceptable cash risk and stop distance'],
                correct: 3,
                ok: 'Correct! Position size is calculated from acceptable cash risk and the distance to the stop.',
                no: ['Not quite.', 'Not quite.', 'Correct!']
            }
        ]
    }
};

/* GENDER_FIX: Ren / Yuki */
(function () {
    if (localStorage.getItem('playerGender') !== 'female') return;
    var pairs = [
        ['в который ты не вступил', 'в который ты не вступила'],
        ['теперь ты готов»', 'теперь ты готова»'],
        ['ты готов потерять', 'ты готова потерять']
    ];
    I18n.applyTextPatch(window.CHAPTER_DATA, pairs);
    I18n.applyTextPatch(window.CHAPTER_CONFIG, pairs);
})();
