app.popup = {
    name: 'popup',
    description: 'popup',
    init() {
        Fancybox.bind('[data-fancybox]', {
            autoFocus: false,
            dragToClose: false,
            closeButton: false,
            showClass: 'fancybox-fadeIn',
            Toolbar: {
                display: {
                    left: [],
                    middle: [],
                    right: [
                        'iterateZoom',
                        'close',
                    ],
                },
            },
            Thumbs: {
                showOnStart: false,
            },
        });
    },
};
