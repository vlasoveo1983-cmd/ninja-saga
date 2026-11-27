/* CERTIFICATE.JS — экран «Мастер Пути» */
(function () {
    function certLang() {
        if (typeof I18n !== 'undefined' && typeof I18n.getLang === 'function') return I18n.getLang();
        return localStorage.getItem('gameLang') === 'en' ? 'en' : 'ru';
    }

    function certHeroName() {
        var gender = localStorage.getItem('playerGender') || (typeof playerData !== 'undefined' && playerData.gender) || 'male';
        if (gender === 'female') {
            return certLang() === 'en' ? 'Yuki' : 'Юки';
        } else {
            return certLang() === 'en' ? 'Ren' : 'Рен';
        }
    }

    var T = {
        ru: {
            title: '⛩️ Мастер Пути — Ниндзя японских свечей',
            subtitle: 'Пройдены все семь испытаний: тренд и структура, ловушки боковика, сила продолжения, искусство разворота, распознавание ловушек, защита капитала и полное мастерство. Все семь Свитков Знаний собраны.',
            scrollsAlt: 'Свиток',
            certLabel: 'Настоящим подтверждается, что',
            certRibbon: 'МАСТЕР ПУТИ',
            certScrollsTitle: 'СОБРАННЫЕ СВИТКИ ЗНАНИЙ',
            certCouncil: 'СОВЕТ СТАРЕЙШИН КЛАНОВ',
            certDate: 'ДАТА:',
            mainMenuBtn: 'В главное меню',
            printBtn: 'Распечатать',
            downloadBtn: 'Скачать',
            shareBtn: 'Поделиться',
            shareTitle: 'Мастер Пути — Ниндзя японских свечей',
            shareText: 'Я прошёл все 7 испытаний и стал Мастером Пути в интерактивной саге «Ниндзя японских свечей»! Проверь свои силы:',
            shareCopied: 'Текст и ссылка скопированы — можно вставить в чат или соцсети',
            shareDone: 'Сертификатом поделились',
            downloadToast: 'Сертификат скачивается…'
        },
        en: {
            title: 'Master of the Path — Ninja of Japanese Candlesticks',
            subtitle: 'All seven trials are complete: trend and structure, range traps, continuation, reversals, trap detection, capital protection and full mastery. All seven Scrolls of Knowledge are collected.',
            scrollsAlt: 'Scroll',
            certLabel: 'This hereby certifies that',
            certRibbon: 'MASTER OF THE PATH',
            certScrollsTitle: 'SCROLLS OF KNOWLEDGE COLLECTED',
            certCouncil: 'COUNCIL OF CLAN MASTERS',
            certDate: 'DATE:',
            mainMenuBtn: 'Main Menu',
            printBtn: 'Print',
            downloadBtn: 'Download',
            shareBtn: 'Share',
            shareTitle: 'Master of the Path — Ninja of Japanese Candlesticks',
            shareText: 'I completed all 7 trials and became a Master of the Path in Ninja of Japanese Candlesticks! Try it out:',
            shareCopied: 'Text and link copied to clipboard',
            shareDone: 'Shared successfully',
            downloadToast: 'Downloading certificate…'
        }
    };

    function showShareToast(msg) {
        var toast = document.getElementById('cert-share-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'cert-share-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.classList.add('visible');
        clearTimeout(showShareToast._timer);
        showShareToast._timer = setTimeout(function () {
            toast.classList.remove('visible');
        }, 2800);
    }

    function copyShareFallback(shareText, shareUrl, copiedMsg) {
        var payload = shareText + ' ' + shareUrl;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText(payload).then(function () {
                showShareToast(copiedMsg);
            }).catch(function () {
                fallbackExecCopy(payload, copiedMsg);
            });
        } else {
            fallbackExecCopy(payload, copiedMsg);
        }
    }

    function fallbackExecCopy(payload, copiedMsg) {
        var ta = document.createElement('textarea');
        ta.value = payload;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showShareToast(copiedMsg);
        } catch (_) {
            showShareToast(payload);
        }
        document.body.removeChild(ta);
    }

    /* ---------- СКАЧИВАНИЕ СЕРТИФИКАТА ---------- */

    function detectImageExtension(src) {
        if (!src || typeof src !== 'string') return 'jpg';
        var clean = src.split('?')[0].split('#')[0].toLowerCase();
        if (clean.endsWith('.png')) return 'png';
        if (clean.endsWith('.webp')) return 'webp';
        return 'jpg';
    }
    function cleanupLinkLater(link) {
        setTimeout(function () {
            if (link && link.parentNode) {
                link.parentNode.removeChild(link);
            }
        }, 1200);
    }

    window.downloadCertificate = function () {
        var lang = certLang();
        var m = T[lang] || T.ru;
        var certImg = document.getElementById('certificate-img');
        if (!certImg || !certImg.getAttribute('src')) {
            alert('Сертификат не найден.');
            return;
        }
        var imgSrc = certImg.src;

        var link = document.createElement('a');
        link.href = imgSrc;
        link.download = 'Certificate_' + lang + '.' + detectImageExtension(imgSrc);
        link.rel = 'noopener';
        document.body.appendChild(link);

        if (fetch && imgSrc.indexOf('data:') !== 0 && window.location.protocol !== 'file:') {
            fetch(imgSrc)
                .then(function (resp) {
                    if (!resp.ok) throw new Error('fetch failed');
                    return resp.blob();
                })
                .then(function (blob) {
                    var url = URL.createObjectURL(blob);
                    link.href = url;
                    link.click();
                    setTimeout(function () {
                        URL.revokeObjectURL(url);
                        if (link.parentNode) link.parentNode.removeChild(link);
                    }, 1000);
                    showShareToast(m.downloadToast);
                })
                .catch(function () {
                    link.click();
                    if (link.parentNode) link.parentNode.removeChild(link);
                    showShareToast(m.downloadToast);
                });
        } else {
            link.click();
            if (link.parentNode) link.parentNode.removeChild(link);
            showShareToast(m.downloadToast);
        }
    };

    /* ---------- ПОДЕЛИТЬСЯ СЕРТИФИКАТОМ ---------- */
    window.shareCertificate = function () {
        var lang = certLang();
        var m = T[lang] || T.ru;
        var shareUrl = window.location.origin && window.location.origin !== 'null'
            ? (window.location.origin + window.location.pathname)
            : window.location.href;

        var certImg = document.getElementById('certificate-img');
        var imgSrc = certImg ? certImg.getAttribute('src') : null;

        if (navigator.share && imgSrc) {
            var fetchPromise = (window.location.protocol !== 'file:' && imgSrc.indexOf('data:') !== 0)
                ? fetch(imgSrc).then(function (r) { return r.blob(); })
                : Promise.reject(new Error('no-fetch'));

            fetchPromise
                .then(function (blob) {
                    var ext = imgSrc.toLowerCase().endsWith('.png') ? 'png' : 'jpg';
                    var mime = ext === 'png' ? 'image/png' : 'image/jpeg';
                    var file = new File([blob], 'certificate-' + lang + '.' + ext, { type: mime });
                    var fileShareData = {
                        title: m.shareTitle,
                        text: m.shareText,
                        url: shareUrl,
                        files: [file]
                    };
                    if (navigator.canShare && navigator.canShare(fileShareData)) {
                        return navigator.share(fileShareData).then(function () {
                            showShareToast(m.shareDone);
                        });
                    }
                    return navigator.share({
                        title: m.shareTitle,
                        text: m.shareText,
                        url: shareUrl
                    }).then(function () {
                        showShareToast(m.shareDone);
                    });
                })
                .catch(function (err) {
                    if (err && err.name === 'AbortError') return;
                    navigator.share({
                        title: m.shareTitle,
                        text: m.shareText,
                        url: shareUrl
                    }).then(function () {
                        showShareToast(m.shareDone);
                    }).catch(function (err2) {
                        if (err2 && err2.name !== 'AbortError') {
                            copyShareFallback(m.shareText, shareUrl, m.shareCopied);
                        }
                    });
                });
            return;
        }

        copyShareFallback(m.shareText, shareUrl, m.shareCopied);
    };

    /* ---------- СИНХРОНИЗАЦИЯ ЯЗЫКА И КНОПОК ---------- */
    function syncCertificateLanguage() {
        var screen = document.getElementById('screen-certificate');
        if (!screen) return;
        var lang = certLang();
        var m = T[lang] || T.ru;
        var actions = screen.querySelector('.cert-actions');
        if (!actions) return;

        // Главное меню
        var menuBtn = document.getElementById('btn-cert-main-menu');
        if (!menuBtn) {
            menuBtn = actions.querySelector('button');
            if (menuBtn) menuBtn.id = 'btn-cert-main-menu';
        }
        // Печать
        var printBtn = document.getElementById('btn-cert-print');
        if (!printBtn) {
            var candidates = actions.querySelectorAll('button');
            if (candidates[1]) printBtn = candidates[1];
        }
        // Поделиться (создаем только если нет)
        var shareBtn = document.getElementById('btn-share-certificate');
        if (!shareBtn) {
            shareBtn = document.createElement('button');
            shareBtn.type = 'button';
            shareBtn.id = 'btn-share-certificate';
            shareBtn.className = 'btn-start';
            shareBtn.style.borderColor = '#FFD700';
            shareBtn.onclick = window.shareCertificate;
            actions.appendChild(shareBtn);
        }
        // Скачать (ищем по ID, который мы прописали в HTML)
        var downloadBtn = document.getElementById('btn-download-certificate');
        if (!downloadBtn) {
            downloadBtn = document.createElement('button');
            downloadBtn.type = 'button';
            downloadBtn.id = 'btn-download-certificate';
            downloadBtn.className = 'btn-start';
            downloadBtn.style.borderColor = '#4CAF50';
            downloadBtn.onclick = window.downloadCertificate;
            actions.appendChild(downloadBtn);
        } else {
            // Если кнопка есть в HTML, на всякий случай вешаем обработчик
            downloadBtn.onclick = window.downloadCertificate;
        }

        if (menuBtn) menuBtn.textContent = m.mainMenuBtn;
        if (printBtn) printBtn.textContent = m.printBtn;
        if (shareBtn) shareBtn.textContent = m.shareBtn;
        if (downloadBtn) downloadBtn.textContent = m.downloadBtn;

        var certImg = document.getElementById('certificate-img');
        if (certImg) {
            var nextSrc = lang === 'en' ? 'img/certificate-bg-en.jpg' : 'img/certificate-bg-ru.jpg';
            if (certImg.getAttribute('src') !== nextSrc) {
                certImg.src = nextSrc;
            }
        }
    }

    window.syncCertificateLanguage = syncCertificateLanguage;

    /* ---------- ПОКАЗ ЭКРАНА СЕРТИФИКАТА ---------- */
    window.showCertificate = function () {
        var screen = document.getElementById('screen-certificate');
        var d = document;

        if (!screen) {
            localStorage.setItem('show_cert_pending', 'true');
            window.location.href = 'index.html';
            return;
        }

        var scrollModal = d.getElementById('scroll-modal');
        if (scrollModal) scrollModal.classList.remove('active');

        d.querySelectorAll('.screen').forEach(function (s) { s.classList.remove('active'); });
        screen.classList.add('active');
        document.body.className = '';
        document.body.classList.add('bg-main');

        syncCertificateLanguage();
        window.scrollTo(0, 0);
    };

    /* ---------- СИНХРОНИЗАЦИЯ ПРИ СМЕНЕ ЯЗЫКА / ХРАНИЛИЩА ---------- */
    document.addEventListener('click', function (e) {
        var target = e && e.target;
        if (!target) return;
        if (target.id === 'btn-ru' || target.id === 'btn-en' || (target.closest && target.closest('#lang-switch-container'))) {
            setTimeout(syncCertificateLanguage, 0);
        }
    });

    window.addEventListener('storage', function (e) {
        if (!e || e.key === 'gameLang') {
            syncCertificateLanguage();
        }
    });

    document.addEventListener('DOMContentLoaded', function () {
        syncCertificateLanguage();
        if (localStorage.getItem('show_cert_pending') === 'true') {
            localStorage.removeItem('show_cert_pending');
            setTimeout(window.showCertificate, 300);
        }
    });
})();