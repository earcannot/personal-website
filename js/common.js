
document.addEventListener('DOMContentLoaded', function () {
    setNavActive();
});

function setNavActive() {
    const currentUrl = window.location.href;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkUrl = link.getAttribute('href');

        if (currentUrl.includes(linkUrl)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

