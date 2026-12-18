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

## Данные студента в файлах

- В футере `index.html`: подставлено `Yuhta, group CS-1-26`.
