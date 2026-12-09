document.addEventListener('DOMContentLoaded', () => {
    app.burger.init();
    app.popup.init();
    app.accordion.init();
    app.select.init();
    app.validation.init();

    const videos = document.querySelectorAll('.video');

    videos.forEach((video) => {
        video.addEventListener('click', () => {
            video.classList.add('loaded');
        });
    });

    // eslint-disable-next-line no-new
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

    const scrollToSection = () => {
        const scrollBtns = document.querySelectorAll('[data-section]');

        if (!scrollBtns) return;

        scrollBtns.forEach((link) => {
            link.addEventListener('click', () => {
                window.scrollTo({
                    top: document.querySelector(`#${link.getAttribute('data-section')}`).offsetTop,
                    behavior: 'smooth',
                });
            });
        });
    };

    scrollToSection();

    const locationConfirm = document.querySelector('#location-confirm');

    if (!locationConfirm) return;

    const locationConfirmYesBtn = locationConfirm.querySelectorAll('.btn')[0];
    const locationConfirmNoBtn = locationConfirm.querySelectorAll('.btn')[1];
    const locationLink = document.querySelector('.header__location-link');

    function showLocationConfirm() {
        setTimeout(() => {
            locationConfirm.classList.add('active');
        }, 3000);
    }

    showLocationConfirm();

    if (!locationConfirmYesBtn) return;

    locationConfirmYesBtn.addEventListener('click', () => {
        locationConfirm.classList.remove('active');
        // showLocationConfirm();
    });

    locationConfirmNoBtn.addEventListener('click', () => {
        locationConfirm.classList.remove('active');
    });

    locationLink.addEventListener('click', () => {
        locationConfirm.classList.remove('active');
    });
});
