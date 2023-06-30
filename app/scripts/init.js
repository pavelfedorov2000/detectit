document.addEventListener('DOMContentLoaded', () => {
    app.burger.init();
    app.popup.init();
    app.accordion.init();
    //app.select.init();

    new Swiper('.about-slider', {
        loop: true,
        effect: 'fade',
        autoplay: {
            delay: 5000,
        },
        slidesPerView: 1,
        spaceBetween: 24,
        speed: 1000,
        /* navigation: {
            prevEl: '.swiper-button-prev',
            nextEl: '.swiper-button-next',
        },
        pagination: {
            el: ".swiper-pagination",
            type: "progressbar",
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1025: {
                slidesPerView: 4,
            },
        }, */
    });

    /* const scrollBtns = document.querySelectorAll('[data-section]');

    if (!scrollBtns) return;

    scrollBtns.forEach((link) => {
        link.addEventListener('click', () => {
            window.scrollTo({
                top: document.querySelector(`#${link.getAttribute('data-section')}`).offsetTop,
                behavior: "smooth"
            });
        });
    }); */

    /* $('input[type="file"]').on('change', function () {
        const $input = $(this);
        const fileName = this.files[0].name;
        const $placeholder = $input.closest('label').find('.placeholder');
        $placeholder.text(fileName);
    }); */

    /* const fileInputs = document.querySelectorAll('input[type="file"]');

    if (!fileInputs.length) return;

    fileInputs.forEach((input) => {
        input.addEventListener('change', function () {
            const label = input.closest('label').querySelector('.btn__text');
            const fileName = this.files[0].name;
            label.textContent = fileName;
        });
    }); */

    /* const animatedItems = document.querySelectorAll('.animated');

    if (!animatedItems.length) return;

    const callback = (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target)
            } else {
                entry.target.classList.remove('in-view');
            }
        });
    }

    const options = {
        // root: по умолчанию window, но можно задать любой элемент-контейнер
        rootMargin: '0px 0px 75px 0px',
        threshold: 0,
    };

    const observer = new IntersectionObserver(callback, options);

    animatedItems.forEach((item) => observer.observe(item)); */
});