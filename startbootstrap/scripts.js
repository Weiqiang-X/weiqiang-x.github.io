/*!
* Start Bootstrap - Scrolling Nav v5.0.6 (https://startbootstrap.com/template/scrolling-nav)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-scrolling-nav/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // A fast tap can land before Bootstrap has finished opening the menu.
    const toggle = mainNav.querySelector('.navbar-toggler');
    const menu = mainNav.querySelector('#navbarResponsive');
    function closeMenu() {
        if (toggle.getAttribute('aria-expanded') !== 'true') return;
        const hide = () => bootstrap.Collapse.getOrCreateInstance(menu, {toggle:false}).hide();
        if (menu.classList.contains('collapsing')) {
            menu.addEventListener('shown.bs.collapse', hide, {once:true});
        } else hide();
    }
    document.addEventListener('click', e => {
        if (!mainNav.contains(e.target) || e.target.closest('a')) closeMenu();
    });
    mainNav.addEventListener('keydown', e => {
        if (e.key === 'Escape') { closeMenu(); toggle.focus(); }
    });
});

