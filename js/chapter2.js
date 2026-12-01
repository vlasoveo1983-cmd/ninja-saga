/* =========================================
   CHAPTER2.JS — данные главы 2: Клан Змеи
   Искусство бокового сражения
   ========================================= */

window.CHAPTER_CONFIG = {
    chapterNum: 2,
    bodyBg: 'bg-ch2',
    scrollKey: 'scroll_snakes',
    cutsceneArrival: 'snake_arrival',
    cutsceneBeforeLesson: 'snake_before_lesson',
    cutsceneAfterTest: 'snake_after_test',
    musicMenu: 'master-saito',
    musicTest: 'music-battle-2',
    musicVictory: 'music-victory',
    musicDefeat: 'music-defeat',
    needCutsceneFlag: 'need_cutscene_arrival',
    heroImg: { male: 'img/ren-stage2.jpg', female: 'img/yuki-stage2.jpg' }
};

window.CHAPTER_DATA = {
    ru: {
        title: "Глава 2: Клан Змеи — искусство бокового сражения",
        intro: `Бамбуковый лес. Туман ползёт между корнями, а узкие тропы теряются среди болот. На краю поля боя появляется <span class="master-name">Сайто</span>, мастер клана <strong>Змеи</strong>. «Здесь побеждает не тот, кто быстрее атакует, а тот, кто знает границы своих владений».`,
        startBtn: "Начать обучение",
        practiceTitle: "Практика",
        goPracticeBtn: "К практике",
        goTestBtn: "Испытание Змеи",
        testTitle: "Испытание Змеи",
        testDesc: "Шесть раундов. Найди границы леса, распознай отскоки, оцени активность сражения и прочитай свечи. Не вступай в бой без ясного преимущества.",
        round: "Раунд:", livesText: "Жизни:",
        correct: "Верно!",
        error: "Ошибка!",
        winTitle: "Ты освоил тактику леса",
        winText: "«Ты научился ждать у границ и не тратить силы в середине леса», — говорит Сайто и вручает тебе Свиток Змеи. «Теперь иди к Быкам. Они покажут, как выглядит наступление, когда одна сторона получает пространство для движения».",
        getRewardBtn: "Получить Свиток Змеи",
        loseTitle: "Ловушка сработала",
        loseText: "Змея улыбается: ты попался в её сети. Рынок любит тех, кто торопится. Пройди все раунды испытания без ошибок.",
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
                title: "Урок 1: Боковое движение",
                img: "img/ch2-lesson1-ru.svg",
                text: `Цена движется между границами диапазона. <strong>Верхняя граница</strong> может выступать сопротивлением, <strong>нижняя</strong> — поддержкой.<br><br>В середине диапазона часто меньше ясности для входа. Выход из диапазона нужно <strong>подтверждать</strong>, а не угадывать.<br><br><em>«Когда змея замирает, это не значит, что она спит. Иногда самое опасное движение начинается после долгой тишины».</em>`
            },
            {
                title: "Урок 2: Накопление и распределение",
                img: "img/ch2-lesson2-ru.svg",
                text: `<strong>Накопление</strong> — возможная фаза набора позиции после снижения или в основании диапазона. <strong>Распределение</strong> — возможная фаза передачи позиции после роста или около вершины диапазона.<br><br>Это не гарантированные сценарии: по одному графику нельзя достоверно знать действия крупных участников. Следи за контекстом, поведением цены и объёмом.<br><br><em>«Иногда толпа видит скуку. А опытный наблюдатель видит борьбу. Но не называй каждую паузу накоплением».</em>`
            },
            {
                title: "Урок 3: Объём торгов",
                img: "img/ch2-lesson3-ru.svg",
                text: `<strong>Объём</strong> показывает активность торгов за выбранный период. Рост цены на увеличивающемся объёме может подтверждать силу движения. Пробой на слабом объёме требует осторожности.<br><br>Всплеск объёма сам по себе не говорит, кто победил — Клан Быков или Клан Медведей. Объём следует читать вместе с ценой.<br><br><em>«Цена показывает, куда движется толпа. Объём показывает, насколько шумной стала её борьба».</em>`
            },
            {
                title: "Урок 4: Свечи и их сигналы",
                img: "img/ch2-lesson4-ru.svg",
                text: `<strong>Doji (доджи)</strong> — открытие и закрытие близки: возможная нерешительность.<br><strong>Hammer (молот)</strong> — длинная нижняя тень после снижения: возможное отвержение более низких цен.<br><strong>Engulfing (поглощение)</strong> — тело одной свечи перекрывает тело предыдущей; бывает бычьим и медвежьим.<br><strong>Morning Star (утренняя звезда)</strong> — трёхсвечная модель возможного бычьего разворота.<br><br>Свечная модель не гарантирует движение: важны место появления и подтверждение.`
            },
            {
                title: "Урок 5: Тактика Змеи — удар у границы",
                img: "img/ch2-lesson3-ru.svg",
                text: `Змея не бросается в бой в середине леса. Она ждёт, пока противник приблизится к одной из границ. У нижней границы диапазона цена может показать отказ двигаться ниже — тогда можно наблюдать за попыткой Быков вернуть позиции. У верхней границы цена может встретить сопротивление — тогда Медведи могут снова оттеснить противника. В середине диапазона соотношение сил часто неясно. Не нужно придумывать сигнал там, где его нет. А если граница будет уверенно преодолена, старая тактика перестанет действовать.<br><br><em>«Не трать силы на каждый шорох. Выбери место, где лес сам ограничивает движение врага».</em>`
            }
            ,
            { title: 'Как читать границы диапазона', img: "img/ch2-extra1-ru.svg", text: 'Отметь верхнюю и нижнюю зоны, где цена неоднократно разворачивалась. Не проводи границы по одной случайной тени: ищи область повторных реакций. Чем ближе цена к середине диапазона, тем хуже обычно соотношение потенциального движения до границы и риска.' },
            { title: 'Тактика отскока и пробоя', img: "img/ch2-extra2-ru.svg", text: 'У границы диапазона возможен отскок, но он не гарантирован. Ищи замедление, реакцию свечей и подтверждение. Если цена закрепляется за пределами диапазона и удерживает уровень при ретесте, сценарий пробоя становится убедительнее. При сильном импульсе не пытайся бесконечно ловить разворот.' }
            ,
            { title: 'Индикаторы флэта: Bollinger Bands и RSI', img: 'img/ch2-advanced1-ru.svg', text: 'В боковом рынке полосы Боллинджера помогают увидеть сжатие и расширение волатильности. RSI может подсказать, что цена приблизилась к краю диапазона, но значения перекупленности и перепроданности сами по себе не являются сигналом. Сначала отметь границы диапазона, затем ищи реакцию цены у края и подтверждение. В середине диапазона преимущество часто хуже.' },
            { title: 'Стратегия Змеи: торговля от границы к границе', img: 'img/ch2-advanced2-ru.svg', text: 'План строится вокруг повторно проверенных зон. У нижней границы жди признаков отказа от дальнейшего снижения; у верхней — признаков отказа от роста. Вход только после подтверждения, стоп — за областью, которая отменяет идею, цель — противоположная граница или заранее рассчитанное соотношение риск/прибыль. Если диапазон пробит и цена закрепляется снаружи, перестань торговать старую сетку.' },
            { title: 'Объём и профиль рынка в диапазоне', img: 'img/ch2-advanced3-ru.svg', text: 'Объём помогает оценить участие, но высокий объём не означает автоматически рост или падение. Профиль объёма показывает, где проходило больше сделок: область максимального объёма часто становится зоной притяжения, а области низкого объёма могут проходиться быстрее. Сопоставляй профиль с границами флэта и реакцией цены, а не используй его изолированно.' }
        ],
        practice: {
            img: "img/ch2-practice-ru.svg",
            q: "После снижения цена долго движется в узком диапазоне у основания. Объём умеренный. Как это можно назвать?",
            opts: ["Возможное накопление", "Точное распределение", "Гарантированный разворот вверх"],
            correct: 1,
            ok: "Верно! Это похоже на возможную фазу накопления — но именно возможную. Подтверждение даст выход из диапазона.",
            no: [
                "Верно! После снижения и у основания диапазона это похоже на возможное накопление — но лишь возможное.",
                "Распределение — возможная фаза передачи позиции после роста или около вершины, а не у основания после снижения.",
                "Никакой график не даёт гарантий. По одному диапазону нельзя достоверно знать действия крупных участников."
            ]
        },
        questions: [
            {
                img: "img/ch2-test1-ru.svg",
                q: "Цена движется между двумя горизонтальными границами. Что могут выступать верхняя и нижняя границы?",
                opts: ["Обе — поддержкой", "Верхняя — сопротивление, нижняя — поддержка", "Обе — сопротивлением"],
                correct: 2,
                ok: "Верно! Верхняя граница диапазона может выступать сопротивлением, нижняя — поддержкой.",
                no: [
                    "Верхняя граница чаще выступает сопротивлением, а не поддержкой.",
                    "Верно! Верхняя граница — сопротивление, нижняя — поддержка.",
                    "Нижняя граница чаще выступает поддержкой, а не сопротивлением."
                ]
            },
            {
                img: "img/ch2-test2-ru.svg",
                q: "После роста цена долго движется в узком диапазоне у вершины. Какую возможную фазу это напоминает?",
                opts: ["Распределение", "Накопление", "Гарантированный обвал"],
                correct: 1,
                ok: "Верно! Это похоже на возможное распределение — передачу позиции после роста. Но это лишь возможная фаза, а не гарантия.",
                no: [
                    "Верно! У вершины после роста это похоже на возможное распределение.",
                    "Накопление — возможная фаза после снижения или в основании диапазона.",
                    "По одному графику нельзя достоверно знать будущее. Это лишь возможная фаза распределения."
                ]
            },
            {
                img: "img/ch2-test3-ru.svg",
                q: "Пробой уровня произошёл на заметно увеличившемся объёме. Что это может означать?",
                opts: ["Объём всегда означает ложный пробой", "Объём ничего не значит", "Объём может подтверждать силу движения"],
                correct: 3,
                ok: "Верно! Рост цены на увеличивающемся объёме может подтверждать силу движения. Но объём читают вместе с ценой.",
                no: [
                    "Пробой на слабом объёме требует осторожности, а не на сильном.",
                    "Объём показывает активность торгов и помогает оценивать движение.",
                    "Верно! Увеличившийся объём может подтверждать силу движения."
                ]
            },
            {
                img: "img/ch2-test4-ru.svg",
                q: "После снижения появилась свеча с длинной нижней тенью и маленьким телом у верха диапазона свечи. Как это называется?",
                opts: ["Doji (доджи)", "Hammer (молот)", "Engulfing (поглощение)"],
                correct: 2,
                ok: "Верно! Это Hammer — длинная нижняя тень после снижения может указывать на отвержение более низких цен.",
                no: [
                    "Doji — это близкие открытие и закрытие, а не длинная нижняя тень.",
                    "Верно! Это Hammer (молот) — возможное отвержение более низких цен.",
                    "Engulfing — тело одной свечи перекрывает тело предыдущей, здесь модель иная."
                ]
            },
            {
                img: "img/ch2-test5-ru.svg",
                q: "Цена снова подошла к нижней границе диапазона и сформировала длинную нижнюю тень. Что это может показать?",
                opts: ["Попытка Медведей пройти ниже встретила сопротивление Быков", "Медведи уверенно захватили нижнюю территорию", "Диапазон обязательно закончится ростом"],
                correct: 1,
                ok: "Верно! Нижняя тень показывает, что цена успела пройти ниже, но затем вернулась. Это может говорить о сопротивлении наступлению Медведей, но не гарантирует рост.",
                no: ["Верно! Попытка движения ниже встретила сопротивление. Нужен контекст и подтверждение.", "Длинная нижняя тень показывает возврат от более низких цен, а не уверенный захват территории Медведями.", "Один отскок не гарантирует, что диапазон закончится ростом."]
            }
            ,
            { img: 'img/ch2-advanced1-ru.svg', q: 'Как использовать RSI во флэте?', opts: ['Как самостоятельный сигнал на каждом касании 70/30', 'Игнорируя структуру рынка', 'Вместе с границами диапазона и реакцией цены'], correct: 3, ok: 'Верно! Уровень — ориентир, а решение требует подтверждения.', no: ['Неверно.', 'Неверно.', 'Верно!'] }
        ]
    },
    en: {
        title: "Chapter 2: Snake Clan — the Art of the Sideways Battle",
        intro: `A bamboo forest. Mist crawls between the roots, and narrow paths disappear into the swamps. At the edge of the battlefield stands <span class="master-name">Saito</span>, master of the <strong>Snake</strong> clan. "Here, victory belongs not to the fastest attacker, but to the one who knows the boundaries of his territory."`,
        startBtn: "Start Training",
        practiceTitle: "Practice",
        goPracticeBtn: "To Practice",
        goTestBtn: "Trial of the Snake",
        testTitle: "Trial of the Snake",
        testDesc: "Six rounds. Find the forest boundaries, recognize rebounds, assess battle activity and read the candles. Do not enter the fight without a clear advantage.",
        round: "Round:", livesText: "Lives:",
        correct: "Correct!",
        error: "Wrong!",
        winTitle: "You have mastered the forest tactics",
        winText: "\"He-he… Now you no longer lunge at every shiny signal,\" Saito chuckles and hands you the Snake Scroll. But caution without strength turns into fear. Go to the Bull — he will teach you to act when the market truly picks up speed.",
        getRewardBtn: "Receive the Snake Scroll",
        loseTitle: "The trap has sprung",
        loseText: "You lost your bearings among the swamps. Find the range boundaries and try again. Complete every round of the trial without a mistake.",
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
            snakes: "The Snake Scroll. Teaches range tactics: support and resistance, rebounds, volume, candle context and patience.",
            bulls: "The Bull Scroll. Teaches the art of continuation: impulses, corrections, flags, triangles, breakouts and retests.",
            bears: "The Bear Scroll. Teaches you to recognize reversals: weakening trends, head and shoulders, double tops and bottoms, wedges, divergence.",
            shield: "The Scroll of Wisdom. Teaches you to protect capital: stop-loss, position sizing, risk/reward and trading psychology.",
            rhino: "The Rhino Scroll. Resilience, discipline and capital protection through market trials."
        },
        lessons: [
            {
                title: "Lesson 1: Sideways Movement",
                img: "img/ch2-lesson1-en.svg",
                text: `Price moves between the bounds of a range. The <strong>upper bound</strong> can act as resistance, the <strong>lower</strong> one as support.<br><br>In the middle of the range there is often less clarity for an entry. An exit from the range should be <strong>confirmed</strong>, not guessed.<br><br><em>"When the snake freezes, it does not mean it sleeps. Sometimes the most dangerous move begins after a long silence."</em>`
            },
            {
                title: "Lesson 2: Accumulation and Distribution",
                img: "img/ch2-lesson2-en.svg",
                text: `<strong>Accumulation</strong> is a possible phase of position building after a decline or at the base of a range. <strong>Distribution</strong> is a possible phase of handing over positions after a rise or near the top of a range.<br><br>These are not guaranteed scenarios: one chart cannot tell you for certain what large players are doing. Watch the context, price behavior and volume.<br><br><em>"The crowd sees boredom. An experienced observer sees a struggle. But do not call every pause an accumulation."</em>`
            },
            {
                title: "Lesson 3: Trading Volume",
                img: "img/ch2-lesson3-en.svg",
                text: `<strong>Volume</strong> shows trading activity over the chosen period. A price rise on increasing volume may confirm the strength of the move. A breakout on weak volume calls for caution.<br><br>A volume spike by itself does not say who won — the Bull Clan or the Bear Clan. Volume should be read together with price.<br><br><em>"Price shows where the crowd moves. Volume shows how loud its struggle has become."</em>`
            },
            {
                title: "Lesson 4: Candles and Their Signals",
                img: "img/ch2-lesson4-en.svg",
                text: `<strong>Doji</strong> — open and close are close together: possible indecision.<br><strong>Hammer</strong> — a long lower wick after a decline: a possible rejection of lower prices.<br><strong>Engulfing</strong> — the body of one candle covers the body of the previous one; it can be bullish or bearish.<br><strong>Morning Star</strong> — a three-candle pattern of a possible bullish reversal.<br><br>A candle pattern does not guarantee a move: where it appears and whether it is confirmed matter.`
            },
            {
                title: "Lesson 5: The Snake's Tactic — Strike at the Boundary",
                img: "img/ch2-lesson3-en.svg",
                text: `The Snake does not rush into battle in the middle of the forest. It waits until the opponent approaches one of the boundaries.<br><br>At the lower boundary, price may show a refusal to move lower — then watch for the Bulls trying to reclaim their position. At the upper boundary, price may meet resistance — then the Bears may push the opponent back again.<br><br>In the middle of the range, the balance of power is often unclear. Do not invent a signal where none exists. If a boundary is decisively broken, the old tactic no longer applies.<br><br><em>"Do not waste your strength on every rustle. Choose the place where the forest itself limits the enemy's movement."</em>`
            }
            ,
            { title: 'Reading range boundaries', img: "img/ch2-extra1-en.svg", text: 'Mark the upper and lower zones where price has repeatedly reacted. Do not draw boundaries from one random wick; look for areas of repeated response. Near the middle of a range, the potential move to an edge is often less attractive relative to risk.' },
            { title: 'Bounce and breakout tactics', img: "img/ch2-extra2-en.svg", text: 'A range edge may produce a bounce, but it is never guaranteed. Look for slowing momentum, candle reactions and confirmation. If price holds beyond the range and respects the level on a retest, the breakout case becomes stronger. Do not keep fading a powerful impulse.' }
            ,
            { title: 'Range indicators: Bollinger Bands and RSI', img: 'img/ch2-advanced1-en.svg', text: 'In a range, Bollinger Bands help visualize volatility contraction and expansion. RSI can show when price approaches a range extreme, but overbought or oversold readings are not standalone signals. Mark the range first, then look for price reaction and confirmation near an edge. The middle of the range often offers poorer trade location.' },
            { title: 'Snake strategy: trading range edges', img: 'img/ch2-advanced2-en.svg', text: 'Build the plan around repeatedly tested zones. Near the lower edge, wait for evidence that selling is being rejected; near the upper edge, look for rejection of higher prices. Enter only after confirmation, place the stop beyond the area that invalidates the idea, and target the opposite edge or a predefined reward-to-risk objective. If price breaks out and holds outside, stop trading the old range.' },
            { title: 'Volume and market profile in a range', img: 'img/ch2-advanced3-en.svg', text: 'Volume helps assess participation, but high volume does not automatically mean a rise or a fall. Volume profile shows where more trading occurred: the point of control can act as an area of attraction, while low-volume areas may be traversed faster. Combine the profile with range boundaries and price reaction rather than using it in isolation.' }
        ],
        practice: {
            img: "img/ch2-practice-en.svg",
            q: "After a decline, the price moves for a long time in a narrow range at the base. Volume is moderate. What can this be called?",
            opts: ["Possible accumulation", "Exact distribution", "A guaranteed reversal upward"],
            correct: 1,
            ok: "Correct! This looks like a possible accumulation phase — but only possible. The exit from the range will provide the confirmation.",
            no: [
                "Correct! After a decline, at the base of the range, this looks like possible accumulation — but only possible.",
                "Distribution is a possible phase of handing over positions after a rise or near the top, not at the base after a decline.",
                "No chart gives guarantees. One range cannot tell you for certain what large players are doing."
            ]
        },
        questions: [
            {
                img: "img/ch2-test1-en.svg",
                q: "Price moves between two horizontal bounds. What can the upper and lower bounds act as?",
                opts: ["Both — support", "Upper — resistance, lower — support", "Both — resistance"],
                correct: 2,
                ok: "Correct! The upper bound of a range can act as resistance, the lower one as support.",
                no: [
                    "The upper bound more often acts as resistance, not support.",
                    "Correct! The upper bound is resistance, the lower one is support.",
                    "The lower bound more often acts as support, not resistance."
                ]
            },
            {
                img: "img/ch2-test2-en.svg",
                q: "After a rise, the price moves for a long time in a narrow range at the top. Which possible phase does this resemble?",
                opts: ["Distribution", "Accumulation", "A guaranteed crash"],
                correct: 1,
                ok: "Correct! This looks like possible distribution — handing over positions after a rise. But it is only a possible phase, not a guarantee.",
                no: [
                    "Correct! At the top after a rise, this looks like possible distribution.",
                    "Accumulation is a possible phase after a decline or at the base of a range.",
                    "One chart cannot tell the future for certain. This is only a possible distribution phase."
                ]
            },
            {
                img: "img/ch2-test3-en.svg",
                q: "A level breakout happened on a noticeably increased volume. What can this mean?",
                opts: ["Volume always means a false breakout", "Volume means nothing", "Volume may confirm the strength of the move"],
                correct: 3,
                ok: "Correct! A price rise on increasing volume may confirm the strength of the move. But volume is read together with price.",
                no: [
                    "A breakout on weak volume calls for caution, not one on strong volume.",
                    "Volume shows trading activity and helps evaluate the move.",
                    "Correct! Increased volume may confirm the strength of the move."
                ]
            },
            {
                img: "img/ch2-test4-en.svg",
                q: "After a decline, a candle appeared with a long lower wick and a small body near the top of the candle's range. What is it called?",
                opts: ["Doji", "Hammer", "Engulfing"],
                correct: 2,
                ok: "Correct! This is a Hammer — a long lower wick after a decline can point to a rejection of lower prices.",
                no: [
                    "A Doji is a close open and close, not a long lower wick.",
                    "Correct! This is a Hammer — a possible rejection of lower prices.",
                    "Engulfing is when one candle's body covers the previous one; the pattern here is different."
                ]
            },
            {
                img: "img/ch2-test5-en.svg",
                q: "Price approaches the lower boundary again and forms a long lower wick. What may this show?",
                opts: ["The Bears' attempt to move lower met resistance from the Bulls", "The Bears have firmly captured the lower ground", "The range must end with an upward move"],
                correct: 1,
                ok: "Correct! The lower wick shows that price moved lower but then returned. This may indicate resistance to the Bears' advance, but it does not guarantee a rise.",
                no: ["Correct! The attempt to move lower met resistance. Context and confirmation still matter.", "A long lower wick shows a return from lower prices, not a firm capture by the Bears.", "One rebound does not guarantee that the range will end with an upward move."]
            }
            ,
            { img: 'img/ch2-advanced1-en.svg', q: 'How should RSI be used in a range?', opts: ['As a standalone signal at every 70/30 touch', 'By ignoring market structure', 'Together with range boundaries and price reaction'], correct: 3, ok: 'Correct! A level is a reference; a decision still needs confirmation.', no: ['Not quite.', 'Not quite.', 'Correct!'] }
        ]
    }
};
/* GENDER_FIX: Ren / Yuki */
(function () {
    if (localStorage.getItem('playerGender') !== 'female') return;
    var pairs = [
        ['Ты освоил тактику леса', 'Ты освоила тактику леса'],
        ['ты освоил тактику леса', 'ты освоила тактику леса'],
        ['Ты научился ждать', 'Ты научилась ждать'],
        ['ты научился ждать', 'ты научилась ждать'],
        ['ты попался в её сети', 'ты попалась в её сети']
    ];
    if (window.I18n && typeof window.I18n.applyTextPatch === 'function') {
        window.I18n.applyTextPatch(window.CHAPTER_DATA, pairs);
        window.I18n.applyTextPatch(window.CHAPTER_CONFIG, pairs);
    }
})();