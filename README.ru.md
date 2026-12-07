# YouTube Ultimate Speed Control

[English](README.md) · Русский

Настраивайте скорость воспроизведения на YouTube от 0,1× до 16×. Выберите пресет, передвиньте ползунок или введите точное значение. YouTube Ultimate Speed Control запоминает скорость при переходе к другому видео и обновлении страницы.

## Установка

Выберите один из способов ниже. Файлы для установки можно скачать со страницы [последнего релиза на GitHub](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest).

### Tampermonkey

1. Установите [Tampermonkey](https://www.tampermonkey.net/) в браузер.
2. Откройте ссылку [`ultimate-speed-control.user.js`](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control.user.js) и подтвердите установку в Tampermonkey.
3. Если браузер скачал файл, откройте его в текстовом редакторе, скопируйте содержимое в новый скрипт на панели управления Tampermonkey и сохраните.

### Firefox 128+

1. Скачайте [`ultimate-speed-control-firefox.xpi`](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control-firefox.xpi).
2. Откройте в Firefox страницу `about:debugging#/runtime/this-firefox`.
3. Нажмите **Загрузить временное дополнение** и выберите скачанный XPI.

Временное дополнение удаляется при перезапуске Firefox. Для постоянной установки в обычном Firefox файл XPI должен быть подписан Mozilla.

### Chrome 111+ и другие браузеры на базе Chromium

1. Скачайте [`ultimate-speed-control-chrome.zip`](https://github.com/Nix-Fractal/youtube-ultimate-speed-control/releases/latest/download/ultimate-speed-control-chrome.zip) и распакуйте архив в отдельную папку.
2. Откройте `chrome://extensions` в Chrome или страницу расширений в своём браузере и включите **Режим разработчика**.
3. Нажмите **Загрузить распакованное расширение** и выберите папку с файлом `manifest.json`.

После установки обновите открытые вкладки YouTube.

## Управление

| Действие | Результат |
| --- | --- |
| Нажать на текущую скорость в плеере | Открыть или закрыть панель скорости |
| Прокрутить колёсико над текущей скоростью | Переключить пресет |
| Дважды нажать на текущую скорость | Вернуть скорость 1× |
| Нажать `Shift + .` или `Shift + ,` | Выбрать следующий или предыдущий пресет |
| Удерживать пробел во время воспроизведения | Временно удвоить текущую скорость (до 16×). После отпускания пробела вернётся прежняя скорость |
| Нажать на значение скорости в панели | Ввести скорость от 0,1× до 16× и нажать Enter |

Ползунок работает в диапазоне от 0,25× до 10×. Пресеты, шаг ползунка и чувствительность прокрутки можно изменить в начале [исходного файла скрипта](src/ultimate-speed-control.user.js).

## Скриншоты

![Текущая скорость в плеере YouTube](img/1.png)

![Пункт скорости воспроизведения в настройках YouTube](img/2.png)

![Панель скорости с пресетами и ползунком](img/3.png)

![Панель скорости при воспроизведении на 16×](img/4.png)

![Ручной ввод скорости](img/5.png)
