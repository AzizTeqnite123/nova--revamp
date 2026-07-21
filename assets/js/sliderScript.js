document.addEventListener("DOMContentLoaded", function () {
    const MultipleSlider = () => {
        const MultipleSliders = document.querySelectorAll(".revSlider");

        MultipleSliders.forEach((slider) => {
            const prevArrow = slider.parentElement.querySelector(".swiper-button-prev");
            const nextArrow = slider.parentElement.querySelector(".swiper-button-next");
            const paginationEl = slider.parentElement.querySelector(".swiper-pagination");

            new Swiper(slider, {
                direction: "horizontal",
                speed: 1000,

                // ✅ FIXED
                centeredSlides: true,

                // ✅ Slide effect
                effect: "slide",

                // ✅ Autoplay added
                autoplay: {
                    delay: 250000,
                    disableOnInteraction: false,
                },

                navigation: {
                    nextEl: nextArrow,
                    prevEl: prevArrow,
                },

                pagination: {
                    el: paginationEl,
                    clickable: true,
                },

                breakpoints: {
                    150: {
                        slidesPerView: 1,
                        spaceBetween: 10
                    },
                },
            });
        });
    };

    MultipleSlider();
});