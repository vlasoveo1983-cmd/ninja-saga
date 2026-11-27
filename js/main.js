/* =========================================
   MAIN.JS — логика index.html
   Зависимости: core/*.js, story.js, cutscene.js
   ========================================= */

const S = Storage;
const $ = UI.$;

const translations = {
    ru: {
        logoTitle: "Ниндзя<br>японских свечей",
        startTitle: "Интерактивная сага о битве кланов",
        startDesc: "Добро пожаловать в «Ниндзя японских свечей». Это интерактивное учебное приключение с цельной историей, героями и испытаниями, где законы японских свечей и технического анализа оживают в виде древних техник шести кланов. Изучай рынок, сражайся с Хаосом и стань Мастером.",
        startDisclaimer: "⚠️ <strong>Дисклеймер:</strong> Этот проект создан исключительно в образовательных и развлекательных целях. Он не является финансовым советом или руководством к торговле. Помни: торговля на рынке связана с высокими рисками.",
        startAudio: "🎧 Рекомендуется использовать наушники для полного погружения.",
        startBtn: "Начать путь",
        slide1: `В древние времена существовала Земля Тысячи Свечей. Здесь сражались не только за крепости и троны, но и за понимание невидимого поля боя. Однажды клан Теней попытался подчинить себе движение мира и пробудил Хаос Рынка — силу без лица, способную менять направление, скрывать намерения и заманивать воинов в ловушки.`,
        slide2: `Четыре древних школы — <strong>Дракон, Змея, Бык и Медведь</strong> — объединились против Хаоса. Дракон увидел направление битвы, Змея удержала границы, Бык прорвал строй, а Медведь дождался слабости врага. Вместе они остановили Хаос и запечатали его в Чёрном Замке. Клан Теней был изгнан, но его тень не исчезла.`,
        slide3: `Перед расставанием мастера разделили карту и оставили четыре свитка в древних храмах. Но они не записали в них всё. На краях карты остались пустые земли — места, которых нет ни на одной обычной карте. Легенды говорят, что там живут скрытые кланы, хранители техник, которые нельзя доверять каждому.`,
        slide4: `Спустя столетия появился Ниндзя клана Тени. Он ищет не только способ освободить Хаос. Ему нужна дорога к скрытым землям, где хранятся забытые техники. Он похитил древние печати, надеясь заставить мастеров раскрыть путь к тайной долине.`,
        slide5: `Теперь тебе предстоит пройти испытания шести школ: четырёх древних и двух скрытых — Ворона и Носорога. Собери <strong>Свитки Знаний</strong>, раскрой тайну мастеров и останови Теневой клан. Но помни: за пределами известных земель могут ждать школы, о которых легенды умалчивают.`,
        nextBtn: "Далее",
        startVillageBtn: "Войти в деревню",
        lockedSchoolTitle: "Неизвестная школа",
        lockedSchoolDesc: "Откроется после испытания",
        clansTitle: "Добро пожаловать в Клан Дракона",
        clansSubtitle: "Ты — последняя надежда древнего рода. Изучи техники других кланов, чтобы победить Ниндзя клана Теней.",
        hierarchyText: "Чтобы победить Ниндзя клана Теней, тебе придётся изучить боевые техники этих кланов.",
        bullName: "Клан Быков",
        bullDesc: "<strong>Стихия:</strong> восходящий тренд и наступательная сила Быков при движении вверх.<br><strong>Оружие:</strong> длинные копья (яри) для дальних выпадов.<br><strong>Тактика:</strong> мощный натиск снизу вверх, пробитие обороны и захват новых высот.<br><strong>Сильная сторона:</strong> чем увереннее рост, тем дальше продвигают линию фронта и тем опаснее при бычьих пробоях.<br><strong>Слабая сторона:</strong> при ослаблении натиска рискуют попасть в ловушку.",
        bearName: "Клан Медведей",
        bearDesc: "<strong>Стихия:</strong> нисходящий тренд и сокрушительная сила Медведей при движении вниз.<br><strong>Оружие:</strong> тяжёлые молоты для мощных нисходящих ударов.<br><strong>Тактика:</strong> удары сверху вниз, давление на уровни и разрушение обороны противника.<br><strong>Сильная сторона:</strong> чем увереннее падение, тем разрушительнее атаки и тем тяжелее удержать позицию.<br><strong>Слабая сторона:</strong> при встречной контратаке трудно быстро изменить направление боя.",
        snakeName: "Клан Змей",
        snakeDesc: "<strong>Стихия:</strong> боковое движение (флэт) и колебания между границами коридора.<br><strong>Оружие:</strong> цепи и кусаригама для контроля дистанции и подсечек.<br><strong>Тактика:</strong> удержание цены в диапазоне, отскоки от границ и изматывание противника.<br><strong>Сильная сторона:</strong> контроль территории в коридоре, гибкие манёвры и работа от границ.<br><strong>Слабая сторона:</strong> уязвимы перед стремительным прорывом, сметающим границы импульсом.",
        rhinoName: "Клан Носорога",
        rhinoDesc: "<strong>Стихия:</strong> защита капитала, стойкость и контроль риска на поле боя.<br><strong>Оружие:</strong> тяжёлые топоры и укреплённая броня против прямых ударов.<br><strong>Тактика:</strong> выдержать натиск, не реагировать на ложные сигналы и контратаковать вовремя.<br><strong>Сильная сторона:</strong> устойчивость к давлению, ограничение потерь и сохранение сил.<br><strong>Слабая сторона:</strong> излишняя осторожность может привести к упущенным возможностям.",
        ravenName: "Клан Ворона",
        ravenDesc: "<strong>Стихия:</strong> ложные пробои, обманные сигналы и рыночные ловушки.<br><strong>Оружие:</strong> парные кунаи и дымовые бомбы для атак из тени.<br><strong>Тактика:</strong> обманные выпады, засады за уровнями и внезапные удары с фланга.<br><strong>Сильная сторона:</strong> заманивание в ловушки, провокация ошибок и внезапность.<br><strong>Слабая сторона:</strong> при выжидательной игре противника теряют инициативу.",
        dragonName: "Клан Дракона",
        dragonDesc: "<strong>Стихия:</strong> направление и сила тренда, скорость и плавность движения.<br><strong>Оружие:</strong> катана для точных ударов на скорости импульса.<br><strong>Тактика:</strong> пронизывающий взгляд виверны — распознавание направления и следование импульсу.<br><strong>Сильная сторона:</strong> видят устойчивое движение и используют его для долгого наступления.<br><strong>Слабая сторона:</strong> теряют преимущество, когда направление битвы постоянно меняется.",
        title: "Выбери своего героя",
        subtitle: "Выбери, чьим клинком ты проложишь путь к истине.",
        nameRen: "Рен",
        nameYuki: "Юки",
        renStyle: "Свиток Ветра",
        renDesc1: "Дерзкий и стремительный",
        renDesc2: "Ищет слабости на ходу",
        renDesc3: "Верен интуиции и скорости",
        yukiStyle: "Свиток Горы",
        yukiDesc1: "Спокойная и проницательная",
        yukiDesc2: "Видит картину целиком",
        yukiDesc3: "Побеждает выдержкой и умом",
        mapDragon: "Глава 1: Деревня Дракона",
        mapSnake: "Глава 2: Храм Змеи",
        mapBull: "Глава 3: Арена Быков",
        mapBear: "Глава 4: Логово Медведей",
        mapRaven: "Глава 5: Тропа Ворона",
        mapRhino: "Глава 6: Земли Носорога",
        mapShadow: "Глава 7: Теневой Замок",
        alertChooseHero: "Сначала выбери своего героя, чтобы отправиться в путь!",
        heroLockedMale: "Ты уже начал путь за Рена. Чтобы сыграть за Юки, сначала сбрось прогресс!",
        heroLockedFemale: "Ты уже начала путь за Юки. Чтобы сыграть за Рена, сначала сбрось прогресс!",
        scrollLocked: "Свиток еще не найден. Пройди соответствующую главу, чтобы получить его.",
        btnOpenScrolls: "Свитки Знаний",
        btnCodex: "Кодекс ниндзя",
        codexLocked: "Кодекс еще запечатан. Пройди все главы Саги и победи Тень Рынка, чтобы открыть его.",
        btnOpenMap: "Карта Мира",
        btnResetProgress: "Сбросить прогресс",
        btnSettings: "⚙️ Настройки",
        modalScrollsTitle: "Свитки Знаний",
        modalScrollsDesc: "Собери все знания кланов, чтобы победить Тень.",
        modalMapTitle: "Карта Мира",
        settingsTitle: "Настройки",
        volumeLabel: "Громкость музыки",
        btnClose: "Закрыть",
        btnCancel: "Отмена",
        btnConfirmReset: "Да, сбросить",
        confirmTitle: "Сброс прогресса",
        confirmText: "Вы уверены, что хотите полностью сбросить прогресс игры? Все свитки и персонажи будут удалены.",
        alertTitle: "Внимание!",
        alertBtn: "Понятно",
        btnBack: "Назад",
        scrollsInfo: {
            dragon: "Свиток Дракона. Учит видеть глобальный тренд: восходящий, нисходящий или боковой. Ты понимаешь, куда дует ветер.",
            snakes: "Свиток Змеи. Учит тактике бокового сражения: границы диапазона, отскоки, объём и свечной контекст.",
            bulls: "Свиток Быков. Учит распознавать графические фигуры (треугольники, флаги). Ты видишь форму будущего.",
            bears: "Свиток Медведей. Учит замечать ослабление тренда и возможные развороты: вершины, днища, клинья и дивергенции.",
            raven: "Свиток Ворона. Учит распознавать ложные пробои, выносы за уровни, возврат в диапазон и ждать подтверждения.",
            rhino: "Свиток Носорога. Стойкость, дисциплина и защита капитала перед лицом рыночных испытаний.",
            wisdom: "Свиток Мудрости. Учит защите капитала: стоп-лосс, тейк-профит, размер позиции, риск/прибыль и дисциплина. Побеждает тот, кто остаётся на поле боя."
        },
        scrollTitles: {
            dragon: "Свиток Дракона",
            snakes: "Свиток Змеи",
            bulls: "Свиток Быков",
            bears: "Свиток Медведей",
            raven: "Свиток Ворона",
            rhino: "Свиток Носорога",
            wisdom: "Свиток Мудрости"
        }
    },
    en: {
        logoTitle: "Ninja of<br>Japanese Candles",
        startTitle: "An Interactive Saga of the Clan War",
        startDesc: "Welcome to 'Ninja of Japanese Candles'. This is an interactive learning adventure with a continuous story, characters and challenges, where Japanese candlesticks and technical analysis come alive through the ancient techniques of six clans. Learn the market, fight Chaos, and become a Master.",
        startDisclaimer: "⚠️ <strong>Disclaimer:</strong> This project is created solely for educational and entertainment purposes. It is not financial advice or a trading guide. Remember: trading in the market involves high risks.",
        startAudio: "🎧 Headphones are recommended for full immersion.",
        startBtn: "Begin the Path",
        slide1: `In ancient times there was a land called the Land of a Thousand Candles. Its battles were fought not only for fortresses and thrones, but for the ability to read an invisible battlefield. One day the Shadow Clan tried to control the movement of the world itself and awakened Market Chaos — a faceless force that changes direction, hides its intentions and lures warriors into traps.`,
        slide2: `Four ancient schools — <strong>Dragon, Snake, Bull and Bear</strong> — united against Chaos. The Dragon read the direction of battle, the Snake held the boundaries, the Bull broke the line, and the Bear waited for the enemy to weaken. Together they stopped Chaos and sealed it in the Black Castle. The Shadow Clan was exiled, but its shadow never disappeared.`,
        slide3: `Before parting, the masters divided the map and left four scrolls in ancient temples. But they did not write down everything. Blank lands remained at the edges of the map — places absent from every ordinary chart. Legends say hidden clans live there, guarding techniques that cannot be trusted to everyone.`,
        slide4: `Centuries later, a Shadow Clan Ninja appeared. He seeks more than a way to free Chaos. He wants the road to the hidden lands, where forgotten techniques are kept. He stole the ancient seals, hoping to force the masters to reveal the path to the secret valley.`,
        slide5: `Now you must face the trials of six schools: four ancient and two hidden — the Raven and the Rhino. Gather the <strong>Scrolls of Knowledge</strong>, uncover the masters’ secret and stop the Shadow Clan. But remember: beyond the known lands, schools may wait that the legends never named.`,
        nextBtn: "Next",
        startVillageBtn: "Enter the village",
        lockedSchoolTitle: "Unknown School",
        lockedSchoolDesc: "Unlocks after the trial",
        clansTitle: "Welcome to the Dragon Clan",
        clansSubtitle: "You are the last hope of an ancient lineage. Study the techniques of other clans to defeat the Shadow Clan Ninja.",
        hierarchyText: "To defeat the Shadow Clan Ninja, you must study the combat techniques of these clans.",
        bullName: "Bull Clan",
        bullDesc: "<strong>Element:</strong> uptrend and the offensive force of the Bull Clan.<br><strong>Weapon:</strong> long spears (yari).<br><strong>Tactics:</strong> a powerful advance from below, breaking defenses and capturing new highs.<br><strong>Strength:</strong> the more decisive the uptrend, the farther the Bulls push the front line; especially effective on bullish breakouts.<br><strong>Weakness:</strong> when momentum fades, the Bulls can be caught in a trap.",
        bearName: "Bear Clan",
        bearDesc: "<strong>Element:</strong> downtrend and the crushing force of the Bear Clan.<br><strong>Weapon:</strong> heavy war hammers.<br><strong>Tactics:</strong> crushing strikes from above, applying pressure and breaking enemy defenses.<br><strong>Strength:</strong> more decisive the downtrend, the more destructive the Bears’ attacks become.<br><strong>Weakness:</strong> if an opponent withstands the assault and counterattacks, Bears struggle to reverse direction quickly.",
        snakeName: "Snake Clan",
        snakeDesc: "<strong>Element:</strong> sideways movement (range).<br><strong>Weapon:</strong> chains and kusarigama.<br><strong>Tactics:</strong> hold price inside a range, strike from its edges and exhaust the opponent.<br><strong>Strength:</strong> control territory, maneuver and use range boundaries.<br><strong>Weakness:</strong> vulnerable to a powerful, rapid breakout.",
        rhinoName: "Rhino Clan",
        rhinoDesc: "<strong>Totem:</strong> rhinoceros.<br><strong>Element:</strong> capital protection and risk control.<br><strong>Trait:</strong> mass, endurance and keen hearing.<br><strong>Weapons:</strong> axes and heavy armor.<br><strong>Tactics:</strong> withstand pressure, ignore every false signal and counterattack at the right moment.<br><strong>Strength:</strong> absorb pressure, limit losses and preserve strength.<br><strong>Weakness:</strong> excessive caution can mean missed opportunities.",
        ravenName: "Raven Clan",
        ravenDesc: "<strong>Totem:</strong> raven.<br><strong>Element:</strong> false breakouts and market traps.<br><strong>Weapons:</strong> twin kunai and smoke bombs.<br><strong>Tactics:</strong> feints, ambushes and sudden attacks.<br><strong>Strength:</strong> lure opponents into traps, provoke premature attacks and exploit surprise.<br><strong>Weakness:</strong> patient opponents who wait for confirmation deprive Ravens of initiative.",
        dragonName: "Dragon Clan",
        dragonDesc: "<strong>Element:</strong> trend direction and strength.<br><strong>Weapon:</strong> katana.<br><strong>Tactics:</strong> the Wyvern's piercing gaze — identify direction, choose the moment to advance and follow strong momentum.<br><strong>Strength:</strong> recognize sustained movement and use it for a prolonged advance.<br><strong>Weakness:</strong> lose their advantage when the direction of battle keeps changing.",
        title: "Choose your hero",
        subtitle: "Choose whose blade will carve the path to truth.",
        nameRen: "Ren",
        nameYuki: "Yuki",
        renStyle: "Scroll of Wind",
        renDesc1: "Bold and swift",
        renDesc2: "Finds weaknesses on the fly",
        renDesc3: "Faithful to intuition and speed",
        yukiStyle: "Scroll of Mountain",
        yukiDesc1: "Calm and insightful",
        yukiDesc2: "Sees the whole picture",
        yukiDesc3: "Wins with endurance and wit",
        mapDragon: "Chapter 1: Dragon Village",
        mapSnake: "Chapter 2: Snake Temple",
        mapBull: "Chapter 3: Bull Arena",
        mapBear: "Chapter 4: Bear's Den",
        mapRaven: "Chapter 5: Raven Pass",
        mapRhino: "Chapter 6: Rhino Lands",
        mapShadow: "Chapter 7: Shadow Castle",
        alertChooseHero: "Choose your hero first to begin the journey!",
        heroLockedMale: "You have already started the journey as Ren. Reset progress first to play as Yuki!",
        heroLockedFemale: "You have already started the journey as Yuki. Reset progress first to play as Ren!",
        scrollLocked: "Scroll not found yet. Complete the chapter to get it.",
        btnOpenScrolls: "Scrolls of Knowledge",
        btnCodex: "Ninja Codex",
        codexLocked: "The Codex is still sealed. Complete all chapters of the Saga and defeat the Market Shadow to unlock it.",
        btnOpenMap: "World Map",
        btnResetProgress: "Reset Progress",
        btnSettings: "⚙️ Settings",
        modalScrollsTitle: "Scrolls of Knowledge",
        modalScrollsDesc: "Collect all clan knowledge to defeat the Shadow.",
        modalMapTitle: "World Map",
        settingsTitle: "Settings",
        volumeLabel: "Music Volume",
        btnClose: "Close",
        btnCancel: "Cancel",
        btnConfirmReset: "Yes, reset",
        confirmTitle: "Reset Progress",
        confirmText: "Are you sure you want to completely reset game progress? All scrolls and characters will be deleted.",
        alertTitle: "Attention!",
        alertBtn: "Got it",
        btnBack: "Back",
        scrollsInfo: {
            dragon: "Dragon Scroll. Teaches global trend: uptrend, downtrend, or sideways. You understand where the wind blows.",
            snakes: "Snake Scroll. Teaches range tactics: boundaries, rebounds, volume and candle context.",
            bulls: "Bull Scroll. Teaches chart patterns (triangles, flags). You see the shape of the future.",
            bears: "Bear Scroll. Teaches trend weakness and possible reversals: tops, bottoms, wedges and divergences.",
            raven: "Raven Scroll. Teaches false breakouts, sweeps beyond levels, returns into ranges and waiting for confirmation.",
            rhino: "Rhino Scroll. Resilience, discipline and capital protection through market trials.",
            wisdom: "Scroll of Wisdom. Teaches capital protection: stop-loss, position sizing, risk/reward ratio and composure. The winner is the one who stays on the battlefield."
        },
        scrollTitles: {
            dragon: "Dragon Scroll",
            snakes: "Snake Scroll",
            bulls: "Bull Scroll",
            bears: "Bear Scroll",
            raven: "Raven Scroll",
            rhino: "Rhino Scroll",
            wisdom: "Scroll of Wisdom"
        }
    }
};

let currentSlide = 1;
const totalSlides = 5;

function getT() { return translations[I18n.getLang()] || translations.ru; }

// =========================================
// ЯЗЫК
// =========================================
function applyLanguage() {
    const t = getT();

    updateSlideText();
    updateClanUnlockUI();
    updateMapUI();
    Scrolls.updateScrollsUI();

    document.querySelectorAll('.clan-lock-overlay').forEach(overlay => {
        const titleEl = overlay.querySelector('strong');
        const descEl = overlay.querySelector('small');
        if (titleEl) titleEl.innerText = t.lockedSchoolTitle;
        if (descEl) descEl.innerText = t.lockedSchoolDesc;
    });

    if ($('main-logo-title')) $('main-logo-title').innerHTML = t.logoTitle;
    if ($('start-title')) $('start-title').innerText = t.startTitle;
    if ($('start-desc')) $('start-desc').innerText = t.startDesc;
    if ($('start-disclaimer')) $('start-disclaimer').innerHTML = t.startDisclaimer;
    if ($('start-audio')) $('start-audio').innerText = t.startAudio;
    if ($('btn-start-game')) $('btn-start-game').innerText = t.startBtn;
    if ($('clans-title')) $('clans-title').innerHTML = (typeof decorateSagaText === 'function') ? decorateSagaText(t.clansTitle) : t.clansTitle;
    if ($('clans-subtitle')) $('clans-subtitle').innerText = t.clansSubtitle;
    if ($('hierarchy-text')) $('hierarchy-text').innerText = t.hierarchyText;
    if ($('bull-name')) $('bull-name').innerText = t.bullName;
    if ($('bull-desc')) $('bull-desc').innerHTML = t.bullDesc;
    if ($('bear-name')) $('bear-name').innerText = t.bearName;
    if ($('bear-desc')) $('bear-desc').innerHTML = t.bearDesc;
    if ($('snake-name')) $('snake-name').innerText = t.snakeName;
    if ($('snake-desc')) $('snake-desc').innerHTML = t.snakeDesc;
    if ($('rhino-name')) $('rhino-name').innerText = t.rhinoName;
    if ($('rhino-desc')) $('rhino-desc').innerHTML = t.rhinoDesc;
    if ($('raven-name')) $('raven-name').innerText = t.ravenName;
    if ($('raven-desc')) $('raven-desc').innerHTML = t.ravenDesc;
    if ($('dragon-name')) $('dragon-name').innerText = t.dragonName;
    if ($('dragon-desc')) $('dragon-desc').innerHTML = t.dragonDesc;
    if ($('btn-go-choose')) $('btn-go-choose').innerText = getT().btnGoChoose || t.btnGoChoose || 'Выбрать свой путь';

    if ($('main-title-text')) $('main-title-text').innerText = t.title;
    if ($('subtitle-text')) $('subtitle-text').innerText = t.subtitle;
    if ($('name-ren-text')) $('name-ren-text').innerText = t.nameRen;
    if ($('name-yuki-text')) $('name-yuki-text').innerText = t.nameYuki;
    if ($('style-ren-text')) $('style-ren-text').innerText = t.renStyle;
    if ($('desc-ren-1')) $('desc-ren-1').innerText = t.renDesc1;
    if ($('desc-ren-2')) $('desc-ren-2').innerText = t.renDesc2;
    if ($('desc-ren-3')) $('desc-ren-3').innerText = t.renDesc3;
    if ($('style-yuki-text')) $('style-yuki-text').innerText = t.yukiStyle;
    if ($('desc-yuki-1')) $('desc-yuki-1').innerText = t.yukiDesc1;
    if ($('desc-yuki-2')) $('desc-yuki-2').innerText = t.yukiDesc2;
    if ($('desc-yuki-3')) $('desc-yuki-3').innerText = t.yukiDesc3;

    if ($('btn-open-scrolls')) $('btn-open-scrolls').innerText = t.btnOpenScrolls;
    if ($('btn-open-map')) $('btn-open-map').innerText = t.btnOpenMap;
    if ($('btn-open-codex')) $('btn-open-codex').innerText = t.btnCodex;
    if ($('btn-reset-progress')) $('btn-reset-progress').innerText = t.btnResetProgress;
    if ($('btn-open-settings')) $('btn-open-settings').innerText = t.btnSettings;

    S.CHAPTERS.forEach(c => {
        const label = $('label-' + c.key);
        if (!label) return;
        const mapKey = 'map' + c.key.charAt(0).toUpperCase() + c.key.slice(1);
        if (t[mapKey]) label.innerText = t[mapKey];
    });

    if ($('scroll-modal-title')) $('scroll-modal-title').innerText = t.modalScrollsTitle;
    if ($('scroll-modal-desc')) $('scroll-modal-desc').innerText = t.modalScrollsDesc;
    if ($('map-modal-title')) $('map-modal-title').innerText = t.modalMapTitle;
    if ($('btn-scrolls-map')) $('btn-scrolls-map').innerText = t.btnOpenMap;
    if ($('btn-scrolls-close')) $('btn-scrolls-close').innerText = t.btnClose;
    if ($('btn-map-close')) $('btn-map-close').innerText = t.btnClose;
    if ($('btn-scroll-info-back')) $('btn-scroll-info-back').innerText = t.btnBack;

    if ($('settings-title')) $('settings-title').innerText = t.settingsTitle;
    if ($('volume-label')) $('volume-label').innerText = t.volumeLabel;
    if ($('btn-settings-close')) $('btn-settings-close').innerText = t.btnClose;

    if ($('confirm-title')) $('confirm-title').innerText = t.confirmTitle;
    if ($('confirm-text')) $('confirm-text').innerText = t.confirmText;
    if ($('btn-confirm-yes')) $('btn-confirm-yes').innerText = t.btnConfirmReset;
    if ($('btn-confirm-no')) $('btn-confirm-no').innerText = t.btnCancel;

    if ($('alert-modal-title')) $('alert-modal-title').innerText = t.alertTitle;
    if ($('btn-alert-close')) $('btn-alert-close').innerText = t.alertBtn;

    S.SCROLL_ORDER.forEach((key, i) => {
        const el = $('scroll-title-' + (i + 1));
        if (el && t.scrollTitles && t.scrollTitles[key]) el.innerText = t.scrollTitles[key];
    });

    syncScrollModalCertificateButton();

    const btnRu = $('btn-ru');
    const btnEn = $('btn-en');
    if (btnRu && btnEn) {
        btnRu.classList.toggle('active', I18n.getLang() === 'ru');
        btnEn.classList.toggle('active', I18n.getLang() === 'en');
    }
}

function updateSlideText() {
    const t = getT();
    const dec = (typeof decorateSagaText === 'function') ? decorateSagaText : (s => s);
    const textEl = $('prologue-text');
    const btnNext = $('btn-next-slide');
    if (!textEl) return;

    const key = 'slide' + currentSlide;
    textEl.innerHTML = dec(t[key] || '');
    if (btnNext) {
        btnNext.innerText = currentSlide === totalSlides ? t.startVillageBtn : t.nextBtn;
    }
    for (let i = 1; i <= totalSlides; i++) {
        const dot = $('dot-' + i);
        if (dot) dot.classList.toggle('active', i === currentSlide);
    }
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlideText();
        const imgElement = $('prologue-img');
        if (imgElement) imgElement.src = `img/prologue-${currentSlide}.jpg`;
        const screen = $('screen-prologue');
        if (screen) screen.scrollTop = 0;
    } else {
        showClanIntro();
    }
}

// =========================================
// ЭКРАНЫ
// =========================================
function startGameFromStart() {
    UI.showScreen('screen-prologue');
    UI.setBodyBg('prologue-bg');
    const langContainer = $('lang-switch-container');
    if (langContainer) langContainer.style.display = 'none';
    Audio.changeMusic('music-prologue', true);
    Audio.ensureMusic();
    applyLanguage();
}

function showClanIntro() {
    UI.showScreen('screen-clans');
    UI.setBodyBg('clans-bg');
    Audio.changeMusic('music-menu', true);
    Audio.ensureMusic();
}

function showCharacterSelect() {
    UI.showScreen('screen-selection');
    UI.setBodyBg('bg-main');
}

// =========================================
// ВЫБОР ГЕРОЯ
// =========================================
function hasStartedGameProgress() {
    return S.SCROLL_ORDER.some(k => S.isUnlocked(k))
        || S.get('scroll_shadow') === 'true'
        || S.get('codex_unlocked') === 'true'
        || S.get('map_received') === 'true';
}

function selectCharacter(gender) {
    const normalizedGender = (gender === 'female') ? 'female' : 'male';
    const currentGender = localStorage.getItem('playerGender');
    const t = getT();

    if (currentGender && currentGender !== normalizedGender && hasStartedGameProgress()) {
        showAlert(currentGender === 'female' ? t.heroLockedFemale : t.heroLockedMale);
        return;
    }

    localStorage.setItem('playerGender', normalizedGender);
    if (!S.isUnlocked('dragon')) {
        window.location.href = 'chapter1.html';
    } else {
        showCharacterSelect();
        openMap();
    }
}

// =========================================
// СВИТКИ
// =========================================
function syncScrollModalCertificateButton() {
    const modal = $('scroll-modal');
    const mapBtn = $('btn-scrolls-map');
    if (!modal || !mapBtn || !mapBtn.parentElement) return;

    const isChapter7Done = S.isUnlocked('wisdom');
    const existingBtn = document.getElementById('btn-get-certificate');

    if (!isChapter7Done) {
        if (existingBtn) existingBtn.remove();
        return;
    }
    if (typeof showCertificate !== 'function') return;

    const btn = existingBtn || document.createElement('button');
    btn.id = 'btn-get-certificate';
    btn.className = 'btn-start';
    btn.style.borderColor = '#FFD700';
    btn.style.background = 'linear-gradient(135deg, rgba(58, 50, 30, 0.97) 0%, rgba(22, 25, 36, 0.99) 100%)';
    btn.innerText = I18n.getLang() === 'en'
        ? '🏆 Get Master Certificate'
        : '🏆 Получить сертификат Мастера';
    btn.onclick = () => {
        modal.classList.remove('active');
        showCertificate();
    };
    if (!existingBtn) mapBtn.parentElement.appendChild(btn);
}

function openScrolls() {
    const m = $('scroll-modal');
    if (m) m.classList.add('active');
    Scrolls.updateScrollsUI();
}

function closeScrolls() {
    const m = $('scroll-modal');
    if (m) m.classList.remove('active');
    showCharacterSelect();
}

// main.js показывает alert при клике на неоткрытый свиток
window.openScrollInfo = (key) => Scrolls.openScrollInfo(key, { showLockedAlert: true });
window.closeScrollInfo = Scrolls.closeScrollInfo;

// =========================================
// КАРТА
// =========================================
function updateClanUnlockUI() {
    const ravenUnlocked = S.isUnlocked('raven');
    const rhinoUnlocked = S.isUnlocked('rhino');
    const toggle = (id, locked) => {
        const el = $(id);
        if (el) el.classList.toggle('clan-locked', locked);
    };
    toggle('card-raven', !ravenUnlocked);
    toggle('card-rhino', !rhinoUnlocked);
    toggle('card-shield', !rhinoUnlocked);
}

function updateMapUI() {
    document.querySelectorAll('.map-point').forEach(p => {
        p.classList.remove('completed', 'active-location', 'map-hidden');
        p.onclick = null;
        p.style.cursor = 'default';
    });

    const mapReceived = S.get('map_received') === 'true';
    const wrapper = document.querySelector('.map-wrapper');
    if (wrapper) wrapper.classList.toggle('map-revealed', mapReceived);

    if (!mapReceived) {
        ['raven', 'rhino'].forEach(key => {
            const point = $('point-' + key)
                || (key === 'rhino' ? $('point-shield') : null);
            if (point) point.classList.add('map-hidden');
        });
    }

    let routeOpen = true;
    for (const ch of S.CHAPTERS) {
        if ((ch.key === 'raven' || ch.key === 'rhino') && !mapReceived) continue;
        const point = $('point-' + ch.key)
            || (ch.key === 'rhino' ? $('point-shield') : null);
        if (!point) continue;

        if (S.isUnlocked(ch.scroll)) {
            point.classList.add('completed');
            continue;
        }
        if (routeOpen) {
            point.classList.add('active-location');
            point.onclick = () => {
                if (ch.flag) S.set(ch.flag, 'true');
                window.location.href = ch.url;
            };
            routeOpen = false;
        }
    }
    updateClanUnlockUI();
}

function openMap() {
    if (!localStorage.getItem('playerGender')) {
        showAlert(getT().alertChooseHero);
        showCharacterSelect();
        return;
    }
    const m = $('map-modal');
    if (m) m.classList.add('active');
    updateMapUI();
}

function closeMap() {
    const m = $('map-modal');
    if (m) m.classList.remove('active');
}

function goCodex() {
    if (S.get('codex_unlocked') !== 'true') {
        showAlert(getT().codexLocked);
        return;
    }
    window.location.href = 'codex.html';
}

// =========================================
// МОДАЛКИ
// =========================================
function showAlert(text) {
    const modal = $('alert-modal');
    const textEl = $('alert-text');
    if (modal && textEl) {
        textEl.innerText = text;
        modal.classList.add('active');
    }
}

function closeAlert() {
    const modal = $('alert-modal');
    if (modal) modal.classList.remove('active');
}

function openSettings() {
    const modal = $('settings-modal');
    if (modal) modal.classList.add('active');
}

function closeSettings() {
    const modal = $('settings-modal');
    if (modal) modal.classList.remove('active');
}

function resetGameProgress() {
    const modal = $('confirm-modal');
    if (modal) modal.classList.add('active');
}

function closeConfirm() {
    const modal = $('confirm-modal');
    if (modal) modal.classList.remove('active');
}

function executeReset() {
    S.resetAll();
    window.location.reload();
}

// =========================================
// ЯЗЫКОВЫЕ КНОПКИ
// =========================================
function initLangButtons() {
    const btnRu = $('btn-ru');
    const btnEn = $('btn-en');
    if (btnRu) {
        btnRu.addEventListener('click', () => {
            if (I18n.getLang() === 'ru') return;
            I18n.setLang('ru');
            applyLanguage();
        });
    }
    if (btnEn) {
        btnEn.addEventListener('click', () => {
            if (I18n.getLang() === 'en') return;
            I18n.setLang('en');
            applyLanguage();
        });
    }
}

// =========================================
// ИНИЦИАЛИЗАЦИЯ
// =========================================
function initMainPage() {
    S.checkSaveVersion();
    Audio.initAudio();
    initLangButtons();

    UI.setScreenChangeHook((screenId) => {
        const langContainer = $('lang-switch-container');
        if (!langContainer) return;
        const showLangOnScreen = (screenId === 'screen-start' || screenId === 'screen-selection');
        const mapOpen = $('map-modal')?.classList.contains('active');
        langContainer.style.display = (showLangOnScreen && !mapOpen) ? '' : 'none';
    });

    applyLanguage();

    if (Audio.isUserMuted()) Audio.setMutedMusicUI();

    const params = new URLSearchParams(window.location.search);
    if (params.get('openMap') === 'true') {
        if (!localStorage.getItem('playerGender')) showCharacterSelect();
        openMap();
        if (window.history && window.history.replaceState) {
            const cleanUrl = window.location.pathname + window.location.hash;
            window.history.replaceState({}, document.title, cleanUrl);
        }
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMainPage);
} else {
    initMainPage();
}