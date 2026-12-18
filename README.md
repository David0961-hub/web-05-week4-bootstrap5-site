# README — Week 4: сайт на Bootstrap 5

Сделан одностраничный сайт компании `Bitforge`, которая занимается заказной
разработкой. Подключён только Bootstrap 5.3.8 через CDN (CSS и
`bootstrap.bundle.min.js`), jQuery и других CSS-фреймворков нет. Своя
stylesheet-ка `assets/styles.css` содержит пару правок поверх фреймворка, а
`assets/site.js` обрабатывает модальное окно кейсов, ползунок бюджета и
валидацию формы. Вся графика (`logo.svg`, `hero.svg`, иконки) лежит локально
в `assets/`, внешних картинок нет.

По чеклисту задания использованы: адаптивный navbar с toggler, семантические
теги и иерархия заголовков, секции `#home`, `#services`, `#case-studies`
(детали в Modal), `#about` (3 показателя) и `#contact` (форма с
`needs-validation` и success alert), сетки `.container` / `.row` / `.col-*`,
gutters `g-4`, выравнивание `align-items-center` и `justify-content-between`,
а также `order-*` в hero и в секции контактов.

## Репозиторий и GitHub Pages

- Репозиторий: https://github.com/David0961-hub/web-05-week4-bootstrap5-site
- Сайт: https://david0961-hub.github.io/web-05-week4-bootstrap5-site/

Статус проверен 18.12.2026 через `gh api repos/David0961-hub/web-05-week4-bootstrap5-site/pages`:
`status: built`, источник `main` / `/ (root)`. По HTTP: корень — `200`,
`assets/styles.css`, `assets/site.js`, `assets/logo.svg`, `assets/hero.svg`,
`assets/icon-web.svg`, `assets/icon-mobile.svg`, `assets/icon-cloud.svg` —
все `200`. CSS и JS Bootstrap 5.3.8 с CDN тоже отдаются с кодом `200`.

## Данные студента в файлах

- В футере `index.html`: подставлено `Yuhta, group CS-1-26`.
