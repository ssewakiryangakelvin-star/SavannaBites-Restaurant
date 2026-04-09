// Form validation for contact.html
function validateForm() {
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const date = document.getElementById('date')?.value;
    const people = document.getElementById('people')?.value;

    if (!name || !email || !date || !people) {
        alert("❌ All fields are required!");
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("❌ Please enter a valid email address!");
        return false;
    }

    return true;
}

// Run when page loads
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reservationForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            if (!validateForm()) {
                e.preventDefault();
            } else {
                e.preventDefault();
                alert("✅ Reservation submitted successfully!\n\nWe will contact you shortly to confirm.\nThank you for choosing Savannah Bites!");
                form.reset();
            }
        });
    }
});
