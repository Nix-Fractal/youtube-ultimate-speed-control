const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function setup(rate = 2, mode = 'native') {
    const video = { playbackRate: rate };
    const text = { textContent: '' };
    const attributes = new Map();
    const calls = [];
    const saved = [];
    const dialogs = [];
    const bezel = {
        parentElement: { querySelector: () => text },
        getAttribute: name => attributes.get(name),
        setAttribute: (name, value) => attributes.set(name, value)
    };
    const player = {
        querySelector: selector => selector === '.ytp-bezel' ? bezel : null
    };
    if (mode !== 'missing') {
        player.handleGlobalKeyDown = (...args) => {
            calls.push(args);
            // Reproduce the native handler's rate change before showing feedback.
            video.playbackRate = Math.max(.25, Math.min(2,
                video.playbackRate + (args[0] === 190 ? .25 : -.25)));
            if (mode === 'throws') throw new Error('Unavailable player');
            text.textContent = video.playbackRate + 'x';
            attributes.set('aria-label', 'Скорость воспроизведения – ' + video.playbackRate);
        };
    }
    class Element {
        closest() { return this.editable ? this : null; }
    }
    const context = {
        Element, HTMLMediaElement: class {},
        console: { warn() {} }, clearTimeout, clearInterval,
        localStorage: { getItem: () => String(rate), setItem: (_, value) => saved.push(value) },
        document: {
            querySelector: selector => selector === 'video' ? video
                : selector === '#movie_player' ? player : null,
            querySelectorAll: selector => selector === 'video' ? [video]
                : selector === 'tp-yt-paper-dialog' ? dialogs : []
        }
    };
    const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'ultimate-speed-control.user.js'), 'utf8');
    // Skip DOM installation; exercise the complete shortcut and rate-setting path.
    vm.runInNewContext(source.replace('    init();',
        'globalThis.shortcut = handleSpeedShortcut; globalThis.helpShortcut = handleHelpShortcut;'), context);
    function press(direction = 1, options = {}) {
        const event = {
            target: new Element(), shiftKey: true, repeat: false,
            code: direction > 0 ? 'Period' : 'Comma',
            key: direction > 0 ? 'Ю' : 'Б',
            preventDefault() { this.prevented = true; },
            stopImmediatePropagation() { this.stopped = true; }, ...options
        };
        context.shortcut(event);
        return event;
    }
    function pressHelp(options = {}) {
        const event = {
            target: new Element(), key: '?', code: 'Slash', shiftKey: true, repeat: false,
            preventDefault() { this.prevented = true; },
            stopImmediatePropagation() { this.stopped = true; }, ...options
        };
        context.helpShortcut(event);
        return event;
    }
    return { video, text, attributes, calls, saved, press, pressHelp, dialogs, Element };
}

test('native feedback runs once, then the custom rate overrides its 2x cap', () => {
    const state = setup();
    const event = state.press();
    assert.equal(state.video.playbackRate, 2.5);
    assert.equal(state.text.textContent, '2.5x');
    assert.equal(state.attributes.get('aria-label'), 'Скорость воспроизведения – 2.5');
    assert.deepEqual(state.calls, [[190, true, false, false, false, '>', 'Period', false]]);
    assert.deepEqual(state.saved, ['2.5']);
    assert.ok(event.prevented && event.stopped);
});

test('decrease and repeated keys keep native direction and custom presets', () => {
    const state = setup(5);
    state.press(-1, { repeat: true });
    assert.equal(state.video.playbackRate, 3);
    assert.equal(state.text.textContent, '3x');
    assert.deepEqual(state.calls[0], [188, true, false, false, false, '<', 'Comma', true]);
    state.press(-1);
    assert.equal(state.video.playbackRate, 2.5);
    assert.equal(state.text.textContent, '2.5x');
});

test('preset bounds still show the actual rate', () => {
    for (const [rate, direction] of [[10, 1], [.25, -1]]) {
        const state = setup(rate);
        state.press(direction);
        assert.equal(state.video.playbackRate, rate);
        assert.equal(state.text.textContent, rate + 'x');
    }
});

test('native API failure or absence cannot prevent changing speed', () => {
    for (const mode of ['missing', 'throws']) {
        const state = setup(2, mode);
        state.press();
        assert.equal(state.video.playbackRate, 2.5);
        assert.deepEqual(state.saved, ['2.5']);
        assert.equal(state.text.textContent, '');
    }
});

test('editable targets and other shortcuts are left alone', () => {
    const state = setup();
    for (const options of [
        { shiftKey: false }, { ctrlKey: true }, { altKey: true }, { metaKey: true },
        { target: Object.assign(new state.Element(), { editable: true }) },
        { target: Object.assign(new state.Element(), { isContentEditable: true }) }
    ]) {
        assert.ok(!state.press(1, options).prevented);
    }
    assert.equal(state.video.playbackRate, 2);
    assert.equal(state.calls.length, 0);
});

test('help opens natively, closes on second press, and can open again', () => {
    const state = setup();
    assert.ok(!state.pressHelp().prevented);
    let closes = 0;
    const help = {
        opened: true,
        querySelector: selector => selector === 'ytd-hotkey-dialog-renderer' ? {} : null,
        close() { closes++; this.opened = false; }
    };
    state.dialogs.push(help);
    const event = state.pressHelp();
    assert.ok(event.prevented && event.stopped);
    assert.equal(closes, 1);
    assert.ok(state.pressHelp({ repeat: true }).prevented);
    assert.equal(closes, 1);
    assert.ok(!state.pressHelp().prevented);
});

test('help toggle leaves unrelated dialogs and text input alone', () => {
    const state = setup();
    state.dialogs.push({ opened: true, querySelector: () => null,
        close() { assert.fail('Unrelated dialog must stay open'); } });
    assert.ok(!state.pressHelp().prevented);
    state.dialogs.push({ opened: true, querySelector: () => ({}),
        close() { assert.fail('Typing must not close help'); } });
    for (const options of [
        { key: '/', shiftKey: false }, { ctrlKey: true },
        { target: Object.assign(new state.Element(), { editable: true }) },
        { target: Object.assign(new state.Element(), { isContentEditable: true }) }
    ]) assert.ok(!state.pressHelp(options).prevented);
});

test('renamed application migrates the saved rate without overwriting a new setting', () => {
    const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'ultimate-speed-control.user.js'), 'utf8');
    for (const newRate of [null, '5']) {
        const storage = new Map([['yt-custom-playback-rate', '2.5']]);
        if (newRate !== null) storage.set('yt-ultimate-speed-control-rate', newRate);
        const context = {
            HTMLMediaElement: class {},
            localStorage: {
                getItem: key => storage.get(key) ?? null,
                setItem: (key, value) => storage.set(key, value)
            }
        };
        vm.runInNewContext(source.replace('    init();', 'globalThis.savedRate = currentRate;'), context);
        assert.equal(context.savedRate, Number(newRate ?? '2.5'));
        assert.equal(storage.get('yt-ultimate-speed-control-rate'), newRate ?? '2.5');
        assert.equal(storage.get('yt-custom-playback-rate'), '2.5');
    }
});
