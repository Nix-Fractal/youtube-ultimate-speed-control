# YouTube Ultimate Speed Control

English · [Русский](README.ru.md)

Set YouTube playback speed from 0.1× to 16×. Pick a preset, use the slider, or enter an exact speed. YouTube Ultimate Speed Control remembers your speed when you switch videos or reload the page.

## Installation

Choose one of the options below. Get the installation files from the [latest GitHub release](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest).

### Tampermonkey

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Open the [`ultimate-speed-control.user.js` download](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control.user.js) and confirm installation in Tampermonkey.
3. If the browser saves the file instead, open it in a text editor, copy its contents into a new script in the Tampermonkey dashboard, and save.

### Firefox 128+

1. Download [`ultimate-speed-control-firefox.xpi`](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control-firefox.xpi).
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **Load Temporary Add-on** and select the downloaded XPI.

A temporary add-on is removed when Firefox restarts. For permanent installation in standard Firefox, the XPI must be signed by Mozilla.

### Chrome 111+ and other Chromium-based browsers

1. Download [`ultimate-speed-control-chrome.zip`](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control-chrome.zip) and extract it to a folder.
2. Open `chrome://extensions` in Chrome or the extensions page in your browser and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.

After installation, reload any open YouTube tabs.

## Controls

| Action | Result |
| --- | --- |
| Click the current speed in the player controls | Open or close the speed panel |
| Scroll over the current speed | Switch between presets |
| Double-click the current speed | Reset to 1× |
| Press `Shift + .` or `Shift + ,` | Select the next or previous preset |
| Hold `Space` during playback | Double the current speed up to 16×. Release to return to the previous speed |
| Click the speed value in the panel | Enter a speed from 0.1× to 16× and press Enter |

The slider covers 0.25× to 10×. To change the presets, slider step, or scroll sensitivity, edit the constants near the top of the [userscript source](src/ultimate-speed-control.user.js).

## Screenshots

![Current speed in the YouTube player controls](img/1.png)

![Playback speed option in the YouTube settings menu](img/2.png)

![Speed panel with presets and a slider](img/3.png)

![Speed panel at 16× playback](img/4.png)

![Manual speed entry](img/5.png)
