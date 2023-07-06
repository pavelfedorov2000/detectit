app.accordion = {
    name: 'accordion',
    description: 'your script description',
    init() {
        const accordionItemToggles = document.querySelectorAll(".accordion-item__toggle");

        if (!accordionItemToggles.length) return;

        accordionItemToggles.forEach((toggleBtn) => {
            toggleBtn.addEventListener('click', () => {
                const accordionItem = toggleBtn.closest('.accordion-item');
                const accordionItemContent = accordionItem.querySelector('.accordion-item__content');

                if (toggleBtn.getAttribute('aria-expanded') === 'false') {
                    toggleBtn.setAttribute('aria-expanded', true);
                    accordionItem.classList.add('active');
                    accordionItemContent.style.maxHeight = accordionItemContent.scrollHeight + "px";
                } else {
                    toggleBtn.setAttribute('aria-expanded', false);
                    accordionItem.classList.remove('active');
                    accordionItemContent.style.maxHeight = null;
                }
            });
        });
    },
};
