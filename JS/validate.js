document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('membershipForm');
    const formError = document.getElementById('formError');
  
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        formError.textContent = '';
        formError.style.display = 'none';

        // Get values
        const fullName = form.fullName.value.trim();
        const email = form.email.value.trim();
        const password = form.password.value;
        const gender = form.gender.value;
        const packageSelect = form.packageSelect.value;
        const paymentMethod = form.paymentMethod.value;

        // Validate Full Name
        if (fullName === '') {
            showError('Full Name is required.');
            isValid = false;
        }

        // Validate Email
        if (email === '') {
            showError('Email is required.');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('Please enter a valid email address.');
            isValid = false;
        }

        // Validate Password
        if (password === '') {
            showError('Password is required.');
            isValid = false;
        } else if (password.length < 6) {
            showError('Password must be at least 6 characters.');
            isValid = false;
        }

        // Validate Gender
        if (gender === '' || gender === null) {
            showError('Please select your gender.');
            isValid = false;
        }

        // Validate Package
        if (packageSelect === '' || packageSelect === null) {
            showError('Please select a membership package.');
            isValid = false;
        }

        // Validate Payment Method
        if (paymentMethod === '' || paymentMethod === null) {
            showError('Please select a payment method.');
            isValid = false;
        }


        if (isValid) {
            formError.style.display = 'none';
            alert('Form submitted successfully!');
        }

        function showError(message) {
            formError.textContent = message;
            formError.style.display = 'block';
            formError.style.color = 'red';
            formError.style.marginBottom = '15px';
            formError.style.textAlign = 'center';
        }

        function isValidEmail(email) {
            const atPos = email.indexOf('@');
            const dotPos = email.lastIndexOf('.');
            return atPos > 0 && dotPos > atPos + 1 && dotPos < email.length - 1;
        }
    });
});