function setupMobileMenu() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const nav = document.querySelector('.site-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
        nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
}

function setBookingDefaults() {
    const date = document.querySelector('[name="travelDate"]');
    if (date) date.min = new Date().toISOString().split('T')[0];
    const params = new URLSearchParams(window.location.search);
    const packageField = document.querySelector('[name="package"]');
    const vehicleField = document.querySelector('[name="vehicle"]');
    if (packageField && params.get('package')) packageField.value = params.get('package');
    if (vehicleField && params.get('vehicle')) vehicleField.value = params.get('vehicle');
}

function setupDemoForm() {
    const form = document.querySelector('[data-demo-form]');
    const status = document.querySelector('[data-form-status]');
    if (!form || !status) return;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        status.textContent = 'Thank you! Your request has been received. We will contact you shortly on WhatsApp or phone.';
        form.reset();
        setBookingDefaults();
    });
}

setupMobileMenu();
setBookingDefaults();
setupDemoForm();

if (document.title.startsWith('Tour Packages')) {
    document.body.classList.add('packages-page');
}
