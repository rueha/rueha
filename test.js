(function () {
    'use strict';

    if (window.my_ins_plugin_ready) return;
    window.my_ins_plugin_ready = true;

    function loadPlayerScript(callback) {
        var scriptId = 'rendex-player-sdk';
        if (document.getElementById(scriptId)) {
            if (callback) callback();
            return;
        }

        var script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://graphicslab.io/sdk/v2/rendex-sdk.min.js';
        script.async = true;

        script.onload = function () {
            if (callback) callback();
        };

        script.onerror = function () {
            var altScript = document.createElement('script');
            altScript.id = scriptId + '-alt';
            altScript.src = 'https://alt.graphicslab.io/sdk/v2/rendex-sdk.min.js';
            altScript.async = true;
            altScript.onload = function () {
                if (callback) callback();
            };
            document.head.appendChild(altScript);
        };

        document.head.appendChild(script);
    }

    function startPlugin() {
        loadPlayerScript();

        Lampa.Listener.follow('full', function (e) {
            if (e.type === 'complite') {
                var render = e.object.activity.render();

                if (render.find('.button--my-player').length) return;

                var button = $(
                    '<div class="full-start__button selector button--my-player" style="background: linear-gradient(135deg, #2dd4bf, #14b8a6); color: #fff; border-radius: 8px;">' +
                    '<span>Vibix</span>' +
                    '</div>'
                );

                button.on('hover:enter', function () {
                    openTestPlayer();
                });

                render.find('.full-start-new__buttons').prepend(button);
            }
        });
    }

    function openTestPlayer() {
        var overlay = $(
            '<div id="my-ins-overlay" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: #000; z-index: 99999;">' +
            '<div class="player" data-player-pane="external" style="width: 100%; height: 100%;">' +
            '<ins ' +
            'data-publisher-id="667641489" ' +
            'data-type="series" ' +
            'data-id="10224" ' +
            'data-design="4" ' +
            'data-width="100%" ' +
            'data-height="100%" ' +
            'style="display: block; width: 100%; height: 100%;">' +
            '</ins>' +
            '</div>' +
            '</div>'
        );

        $('body').append(overlay);

        loadPlayerScript(function () {
            if (window.RendexSDK) {
                if (typeof window.RendexSDK.process === 'function') window.RendexSDK.process();
                if (typeof window.RendexSDK.refresh === 'function') window.RendexSDK.refresh();
            }
        });

        Lampa.Controller.add('my_ins_controller', {
            toggle: function () {
                Lampa.Controller.collectionSet(overlay);
            },
            back: function () {
                overlay.remove();
                Lampa.Controller.toggle('full_start');
            }
        });

        Lampa.Controller.toggle('my_ins_controller');
    }

    if (window.appready) startPlugin();
    else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
