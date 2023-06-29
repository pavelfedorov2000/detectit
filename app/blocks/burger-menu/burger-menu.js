app.burger = {
    name: 'burger',
    description: 'burger-btn and burger-menu logic',
    init() {
        const body = document.querySelector('body');
        const burgerBtn = document.querySelector('.burger-btn');
        const menu = document.querySelector(`#${burgerBtn.getAttribute('aria-controls')}`);

        if (!burgerBtn || !menu) return;

        burgerBtn.addEventListener('click', () => {
            if (burgerBtn.getAttribute('aria-expanded') === 'false') {
                body.classList.add('_lock');
                burgerBtn.setAttribute('aria-expanded', true);
                burgerBtn.setAttribute('aria-label', 'Закрыть меню');
                menu.classList.add('active');
            } else {
                body.classList.remove('_lock');
                burgerBtn.setAttribute('aria-expanded', false);
                burgerBtn.setAttribute('aria-label', 'Открыть меню');
                menu.classList.remove('active');
            }
        });
    },
};
