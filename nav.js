(function () {
    'use strict';

    function initMobileNav() {
        const navbar = document.querySelector('.main-navbar');
        const container = navbar && navbar.querySelector('.nav-container');
        const navLinks = navbar && navbar.querySelector('.nav-links');
        if (!navbar || !container || !navLinks) return;

        // Avoid duplicate initialization
        if (container.querySelector('.nav-toggle')) return;

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'nav-toggle';
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-controls', 'mobile-drawer');
        toggleBtn.setAttribute('aria-label', 'Open navigation menu');
        toggleBtn.innerHTML = `
            <svg class="nav-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path class="icon-note" d="M5 3h14a2 2 0 0 1 2 2v10l-6 6H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path>
                <polyline class="icon-fold" points="15 21 15 15 21 15"></polyline>
                <line class="icon-line-1" x1="7.5" y1="8.5" x2="16.5" y2="8.5"></line>
                <line class="icon-line-2" x1="7.5" y1="12.5" x2="13.5" y2="12.5"></line>
            </svg>
            <span class="nav-toggle-label">Menu</span>
        `;

        container.appendChild(toggleBtn);

        // Build full-height mobile drawer from existing nav links
        const drawer = document.createElement('div');
        drawer.id = 'mobile-drawer';
        drawer.className = 'mobile-drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-modal', 'true');
        drawer.setAttribute('aria-label', 'Site navigation');
        drawer.setAttribute('aria-hidden', 'true');

        const logoClone = container.querySelector('.nav-logo')?.cloneNode(true);
        if (logoClone) {
            logoClone.classList.add('drawer-logo');
        }

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'drawer-close-btn';
        closeBtn.setAttribute('aria-label', 'Close navigation menu');
        closeBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span>Close</span>
        `;

        const drawerHeader = document.createElement('div');
        drawerHeader.className = 'drawer-header';
        if (logoClone) drawerHeader.appendChild(logoClone);
        drawerHeader.appendChild(closeBtn);

        const drawerNav = document.createElement('nav');
        drawerNav.className = 'drawer-links';
        drawerNav.setAttribute('aria-label', 'Mobile navigation');

        const links = Array.from(navLinks.querySelectorAll('a'));
        links.forEach((link, index) => {
            const clone = link.cloneNode(true);
            clone.style.setProperty('--i', index);
            if (clone.classList.contains('active') && !clone.hasAttribute('aria-current')) {
                clone.setAttribute('aria-current', 'page');
            }
            drawerNav.appendChild(clone);
        });

        const drawerFooter = document.createElement('div');
        drawerFooter.className = 'drawer-footer';
        drawerFooter.innerHTML = '<p>Private, browser-saved sticky notes. Tap any page to jump right in.</p>';

        const drawerInner = document.createElement('div');
        drawerInner.className = 'drawer-inner';
        drawerInner.appendChild(drawerHeader);
        drawerInner.appendChild(drawerNav);
        drawerInner.appendChild(drawerFooter);

        drawer.appendChild(drawerInner);
        document.body.appendChild(drawer);

        let closeTimer = null;

        function openDrawer() {
            clearTimeout(closeTimer);
            drawer.classList.add('is-open');
            drawer.setAttribute('aria-hidden', 'false');
            toggleBtn.setAttribute('aria-expanded', 'true');
            toggleBtn.setAttribute('aria-label', 'Close navigation menu');
            toggleBtn.classList.add('is-active');
            document.documentElement.classList.add('nav-drawer-open');
            const label = toggleBtn.querySelector('.nav-toggle-label');
            if (label) label.textContent = 'Close';
            requestAnimationFrame(() => closeBtn.focus({ preventScroll: true }));
        }

        function closeDrawer(restoreFocus) {
            if (!drawer.classList.contains('is-open')) return;
            drawer.classList.remove('is-open');
            drawer.setAttribute('aria-hidden', 'true');
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.setAttribute('aria-label', 'Open navigation menu');
            toggleBtn.classList.remove('is-active');
            document.documentElement.classList.remove('nav-drawer-open');
            const label = toggleBtn.querySelector('.nav-toggle-label');
            if (label) label.textContent = 'Menu';
            if (restoreFocus) {
                toggleBtn.focus({ preventScroll: true });
            }
        }

        toggleBtn.addEventListener('click', () => {
            if (drawer.classList.contains('is-open')) {
                closeDrawer(true);
            } else {
                openDrawer();
            }
        });

        closeBtn.addEventListener('click', () => closeDrawer(true));

        drawer.addEventListener('click', (e) => {
            if (e.target === drawer || e.target.closest('.drawer-links a')) {
                closeDrawer(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
                closeDrawer(true);
            }
        });

        const desktopMq = window.matchMedia('(min-width: 769px)');
        const handleMq = (e) => {
            if (e.matches) closeDrawer(false);
        };
        if (desktopMq.addEventListener) {
            desktopMq.addEventListener('change', handleMq);
        } else if (desktopMq.addListener) {
            desktopMq.addListener(handleMq);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileNav);
    } else {
        initMobileNav();
    }
})();
