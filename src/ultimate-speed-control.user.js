// ==UserScript==
// @name            YouTube Ultimate Speed Control
// @namespace       youtube-ultimate-speed-control
// @description     Extended speed presets, keyboard shortcuts, trackpad controls, Space boost.
// @description:ru  Расширенные настройки скорости, горячие клавиши, управление трекпадом, ускорение пробелом.
// @author          Nix-Fractal
// @match           *://www.youtube.com/*
// @match           *://youtube.com/*
// @run-at          document-idle
// @license         MIT
// @version         1.0.0
// @homepageURL     https://github.com/Nix-Fractal/youtube-ultimate-speed-control
// @source          https://github.com/Nix-Fractal/youtube-ultimate-speed-control.git
// @supportURL      https://github.com/Nix-Fractal/youtube-ultimate-speed-control/issues
// @downloadURL     https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control.user.js
// @updateURL       https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control.user.js
// @icon            data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgEAYAAAAj6qa3AAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAAAAAAAAPlDu38AAAAJcEhZcwAAAYAAAAGAAB/kyyIAAAAHdElNRQfqCwcOGjV9DIgeAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTExLTA3VDE0OjI2OjUzKzAwOjAwQN0phgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMS0wN1QxNDoyNjo1MyswMDowMDGAkToAAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTEtMDdUMTQ6MjY6NTMrMDA6MDBmlbDlAAAKtElEQVRo3s2ZeXRURRbGf1Wv051OpztAIgmBEEIgCIwLuOHACSCKCwwgKmoUzYjHqDCOAzKggAuLwiiOIKC4DAERBhhRdk8iIgiCoCxRIqshRIIZCGbpTqeXVzV/dIeE4AwRRsz3T/XrPvf2d7+qe6vqPkE9FB9LadPcjeB1XpHvAI8yTr+Gxo6HkwDYcNjzCGBixg7DwALWDWhMDNE27CbAr4sIBAamPowigOFPx0oAf+lSTCw4vO1xh1jIFNGCVIT6TG2mABL7HIkoOY6ucSROB34kJTG+LQYSCx5MIAInEMCKmXQQK378Q3Iw0Jh9NaDRyd+GrG2lYTctLpoAIRwPDT4nALowA4FC5vSkCj9yWXNiceE/+hPlCBTgwoYPI7FpwZ4SD6YoLm9T2jyIoEJ0FK3RxGHXK4AyhOjf7wkUEl68DIGGyx/+lQP7/0EBIm8vYIVncijSC+m1ZiQdxD3kAFEUk4AQx3a1S0s4jBBOs4nujyaKEkr7jQQk8t0xIWXjm/+MewD5W8fZAF4CSkwgCMOeRdAM35oX2SFGai9CFBemtI+PBxQCmVSNDT/m6s2AQFzeJ+ykMjw6f+sIfyFqeWs0Ii8bjSKifzoaDUWpkqYEcAOSIJYhG+sFzmkH9aEJhDNdnda98aGWt0CgL89EYCEwZCmRROEHiQZs9oNEoPH39dRzcHZoAitWwKtX6OXAV6qLagWYFOtjEEqdX0BRYCECqNbr9Grgc3XU3A58r/LUFkAQcbrknT/UGZ9132o8lGLYt0rK0bhiHwyRSd5Qz/DsULapZioIlmbtOqRtBWvJ1ZOuOwLsVhn6ZsCtZ+rpdQI7F6r0v/RiECMtlZZksKjUEe0jQKbGeuJ2AfvUQjULENixn7cAtXEIBCL5m9AeF3ufRGLgs+YCoG0l53S1U92kuoAls3VZ8q3QRLyaMmsq2I1BkXcsANFJjpfTgSIdoX3/k3godb5U8UqAfdsABk+GWLVkyYre0DRr5ttvdgTjiqRurccDm9QBcxMgiCLqAteDtmkkBqZ1p0SiUaJN+KeEcxoLonAA23V71QSMZq16JP0VYqqm7H95LziWZb034g8gyiOHRq4HvlbpqhMgiCa6ngAmYBO9xI1gefzSnh1tIDPijl+yD6wruo9P7wxOMerZsStA3O5Y5rwCKNQndAEAFiznLUESGhNEWs3SCIbHhh9gZFiITSrfXA/iDsf66JvAeWzUmLHZ4IqYMG1iO5DXx+XG/QNYZ4427z2DeChFDBJIAO/GD3YtbQFm6+/HHKqzDu2bB+wfPBQcuzLVw7cDl4m/i2zAq5fqReEpEQ1mXYOaOAMXvo8Los6Y2eHGaqMAonpm/PSgHZp8/PK7M4vBEt2uOm02sNy81LQBJkX6KHCtPCKrIHDvd6v3fgcVb06rmDwH9KMVeRVXAP3lIrkForOz0kcch8gtNwVviQfWqw/VLEDjx3/+9H+Ng4yJWftgy+jd88Yu0PT51yfPbQ3WB7q91r0VsF2laifg1nP0DKC3vFk+BNU9c6/6OAHcQ+dmz/IBq9TtqiuIOa4411pwPTYmfsJoiFjZ6YPO04G1ZpZ5KyBw4GgcAhgYELor1H5p2dup8He7oWmP19rOyQY7gzx3vAqikxwnXwFOkcFgYK+eokeD5+rsy985BN7fr7Qun1LH+aG2N6d+A86ZY6c+6wV5fdwncfOAPPWIuhMQ2LD9tgLU4Mzc1FRRBXJPCxJTIMY7+cDL+eBYljV/RD8QnshJkccAv/5Cfw56peeJyh+hUr8ya2omBN7cXbbzi1p3tpSe/W9Ig+iY4fFPloD4zLbY5gYq9Et6YuMQoL4coe1L48ED4r5oe/RscHpHJY0dAK5T4z+eeCvICa7erv1Ae3GbvBfM94t6HjkOFXe/tOSFLqC2lKaeTK91G5WQsfSBtWAd2u3V7i2BlWZfM60xCnDhqEmtejVfm+E9LFi39jQU57+T/lKEU6CmWOn33V73cHA75hTNiANP03m3vLUO9CTvBO9u4CAd9GIwhib90KYNuJY9bX1uBchHYh+O21TrturHxf0W9Ab/e9tObZkBZBpPGwcahwA1RTBUC8IpoK44TnEBVDw3LW1SJ6i+a9UlH80DvVWZ6m1AiQpRDmJg1JxoE5yep/4yNgciHrny3a5dap37Cjb+89Od4K6aXf5aB9C9fEN9TQCXfFo+C3UL8MUWoGYbrFmyAAQ75yd/eyWUb3thw/gY8Od+6fhiG5Avpoj5gEFr2gDxYpvYA46dmQcefhvsJweUDR4F9Ad2gNnu+48Ot4PKjlOfmbgW1MCTD53MAvobc42tgMaHr+Fkfw0Bzgjct2jDxk92QcXzk8c/dxSCCw49eaApMNA4LCsBg8dFErDW/JM5CCJb3lLcLxWiV2QNGwHwhuwod4B+vOJ4xY1Q8ca0Y5OmQuBI/v17xwO3GW8Z6wHdwMtXPVx4EdRU4a7zPNvsb6ZA1cZFTed7oeyW0cOeSISg+1DkgeHAYGOf4QMMkkRrYLtKVlEQsaTjnZ2vBFfWGMf4LBBvuDq6vgJWqwzVHdyZc3NnxUF191zXx5VAHzlYjghfl63nT99Sb2y4hooqPEC67GT0Af2Bp497Gbhbzp45IxM8gXmr3joEequ30DsWuNV42dgPaIKnq3YAMCmhHOzpd3QeUghGTtvKdjG1f+PtsbL98vngcWQ737kW2Kkf1UuA1iJGtAxPQQPzvQ5q4oyQKCQyfL863WU9x4x7gGvFQVkG5qkfNhf9DcqjxnUY3Rk8d80dOmsV6Jjq96r7AFfJTTIf0LjPWCkgMQCf/kx/AsHZ+z79rgrUopMtTlwK/oFbJm36Fir19IlTB4H+0DOkcg+QLC4RKWEBg+dk+99wFIFE6/0SjUL6Q0cL4Ys5p2lXmSt3QTD7qKtwNZTpkQUjxoDX/Kj6gwdA56vJahSQJALCBmi8eH/WU6hzdJ0skRq83VaK5ROgVN5998AN8NPcJx55dB+Ye4q2H50CpMs0I73Odnoh0L4AggDV/stE8YmU5vGJ9m8IEIX50bbQQaNvTfv77C5rTUvMoxfpBUC+nqRHAl3kOrEDMGglksK2DekV1nSOvHqV/hDYoTur5kBLykQASJVXyV5n9CDPB7VxKDTk/JkqfPgHDRbFJ1NaxccC1UQQOSobCQRfefDcKoYJidNV/5f1An8rKAQ89SQurFimz5C4UTiBINVELu2DQiPyFtQzqzzLUW2zsjEHXstbAyJvKhIL9qX3U0kQA6Tcw9eMRtCMWCxFSWgE4pnckEFJfti8flu8sTbC6/NyohFQ8m8CGKhn9mLHSVXRNUKIyboHQqpYUhkJHA0VF9FV79Fb1izERKGHZYRfKDxWz3FjnfNaXhoFee8TQKCHjcOi38ayZiHlnCIA2q/vEevrvhw9kJIWn4oBBAhg4iSKiprUSFqFgUANeQMIYvRtAwhU8omQta3mHtYqPF6sl6M/hAafCvX7C7uGTgU5DhTVWJbeh5OWWIsSOEEp5YCLKEyMxPiCfSUVmGe1E4tPpDSJb4UQN4iHtAF6lV4ugmgcEN7Oqmlu/5wANipi/wgYBK1fAxoh2l9EAQRaHwytUP+VCMoJlC7GSiIubzeqOYEf5PtikWiJUDeoa/R3kHjNEVeJu/bo9B+5e0NH5Eg2fQAAAABJRU5ErkJggg==
// @grant           none
// ==/UserScript==

(function () {
    'use strict';

    const RATE_STEP = 0.05;
    const PRESETS = [0.25, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 5, 7.5, 10];
    const STORAGE_KEY = 'yt-ultimate-speed-control-rate';
    const STYLE_ID = 'yt-ultimate-speed-control-style';
    const PATCHED_ATTR = 'data-ultimate-speed-panel';
    const ULTIMATE_SPEED_EVENT_MARK = 'data-ultimate-speed-owner';

    const ADVANCED_PANEL_MIXIN = true;
    const SPEED_CONTROL_PANEL_Q = '.ytp-variable-speed-panel-content';

    const MULTIPLY_SPACE_BOOST_MIXIN = true;
    const CURRENT_SPEED_DISPLAY_Q = '#movie_player .ytp-speedmaster-label';
    const SPACE_BOOST_MULTIPLIER = 2;
    const SPACE_BOOST_DELAY_MS = 260;
    const SPACE_BOOST_KEEP_INTERVAL_MS = 40;

    const DISPLAY_CURRENT_SPEED = true;
    const DISPLAY_CURRENT_SPEED_PLACE_Q = '#movie_player .ytp-chrome-bottom .ytp-right-controls .ytp-right-controls-left';
    const DISPLAY_CURRENT_SPEED_BUTTON_CLASS = 'ultimate-speed-current-display';
    const DISPLAY_CURRENT_SPEED_TEXT_CLASS = 'ultimate-speed-current-display-text';
    const DISPLAY_CURRENT_SPEED_CLICK_DELAY_MS = 180;
    const SPEED_WHEEL_THRESHOLD_PX = 100;
    const SPEED_WHEEL_RESET_MS = 200;
    const PLAYBACK_RATE_DESCRIPTOR = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'playbackRate');

    const PANEL_EVENTS = [
        'click', 'change', 'input', 'keydown', 'blur',
        'mousedown', 'mouseup', 'pointerdown', 'pointerup',
        'touchstart', 'touchend'
    ];

    const PRESETS_BUTTONS = PRESETS;
    const PRESETS_MIN = Math.min(...PRESETS);
    const PRESETS_MAX = Math.max(...PRESETS);

    let currentRate = readSavedRate();
    let syncTimer = null;
    let mutationTimer = null;
    let currentSpeedDisplayClickTimer = null;
    let speedWheelDelta = 0;
    let speedWheelLastTime = null;
    let spaceBoost = {
        isSpaceDown: false,
        active: false,
        baseRate: null,
        startTimer: null,
        keepTimer: null
    };
    let suppressRateSaveUntil = 0;

    init();

    function init() {
        injectStyles();
        applyPlaybackRate(currentRate);
        observePage();
        bindNavigationEvents();
        window.addEventListener('keydown', handleSpeedShortcut, true);
        window.addEventListener('keydown', handleHelpShortcut, true);
        if (MULTIPLY_SPACE_BOOST_MIXIN) bindSpaceBoost();
        if (DISPLAY_CURRENT_SPEED) installCurrentSpeedDisplay();
        if (ADVANCED_PANEL_MIXIN) patchVisibleSpeedPanels();
        syncUi();
    }

    function bindNavigationEvents() {
        document.addEventListener('yt-navigate-finish', function () {
            setTimeout(function () {
                applyPlaybackRate(currentRate);
                if (DISPLAY_CURRENT_SPEED) installCurrentSpeedDisplay();
                if (ADVANCED_PANEL_MIXIN) patchVisibleSpeedPanels();
                syncUi();
            }, 250);
        });

        document.addEventListener('ratechange', function (event) {
            if (!event.target || event.target.tagName !== 'VIDEO') return;
            if (MULTIPLY_SPACE_BOOST_MIXIN && (spaceBoost.isSpaceDown || spaceBoost.active)) return;
            if (Date.now() < suppressRateSaveUntil) return;

            currentRate = clampPlaybackRate(getVideoPlaybackRate(event.target));
            saveRate(currentRate);
            scheduleSync();
        }, true);
    }

    function handleHelpShortcut(event) {
        if (event.ctrlKey || event.altKey || event.metaKey) return;
        if (event.key !== '?' && !(event.shiftKey && event.code === 'Slash')) return;

        const target = eventTargetElement(event);
        if (target && (target.isContentEditable || target.closest('input, textarea, select, [role="textbox"]'))) return;

        if (event.repeat) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
        }

        const dialog = Array.from(document.querySelectorAll('tp-yt-paper-dialog')).find(function (element) {
            return element.querySelector('ytd-hotkey-dialog-renderer')
                && (element.opened === true || (element.opened === undefined && isElementVisible(element)));
        });
        if (!dialog || typeof dialog.close !== 'function') return;

        event.preventDefault();
        event.stopImmediatePropagation();
        // Native close also removes the backdrop and restores focus/scrolling.
        dialog.close();
    }

    function handleSpeedShortcut(event) {
        if (!event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) return;

        const direction = event.code === 'Period' || event.key === '>' ? 1
            : event.code === 'Comma' || event.key === '<' ? -1 : 0;
        if (!direction || !document.querySelector('video')) return;

        const target = eventTargetElement(event);
        if (target && (target.isContentEditable || target.closest('input, textarea, select, [role="textbox"]'))) return;

        event.preventDefault();
        event.stopImmediatePropagation();
        resetSpaceBoost();
        const nextRate = presetStepRate(currentActualVideoRate(), direction);
        const player = document.querySelector('#movie_player');

        suppressRateSave();
        try {
            if (player && typeof player.handleGlobalKeyDown === 'function') {
                player.handleGlobalKeyDown(
                    direction > 0 ? 190 : 188, true, false, false, false,
                    direction > 0 ? '>' : '<', direction > 0 ? 'Period' : 'Comma',
                    event.repeat
                );
            }
        } catch (error) {
            console.warn('YouTube Ultimate Speed Control: native speed notification failed.', error);
        } finally {
            setRate(nextRate);
        }

        syncNativeSpeedBezel(player);
    }

    function syncNativeSpeedBezel(player) {
        const bezel = player ? player.querySelector('.ytp-bezel') : null;
        const text = bezel && bezel.parentElement
            ? bezel.parentElement.querySelector('.ytp-bezel-text') : null;

        // Only correct a speed notification actually produced by YouTube.
        if (!text || !/^\s*\d+(?:[.,]\d+)?x\s*$/.test(text.textContent)) return;

        const rateText = formatCompactRate(currentActualVideoRate());
        setText(text, rateText + 'x');
        const label = bezel.getAttribute('aria-label');
        if (label) {
            setAttr(bezel, 'aria-label', label.replace(/\d+(?:[.,]\d+)?\s*$/, rateText));
        }
    }

    function bindSpaceBoost() {
        window.addEventListener('keydown', handleSpaceBoostKeyDown, true);
        window.addEventListener('keyup', handleSpaceBoostKeyUp, true);
        window.addEventListener('blur', resetSpaceBoost, true);
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) resetSpaceBoost();
        }, true);
    }

    function handleSpaceBoostKeyDown(event) {
        if (!isSpaceKey(event) || shouldIgnoreSpaceBoostEvent(event)) return;

        if (!spaceBoost.isSpaceDown) {
            spaceBoost.isSpaceDown = true;
            spaceBoost.baseRate = numericPlaybackRate(currentRate, currentActualVideoRate());
            clearSpaceBoostTimer(spaceBoost.startTimer);
            spaceBoost.startTimer = setTimeout(startSpaceBoost, SPACE_BOOST_DELAY_MS);
        }

        if (event.repeat) {
            startSpaceBoost();
        }
    }

    function handleSpaceBoostKeyUp(event) {
        if (!isSpaceKey(event)) return;
        resetSpaceBoost();
    }

    function resetSpaceBoost() {
        const shouldRestore = spaceBoost.active && spaceBoost.baseRate !== null;
        const restoreRate = numericPlaybackRate(spaceBoost.baseRate, currentRate);

        clearSpaceBoostTimers();
        spaceBoost.isSpaceDown = false;
        spaceBoost.active = false;
        spaceBoost.baseRate = null;

        if (!shouldRestore) return;

        suppressRateSave();
        applyPlaybackRate(restoreRate);
        syncUi();
    }

    function suppressRateSave() {
        suppressRateSaveUntil = Date.now() + 300;
    }

    function clearSpaceBoostTimers() {
        clearSpaceBoostTimer(spaceBoost.startTimer);
        clearSpaceBoostTimer(spaceBoost.keepTimer);
        spaceBoost.startTimer = null;
        spaceBoost.keepTimer = null;
    }

    function clearSpaceBoostTimer(timer) {
        if (timer === null) return;

        clearTimeout(timer);
        clearInterval(timer);
    }

    function startSpaceBoost() {
        if (!spaceBoost.isSpaceDown) return;

        if (spaceBoost.baseRate === null) {
            spaceBoost.baseRate = numericPlaybackRate(currentRate, currentActualVideoRate());
        }

        spaceBoost.active = true;
        clearSpaceBoostTimer(spaceBoost.startTimer);
        spaceBoost.startTimer = null;
        applyTemporarySpaceBoost();

        if (spaceBoost.keepTimer === null) {
            spaceBoost.keepTimer = setInterval(applyTemporarySpaceBoost, SPACE_BOOST_KEEP_INTERVAL_MS);
        }
    }

    function applyTemporarySpaceBoost() {
        if (!spaceBoost.active || spaceBoost.baseRate === null) return;

        const boostedRate = currentSpaceBoostRate();
        const videos = document.querySelectorAll('video');

        videos.forEach(function (video) {
            if (!isSameRate(getVideoPlaybackRate(video), boostedRate)) {
                suppressRateSave();
                setVideoPlaybackRate(video, boostedRate);
            }
        });

        patchSpaceBoostOverlayText();
        if (DISPLAY_CURRENT_SPEED) syncCurrentSpeedDisplay();
    }

    function patchSpaceBoostOverlayText() {
        if (spaceBoost.baseRate === null) return;

        const label = document.querySelector(CURRENT_SPEED_DISPLAY_Q);
        const rate = currentSpaceBoostRate();

        if (label) {
            label.innerText = formatCompactRate(rate) + 'x';
        }
    }

    function currentSpaceBoostRate() {
        return clampPlaybackRate(numericPlaybackRate(spaceBoost.baseRate, currentRate) * SPACE_BOOST_MULTIPLIER);
    }

    function numericPlaybackRate(rate, fallbackRate) {
        const parsedRate = Number.parseFloat(rate);

        if (Number.isFinite(parsedRate) && parsedRate > 0) {
            return parsedRate;
        }

        return Number.parseFloat(fallbackRate) || 1;
    }

    function clampPlaybackRate(rate) {
        const parsedRate = Number.parseFloat(rate);

        if (!Number.isFinite(parsedRate) || parsedRate <= 0) return 1;

        return Math.max(Math.min(16, parsedRate), 0.1);
    }

    function isSameRate(leftRate, rightRate) {
        return Math.abs(Number.parseFloat(leftRate) - Number.parseFloat(rightRate)) < 0.001;
    }

    function getVideoPlaybackRate(video) {
        if (!video) return currentRate;

        if (PLAYBACK_RATE_DESCRIPTOR && PLAYBACK_RATE_DESCRIPTOR.get) {
            return Number.parseFloat(PLAYBACK_RATE_DESCRIPTOR.get.call(video));
        }

        return Number.parseFloat(video.playbackRate);
    }

    function setVideoPlaybackRate(video, rate) {
        const normalizedRate = clampPlaybackRate(rate);

        if (!video || !Number.isFinite(normalizedRate) || normalizedRate <= 0) return;

        try {
            if (PLAYBACK_RATE_DESCRIPTOR && PLAYBACK_RATE_DESCRIPTOR.set) {
                PLAYBACK_RATE_DESCRIPTOR.set.call(video, normalizedRate);
                return;
            }

            video.playbackRate = normalizedRate;
        } catch (error) {
            try {
                video.playbackRate = normalizedRate;
            } catch (fallbackError) {
                // Some browsers reject very high playback rates.
            }
        }
    }

    function isSpaceKey(event) {
        return event.code === 'Space' || event.key === ' ' || event.key === 'Spacebar';
    }

    function shouldIgnoreSpaceBoostEvent(event) {
        if (event.ctrlKey || event.altKey || event.metaKey) return true;

        const target = eventTargetElement(event);

        if (!target) return false;
        if (target.isContentEditable) return true;
        if (target.closest(SPEED_CONTROL_PANEL_Q + '[' + PATCHED_ATTR + '="true"]')) return true;

        return target.matches('input, textarea, select, [contenteditable="true"]');
    }

    function installCurrentSpeedDisplay() {
        const place = document.querySelector(DISPLAY_CURRENT_SPEED_PLACE_Q);

        if (!place) return;

        let button = document.querySelector('.' + DISPLAY_CURRENT_SPEED_BUTTON_CLASS);

        if (!button) {
            button = document.createElement('button');
            button.className = 'ytp-button ytp-time-display notranslate ' + DISPLAY_CURRENT_SPEED_BUTTON_CLASS;
            button.type = 'button';
            button.style.textAlign = 'center';
            button.setAttribute(ULTIMATE_SPEED_EVENT_MARK, 'true');
            button.setAttribute('aria-label', 'Playback speed');
            appendTextElement(button, 'span', DISPLAY_CURRENT_SPEED_TEXT_CLASS, '1x');

            button.addEventListener('click', handleCurrentSpeedDisplayClick, true);
            button.addEventListener('dblclick', handleCurrentSpeedDisplayDoubleClick, true);
            button.addEventListener('wheel', handleCurrentSpeedDisplayWheel, { capture: true, passive: false });
            button.addEventListener('pointerleave', resetSpeedWheel);
        }

        if (place.firstElementChild !== button) {
            place.insertBefore(button, place.firstElementChild || null);
        }

        syncCurrentSpeedDisplay();
    }

    function syncCurrentSpeedDisplay() {
        const button = document.querySelector('.' + DISPLAY_CURRENT_SPEED_BUTTON_CLASS);
        const text = button ? button.querySelector('.' + DISPLAY_CURRENT_SPEED_TEXT_CLASS) : null;
        const rateText = formatCompactRate(currentActualVideoRate()) + 'x';

        if (!button || !text) return;

        setText(text, rateText);
        setAttr(button, 'aria-label', rateText);
    }

    function handleCurrentSpeedDisplayClick(event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        if (currentSpeedDisplayClickTimer !== null) {
            clearTimeout(currentSpeedDisplayClickTimer);
            currentSpeedDisplayClickTimer = null;
        }

        if (event.detail > 1) return;

        currentSpeedDisplayClickTimer = setTimeout(function () {
            currentSpeedDisplayClickTimer = null;
            openSpeedControlPanel();
        }, DISPLAY_CURRENT_SPEED_CLICK_DELAY_MS);
    }

    function handleCurrentSpeedDisplayDoubleClick(event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        if (currentSpeedDisplayClickTimer !== null) {
            clearTimeout(currentSpeedDisplayClickTimer);
            currentSpeedDisplayClickTimer = null;
        }

        setRate(1);
    }

    function handleCurrentSpeedDisplayWheel(event) {
        // Trackpad scrolling also emits wheel; pinch-to-zoom emits ctrl+wheel.
        if (event.ctrlKey || !Number.isFinite(event.deltaY) || event.deltaY === 0
            || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
            resetSpeedWheel();
            return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();

        const now = event.timeStamp;
        if (speedWheelLastTime === null || now - speedWheelLastTime > SPEED_WHEEL_RESET_MS
            || Math.sign(speedWheelDelta) !== Math.sign(event.deltaY)) {
            speedWheelDelta = 0;
        }
        speedWheelLastTime = now;

        speedWheelDelta += event.deltaMode === 0 ? event.deltaY
            : Math.sign(event.deltaY) * SPEED_WHEEL_THRESHOLD_PX;
        if (Math.abs(speedWheelDelta) < SPEED_WHEEL_THRESHOLD_PX) return;

        const direction = speedWheelDelta < 0 ? 1 : -1;
        speedWheelDelta = 0;
        resetSpaceBoost();
        setRate(presetStepRate(currentActualVideoRate(), direction));
    }

    function resetSpeedWheel() {
        speedWheelDelta = 0;
        speedWheelLastTime = null;
    }

    function presetStepRate(rate, direction) {
        const sortedPresets = PRESETS.slice().sort(function (leftRate, rightRate) {
            return leftRate - rightRate;
        });
        const current = numericPlaybackRate(rate, currentRate);

        if (direction > 0) {
            for (let index = 0; index < sortedPresets.length; index += 1) {
                if (sortedPresets[index] > current + 0.001) return sortedPresets[index];
            }

            return sortedPresets[sortedPresets.length - 1];
        }

        for (let index = sortedPresets.length - 1; index >= 0; index -= 1) {
            if (sortedPresets[index] < current - 0.001) return sortedPresets[index];
        }

        return sortedPresets[0];
    }

    function openSpeedControlPanel() {
        const currentPanel = document.querySelector(SPEED_CONTROL_PANEL_Q);
        const player = document.querySelector('#movie_player');
        const settingsButton = player ? player.querySelector('.ytp-settings-button') : null;

        if (currentPanel && isElementVisible(currentPanel)) {
            closeSpeedControlPanel(settingsButton);
            return;
        }

        if (!settingsButton) return;
        if (settingsButton.getAttribute('aria-expanded') !== 'true') settingsButton.click();
        [0, 80, 180].forEach(openSpeedMenuItemSoon);
    }

    function closeSpeedControlPanel(settingsButton) {
        if (settingsButton) {
            settingsButton.click();
            return;
        }

        document.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'Escape',
            code: 'Escape',
            bubbles: true,
            cancelable: true
        }));
    }

    function openSpeedMenuItemSoon(delay) {
        setTimeout(function () {
            if (clickSpeedMenuItem()) {
                setTimeout(function () {
                    patchVisibleSpeedPanels();
                    syncUi();
                }, 0);
            }
        }, delay);
    }

    function clickSpeedMenuItem() {
        const currentPanel = document.querySelector(SPEED_CONTROL_PANEL_Q);
        if (currentPanel && isElementVisible(currentPanel)) return true;

        const player = document.querySelector('#movie_player');
        const items = player ? player.querySelectorAll('.ytp-menuitem') : document.querySelectorAll('.ytp-menuitem');

        return Array.from(items).some(function (item) {
            if (isSpeedMenuItem(item)) {
                item.click();
                return true;
            }
            return false;
        });
    }

    function isSpeedMenuItem(item) {
        const label = item.querySelector('.ytp-menuitem-label');
        const labelText = label ? label.textContent.trim().toLowerCase() : '';

        return labelText.includes('playback speed') || labelText.includes('speed') || labelText.includes('скорость');
    }

    function isElementVisible(element) {
        return Boolean(element.offsetParent || element.getClientRects().length);
    }

    function observePage() {
        const observer = new MutationObserver(function () {
            scheduleMutationSync();
        });

        observer.observe(document.documentElement, {
            childList: true, subtree: true, characterData: true
        });
    }

    function scheduleMutationSync() {
        if (mutationTimer !== null) return;

        mutationTimer = setTimeout(function () {
            mutationTimer = null;
            if (DISPLAY_CURRENT_SPEED) installCurrentSpeedDisplay();
            if (ADVANCED_PANEL_MIXIN) patchVisibleSpeedPanels();
            syncUi();

            if (spaceBoost.baseRate === null) {
                applyPlaybackRate(currentRate);
            } else {
                patchSpaceBoostOverlayText();
            }
        }, 100);
    }

    function patchVisibleSpeedPanels() {
        if (!ADVANCED_PANEL_MIXIN) return;

        document.querySelectorAll(SPEED_CONTROL_PANEL_Q).forEach(patchSpeedPanel);
    }

    function patchSpeedPanel(panel) {
        if (!panel || panel.getAttribute(PATCHED_ATTR) === 'true') {
            return;
        }

        const ultimateSpeedPanel = buildSpeedPanel();
        panel.replaceWith(ultimateSpeedPanel);
        bindSpeedPanel(ultimateSpeedPanel);
        syncPanel(ultimateSpeedPanel);
    }

    function buildSpeedPanel() {
        const panel = document.createElement('div');
        panel.className = SPEED_CONTROL_PANEL_Q.replace(/^\./, '');
        panel.tabIndex = 0;
        panel.setAttribute(PATCHED_ATTR, 'true');

        const displayContainer = appendElement(panel, 'div', 'ytp-speed-display-container');
        const display = appendElement(displayContainer, 'div', 'ytp-variable-speed-panel-display');
        display.setAttribute('aria-live', 'polite');
        display.setAttribute(ULTIMATE_SPEED_EVENT_MARK, 'true');
        display.tabIndex = 0;
        display.setAttribute('role', 'button');
        display.setAttribute('aria-label', 'Edit playback speed');
        appendTextElement(display, 'span', 'ultimate-speed-display', '1.00x');
        const displayInput = appendElement(display, 'input', 'ultimate-speed-display-input');
        displayInput.type = 'text';
        displayInput.inputMode = 'decimal';
        displayInput.autocomplete = 'off';
        displayInput.spellcheck = false;
        displayInput.hidden = true;
        displayInput.setAttribute('aria-label', 'Playback speed');

        const sliderContainer = appendElement(panel, 'div', 'ytp-variable-speed-panel-slider-container');
        sliderContainer.appendChild(createPanelButton('ultimate-speed-minus', '--0.05', '-'));

        const sliderSection = appendElement(sliderContainer, 'div', 'ytp-input-slider-section');
        const indicator = appendElement(sliderSection, 'div', 'ytp-speedslider-indicator-container');
        const badge = appendElement(indicator, 'div', 'ytp-speedslider-badge');
        badge.setAttribute('aria-label', '');
        appendTextElement(indicator, 'p', 'ytp-speedslider-text ultimate-speed-slider-text', '1.00x');

        const slider = appendElement(
            sliderSection,
            'input',
            'ytp-input-slider ytp-speedslider ytp-varispeed-input-slider ultimate-speed-slider'
        );
        slider.setAttribute('role', 'slider');
        slider.tabIndex = 0;
        slider.type = 'range';
        slider.min = String(PRESETS_MIN);
        slider.max = String(PRESETS_MAX);
        slider.step = String(RATE_STEP);

        sliderContainer.appendChild(createPanelButton('ultimate-speed-plus', '++0.05', '+'));

        const presets = appendElement(panel, 'div', 'ytp-variable-speed-panel-chips ultimate-speed-presets');
        PRESETS_BUTTONS.forEach(function (rate, index) {
            const wrapper = document.createElement('div');
            wrapper.className = 'ytp-variable-speed-panel-preset-button-wrapper';
            wrapper.dataset.priority = String(index);
            wrapper.setAttribute('aria-hidden', 'false');

            const button = document.createElement('button');
            button.className = 'ytp-button ytp-variable-speed-panel-preset-button ytp-variable-speed-panel-button ultimate-speed-preset';
            button.type = 'button';
            button.dataset.rate = String(rate);
            button.setAttribute(ULTIMATE_SPEED_EVENT_MARK, 'true');
            appendTextElement(button, 'span', '', String(rate));

            wrapper.appendChild(button);

            presets.appendChild(wrapper);
        });

        panel.querySelectorAll('button, input').forEach(function (node) {
            node.setAttribute(ULTIMATE_SPEED_EVENT_MARK, 'true');
        });

        return panel;
    }

    function bindSpeedPanel(panel) {
        PANEL_EVENTS.forEach(function (eventName) {
            panel.addEventListener(eventName, function (event) {
                handlePanelEvent(panel, event, eventName);
            }, true);
        });
    }

    function handlePanelEvent(panel, event, eventName) {
        const target = eventTargetElement(event);
        if (!target || !target.closest('[' + ULTIMATE_SPEED_EVENT_MARK + '="true"]')) return;

        let shouldPreventDefault = false;
        const displayInput = target.closest('.ultimate-speed-display-input');
        const displayButton = target.closest('.ytp-variable-speed-panel-display');
        const action = buttonActionFromTarget(target);

        if (eventName === 'input' || eventName === 'change') {
            const slider = target.closest('.ultimate-speed-slider');
            if (slider) {
                setRate(slider.value);
                shouldPreventDefault = true;
            }
        }

        if (eventName === 'blur' && displayInput) {
            commitDisplayEdit(panel);
        }

        if (eventName === 'click') {
            if (action) {
                action();
                shouldPreventDefault = true;
            } else if (displayButton && !displayInput) {
                startDisplayEdit(panel);
                shouldPreventDefault = true;
            }
        }

        if (eventName === 'keydown') {
            if (displayInput) {
                if (event.key === 'Enter') {
                    commitDisplayEdit(panel);
                    shouldPreventDefault = true;
                } else if (event.key === 'Escape') {
                    cancelDisplayEdit(panel);
                    shouldPreventDefault = true;
                }
            } else if (isKeyboardButtonActivation(event)) {
                if (displayButton) {
                    startDisplayEdit(panel);
                    shouldPreventDefault = true;
                } else if (action) {
                    action();
                    shouldPreventDefault = true;
                }
            }
        }

        if (shouldPreventDefault) event.preventDefault();
        event.stopImmediatePropagation();
    }

    function buttonActionFromTarget(target) {
        const presetButton = target.closest('.ultimate-speed-preset');
        if (presetButton) return function () {
            setRate(presetButton.dataset.rate);
        };

        const minusButton = target.closest('.ultimate-speed-minus');
        if (minusButton) return function () {
            setRate(currentRate - RATE_STEP);
        };

        const plusButton = target.closest('.ultimate-speed-plus');
        if (plusButton) return function () {
            setRate(currentRate + RATE_STEP);
        };

        return null;
    }

    function isKeyboardButtonActivation(event) {
        return event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar';
    }

    function eventTargetElement(event) {
        return event.target instanceof Element ? event.target : event.target && event.target.parentElement ? event.target.parentElement : null;
    }

    function addListener(target, eventNames, handler, options) {
        eventNames.forEach(function (eventName) {
            target.addEventListener(eventName, handler, options);
        });
    }

    function queryAll(selector) {
        return Array.from(document.querySelectorAll(selector));
    }

    function setRate(rate) {
        currentRate = clampPlaybackRate(rate);
        saveRate(currentRate);
        applyPlaybackRate(currentRate);
        syncUi();
    }

    function applyPlaybackRate(rate) {
        const normalizedRate = clampPlaybackRate(rate);
        queryAll('video').forEach(function (video) {
            if (!isSameRate(getVideoPlaybackRate(video), normalizedRate)) {
                setVideoPlaybackRate(video, normalizedRate);
            }
        });

        return document.querySelectorAll('video').length > 0 ? normalizedRate : null;
    }

    function syncUi() {
        patchSettingsSpeedText();
        if (ADVANCED_PANEL_MIXIN) {
            queryAll(SPEED_CONTROL_PANEL_Q + '[' + PATCHED_ATTR + '="true"]').forEach(syncPanel);
        }
        if (DISPLAY_CURRENT_SPEED) {
            syncCurrentSpeedDisplay();
        }
    }

    function syncPanel(panel) {
        const rate = currentVideoRate();
        const text = formatRate(rate);
        const slider = panel.querySelector('.ultimate-speed-slider');
        const display = panel.querySelector('.ultimate-speed-display');
        const displayInput = panel.querySelector('.ultimate-speed-display-input');
        const sliderText = panel.querySelector('.ultimate-speed-slider-text');
        const isEditing = isDisplayEditing(panel);

        if (slider) {
            setValue(slider, String(rate));
            setAttr(slider, 'aria-valuenow', String(rate));
            setAttr(slider, 'aria-valuemin', String(PRESETS_MIN));
            setAttr(slider, 'aria-valuemax', String(PRESETS_MAX));
            setAttr(slider, 'aria-valuetext', text);
            setStyleProperty(slider, '--yt-slider-shape-gradient-percent', sliderPercent(rate) + '%');
        }

        if (display) {
            setText(display, text + 'x');
            display.hidden = isEditing;
        }

        if (displayInput && !isEditing) {
            setValue(displayInput, formatRateInput(rate));
            displayInput.hidden = true;
        }

        if (sliderText) {
            setText(sliderText, text + 'x');
        }

        panel.querySelectorAll('.ultimate-speed-preset').forEach(function (button) {
            const buttonRate = Number(button.dataset.rate);
            button.classList.toggle('ytp-button-active', Math.abs(buttonRate - rate) < 0.001);
            button.setAttribute('aria-pressed', String(Math.abs(buttonRate - rate) < 0.001));
        });
    }

    function startDisplayEdit(panel) {
        const input = panel.querySelector('.ultimate-speed-display-input');
        const display = panel.querySelector('.ultimate-speed-display');

        if (!input || !display) {
            return;
        }

        panel.setAttribute('data-ultimate-speed-editing', 'true');
        display.hidden = true;
        input.hidden = false;
        setValue(input, formatRateInput(currentVideoRate()));

        setTimeout(function () {
            input.focus({ preventScroll: true });
            input.select();
        }, 0);
    }

    function commitDisplayEdit(panel) {
        if (!isDisplayEditing(panel)) {
            return;
        }

        const input = panel.querySelector('.ultimate-speed-display-input');
        const parsedRate = input ? parseRateInput(input.value) : null;

        finishDisplayEdit(panel);

        if (parsedRate === null) {
            syncPanel(panel);
            return;
        }

        setRate(parsedRate);
    }

    function cancelDisplayEdit(panel) {
        if (!isDisplayEditing(panel)) {
            return;
        }

        finishDisplayEdit(panel);
        syncPanel(panel);
    }

    function finishDisplayEdit(panel) {
        const input = panel.querySelector('.ultimate-speed-display-input');
        const display = panel.querySelector('.ultimate-speed-display');

        panel.removeAttribute('data-ultimate-speed-editing');

        if (input) input.hidden = true;
        if (display) display.hidden = false;
    }

    function isDisplayEditing(panel) {
        return panel.getAttribute('data-ultimate-speed-editing') === 'true';
    }

    function patchSettingsSpeedText() {
        const rateText = formatRate(currentVideoRate()) + 'x';

        document.querySelectorAll('.ytp-menuitem').forEach(function (item) {
            const label = item.querySelector('.ytp-menuitem-label');
            const content = item.querySelector('.ytp-menuitem-content');

            if (!label || !content) return;

            const labelText = label.textContent.trim().toLowerCase();
            if (labelText.includes('playback speed') || labelText.includes('speed') || labelText.includes('скорость')) {
                setText(content, rateText);
            }
        });
    }

    function scheduleSync() {
        if (syncTimer !== null) {
            clearTimeout(syncTimer);
        }

        syncTimer = setTimeout(function () {
            syncTimer = null;
            syncUi();
        }, 50);
    }

    function currentVideoRate() {
        if (spaceBoost.baseRate !== null) {
            return spaceBoost.baseRate;
        }

        return currentActualVideoRate();
    }

    function currentActualVideoRate() {
        const video = document.querySelector('video');
        return video ? getVideoPlaybackRate(video) : currentRate;
    }

    function readSavedRate() {
        let storedRate = localStorage.getItem(STORAGE_KEY);
        if (storedRate === null) {
            storedRate = localStorage.getItem('yt-custom-playback-rate');
            if (storedRate !== null) {
                localStorage.setItem(STORAGE_KEY, String(clampPlaybackRate(storedRate)));
            }
        }
        const savedRate = Number(storedRate);
        return clampPlaybackRate(Number.isFinite(savedRate) && savedRate > 0 ? savedRate : 1);
    }

    function saveRate(rate) {
        localStorage.setItem(STORAGE_KEY, String(clampPlaybackRate(rate)));
    }

    function sliderPercent(rate) {
        const numericRate = Number.parseFloat(rate);
        const safeRate = Number.isFinite(numericRate) ? numericRate : 1;
        const clampedRate = Math.min(PRESETS_MAX, Math.max(PRESETS_MIN, safeRate));

        const roundedRate = Math.round(clampedRate / RATE_STEP) * RATE_STEP;
        return ((roundedRate - PRESETS_MIN) / (PRESETS_MAX - PRESETS_MIN)) * 100;
    }

    function formatRate(rate) {
        return Number.parseFloat(rate).toFixed(2);
    }

    function formatRateInput(rate) {
        return formatCompactRate(rate);
    }

    function formatCompactRate(rate) {
        return Number.parseFloat(rate).toFixed(2).replace(/\.?0+$/, '');
    }

    function parseRateInput(rate) {
        const normalizedRate = String(rate).trim().toLowerCase().replace(',', '.').replace(/\s*x$/, '').trim();
        const parsedRate = Number(normalizedRate);

        if (!Number.isFinite(parsedRate) || parsedRate <= 0) return null;
        return parsedRate;
    }

    function appendElement(parent, tagName, className) {
        const element = document.createElement(tagName);
        if (className) element.className = className;
        parent.appendChild(element);
        return element;
    }

    function appendTextElement(parent, tagName, className, text) {
        const element = appendElement(parent, tagName, className);
        element.textContent = text;

        return element;
    }

    function createPanelButton(extraClassName, ariaLabel, labelText) {
        const button = document.createElement('button');
        button.className = 'ytp-button ytp-variable-speed-panel-button ytp-variable-speed-panel-increment-button ' + extraClassName;
        button.type = 'button';
        button.setAttribute('aria-label', ariaLabel);
        appendTextElement(button, 'span', '', labelText);

        return button;
    }

    function setText(element, text) {
        if (element.textContent !== text) element.textContent = text;
    }

    function setAttr(element, name, value) {
        if (element.getAttribute(name) !== value) element.setAttribute(name, value);
    }

    function setValue(element, value) {
        if (element.value !== value) element.value = value;
    }

    function setStyleProperty(element, name, value) {
        if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
    }

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
        #movie_player .${DISPLAY_CURRENT_SPEED_BUTTON_CLASS} {
          order: -100 !important;
        }

        ${SPEED_CONTROL_PANEL_Q}[data-ultimate-speed-panel="true"] .ultimate-speed-preset {
          box-sizing: border-box !important;
          width: auto !important;
          min-width: 27px !important;
          min-height: 27px !important;
          margin: 0 !important;
          padding: 0 4px !important;
          font-size: 12px !important;
          line-height: 27px !important;
        }

        ${SPEED_CONTROL_PANEL_Q}[data-ultimate-speed-panel="true"] .ultimate-speed-preset span {
          display: block !important;
          min-width: 0 !important;
          padding: 0 !important;
          line-height: 27px !important;
        }

        ${SPEED_CONTROL_PANEL_Q}[data-ultimate-speed-panel="true"] .ultimate-speed-display-input {
          box-sizing: border-box !important;
          width: 82px !important;
          height: 32px !important;
          margin: 0 !important;
          padding: 0 6px !important;
          border: 1px solid rgba(255,255,255,.55) !important;
          border-radius: 4px !important;
          outline: none !important;
          background: rgba(0,0,0,.82) !important;
          color: #fff !important;
          font: inherit !important;
          font-size: 20px !important;
          line-height: 32px !important;
          text-align: center !important;
        }
        ${SPEED_CONTROL_PANEL_Q}[data-ultimate-speed-panel="true"] .ultimate-speed-display-input[hidden] {
          display: none !important;
        }

        ${SPEED_CONTROL_PANEL_Q}[data-ultimate-speed-panel="true"] .ytp-variable-speed-panel-display {
          cursor: text !important;
        }
        ${SPEED_CONTROL_PANEL_Q}[data-ultimate-speed-panel="true"] .ultimate-speed-presets {
          display: flex !important;
          flex-wrap: nowrap !important;
          justify-content: center !important;
          align-items: flex-start !important;
          gap: 2px !important;
          padding: 0 6px !important;
        }`;
        document.documentElement.appendChild(style);
    }
})();
