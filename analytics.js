(function () {
    'use strict';

    const measurementMeta = document.querySelector('meta[name="ga4-measurement-id"]');
    const measurementId = measurementMeta ? measurementMeta.content.trim() : '';

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

    function hasMeasurementId(id) {
        return /^G-[A-Z0-9]+$/i.test(id);
    }

    function track(eventName, parameters) {
        if (!hasMeasurementId(measurementId) || typeof window.gtag !== 'function') return;
        window.gtag('event', eventName, parameters || {});
    }

    if (hasMeasurementId(measurementId)) {
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
        document.head.appendChild(script);

        window.gtag('js', new Date());
        window.gtag('config', measurementId, {
            page_path: window.location.pathname,
            page_title: document.title
        });

        document.addEventListener('click', function (event) {
            const target = event.target.closest('[data-analytics]');
            if (!target) return;
            track(target.dataset.analytics, {
                link_text: (target.textContent || '').trim().slice(0, 80),
                link_url: target.href || target.dataset.analyticsUrl || window.location.href,
                page_path: window.location.pathname
            });
        });

        document.addEventListener('submit', function (event) {
            const form = event.target;
            if (!(form instanceof HTMLFormElement)) return;
            if (form.id === 'contact-form' || form.dataset.analyticsLead === 'true') {
                track('form_submit', {
                    form_id: form.id || form.name || 'unknown',
                    page_path: window.location.pathname
                });
            }
        });
    }

    window.analyticsTrack = track;
})();
