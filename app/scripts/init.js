document.addEventListener('DOMContentLoaded', () => {
    app.burger.init();
    app.popup.init();
    app.accordion.init();
    app.select.init();
    app.validation.init();

    new Swiper('.about-slider', {
        loop: true,
        effect: 'fade',
        autoplay: {
            delay: 5000,
        },
        slidesPerView: 1,
        spaceBetween: 24,
        speed: 1000,
    });

    const scrollBtns = document.querySelectorAll('[data-section]');

    if (!scrollBtns) return;

    scrollBtns.forEach((link) => {
        link.addEventListener('click', () => {
            window.scrollTo({
                top: document.querySelector(`#${link.getAttribute('data-section')}`).offsetTop,
                behavior: "smooth"
            });
        });
    });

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