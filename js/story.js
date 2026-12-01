/* Выбор картинки по выбранному герою (Рен/Юки) */
function GI(maleImg, femaleImg) {
    var g = (typeof playerData !== 'undefined' && playerData && playerData.gender)
        ? playerData.gender
        : localStorage.getItem('playerGender');
    return g === 'female' ? femaleImg : maleImg;
}

const STORY = {
    ru: {
        dragon_tutorial: [
            { img: GI('img/cutscene-dragon-1-ren.jpg', 'img/cutscene-dragon-1-yuki.jpg'), portrait: null, speaker: '', text: 'Ты поднимаешься к древнему Храму Дракона. Ветер колышет флаги над каменными стенами. У входа стоит Мастер Кенджи и смотрит на далёкую долину.' },
            { img: GI('img/cutscene-dragon-1-ren.jpg', 'img/cutscene-dragon-1-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Подойди, ученик. Прежде чем вступить в битву, воин должен понять, куда направлен ветер. Большинство видит лишь движение меча перед собой. Но мудрый смотрит на всё поле боя»' },
            { img: GI('img/cutscene-dragon-2-ren.jpg', 'img/cutscene-dragon-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Я пришёл научиться понимать рынок. Мне сказали, что ты видишь его направление»' },
            { img: GI('img/cutscene-dragon-2-ren.jpg', 'img/cutscene-dragon-2-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Я не предсказываю будущее. Я учу замечать то, что уже происходит. Рынок оставляет следы. Нужно лишь поднять голову и посмотреть на них»' },
            { img: GI('img/cutscene-dragon-3-ren.jpg', 'img/cutscene-dragon-3-yuki.jpg'), portrait: null, speaker: '', text: 'Кенджи касается древней карты. На ней вспыхивают линии движения цены. Внезапно по карте пробегает чёрная тень.' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Посмотри на края карты. Там, где должны быть горы и долины, оставлены пустые места. Это не ошибка картографа. Есть земли, которые не отмечают на обычных картах. Их хранители сами выбрали забвение»' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Ты знаешь, где они находятся?»' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Знаю лишь путь к их границе. Но открыть его можно только тому, кто научится читать все знаки. Пока тебе достаточно четырёх древних школ»' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Из глубины мира пробудился Хаос — тот, кого называют Ниндзя клана Тени. Он меняет направление, скрывает намерения и заманивает воинов ложными сигналами»' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Значит, рынок невозможно понять?»' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Понять можно многое. Но нельзя знать всё. Мы не гадаем, что случится. Мы изучаем признаки и готовимся к разным исходам»' },
            { img: 'img/chart-bull.svg', portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Первый путь ведёт вверх. Клан Быков теснит противника, захватывает новые высоты и удерживает отвоёванные позиции. На графике вершины и впадины постепенно становятся выше. Это <span class="highlight-gold">восходящий тренд</span>»' },
            { img: GI('img/cutscene-bull-win-ren.jpg', 'img/cutscene-bull-win-yuki.jpg'), portrait: null, speaker: '', text: 'На карте появляется дорога, поднимающаяся по склону горы. Над ней развеваются знамёна Быков.' },
            { img: 'img/chart-bear.svg', portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Второй путь ведёт вниз. Клан Медведей обрушивает тяжёлые удары, оттесняет противника и шаг за шагом захватывает нижние рубежи. На графике вершины и впадины становятся ниже. Это <span class="highlight-gold">нисходящий тренд</span>»' },
            { img: GI('img/cutscene-bear-win-ren.jpg', 'img/cutscene-bear-win-yuki.jpg'), portrait: null, speaker: '', text: 'Вторая дорога спускается в ущелье. По склону движутся воины Медвежьего клана.' },
            { img: 'img/chart-snake.svg', portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Третий путь не ведёт ни вверх, ни вниз. Цена движется между верхней и нижней границами. Змеи атакуют, Медведи и Быки отвечают, но ни одна сторона пока не захватила преимущество. Это боковое движение — <span class="highlight-gold">флет</span>»' },
            { img: GI('img/cutscene-snake-win-ren.jpg', 'img/cutscene-snake-win-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Значит, если цена стоит на месте, ничего не происходит?»' },
            { img: GI('img/cutscene-dragon-5-ren.jpg', 'img/cutscene-dragon-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Ошибаешься. Силы могут накапливаться. Но не выдумывай направление там, где его ещё нет. Умение ждать — тоже часть мастерства»' },
            { img: GI('img/cutscene-dragon-5-ren.jpg', 'img/cutscene-dragon-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Посмотри на графики. Не угадывай, куда цена пойдёт потом. Определи, что она делает сейчас. Найди последовательность вершин и впадин. Увидь, кто получает преимущество»' }
        ],
        dragon_after_test: [
            { img: GI('img/cutscene-dragon-6-ren.jpg', 'img/cutscene-dragon-6-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Ты увидел три течения силы. Возьми Свиток Дракона. Но не думай, что теперь знаешь всё. Направление показывает общий путь, но внутри этого пути разворачиваются отдельные битвы»' },
            { img: GI('img/cutscene-dragon-6-ren.jpg', 'img/cutscene-dragon-6-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Каждая свеча хранит след одной из них. Отправляйся в Храм Змеи. Мастер Сайто научит тебя замечать то, что другие пропускают»' },
            { img: GI('img/cutscene-dragon-7-ren.jpg', 'img/cutscene-dragon-7-yuki.jpg'), portrait: null, speaker: '', text: 'На древней карте вспыхивает вторая отметка — <span class="highlight-gold">Храм Змеи</span>.' }
        ],
        snake_arrival: [
            { img: GI('img/cutscene-snake-1-ren.jpg', 'img/cutscene-snake-1-yuki.jpg'), portrait: null, speaker: '', text: 'Бамбуковый лес встречает тебя туманом. Между болотами тянутся узкие тропы, а впереди слышны удары двух армий. Клан Быков наступает с юга, Клан Медведей — с севера. Линия сражения почти не меняется.' },
            { img: GI('img/cutscene-snake-2-ren.jpg', 'img/cutscene-snake-2-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Добро пожаловать в мои владения. Здесь сила прямой атаки мало значит. Лес сужает путь, болота замедляют наступление, а две границы удерживают противников внутри одного поля боя»' },
            { img: GI('img/cutscene-snake-2-ren.jpg', 'img/cutscene-snake-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Почему Быки и Медведи не могут решить исход сражения?»' },
            { img: GI('img/cutscene-snake-3-ren.jpg', 'img/cutscene-snake-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Потому что Быки раз за разом пытаются подняться к верхним укреплениям, а Медведи отбрасывают их назад. Затем Медведи давят к нижним воротам, но Быки возвращают позиции. Цена остаётся между двумя границами. Это боковое движение — <span class="highlight-gold">флет</span>»' },
            { img: GI('img/cutscene-snake-3-ren.jpg', 'img/cutscene-snake-3-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Значит, Змея просто ждёт, пока оба клана устанут?»' },
            { img: GI('img/cutscene-snake-3-ren.jpg', 'img/cutscene-snake-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Мы изучаем границы и наблюдаем за каждой атакой. Но не считаем, что лес навсегда останется неприступным. Если одна армия прорвёт оборону и закрепится за стеной, начнётся новое движение»' }
        ],
        snake_before_lesson: [
            { img: 'img/cutscene-snake-lesson-1.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Запомни две границы леса. Верхняя удерживает наступление Быков и может стать сопротивлением. Нижняя сдерживает Медведей и может стать поддержкой. Между ними цена движется в диапазоне»' },
            { img: 'img/cutscene-snake-lesson-1.svg', portrait: null, speaker: 'Игрок', text: '«А почему цена снова и снова возвращается к тем же воротам?»' },
            { img: 'img/cutscene-snake-lesson-1.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Потому что ни один клан пока не смог закрепить победу за пределами своей границы. Отскок показывает, что попытка наступления встретила сопротивление. Но каждый новый подход нужно оценивать отдельно»' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Не трать силы в середине леса. Там цена часто движется между границами без ясного преимущества. Опытный воин ждёт, пока сражение приблизится к укреплению и покажет реакцию»' },
            { img: 'img/cutscene-snake-lesson-3.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Свечи — это следы атак. Тело показывает расстояние между началом и концом выбранного отрезка. Длинное тело означает, что за этот отрезок цена прошла дальше. Зелёная свеча завершилась выше открытия, красная — ниже»' },
            { img: 'img/cutscene-snake-lesson-3.svg', portrait: null, speaker: 'Игрок', text: '«А тени показывают, где атака не смогла удержать позиции?»' },
            { img: 'img/cutscene-snake-lesson-3.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Верно. Длинная верхняя тень может показать, что попытка Быков подняться выше встретила сопротивление Медведей. Длинная нижняя тень может показать, что Медведи не смогли удержать наступление и Быки вернули позиции. Но одна свеча не решает исход всего сражения»' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Объём показывает, насколько активным было сражение за этот отрезок. Сравнивай его с движением цены. Всплеск объёма у границы может быть важен, но сам по себе не говорит, какая армия победит дальше»' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: null, speaker: 'Игрок', text: '«А что делать, если цена долго стоит посередине?»' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Не выдумывать бой. Ждать подхода к границе или выхода из диапазона. Когда цена закрепится за стеной, прежняя тактика Змеи может перестать работать»' }
        ],
        snake_after_test: [
            { img: GI('img/cutscene-snake-4-ren.jpg', 'img/cutscene-snake-4-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Ты научился читать лес: видеть границы, замечать отскоки и не тратить силы в середине диапазона. Возьми Свиток Змеи. Но помни: диапазон может закончиться в любой момент»' },
            { img: GI('img/cutscene-snake-5-ren.jpg', 'img/cutscene-snake-5-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Теперь отправляйся на Арену Быков. Мастер Тору покажет, как выглядит наступление, когда одна сторона получает пространство для движения»' }
        ],
        bull_arrival: [
            { img: GI('img/cutscene-bull-1-ren.jpg', 'img/cutscene-bull-1-yuki.jpg'), portrait: null, speaker: '', text: 'На арене гремят удары. На песке начертаны треугольники и наклонные коридоры. В центре стоит Мастер Тору.' },
            { img: GI('img/cutscene-bull-1-ren.jpg', 'img/cutscene-bull-1-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Змея научила тебя читать следы? Хорошо. Но следы показывают лишь прошлое. Я научу тебя видеть <span class="highlight-gold">построение сил</span>. Треугольники, флаги и вымпелы — это не украшения на графике. Это формы борьбы Клана Быков и Клана Медведей»' },
            { img: GI('img/cutscene-bull-2-ren.jpg', 'img/cutscene-bull-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Они могут показать, куда пойдёт цена?»' },
            { img: GI('img/cutscene-bull-2-ren.jpg', 'img/cutscene-bull-2-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Они помогают увидеть возможный сценарий. Но не назначай победителя до того, как рынок покажет свою сторону»' }
        ],
        bull_before_lesson: [
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: null, speaker: '', text: 'Тору чертит две сходящиеся линии. Пространство между ними становится всё уже.' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Цена движется между границами, а размах колебаний постепенно сужается. Быки пытаются поднять цену, Медведи давят вниз. Это сжатие может сформировать <span class="highlight-gold">треугольник</span>»' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Треугольник показывает борьбу и сжатие. Он не сообщает заранее, куда произойдёт прорыв. Цена может выйти вверх или вниз. Дождись выхода и оцени, подтверждается ли он»' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: null, speaker: 'Игрок', text: '«Значит, фигура показывает подготовку, но не победителя?»' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Верно. Не объявляй победу до прорыва строя»' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: null, speaker: '', text: 'Тору рисует мощный рывок вверх, а за ним небольшой наклонный канал.' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«После сильного движения рынок иногда делает передышку. Цена колеблется в узком канале — так может выглядеть <span class="highlight-gold">флаг</span>. Он часто появляется после мощного рывка и может быть направлен против предыдущего движения»' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Небольшой откат после роста не обязательно означает разворот. Иногда рынок отдыхает перед возможным продолжением. Но продолжение никто не гарантирует. Жди выхода из фигуры»' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«<span class="highlight-gold">Вымпел</span> похож на короткое сжатие после сильного движения. Цена делает рывок, затем колебания становятся теснее. Флаг и вымпел часто рассматривают как фигуры продолжения, но без подтверждения прорыва перед тобой только форма, а не приказ к действию»' }
        ],
        bull_after_test: [
            { img: GI('img/cutscene-bull-victory-1-ren.jpg', 'img/cutscene-bull-victory-1-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Теперь ты умеешь замечать построения сил. Возьми Свиток Быков. Но помни: сила без разума превращается в ярость. Фигура — не обещание победы»' },
            { img: GI('img/cutscene-bull-victory-2-ren.jpg', 'img/cutscene-bull-victory-2-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Впереди <span class="highlight-gold">Логово Медведей</span>. Мастер Рю научит тебя замечать момент, когда прежняя сила начинает слабеть»' }
        ],
        bear_arrival: [
            { img: GI('img/cutscene-bear-1-ren.jpg', 'img/cutscene-bear-1-yuki.jpg'), portrait: null, speaker: '', text: 'Ты входишь в каменное ущелье. На стенах высечены изображения сломанных знамён. У входа сидит Мастер Рю.' },
            { img: GI('img/cutscene-bear-1-ren.jpg', 'img/cutscene-bear-1-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Ты пришёл за следующим свитком. Ответь: что страшнее — когда цена падает или когда она перестаёт падать?»' },
            { img: GI('img/cutscene-bear-2-ren.jpg', 'img/cutscene-bear-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Наверное, когда падает?»' },
            { img: GI('img/cutscene-bear-2-ren.jpg', 'img/cutscene-bear-2-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Иногда опаснее момент, когда сильное движение теряет силу. Воины продолжают атаковать по привычке, хотя поле боя уже меняется. Разворот начинается не тогда, когда ты захотел его увидеть, а когда прежнее направление перестаёт подтверждаться»' }
        ],
        bear_before_lesson: [
            { img: 'img/cutscene-bear-lesson-1.svg', portrait: null, speaker: '', text: 'Рю рисует три вершины. Средняя выше двух боковых.' },
            { img: 'img/cutscene-bear-lesson-1.svg', portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Три вершины. Средняя выше остальных — голова. По бокам — плечи. Так выглядит фигура <span class="highlight-gold">Голова и плечи</span>. После восходящего движения цена формирует левое плечо, затем более высокую голову, а потом правое плечо, которое не может повторить прежнюю силу»' },
            { img: 'img/cutscene-bear-lesson-1.svg', portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Линия, соединяющая впадины между вершинами, называется линией шеи. Если цена пробивает её вниз, это может стать признаком разворота. Но не спеши объявлять победу Медведей. Ложные пробои тоже случаются»' },
            { img: 'img/cutscene-bear-lesson-2.svg', portrait: null, speaker: '', text: 'На стене появляются две впадины примерно на одном уровне.' },
            { img: 'img/cutscene-bear-lesson-2.svg', portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Цена дважды опускается к похожей области, но Клан Медведей не может прорвать нижнюю оборону. Клан Быков перехватывает инициативу и оттесняет противника вверх. Так может сформироваться фигура <span class="highlight-gold">Двойное дно</span>»' },
            { img: 'img/cutscene-bear-lesson-2.svg', portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Между двумя впадинами находится промежуточная вершина. Если после второй попытки цена поднимается и пробивает этот уровень, это может подтвердить разворот вверх. Два касания сами по себе ещё не означают, что падение закончилось»' },
            { img: 'img/cutscene-bear-lesson-3.svg', portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Есть и другая форма — <span class="highlight-gold">клин</span>. Цена движется внутри двух сходящихся линий. Восходящий клин после роста может предупреждать об ослаблении Клана Быков. Нисходящий клин после падения может указывать, что давление Клана Медведей слабеет»' },
            { img: 'img/cutscene-bear-lesson-3.svg', portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Но клин не является приговором рынку. Смотри, где появилась фигура, как двигалась цена до неё и в какую сторону произошёл подтверждённый выход»' }
        ],
        bear_after_test: [
            { img: GI('img/cutscene-bear-victory-1-ren.jpg', 'img/cutscene-bear-victory-1-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Теперь ты знаешь, что сила может ослабнуть, а преимущество — перейти к другой стороне. Возьми Свиток Медведей»' },
            { img: GI('img/cutscene-bear-victory-1-ren.jpg', 'img/cutscene-bear-victory-1-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Четыре свитка собраны. Значит, я готов встретиться с Хаосом?»' },
            { img: GI('img/cutscene-bear-victory-2-ren.jpg', 'img/cutscene-bear-victory-2-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Ты научился видеть ослабление и возможный разворот. Но не каждый прорыв настоящий. Отправляйся на Тропу Ворона. Мастер Куро научит тебя распознавать ловушки»' },
            { img: GI('img/cutscene-bear-victory-2-ren.jpg', 'img/cutscene-bear-victory-2-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Четыре древние школы сохранили по части старой карты. Теперь, когда ты прошёл их испытания, мы можем соединить фрагменты и открыть путь к скрытым землям. Но помни: карта покажет дорогу, а не раскроет все тайны»' },
            { img: GI('img/cutscene-bear-victory-2-ren.jpg', 'img/cutscene-bear-victory-2-yuki.jpg'), portrait: null, speaker: '', text: 'Мастера соединяют четыре фрагмента. В верхнем правом углу карты туман начинает рассеиваться. Среди гор проступают две неизвестные отметки.' }
        ],
        raven_arrival: [
            { img: GI('img/cutscene-raven-1-ren.jpg', 'img/cutscene-raven-1-yuki.jpg'), portrait: null, speaker: '', text: 'За Логовом Медведей дорога сужается до каменного перевала. На стенах видны следы недавнего прорыва, но за воротами никого нет. Из тумана бесшумно выходит мастер Клана Ворона.' },
            { img: GI('img/cutscene-raven-1-ren.jpg', 'img/cutscene-raven-1-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Я слышал, ты прошёл лес Змеи. Там ты научился ждать у границ. Здесь я научу тебя не верить каждому прорыву»' },
            { img: GI('img/cutscene-raven-1-ren.jpg', 'img/cutscene-raven-1-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Моих земель нет на картах четырёх древних школ. Клан Ворона хранит техники, которые когда-то считались слишком опасными для открытого обучения. Мы не исчезли — просто перестали звать путников»' },
            { img: GI('img/cutscene-raven-2-ren.jpg', 'img/cutscene-raven-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Разве если армия прошла за ворота, это не значит, что крепость захвачена?»' },
            { img: GI('img/cutscene-raven-2-ren.jpg', 'img/cutscene-raven-2-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Не всегда. Иногда отряд делает короткий выпад за стену, но не может удержать позицию. Ворота захлопываются, и те, кто бросился следом, оказываются отрезаны. Это <span class="highlight-gold">ложный пробой</span>»' }
        ],
        raven_before_lesson: [
            { img: 'img/cutscene-raven-lesson-1.svg', portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Смотри на ворота. Цена вышла за уровень, но затем вернулась обратно. Сам выход — ещё не победа. Важно, где закрылась свеча и что произошло после»' },
            { img: 'img/cutscene-raven-lesson-1.svg', portrait: null, speaker: 'Игрок', text: '«А зачем противник выходит за стену, если не может удержаться?»' },
            { img: 'img/cutscene-raven-lesson-1.svg', portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«За очевидными границами могут находиться стоп-приказы. Краткий выход за уровень иногда задевает их и возвращает цену обратно. Это называют выносом или <span class="highlight-gold">снятием ликвидности</span>. Но не приписывай рынку замысел — изучай только то, что показывает график»' },
            { img: 'img/cutscene-raven-lesson-2.svg', portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Жди подтверждения: возврата внутрь диапазона, сильной ответной свечи или неудачного повторного теста границы. Ни один признак не гарантирует исход. Если картина неясна, не вступай в бой»' },
            { img: 'img/cutscene-raven-lesson-2.svg', portrait: null, speaker: 'Игрок', text: '«Значит, главное оружие Ворона — моя спешка?»' },
            { img: 'img/cutscene-raven-lesson-2.svg', portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Именно. Терпение лишает ловушку силы. Не каждый прорыв настоящий, но и не каждый прорыв ложный. Смотри на подтверждение»' }
        ],
        raven_after_test: [
            { img: GI('img/cutscene-raven-3-ren.jpg', 'img/cutscene-raven-3-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Ты не бросился за первой тенью и дождался ответа рынка. Возьми Свиток Ворона. Теперь ты умеешь отличать попытку прорыва от движения, которое получило подтверждение»' },
            { img: GI('img/cutscene-raven-4-ren.jpg', 'img/cutscene-raven-4-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Осталось научиться защищать свои силы. Иди в земли Носорога. Мастер Хаку покажет, как выдержать натиск и рассчитать риск»' }
        ],
        rhino_arrival: [
            { img: GI('img/cutscene-rhino-1-ren.jpg', 'img/cutscene-rhino-1-yuki.jpg'), portrait: null, speaker: '', text: 'За Логовом Медведей тропа уходит в каменную долину. В центре стоит огромная статуя Носорога в броне. На её основании высечены символы шести кланов.' },
            { img: GI('img/cutscene-rhino-2-ren.jpg', 'img/cutscene-rhino-2-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Моё зрение плохо различает дальние силуэты. Но мне не нужно видеть каждую мелочь: я слышу шаги, чувствую дрожь земли и знаю, когда враг подходит близко. А моя броня выдержит то, что остановит другого воина»' },
            { img: GI('img/cutscene-rhino-2-ren.jpg', 'img/cutscene-rhino-2-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Как и Ворон, Носорог долго оставался за пределами известных земель. Мы храним не только свои техники. Мы охраняем одну из дорог к месту, которое называют Долиной Безмолвных Свитков»' },
            { img: GI('img/cutscene-rhino-3-ren.jpg', 'img/cutscene-rhino-3-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Пять свитков у тебя в руках. Дракон научил видеть направление. Змея — удерживать диапазон. Быки — распознавать наступление. Медведи — замечать ослабление и разворот. Ворон — не попадаться на ложные прорывы. Но знание не спасает того, кто не умеет выживать»' },
            { img: GI('img/cutscene-rhino-4-ren.jpg', 'img/cutscene-rhino-4-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Чему ты научишь меня?»' },
            { img: GI('img/cutscene-rhino-4-ren.jpg', 'img/cutscene-rhino-4-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«<span class="highlight-gold">Защите капитала</span>. Стоп-лоссу, Тейк-профиту, размеру позиции и управлению риском. Побеждает не тот, кто бьёт сильнее, а тот, кто остаётся на поле боя»' }
        ],
        rhino_before_lesson: [
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Ты говоришь о защите так, будто это важнее победы. Но разве воин не должен стремиться выиграть каждый бой?»' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Воин, который бросается в каждую схватку, однажды останется без сил. На графике это выглядит так же: риск должен быть определён до входа, а не после удара»' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Значит, стоп — не признание поражения?»' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Это граница, которую ты выбираешь заранее. Если сценарий разрушен, отступи. Сохрани силы для следующего испытания»' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Сегодня рассчитаем размер отряда, расстояние до безопасной линии и возможную цель. Запомни: броня начинается с плана»' }
        ],
        rhino_after_test: [
            { img: GI('img/cutscene-rhino-6-ren.jpg', 'img/cutscene-rhino-6-yuki.jpg'), portrait: null, speaker: '', text: 'Рог Носорога вспыхивает. Символы шести кланов соединяются. У основания статуи появляется <span class="highlight-gold">Свиток Носорога</span>.' },
            { img: GI('img/cutscene-rhino-6-ren.jpg', 'img/cutscene-rhino-6-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Ты понял смысл защиты. Стоп-лосс помогает определить границу риска. Тейк-профит задаёт цель. Размер позиции определяет, сколько капитала ты подвергаешь движению рынка. Соотношение риска и прибыли помогает оценить возможную награду»' },
            { img: GI('img/cutscene-rhino-7-ren.jpg', 'img/cutscene-rhino-7-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Но ни один приём не гарантирует победу. Броня не отменяет неопределённость. Она помогает встретить её подготовленным. Возьми Свиток Носорога и помни: даже сильнейший воин должен знать предел своих сил»' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: null, speaker: '', text: 'За горами поднимается чёрная башня. Это Теневой Замок.' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Там тебя ждёт тот, кто умеет обращаться со всеми приёмами сразу. Ниндзя клана Тени знает силу Быков, хитрость Змеи, направление Дракона и терпение Медведей. Он будет пытаться заставить тебя забыть всё, чему ты научился»' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Я готов»' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Не путай готовность с уверенностью в победе. Иди не ради доказательства, что ты непобедим. Иди, чтобы применить знания и сохранить разум, даже когда страх станет сильнее тебя»' }
        ],
        shadow_arrival: [
            { img: GI('img/cutscene-shadow-1-ren.jpg', 'img/cutscene-shadow-1-yuki.jpg'), portrait: null, speaker: '', text: 'Чёрные стены замка уходят высоко в небо. На них движутся силуэты шести кланов. Ты подходишь к воротам. Свитки начинают светиться, и ворота открываются.' },
            { img: GI('img/cutscene-shadow-1-ren.jpg', 'img/cutscene-shadow-1-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Шесть свитков... Старые мастера передали тебе свои тайны. Но сможешь ли ты применить их, когда всё поле боя изменится?»' },
            { img: GI('img/cutscene-shadow-2-ren.jpg', 'img/cutscene-shadow-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Я пришёл остановить тебя»' },
            { img: GI('img/cutscene-shadow-2-ren.jpg', 'img/cutscene-shadow-2-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Остановить меня? Я не обычный противник. Я — страх перед падением и жажда лёгкой победы. Я — спешка, сомнение и уверенность без оснований. Я могу принять облик любого клана. Я — Хаос. Я — Рынок»' }
        ],
        shadow_before_lesson: [
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Я прошёл испытания шести кланов. Теперь я знаю все их техники»' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Ты знаешь названия приёмов. Но сумеешь ли увидеть их, когда я смешаю следы Дракона с уловками Ворона, а натиск Быков — с отступлением Медведей?»' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Я не обязан вступать в бой, если картина противоречива»' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Тогда я заставлю тебя торопиться. Дам почти идеальный сигнал, а затем изменю поле боя. Одной техники будет недостаточно»' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Я проверю направление, структуру, подтверждение и риск. Если условия не сложатся — откажусь от боя»' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Посмотрим, выдержит ли твоя решимость десять испытаний. Войди в зал. Здесь каждое решение имеет цену»' }
        ],
        shadow_victory: [
            { img: GI('img/cutscene-shadow-victory-1-ren.jpg', 'img/cutscene-shadow-victory-1-yuki.jpg'), portrait: null, speaker: '', text: 'Шесть свитков кланов поднимаются в воздух и соединяются со Свитком Мудрости. В центре зала возникает яркий свет.' },
            { img: GI('img/cutscene-shadow-victory-1-ren.jpg', 'img/cutscene-shadow-victory-1-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Нет... Это невозможно... Ты не можешь видеть всё!»' },
            { img: GI('img/cutscene-shadow-victory-1-ren.jpg', 'img/cutscene-shadow-victory-1-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Мне и не нужно видеть всё. Мне нужно замечать важное, не верить каждому сигналу и помнить о риске»' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Ты всё ещё можешь проиграть...»' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Да. Но теперь я знаю, что делать, если ошибусь»' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: null, speaker: '', text: 'На маске Ниндзя клана Тени появляются трещины. Чёрные стены рушатся. Тень пытается удержать форму, но свет свитков становится сильнее.' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Ниндзя клана Тени (Хаос)', text: '«Ты... прочёл язык теней...»' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: null, speaker: '', text: 'Маска раскалывается. Тёмная фигура растворяется в воздухе, словно кошмар после пробуждения. Хаос отступает.' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: null, speaker: '', text: 'В разрушенном зале появляются Мастера Кенджи, Сайто, Тору, Рю, Куро и Хаку, наставник Носорога.' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Ты прошёл путь от первого взгляда на направление до последнего испытания. Теперь ты видишь не одну свечу, а всё поле боя»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Теперь ты читаешь следы. Но ни один знак не говорит всей правды. Всегда оставляй место проверке»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Ты видишь построения сил. Но не принимай возможность за обещание. Прорыв должен подтвердиться»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Ты знаешь, что прежнее движение может ослабнуть. Но не называй каждый откат разворотом. Терпение важнее поспешного вывода»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Ты не поверил первой тени и дождался подтверждения. Помни: не всякий прорыв настоящий, а терпение защищает от ловушек»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Твоя броня — это план управления риском. Капитал даёт тебе возможность продолжать путь. Береги его»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Значит, теперь я мастер? Я победил Хаос?»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Испытание пройдено. Но рынок не исчезнет. Он не враг, которого можно победить один раз и навсегда»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Каждая новая свеча будет рассказывать новую историю»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Мастер Тору', text: '«Каждое движение может сложиться в новое построение»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Мастер Рю', text: '«Каждый тренд однажды может ослабнуть или измениться»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«И каждая сделка будет требовать от тебя ответственности за собственное решение»' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Не следуй слепо за чужими словами. Учись наблюдать, проверять и думать самостоятельно. Настоящее мастерство начинается там, где заканчивается желание получить лёгкий ответ»' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: null, speaker: '', text: 'Шесть свитков кланов внезапно поднимаются над картой. Их свет соединяет разрозненные линии, и за горным хребтом проступает долина, которой прежде не было на карте. Водопады падают с отвесных скал, а среди тумана мерцают крыши древних додзё.' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Это и есть Долина Безмолвных Свитков? Значит, вы всё это время знали, где она находится?»' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Мы знали путь. Но не имели права открыть его тому, кто искал лишь силу. Четыре древних мастера разделили карту и доверили её хранителям»' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Мастер Куро', text: '«Клан Ворона был одним из тех, кто ушёл за границу известных земель. Мы сохранили искусство ложных прорывов и ловушек, чтобы оно не стало оружием тех, кто хочет обманывать других»' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Мастер Хаку', text: '«Клан Носорога сохранил искусство защиты. Мы знаем: никакая техника не стоит того, чтобы ради неё потерять всё»' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Мастер Сайто', text: '«Но Ворон и Носорог — не последние скрытые школы. В долине живут и другие хранители. Их имена не записаны в наших свитках, а их техники открываются только тем, кто доказал терпение и уважение к знанию»' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: 'Игрок', text: '«Почему вы не рассказали мне раньше?»' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Потому что тайная дорога открывается не тому, кто требует ответа. Она открывается тому, кто научился задавать правильные вопросы. Ты победил Хаос не силой, а тем, что перестал верить каждому его сигналу»' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'На дальнем берегу долины загораются огни. В тумане видны силуэты новых мастеров. Один из них выходит к воротам и поднимает руку, приглашая тебя войти.' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Твой путь среди шести школ завершён. Но путь хранителей только начинается. Добро пожаловать к истокам Пути Свечи»' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'Ты выходишь из рушащегося замка. Над горами поднимается солнце. Туман рассеивается, и дорога видна до самого горизонта.' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'На поясе висят шесть свитков кланов и Свиток Мудрости. Но важнее не сами свитки. Теперь ты умеешь замечать направление, читать следы, распознавать построения, видеть признаки перемен и заранее рассчитывать риск.' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Мастер Кенджи', text: '«Запомни последнее, ученик. <span class="highlight-gold">Рынок никогда не умирает</span>. Он лишь меняет лицо. Не прекращай учиться. Не позволяй страху и жадности принимать решения за тебя. И никогда не забывай смотреть на знаки»' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'Сага завершена. Но твой путь только начинается.' }
        ]
    },
    en: {
        dragon_tutorial: [
            { img: GI('img/cutscene-dragon-1-ren.jpg', 'img/cutscene-dragon-1-yuki.jpg'), portrait: null, speaker: '', text: 'You climb up to the ancient Dragon Temple. The wind stirs the banners above the stone walls. Master Kenji stands at the entrance, gazing at the distant valley.' },
            { img: GI('img/cutscene-dragon-1-ren.jpg', 'img/cutscene-dragon-1-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Come closer, student. Before entering battle, a warrior must understand where the wind blows. Most see only the movement of the sword before them. But the wise one looks at the whole battlefield."' },
            { img: GI('img/cutscene-dragon-2-ren.jpg', 'img/cutscene-dragon-2-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I have come to learn to understand the market. I was told you see its direction."' },
            { img: GI('img/cutscene-dragon-2-ren.jpg', 'img/cutscene-dragon-2-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"I do not predict the future. I teach to notice what is already happening. The market leaves traces. You only need to raise your head and look at them."' },
            { img: GI('img/cutscene-dragon-3-ren.jpg', 'img/cutscene-dragon-3-yuki.jpg'), portrait: null, speaker: '', text: 'Kenji touches the ancient map. Lines of price movement flash across it. Suddenly a black shadow runs over the map.' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Look at the edges of the map. Where mountains and valleys should be, blank spaces were left. That is not a cartographer’s mistake. There are lands omitted from ordinary maps. Their keepers chose obscurity themselves."' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Do you know where they are?"' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"I know only the road to their border. Yet it can be opened only by one who learns to read every sign. For now, the four ancient schools are enough for you."' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"From the depths of the world, Chaos has awakened — the one they call the Shadow Ninja. He changes direction, hides intentions and lures warriors with false signals."' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: null, speaker: 'Player', text: '"So the market cannot be understood?"' },
            { img: GI('img/cutscene-dragon-4-ren.jpg', 'img/cutscene-dragon-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Much can be understood. But one cannot know everything. We do not guess what will happen. We study the signs and prepare for different outcomes."' },
            { img: 'img/chart-bull.svg', portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"The first path leads upward. The Bull clan advances. The Bull Clan holds the advantage more often, the price rises, and new peaks and troughs gradually become higher. This is an <span class="highlight-gold">uptrend</span>."' },
            { img: GI('img/cutscene-bull-win-ren.jpg', 'img/cutscene-bull-win-yuki.jpg'), portrait: null, speaker: '', text: 'A road climbing the mountainside appears on the map. The banners of the Bulls flutter above it.' },
            { img: 'img/chart-bear.svg', portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"The second path leads downward. The Bear clan pushes the enemy back. The Bear Clan holds the advantage, the price falls, and peaks and troughs become lower. This is a <span class="highlight-gold">downtrend</span>."' },
            { img: GI('img/cutscene-bear-win-ren.jpg', 'img/cutscene-bear-win-yuki.jpg'), portrait: null, speaker: '', text: 'The second road descends into a gorge. Warriors of the Bear clan move along the slope.' },
            { img: 'img/chart-snake.svg', portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"The third path leads neither upward nor downward. The price moves between the upper and lower boundaries. Snakes attack, Bears and Bulls respond, but neither side has seized the advantage yet. This is a sideways movement — a <span class="highlight-gold">flat</span>."' },
            { img: GI('img/cutscene-snake-win-ren.jpg', 'img/cutscene-snake-win-yuki.jpg'), portrait: null, speaker: 'Player', text: '"So if the price stands still, nothing is happening?"' },
            { img: GI('img/cutscene-dragon-5-ren.jpg', 'img/cutscene-dragon-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"You are wrong. Forces can accumulate. But do not invent a direction where there is none yet. The ability to wait is also part of mastery."' },
            { img: GI('img/cutscene-dragon-5-ren.jpg', 'img/cutscene-dragon-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Look at the charts. Do not guess where the price will go later. Determine what it is doing now. Find the sequence of peaks and troughs. See who gains the advantage."' }
        ],
        dragon_after_test: [
            { img: GI('img/cutscene-dragon-6-ren.jpg', 'img/cutscene-dragon-6-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"You have seen the three currents of power. Take the Dragon Scroll. But do not think you now know everything. Direction shows the general path, but within that path separate battles unfold."' },
            { img: GI('img/cutscene-dragon-6-ren.jpg', 'img/cutscene-dragon-6-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Every candle holds the trace of one of them. Set out for the Temple of the Snake. Master Saito will teach you to notice what others miss."' },
            { img: GI('img/cutscene-dragon-7-ren.jpg', 'img/cutscene-dragon-7-yuki.jpg'), portrait: null, speaker: '', text: 'On the ancient map the second mark flashes — <span class="highlight-gold">the Temple of the Snake</span>.' }
        ],
        snake_arrival: [
            { img: GI('img/cutscene-snake-1-ren.jpg', 'img/cutscene-snake-1-yuki.jpg'), portrait: null, speaker: '', text: 'The Bamboo Forest welcomes you with mist. Narrow paths run between the swamps, and the clash of two armies echoes ahead. The Bull Clan advances from the south, the Bear Clan from the north. Yet the battle line barely moves.' },
            { img: GI('img/cutscene-snake-2-ren.jpg', 'img/cutscene-snake-2-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Welcome to my domain. Here, the strength of a direct attack means little. The forest narrows the path, the swamps slow the advance, and two boundaries keep the rivals on the same battlefield."' },
            { img: GI('img/cutscene-snake-2-ren.jpg', 'img/cutscene-snake-2-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Why can neither the Bulls nor the Bears decide the battle?"' },
            { img: GI('img/cutscene-snake-3-ren.jpg', 'img/cutscene-snake-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"The Bulls keep trying to reach the upper fortifications, but the Bears push them back. Then the Bears press toward the lower gate, but the Bulls reclaim their ground. Price remains between two boundaries. This is a sideways market — a <span class="highlight-gold">range</span>."' },
            { img: GI('img/cutscene-snake-3-ren.jpg', 'img/cutscene-snake-3-yuki.jpg'), portrait: null, speaker: 'Player', text: '"So the Snake simply waits until both clans grow tired?"' },
            { img: GI('img/cutscene-snake-3-ren.jpg', 'img/cutscene-snake-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"We study the boundaries and watch every attack. But we do not assume the forest will remain secure forever. If one army breaks through and holds beyond the wall, a new movement begins."' }
        ],
        snake_before_lesson: [
            { img: 'img/cutscene-snake-lesson-1.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Remember the two boundaries of the forest. The upper one holds back the Bulls and may act as resistance. The lower one restrains the Bears and may act as support. Between them, price moves in a range."' },
            { img: 'img/cutscene-snake-lesson-1.svg', portrait: null, speaker: 'Player', text: '"Why does price keep returning to the same gates?"' },
            { img: 'img/cutscene-snake-lesson-1.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Because neither clan has secured a victory beyond its boundary. A rebound shows that an advance met resistance. But each new approach must be assessed on its own."' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Do not waste your strength in the middle of the forest. Price often moves between the boundaries without a clear advantage. A skilled warrior waits until the battle approaches a fortification and shows a reaction."' },
            { img: 'img/cutscene-snake-lesson-3.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Candles are traces of attacks. The body shows the distance between the beginning and the end of a chosen period. A long body means price travelled farther during that period. A green candle closed above its open; a red one closed below."' },
            { img: 'img/cutscene-snake-lesson-3.svg', portrait: null, speaker: 'Player', text: '"Do the wicks show where an attack failed to hold its ground?"' },
            { img: 'img/cutscene-snake-lesson-3.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Exactly. A long upper wick may show the Bulls trying to advance higher but meeting resistance from the Bears. A long lower wick may show the Bears failing to hold their advance as the Bulls reclaim ground. But one candle does not decide the whole battle."' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Volume shows how active the battle was during that period. Compare it with price movement. A volume spike near a boundary may matter, but by itself it does not tell you which army will win next."' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: null, speaker: 'Player', text: '"What should we do if price stays in the middle for a long time?"' },
            { img: 'img/cutscene-snake-lesson-2.svg', portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Do not invent a battle. Wait for price to approach a boundary or leave the range. When price holds beyond the wall, the Snake tactic may no longer work."' }
        ],
        snake_after_test: [
            { img: GI('img/cutscene-snake-4-ren.jpg', 'img/cutscene-snake-4-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"You have learned to read the forest: see its boundaries, notice rebounds and save your strength in the middle of the range. Take the Snake Scroll. But remember: a range can end at any moment."' },
            { img: GI('img/cutscene-snake-5-ren.jpg', 'img/cutscene-snake-5-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Now go to the Bull Arena. Master Toru will show you what an advance looks like when one side gains room to move."' }
        ],
        bull_arrival: [
            { img: GI('img/cutscene-bull-1-ren.jpg', 'img/cutscene-bull-1-yuki.jpg'), portrait: null, speaker: '', text: 'Blows thunder across the arena. Triangles and slanting corridors are drawn in the sand. Master Toru stands in the center.' },
            { img: GI('img/cutscene-bull-1-ren.jpg', 'img/cutscene-bull-1-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"The Snake taught you to read traces? Good. But traces show only the past. I will teach you to see the <span class="highlight-gold">formation of forces</span>. Triangles, flags and pennants are not decorations on a chart. They are the shapes of the struggle between the Bull Clan and the Bear Clan."' },
            { img: GI('img/cutscene-bull-2-ren.jpg', 'img/cutscene-bull-2-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Can they show where the price will go?"' },
            { img: GI('img/cutscene-bull-2-ren.jpg', 'img/cutscene-bull-2-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"They help you see a possible scenario. But do not appoint a winner before the market shows its side."' }
        ],
        bull_before_lesson: [
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: null, speaker: '', text: 'Toru draws two converging lines. The space between them becomes narrower and narrower.' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"The price moves between boundaries while the range of fluctuations gradually narrows. The Bulls try to raise the price, the Bears press it down. This contraction can form a <span class="highlight-gold">triangle</span>."' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"A triangle shows struggle and contraction. It does not announce in advance where the breakout will happen. The price can break upward or downward. Wait for the breakout and assess whether it is confirmed."' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: null, speaker: 'Player', text: '"So a pattern shows preparation, but not the winner?"' },
            { img: 'img/cutscene-bull-lesson-1.svg', portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"Right. Do not declare victory before the formation breaks out."' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: null, speaker: '', text: 'Toru draws a powerful surge upward, followed by a small slanting channel.' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"After a strong movement the market sometimes takes a breather. The price fluctuates in a narrow channel — this is what a <span class="highlight-gold">flag</span> can look like. It often appears after a powerful surge and can be directed against the previous movement."' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"A small pullback after growth does not necessarily mean a reversal. Sometimes the market rests before a possible continuation. But no one guarantees the continuation. Wait for the exit from the pattern."' },
            { img: 'img/cutscene-bull-lesson-2.svg', portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"A <span class="highlight-gold">pennant</span> resembles a short contraction after a strong movement. The price makes a surge, then the fluctuations become tighter. Flags and pennants are often treated as continuation patterns, but without a confirmed breakout what you see is only a shape, not an order to act."' }
        ],
        bull_after_test: [
            { img: GI('img/cutscene-bull-victory-1-ren.jpg', 'img/cutscene-bull-victory-1-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"Now you can notice formations of forces. Take the Bull Scroll. But remember: strength without reason turns into rage. A pattern is not a promise of victory."' },
            { img: GI('img/cutscene-bull-victory-2-ren.jpg', 'img/cutscene-bull-victory-2-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"Ahead lies <span class="highlight-gold">the Bears Lair</span>. Master Ryu will teach you to notice the moment when the former strength begins to weaken."' }
        ],
        bear_arrival: [
            { img: GI('img/cutscene-bear-1-ren.jpg', 'img/cutscene-bear-1-yuki.jpg'), portrait: null, speaker: '', text: 'You enter a stone gorge. Images of broken banners are carved into the walls. Master Ryu sits at the entrance.' },
            { img: GI('img/cutscene-bear-1-ren.jpg', 'img/cutscene-bear-1-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"You have come for the next scroll. Answer: which is more frightening — when the price falls or when it stops falling?"' },
            { img: GI('img/cutscene-bear-1-ren.jpg', 'img/cutscene-bear-1-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Probably when it falls?"' },
            { img: GI('img/cutscene-bear-2-ren.jpg', 'img/cutscene-bear-2-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"Sometimes the more dangerous moment is when a strong movement loses its strength. Warriors keep attacking out of habit, although the battlefield has already changed. A reversal begins not when you want to see it, but when the former direction stops being confirmed."' }
        ],
        bear_before_lesson: [
            { img: 'img/cutscene-bear-lesson-1.svg', portrait: null, speaker: '', text: 'Ryu draws three peaks. The middle one is higher than the two side peaks.' },
            { img: 'img/cutscene-bear-lesson-1.svg', portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"Three peaks. The middle one is higher than the others — the head. On the sides — the shoulders. This is what the <span class="highlight-gold">Head and Shoulders</span> pattern looks like. After an upward movement the price forms the left shoulder, then a higher head, and then the right shoulder, which cannot repeat the former strength."' },
            { img: 'img/cutscene-bear-lesson-1.svg', portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"The line connecting the troughs between the peaks is called the neckline. If the price breaks it downward, it may become a sign of a reversal. But do not rush to declare a victory of the Bears. False breakouts happen too."' },
            { img: 'img/cutscene-bear-lesson-2.svg', portrait: null, speaker: '', text: 'Two troughs at approximately the same level appear on the wall.' },
            { img: 'img/cutscene-bear-lesson-2.svg', portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"The price descends twice to a similar area, but the Bear Clan fail to confidently push it lower. The Bull Clan respond and raise the price. This can form a <span class="highlight-gold">Double Bottom</span>."' },
            { img: 'img/cutscene-bear-lesson-2.svg', portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"Between the two troughs there is an intermediate peak. If after the second attempt the price rises and breaks this level, it may confirm a reversal upward. Two touches by themselves do not yet mean the fall is over."' },
            { img: 'img/cutscene-bear-lesson-3.svg', portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"There is another shape — the <span class="highlight-gold">wedge</span>. The price moves inside two converging lines. A rising wedge after growth can warn of weakening the Bull Clan. A falling wedge after a fall can indicate that the pressure of the Bear Clan is weakening."' },
            { img: 'img/cutscene-bear-lesson-3.svg', portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"But a wedge is not a verdict for the market. Look at where the pattern appeared, how the price moved before it, and in which direction the confirmed exit happened."' }
        ],
        bear_after_test: [
            { img: GI('img/cutscene-bear-victory-1-ren.jpg', 'img/cutscene-bear-victory-1-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"Now you know that strength can weaken and the advantage can pass to the other side. Take the Bear Scroll."' },
            { img: GI('img/cutscene-bear-victory-1-ren.jpg', 'img/cutscene-bear-victory-1-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Four scrolls have been gathered. Does that mean I am ready to face Chaos?"' },
            { img: GI('img/cutscene-bear-victory-2-ren.jpg', 'img/cutscene-bear-victory-2-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"You have learned to see weakness and a possible reversal. But not every breakout is genuine. Take the Raven Pass. Master Kuro will teach you to recognize traps."' },
            { img: GI('img/cutscene-bear-victory-2-ren.jpg', 'img/cutscene-bear-victory-2-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"The four ancient schools each preserved one fragment of the old map. Now that you have passed their trials, we can join the fragments and reveal the path to the hidden lands. But remember: a map shows the road, not every secret along it."' },
            { img: GI('img/cutscene-bear-victory-2-ren.jpg', 'img/cutscene-bear-victory-2-yuki.jpg'), portrait: null, speaker: '', text: 'The masters join the four fragments. In the upper-right corner of the map, the fog begins to clear. Two unknown markers emerge among the mountains.' }
        ],
        raven_arrival: [
            { img: GI('img/cutscene-raven-1-ren.jpg', 'img/cutscene-raven-1-yuki.jpg'), portrait: null, speaker: '', text: 'Beyond the Bear Den, the road narrows into a stone pass. The walls show traces of a recent breach, but no one stands beyond the gate. The master of the Raven Clan silently emerges from the mist.' },
            { img: GI('img/cutscene-raven-1-ren.jpg', 'img/cutscene-raven-1-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"I hear you crossed the Snake forest. There you learned to wait at the boundaries. Here I will teach you not to trust every breakthrough."' },
            { img: GI('img/cutscene-raven-1-ren.jpg', 'img/cutscene-raven-1-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"My lands do not appear on the maps of the four ancient schools. The Raven Clan preserves techniques once considered too dangerous to teach openly. We did not vanish. We simply stopped inviting travelers."' },
            { img: GI('img/cutscene-raven-2-ren.jpg', 'img/cutscene-raven-2-yuki.jpg'), portrait: null, speaker: 'Player', text: '"If an army has passed beyond the gate, does that not mean the fortress is captured?"' },
            { img: GI('img/cutscene-raven-2-ren.jpg', 'img/cutscene-raven-2-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"Not always. Sometimes a squad makes a brief lunge beyond the wall but cannot hold its position. The gate closes, and those who rushed after it are cut off. This is a <span class="highlight-gold">false breakout</span>."' }
        ],
        raven_before_lesson: [
            { img: 'img/cutscene-raven-lesson-1.svg', portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"Look at the gate. Price moved beyond the level, then returned. The move beyond the boundary is not a victory. What matters is where the candle closes and what happens next."' },
            { img: 'img/cutscene-raven-lesson-1.svg', portrait: null, speaker: 'Player', text: '"Why would an opponent move beyond the wall if it cannot hold the ground?"' },
            { img: 'img/cutscene-raven-lesson-1.svg', portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"Protective orders may gather beyond obvious boundaries. A brief move beyond a level may reach them before price returns. This is often called a sweep or <span class="highlight-gold">liquidity grab</span>. But do not assign intentions to the market — study only what the chart shows."' },
            { img: 'img/cutscene-raven-lesson-2.svg', portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"Wait for confirmation: a return into the range, a strong response candle or a failed retest of the boundary. No clue guarantees the outcome. If the picture is unclear, do not enter the fight."' },
            { img: 'img/cutscene-raven-lesson-2.svg', portrait: null, speaker: 'Player', text: '"So the Raven main weapon is my haste?"' },
            { img: 'img/cutscene-raven-lesson-2.svg', portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"Exactly. Patience takes power away from the trap. Not every breakout is false, but not every breakout is genuine. Look for confirmation."' }
        ],
        raven_after_test: [
            { img: GI('img/cutscene-raven-3-ren.jpg', 'img/cutscene-raven-3-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"You did not chase the first shadow and waited for the market to respond. Take the Raven Scroll. You can now distinguish an attempted breach from a move that has gained confirmation."' },
            { img: GI('img/cutscene-raven-4-ren.jpg', 'img/cutscene-raven-4-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"Now you must learn to protect your strength. Go to the Rhino Clan. Master Haku will teach you to withstand pressure, calculate risk and preserve your strength."' }
        ],
        rhino_arrival: [
            { img: GI('img/cutscene-rhino-1-ren.jpg', 'img/cutscene-rhino-1-yuki.jpg'), portrait: null, speaker: '', text: 'Beyond the Bears Lair the trail opens into a rocky valley. At its center stands a massive armored rhinoceros statue. The symbols of the six clans are carved into its base.' },
            { img: GI('img/cutscene-rhino-2-ren.jpg', 'img/cutscene-rhino-2-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"My eyesight cannot distinguish distant shapes clearly. But I do not need to see every detail: I hear footsteps, feel the ground tremble and know when an enemy comes close. My armor can withstand what would stop another warrior."' },
            { img: GI('img/cutscene-rhino-2-ren.jpg', 'img/cutscene-rhino-2-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"Like the Raven, the Rhino long remained beyond the known lands. We guard not only our own techniques. We protect one of the roads to a place called the Valley of Silent Scrolls."' },
            { img: GI('img/cutscene-rhino-3-ren.jpg', 'img/cutscene-rhino-3-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"You hold five scrolls in your hands. The Dragon taught you direction. The Snake — range tactics. The Bulls — continuation. The Bears — weakening and reversals. The Raven — false breakouts and traps. But knowledge does not save one who cannot survive."' },
            { img: GI('img/cutscene-rhino-4-ren.jpg', 'img/cutscene-rhino-4-yuki.jpg'), portrait: null, speaker: 'Player', text: '"What will you teach me?"' },
            { img: GI('img/cutscene-rhino-4-ren.jpg', 'img/cutscene-rhino-4-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"<span class="highlight-gold">Capital protection</span>. Stop-loss, Take-profit, position size and risk management. The one who wins is not the one who strikes harder, but the one who remains on the battlefield."' }
        ],
        rhino_before_lesson: [
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: null, speaker: 'Player', text: '"You speak of protection as if it matters more than victory. Should a warrior not try to win every battle?"' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"A warrior who rushes into every fight will eventually run out of strength. A chart is no different: define risk before entering, not after the blow."' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: null, speaker: 'Player', text: '"So a stop is not an admission of defeat?"' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"It is a boundary you choose in advance. If the scenario is invalidated, retreat. Preserve your strength for the next trial."' },
            { img: GI('img/cutscene-rhino-5-ren.jpg', 'img/cutscene-rhino-5-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"Today we will calculate the size of the squad, the distance to the safety line and the possible target. Remember: armor begins with a plan."' }
        ],
        rhino_after_test: [
            { img: GI('img/cutscene-rhino-6-ren.jpg', 'img/cutscene-rhino-6-yuki.jpg'), portrait: null, speaker: '', text: 'The statue’s horn glows. The symbols of the six clans unite. At its base appears the <span class="highlight-gold">Rhino Scroll</span>.' },
            { img: GI('img/cutscene-rhino-6-ren.jpg', 'img/cutscene-rhino-6-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"You have understood the meaning of protection. The stop-loss helps define the boundary of risk. The take-profit sets the target. Position size determines how much capital you expose to the movement of the market. The risk-to-reward ratio helps assess the possible reward."' },
            { img: GI('img/cutscene-rhino-7-ren.jpg', 'img/cutscene-rhino-7-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"But no technique guarantees victory. Protection does not cancel uncertainty. It helps you meet it prepared. Take the Rhino Scroll and remember: even the strongest warrior must know the limits of his strength."' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: null, speaker: '', text: 'Beyond the mountains a black tower rises. It is the Shadow Castle.' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"There the one who knows how to use all techniques at once awaits you. The Shadow Ninja knows the strength of the Bulls, the cunning of the Snake, the direction of the Dragon and the patience of the Bears. He will try to make you forget everything you have learned."' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I am ready."' },
            { img: GI('img/cutscene-rhino-8-ren.jpg', 'img/cutscene-rhino-8-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"Do not confuse readiness with confidence in victory. Go not to prove that you are invincible. Go to apply your knowledge and keep your mind, even when fear becomes stronger than you."' }
        ],
        shadow_arrival: [
            { img: GI('img/cutscene-shadow-1-ren.jpg', 'img/cutscene-shadow-1-yuki.jpg'), portrait: null, speaker: '', text: 'The black walls of the castle rise high into the sky. Silhouettes of the six clans move across them. You approach the gates. The scrolls begin to glow, and the gates open.' },
            { img: GI('img/cutscene-shadow-1-ren.jpg', 'img/cutscene-shadow-1-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"Six scrolls... The old masters have passed their secrets to you. But will you be able to apply them when the whole battlefield changes?"' },
            { img: GI('img/cutscene-shadow-2-ren.jpg', 'img/cutscene-shadow-2-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I have come to stop you."' },
            { img: GI('img/cutscene-shadow-2-ren.jpg', 'img/cutscene-shadow-2-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"Stop me? I am no ordinary opponent. I am the fear of a fall and the thirst for an easy victory. I am haste, doubt and confidence without grounds. I can take the shape of any clan. I am Chaos. I am the Market."' }
        ],
        shadow_before_lesson: [
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I have passed the trials of the six clans. Now I know all their techniques."' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"You know the names of the techniques. But can you recognize them when I mix the Dragon’s traces with the Raven’s traps, and the Bulls’ advance with the Bears’ retreat?"' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I do not have to enter a battle when the picture is contradictory."' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"Then I will make you hurry. I will offer an almost perfect signal, then change the battlefield. One technique will not be enough."' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I will check direction, structure, confirmation and risk. If the conditions do not align, I will refuse the battle."' },
            { img: GI('img/cutscene-shadow-3-ren.jpg', 'img/cutscene-shadow-3-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"We shall see whether your resolve survives ten trials. Enter the hall. Every decision has a price here."' }
        ],
        shadow_victory: [
            { img: GI('img/cutscene-shadow-victory-1-ren.jpg', 'img/cutscene-shadow-victory-1-yuki.jpg'), portrait: null, speaker: '', text: 'Six clan scrolls rise into the air. Their symbols merge with the Scroll of Wisdom. A bright light appears in the center of the hall.' },
            { img: GI('img/cutscene-shadow-victory-1-ren.jpg', 'img/cutscene-shadow-victory-1-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"No... This is impossible... You cannot see everything!"' },
            { img: GI('img/cutscene-shadow-victory-1-ren.jpg', 'img/cutscene-shadow-victory-1-yuki.jpg'), portrait: null, speaker: 'Player', text: '"I do not need to see everything. I need to notice what matters, not believe every signal and remember about risk."' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"You can still lose..."' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Yes. But now I know what to do if I am wrong."' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: null, speaker: '', text: 'Cracks appear on the mask of the Shadow Ninja. The black walls collapse. The Shadow tries to hold its shape, but the light of the scrolls grows stronger.' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: 'img/demon-shadow.jpg', speaker: 'Shadow Ninja (Chaos)', text: '"You... have read the language of shadows..."' },
            { img: GI('img/cutscene-shadow-victory-2-ren.jpg', 'img/cutscene-shadow-victory-2-yuki.jpg'), portrait: null, speaker: '', text: 'The mask splits apart. The dark figure dissolves into the air like a nightmare after waking. Chaos retreats.' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: null, speaker: '', text: 'In the ruined hall Masters Kenji, Saito, Toru, Ryu, Kuro and Haku of the Rhino Clan appear.' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"You have passed the path from the first glance at direction to the final trial. Now you see not a single candle but the whole battlefield."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"You have learned to read traces. But no single sign tells the whole truth. Always leave room for verification."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"You have seen formations of forces. But do not take an opportunity for a promise. A breakout must be confirmed."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"You have understood that a former movement can weaken. But do not call every pullback a reversal. Patience matters more than a hasty conclusion."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"You did not believe the first shadow and waited for confirmation. Remember: not every breakout is genuine, and patience protects you from traps."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"Your armor is your risk-management plan. Capital gives you the ability to continue the path. Protect it."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: null, speaker: 'Player', text: '"So now I am a master? Have I defeated Chaos?"' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"You have passed the trial. But the market will not disappear. It is not an enemy that can be defeated once and for all."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"Every new candle will tell a new story."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-toru.jpg', speaker: 'Master Toru', text: '"Every movement can fold into a new formation."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-ryu.jpg', speaker: 'Master Ryu', text: '"Every trend may one day weaken or change."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"And every trade will demand from you responsibility for your own decision."' },
            { img: GI('img/cutscene-shadow-victory-3-ren.jpg', 'img/cutscene-shadow-victory-3-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Do not blindly follow the words of others. Learn to observe, verify and think for yourself. True mastery begins where the desire for an easy answer ends."' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: null, speaker: '', text: 'The six scrolls rise above the map. Their light connects scattered lines, and a valley appears beyond the mountain ridge. Waterfalls descend from sheer cliffs, while ancient dojo roofs glimmer through the mist.' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Is this the Valley of Silent Scrolls? Did you know where it was all along?"' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"We knew the way. But we had no right to reveal it to someone who sought power alone. The four ancient masters divided the map and entrusted it to the keepers."' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-kuro.jpg', speaker: 'Master Kuro', text: '"The Raven Clan was one of those who withdrew beyond the known lands. We preserved the art of false breakouts and traps so it would not become a weapon for those who seek to deceive others."' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-rhino.jpg', speaker: 'Master Haku', text: '"The Rhino Clan preserved the art of protection. We know that no technique is worth losing everything for."' },
            { img: GI('img/cutscene-shadow-victory-4-ren.jpg', 'img/cutscene-shadow-victory-4-yuki.jpg'), portrait: 'img/master-saito.jpg', speaker: 'Master Saito', text: '"But the Raven and the Rhino are not the last hidden schools. Other keepers live in the valley. Their names are absent from our scrolls, and their techniques are revealed only to those who have proven patience and respect for knowledge."' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: 'Player', text: '"Why did you not tell me sooner?"' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Because the secret road opens not to the one who demands an answer, but to the one who has learned to ask the right questions. You defeated Chaos not through strength, but by refusing to believe every signal."' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'Lights appear on the far shore. Silhouettes of new masters emerge through the mist. One steps toward the gate and raises a hand, inviting you inside.' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Your journey through the six schools is complete. But the keepers’ path is only beginning. Welcome to the source of the Candle Way."' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'You exit the crumbling castle. The sun rises above the mountains. The mist disperses, and the road is visible to the very horizon.' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'Six clan scrolls and the Scroll of Wisdom hang on your belt. But the scrolls themselves matter less. Now you can notice direction, read traces, recognize formations, see the signs of change and think about protection in advance.' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: 'img/master-kenji.jpg', speaker: 'Master Kenji', text: '"Remember the last thing, student. <span class="highlight-gold">The market never dies</span>. It only changes its face. Never stop learning. Do not let fear and greed make decisions for you. And never forget to look at the signs."' },
            { img: GI('img/cutscene-shadow-victory-5-ren.jpg', 'img/cutscene-shadow-victory-5-yuki.jpg'), portrait: null, speaker: '', text: 'The saga is complete. But your path is only beginning.' }
        ]
    }
};


/* Цветовая маркировка школ и персонажей в тексте кат-сцен */
function decorateSagaText(value) {
    return SagaHighlight.applyToText(value);
}

// Обёртки для запуска кат-сцен
function playDragonTutorial(onEnd) { playCutscene('dragon_tutorial', onEnd); }
function playDragonAfterTest(onEnd) { playCutscene('dragon_after_test', onEnd); }
function playSnakeArrival(onEnd) { playCutscene('snake_arrival', onEnd); }
function playSnakeBeforeLesson(onEnd) { playCutscene('snake_before_lesson', onEnd); }
function playSnakeAfterTest(onEnd) { playCutscene('snake_after_test', onEnd); }
function playBullArrival(onEnd) { playCutscene('bull_arrival', onEnd); }
function playBullBeforeLesson(onEnd) { playCutscene('bull_before_lesson', onEnd); }
function playBullAfterTest(onEnd) { playCutscene('bull_after_test', onEnd); }
function playBearArrival(onEnd) { playCutscene('bear_arrival', onEnd); }
function playBearBeforeLesson(onEnd) { playCutscene('bear_before_lesson', onEnd); }
function playBearAfterTest(onEnd) { playCutscene('bear_after_test', onEnd); }
function playRavenArrival(onEnd) { playCutscene('raven_arrival', onEnd); }
function playRavenBeforeLesson(onEnd) { playCutscene('raven_before_lesson', onEnd); }
function playRavenAfterTest(onEnd) { playCutscene('raven_after_test', onEnd); }
function playRhinoArrival(onEnd) { playCutscene('rhino_arrival', onEnd); }
function playRhinoBeforeLesson(onEnd) { playCutscene('rhino_before_lesson', onEnd); }
function playRhinoAfterTest(onEnd) { playCutscene('rhino_after_test', onEnd); }
function playShadowArrival(onEnd) { playCutscene('shadow_arrival', onEnd); }
function playShadowBeforeLesson(onEnd) { playCutscene('shadow_before_lesson', onEnd); }
function playShadowVictory(onEnd) { playCutscene('shadow_victory', onEnd); }

/* STORY_PORTRAIT: Ren / Yuki portraits by chapter stage */
(function () {
    if (window.__STORY_PORTRAIT__) return;
    window.__STORY_PORTRAIT__ = true;
    var male = localStorage.getItem('playerGender') !== 'female';
    var STAGE = { dragon: 1, snake: 2, bull: 3, bear: 4, raven: 5, rhino: 6, shield: 6, shadow: 7 };
    var PLAYERS = ['Игрок', 'Player', 'Юки', 'Рен', 'Yuki', 'Ren'];
    var loaded = {};
    function portraitFor(key) {
        if (key === 'shadow_victory' || key === 'shadow_after_test') {
            return loaded[8] || loaded[7] || null;
        }
        var p = key.split('_')[0];
        return loaded[STAGE[p] || 1] || null;
    }
    function applyAll() {
        ['ru', 'en'].forEach(function (lang) {
            var block = STORY[lang];
            if (!block) return;
            Object.keys(block).forEach(function (key) {
                var arr = block[key];
                if (!arr || !arr.forEach) return;
                var url = portraitFor(key);
                if (!url) return;
                arr.forEach(function (sl) {
                    if (sl && sl.speaker && PLAYERS.indexOf(sl.speaker) !== -1) {
                        sl.portrait = url;
                    }
                });
            });
        });
    }
    [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (n) {
        var url = 'img/' + (male ? 'ren' : 'yuki') + '-stage' + n + '.jpg';
        var im = new Image();
        im.onload = function () { loaded[n] = url; applyAll(); };
        im.src = url;
    });
})();
