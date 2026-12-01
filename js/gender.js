/* STORY_GENDER: выбранный герой — единственный голос игрока во всех кат-сценах и главах */
(function () {
    var female = localStorage.getItem('playerGender') === 'female';
    var heroName = female ? 'Юки' : 'Рен';
    var heroNameEn = female ? 'Yuki' : 'Ren';

    var enPairs = [];

    // Словарь замен для русского языка (Мужской -> Женский)
    // Важно: сначала длинные/точные фразы, затем более короткие формы
    var ruPairs = [
        // ===== ОБЩИЕ ФРАЗЫ И ОБРАЩЕНИЯ =====
        ['Ты пришёл', 'Ты пришла'], ['ты пришёл', 'ты пришла'],
        ['Я пришёл', 'Я пришла'], ['я пришёл', 'я пришла'],
        ['Ты увидел', 'Ты увидела'], ['ты увидел', 'ты увидела'],
        ['Ты научился', 'Ты научилась'], ['ты научился', 'ты научилась'],
        ['Ты готов', 'Ты готова'], ['ты готов', 'ты готова'],
        ['Я готов', 'Я готова'], ['я готов', 'я готова'],
        ['Ты понял', 'Ты поняла'], ['ты понял', 'ты поняла'],
        ['Ты прошёл', 'Ты прошла'], ['ты прошёл', 'ты прошла'],
        ['Ты победил', 'Ты победила'], ['ты победил', 'ты победила'],
        ['Я победил', 'Я победила'], ['я победил', 'я победила'],
        ['Ты стал', 'Ты стала'], ['ты стал', 'ты стала'],
        ['Я стал', 'Я стала'], ['я стал', 'я стала'],
        ['Ты собрал', 'Ты собрала'], ['ты собрал', 'ты собрала'],
        ['ты захотел', 'ты захотела'], ['Ты захотел', 'Ты захотела'],
        ['не победим', 'не победима'],
        ['перестал верить', 'перестала верить'],
        ['Ты пошёл против', 'Ты пошла против'], ['ты пошёл против', 'ты пошла против'],
        ['Ты попался', 'Ты попалась'], ['ты попался', 'ты попалась'],
        ['Ты увидел разворот', 'Ты увидела разворот'], ['ты увидел разворот', 'ты увидела разворот'],
        ['Ты освоил', 'Ты освоила'], ['ты освоил', 'ты освоила'],
        ['Ты раскрыл', 'Ты раскрыла'], ['ты раскрыл', 'ты раскрыла'],
        ['Ты не бросился', 'Ты не бросилась'], ['ты не бросился', 'ты не бросилась'],
        ['Ты принял', 'Ты приняла'], ['ты принял', 'ты приняла'],
        ['Ты пытался', 'Ты пыталась'], ['ты пытался', 'ты пыталась'],
        ['Ты попался на приманку', 'Ты попалась на приманку'], ['ты попался на приманку', 'ты попалась на приманку'],
        ['Ты не уверен', 'Ты не уверена'], ['ты не уверен', 'ты не уверена'],

        // ===== ГЛАВЫ 1–7 =====
        ['Ты научился ждать', 'Ты научилась ждать'], ['ты научился ждать', 'ты научилась ждать'],
        ['ты попался в её сети', 'ты попалась в её сети'],
        ['ты пытался бежать', 'ты пыталась бежать'],
        ['Ты увидел разворот там, где его не было', 'Ты увидела разворот там, где его не было'],
        ['Ты не бросился за первой тенью', 'Ты не бросилась за первой тенью'],
        ['и дождался ответа', 'и дождалась ответа'],
        ['Ты принял короткий выпад', 'Ты приняла короткий выпад'],
        ['Ты научился читать', 'Ты научилась читать'],
        ['ты готов к последнему испытанию', 'ты готова к последнему испытанию'],
        ['что ты непобедим', 'что ты непобедима'],
        ['Я прошёл испытания шести кланов', 'Я прошла испытания шести кланов'],
        ['Я не обязан', 'Я не обязанa'],
        ['ты готов потерять', 'ты готова потерять'],
        ['Ты не поверил первой тени и дождался подтверждения', 'Ты не поверила первой тени и дождалась подтверждения'],
        ['ты не просто ученик', 'ты не просто ученица'],
        ['повержен', 'повержена'],

        // ===== СУЩЕСТВИТЕЛЬНЫЕ И ПРИЛАГАТЕЛЬНЫЕ =====
        ['ученик', 'ученица'],
        ['последний', 'последняя'],
        ['подготовленным', 'подготовленной'],

        // ===== ПРИЧАСТИЯ И СПЕЦИФИЧЕСКИЕ ФРАЗЫ =====
        ['прочёл язык теней', 'прочла язык теней'],
        ['победил Хаос', 'победила Хаос'],
        ['пришёл к воротам', 'пришла к воротам']
    ];

    function replaceGender(text, pairs) {
        if (!text || !pairs || !pairs.length) return text;
        var result = text;
        pairs.forEach(function (pair) {
            result = result.split(pair[0]).join(pair[1]);
        });
        return result;
    }

    // 1. Обработка СЮЖЕТА (STORY)
    if (typeof STORY !== 'undefined') {
        if (STORY.ru) {
            Object.keys(STORY.ru).forEach(function (key) {
                (STORY.ru[key] || []).forEach(function (slide) {
                    if (slide.speaker === 'Игрок' || slide.speaker === 'Рен' || slide.speaker === 'Юки') {
                        slide.speaker = heroName;
                    }
                    if (female && slide.text) {
                        slide.text = replaceGender(slide.text, ruPairs);
                    }
                });
            });
        }
        if (STORY.en) {
            Object.keys(STORY.en).forEach(function (key) {
                (STORY.en[key] || []).forEach(function (slide) {
                    if (slide.speaker === 'Player' || slide.speaker === 'Ren' || slide.speaker === 'Yuki') {
                        slide.speaker = heroNameEn;
                    }
                    if (female && slide.text && enPairs.length) {
                        slide.text = replaceGender(slide.text, enPairs);
                    }
                });
            });
        }
    }

    // 2. Обработка ГЛАВ (CHAPTER_DATA)
    if (typeof window.CHAPTER_DATA !== 'undefined' && female) {
        function processLanguage(langCode, pairs) {
            var data = window.CHAPTER_DATA[langCode];
            if (!data || !pairs || !pairs.length) return;

            data.title = replaceGender(data.title, pairs);
            data.intro = replaceGender(data.intro, pairs);
            data.winText = replaceGender(data.winText, pairs);
            data.loseText = replaceGender(data.loseText, pairs);

            if (data.lessons) {
                data.lessons.forEach(function (lesson) {
                    lesson.text = replaceGender(lesson.text, pairs);
                });
            }

            if (data.practice) {
                data.practice.q = replaceGender(data.practice.q, pairs);
                data.practice.ok = replaceGender(data.practice.ok, pairs);
                if (data.practice.opts) {
                    data.practice.opts = data.practice.opts.map(function (opt) {
                        return replaceGender(opt, pairs);
                    });
                }
                if (data.practice.no) {
                    data.practice.no = data.practice.no.map(function (noText) {
                        return replaceGender(noText, pairs);
                    });
                }
            }

            if (data.questions) {
                data.questions.forEach(function (q) {
                    q.q = replaceGender(q.q, pairs);
                    q.ok = replaceGender(q.ok, pairs);
                    if (q.opts) {
                        q.opts = q.opts.map(function (opt) {
                            return replaceGender(opt, pairs);
                        });
                    }
                    if (q.no) {
                        q.no = q.no.map(function (noText) {
                            return replaceGender(noText, pairs);
                        });
                    }
                });
            }
        }

        processLanguage('ru', ruPairs);
        processLanguage('en', enPairs);
    }
})();