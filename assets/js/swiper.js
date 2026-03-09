const swiper = new Swiper('.swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 6,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 6,
            spaceBetween: 30,
        },
    },

    navigation: {
        nextEl: '.btns__next',
        prevEl: '.btns__prev',
    },
});
const swiper2 = new Swiper('.swiper2', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,


    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
    },

    navigation: {
        nextEl: '.btns__next2',
        prevEl: '.btns__prev2',
    },
});
const swiper3 = new Swiper('.swiper3', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,


    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        767: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        991: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
        1200: {
            slidesPerView: 1,
            spaceBetween: 30,
        },
    },

    navigation: {
        nextEl: '.btns__next3',
        prevEl: '.btns__prev3',
    },
});
