import Swiper from "swiper";
import { Autoplay, EffectFade, Navigation, Pagination, A11y } from "swiper/modules";

const swiperEl = document.querySelector<HTMLElement>(".js-swiper");

if (swiperEl) {
    new Swiper(swiperEl, {
        modules: [Autoplay, EffectFade, Navigation, Pagination, A11y],
        speed: 800,
        loop: true,
        grabCursor: true,
        lazyPreloadPrevNext: 1,

        autoplay: {
            delay: 3000,
        },

        effect: "fade",
        fadeEffect: {
            crossFade: true,
        },

        pagination: {
            el: ".js-swiper-pagination",
            clickable: true,
        },

        navigation: {
            nextEl: ".js-swiper-button-next",
            prevEl: ".js-swiper-button-prev",
        },

        a11y: {
            containerMessage: "首頁輪播圖",
            prevSlideMessage: "上一張",
            nextSlideMessage: "下一張",
            paginationBulletMessage: "前往第 {{index}} 張",
            slideLabelMessage: "第 {{index}} 張，共 {{slidesLength}} 張",
        },
    });
}
