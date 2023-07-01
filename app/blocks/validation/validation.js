app.validation = {
    name: 'validation',
    description: 'your script description',
    init() {
        const forms = document.querySelectorAll('.js-form');

        let defaultConfig = {
            // class of the parent element where the error/success class is added
            classTo: 'field',
            errorClass: 'error',
            successClass: 'success',
            // class of the parent element where error text element is appended
            errorTextParent: 'field',
            // type of element to create for the error text
            errorTextTag: 'span',
            // class of the error text element
            errorTextClass: 'error-text'
        };

        if (!forms.length) return;

        // create the pristine instance
        forms.forEach((form) => {
            let pristine = form && new Pristine(form, defaultConfig);

            form.addEventListener('submit', function (e) {
                e.preventDefault();

                pristine.validate(); // returns true or false
            });
        });

        //const phoneInput = document.querySelector('input[type=tel]');

        /* pristine.addValidator(phoneInput, function (value) {
            if (value.replace(/\D+/g, '').length > 0) {
                return true;
            }
            return false;
        }, "Некорректный номер", 2, false); */

        // input mask
        /* const phoneInput = document.querySelector('#phone');
        const maskOptions = {
            mask: '+{7}(000)000-00-00',
            lazy: false
        }
    
        let mask;
    
        phoneInput.addEventListener('focus', function () {
            mask = new IMask(phoneInput, maskOptions);
        });
    
        phoneInput.addEventListener('blur', function () {
            if (this.value.match('_')) {
                mask.masked.reset();
            }
        }); */
    },
};