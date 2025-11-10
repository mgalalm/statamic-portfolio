// This is all you.
import AOS from "aos";
import "aos/dist/aos.css";
import Swiper from "swiper";
import "swiper/css";


document.addEventListener("DOMContentLoaded", () => {
    const sliderEl = document.querySelector(".partnerSlider");
    if (sliderEl) {
        new Swiper(sliderEl, {
            spaceBetween: 30,
            slidesPerView: 3,
            loop: true,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            // optional:
            pagination: { el: ".swiper-pagination", clickable: true },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
    }
});
AOS.init();

import "./plugins.js";
