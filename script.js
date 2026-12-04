/**
 * Developer Portfolio Script
 * Developer: Engineer Imran Ullah
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Set Dynamic Copyright Year
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Collapse Mobile Navbar On Link Click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.getElementById('navbarNav');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // 3. Navbar Background Shadow on Scroll
    const navbar = id('mainNavbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });

});

/**
 * Handle Contact Form Demonstration Submission
 * @param {Event} event 
 */
function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const alertBox = document.getElementById('formAlert');

    if (name) {
        alertBox.className = 'alert alert-success bg-success-subtle text-success border border-success-subtle mt-3';
        alertBox.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i>Thank you, <strong>${name}</strong>! Your message preview has been submitted. (Note: Email dispatch requires backend server integration).`;
        alertBox.classList.remove('d-none');

        document.getElementById('contactForm').reset();

        setTimeout(() => {
            alertBox.classList.add('d-none');
        }, 6000);
    }
}

function id(elementId) {
    return document.getElementById(elementId);
}