(function() {
    'use strict';

    function wireProWarningToggle() {
        var modelSelect = document.getElementById('geminiModel');
        var warningDiv = document.getElementById('proRateLimitWarning');
        if (!modelSelect || !warningDiv) return;

        function updateWarning() {
            var value = String(modelSelect.value || '').toLowerCase();
            var isPaidOrRateLimited = value.includes('pro') || value.includes('gemini-4-neon') || value.includes('gemini-4-carbon');
            warningDiv.style.display = isPaidOrRateLimited ? 'block' : 'none';
        }

        modelSelect.addEventListener('change', updateWarning);
        updateWarning();
    }

    function initWidgets() {
        wireProWarningToggle();
    }

    (window.partialsReady || Promise.resolve()).then(initWidgets).catch(function(err) {
        console.error(err);
    });
})();
