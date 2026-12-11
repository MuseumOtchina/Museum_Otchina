// ==========================================================
// Музей «Отчина» — скрипты
// 1. Геолокация   2. Форма + LocalStorage   3. Видео   4. Слайдер (библиотека Swiper)
// Скрипт подключается на всех страницах в конце <body>,
// поэтому каждый блок сначала проверяет, есть ли нужный элемент.
// ==========================================================


// 1. Поиск местоположения (Geolocation API)
function findLocation() {
    const result = document.getElementById("location-result");

    if (!navigator.geolocation) {
        result.textContent = "Ваш браузер не поддерживает определение местоположения.";
        return;
    }

    result.textContent = "Определяем местоположение...";

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude.toFixed(5);
            const lon = position.coords.longitude.toFixed(5);

            // Ссылка на маршрут от пользователя до музея (Яндекс Карты)
            const route = "https://yandex.ru/maps/?rtext=" + lat + "," + lon +
                "~57.117,43.817&rtt=auto";

            result.innerHTML =
                "Ваши координаты: " + lat + ", " + lon +
                '<br><a href="' + route + '" target="_blank" rel="noopener">' +
                "Построить маршрут до музея</a>";
        },
        function (error) {
            if (error.code === error.PERMISSION_DENIED) {
                result.textContent = "Доступ к местоположению запрещён. Разрешите его в настройках браузера.";
            } else {
                result.textContent = "Не удалось определить местоположение. Попробуйте ещё раз.";
            }
        }
    );
}


// 2. Форма обратной связи + LocalStorage
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const formResult = document.getElementById("form-result");

    // При загрузке страницы показываем, что уже сохранено
    const saved = localStorage.getItem("museumForm");
    if (saved) {
        try {
            const data = JSON.parse(saved);
            formResult.textContent =
                "В браузере сохранено сообщение от: " + data.name + " (" + data.email + ").";
        } catch (e) {
            localStorage.removeItem("museumForm");
        }
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            message: document.getElementById("message").value.trim(),
            date: new Date().toLocaleString("ru-RU")
        };

        localStorage.setItem("museumForm", JSON.stringify(formData));

        formResult.textContent = "Спасибо, " + formData.name +
            "! Сообщение сохранено в этом браузере.";

        contactForm.reset();
    });
}


// 3. Работа с видео
const museumVideo = document.querySelector(".museum-video");

if (museumVideo) {
    museumVideo.addEventListener("play", function () {
        console.log("Видео запущено");
    });

    museumVideo.addEventListener("pause", function () {
        console.log("Видео приостановлено");
    });

    museumVideo.addEventListener("ended", function () {
        console.log("Видео закончилось");
    });
}


// 4. Слайдер выставок — библиотека Swiper
// Swiper написан на чистом JavaScript и не требует jQuery.
// Подключается в exhibits.html до этого файла; если библиотека
// не загрузилась (нет интернета), карточки просто идут друг под другом.
const exhibitSlider = document.querySelector(".exhibit-swiper");

if (exhibitSlider && typeof Swiper !== "undefined") {
    new Swiper(".exhibit-swiper", {
        slidesPerView: 1,        // на телефоне — одна карточка
        spaceBetween: 20,
        rewind: true,            // после последней карточки — снова первая

        navigation: {
            nextEl: ".exhibit-swiper .swiper-button-next",
            prevEl: ".exhibit-swiper .swiper-button-prev"
        },

        pagination: {
            el: ".exhibit-swiper .swiper-pagination",
            clickable: true
        },

        breakpoints: {
            700: { slidesPerView: 2 }   // на широких экранах — две карточки
        }
    });
}
