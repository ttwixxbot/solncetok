import { appliances, brand, durations, equipment, places, questions } from './content.mjs';

const paths = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  down: '<path d="M12 5v14m-6-6 6 6 6-6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  phone: '<path d="m7 3 3 5-2 2c1 3 3 5 6 6l2-2 5 3c0 2-1 4-4 4A15.5 15.5 0 0 1 3 7c0-3 2-4 4-4Z"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  zap: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  battery: '<rect x="2" y="6" width="17" height="12" rx="2"/><path d="M22 10v4m-16-2h3m-1.5-1.5v3M13 12h3"/>',
  panel: '<path d="M6 4h12l3 13H3L6 4Zm-1.5 6.5h15M10 4l-1 13m5-13 1 13m-3 0v4m-4 0h8"/>',
  inverter: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 12c2-5 3 5 5 0s3 5 5 0"/>',
  house: '<path d="m3 11 9-8 9 8M5.5 9.5V21h13V9.5M10 21v-6h4v6"/>',
  shield: '<path d="M12 22c5-2 8-5 8-9V5l-8-3-8 3v8c0 4 3 7 8 9Z"/><path d="m8.5 12 2.5 2.5 4.5-4.5"/>',
  tools: '<path d="m14 7 3 3m-5 4 6 6 2-2-6-6M6 3l4 4-3 3-4-4V3Zm5 10 5-5a4 4 0 0 0 5-5l-3 2-2-2a4 4 0 0 0-5 5l-7 7a2 2 0 1 0 3 3l4-4"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  fridge: '<rect x="6" y="2.5" width="12" height="18" rx="2"/><path d="M6 10h12m-9-4v1m0 6v2M8 21v1m8-1v1"/>',
  bulb: '<path d="M9 18h6m-5 4h4m-5-7c0-2-3-3-3-7a6 6 0 0 1 12 0c0 4-3 5-3 7H9Z"/>',
  wifi: '<path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0m-11 4a5.5 5.5 0 0 1 8 0m-4 4h.01"/>',
  flame: '<path d="M12 22c4 0 7-3 7-7 0-3-2-6-4-8 .3 3-1 4-2 4 0-3-2-6-5-9 0 4-1 6-2 8-1 2-1 3-1 5 0 4 3 7 7 7Z"/>',
  drop: '<path d="M12 2c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13Z"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  tv: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 2 4 4 4-4m-7 20h6"/>',
  wind: '<path d="M3 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h17a2.5 2.5 0 1 1-2.5 2.5M4 16h7a2.5 2.5 0 1 1-2.5 2.5"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3m-6 16 3-3 3 3"/>',
  washer: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 7h16M7 4.5h.2m3-.0h.2"/><circle cx="12" cy="14" r="4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};

export function escape(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const calcLink = (label = 'Рассчитать систему', href = '#request') => `<a class="button button-primary" href="${href}">${label}${icon('arrow', 19)}</a>`;
const logo = `<a class="brand" href="/" aria-label="${brand} — главная"><span class="brand-mark">${icon('sun', 23)}</span><span>солнце<span class="brand-accent">ток</span><small>СОЛНЕЧНАЯ ЭНЕРГИЯ</small></span></a>`;

function contactPhone(config, className = '') {
  const content = `${icon('phone', 17)}<span>${escape(config.phoneLabel)}</span>`;
  return config.phone
    ? `<a class="phone-link ${className}" href="tel:${escape(config.phone)}">${content}</a>`
    : `<button class="phone-link ${className}" type="button" data-contact>${content}<span class="sr-only"> (демо)</span></button>`;
}

function header(config) {
  return `<header class="site-header">
    <div class="shell header-inner">
      ${logo}
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Открыть меню">${icon('menu', 24)}</button>
      <nav class="navigation" id="navigation" aria-label="Основное меню">
        <a href="/#equipment">Оборудование</a>
        <a href="/#system">Как это работает</a>
        <a href="/#regions">География</a>
      </nav>
      ${contactPhone(config, 'header-phone')}
    </div>
  </header>`;
}

function footer(config) {
  return `<footer class="site-footer">
    <div class="shell footer-top">
      <div>${logo}<p>Солнечные станции и резервное питание<br>для дома и бизнеса.</p></div>
      <nav aria-label="Ссылки в подвале"><a href="/#system">Как это работает</a><a href="/#faq">Частые вопросы</a><a href="/#request">Запросить расчёт</a></nav>
      <div class="footer-contact">${contactPhone(config)}${config.email ? `<a href="mailto:${escape(config.email)}">${icon('mail', 17)} ${escape(config.email)}</a>` : ''}</div>
    </div>
    <div class="shell footer-bottom"><span>© ${new Date().getFullYear()} ${brand}</span><a href="/privacy/">Обработка данных</a></div>
  </footer>`;
}

function wrapper(config, { title, description, path, body, isHome = false, robots = '' }) {
  const canonical = config.siteUrl ? new URL(path, config.siteUrl).href : '';
  const previewImage = isHome ? '/assets/solar-scene-on.webp' : '/assets/solar-house.webp';
  const openImage = config.siteUrl ? new URL(previewImage, config.siteUrl).href : previewImage;
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b121e">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  ${robots || config.preview ? `<meta name="robots" content="${escape(robots || 'noindex')}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${escape(openImage)}">
  ${canonical ? `<link rel="canonical" href="${escape(canonical)}"><meta property="og:url" content="${escape(canonical)}">` : ''}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/manrope-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  ${isHome ? '<link rel="preload" as="image" href="/assets/solar-scene-off.webp">' : ''}
  <link rel="stylesheet" href="/styles.css">
  <script type="module" src="/app.js"></script>
</head>
<body>
  <a class="skip-link" href="#main">К содержанию</a>
  ${header(config)}
  <main id="main">${body}</main>
  ${footer(config)}
  ${config.phone ? '' : `<dialog class="contact-dialog" aria-labelledby="contact-title">
    <button class="dialog-close" type="button" data-close-dialog aria-label="Закрыть">${icon('close')}</button>
    <span class="tile-icon">${icon('phone')}</span>
    <h2 id="contact-title">Телефон скоро появится</h2>
    <p>${config.preview ? 'В демоверсии можно попробовать форму расчёта.' : 'Пока можно заполнить форму и указать номер для обратной связи.'}</p>
    <a class="button button-primary" href="${isHome ? '#request' : path.startsWith('/regions/') ? '#request' : '/#request'}" data-close-dialog>Перейти к заявке ${icon('arrow')}</a>
  </dialog>`}
</body>
</html>`;
}

const kicker = (text) => `<p class="kicker"><span></span>${text}</p>`;

function hero() {
  return `<section class="hero" data-hero-light aria-labelledby="hero-title">
    <div class="hero-picture" aria-hidden="true">
      <img src="/assets/solar-scene-off.webp" alt="" width="1680" height="672" fetchpriority="high">
      <img class="hero-picture-lit" src="/assets/solar-scene-on.webp" alt="" width="1680" height="672">
    </div>
    <div class="shell hero-layout">
      <div class="hero-content">
        <p class="hero-kicker">${icon('sun', 16)} СОЛНЕЧНЫЕ СТАНЦИИ ПОД КЛЮЧ</p>
        <h1 id="hero-title">Свой свет.<br><em>Своя энергия.</em></h1>
        <p class="hero-description">Подбираем и устанавливаем солнечные панели, инверторы и аккумуляторы для дома и бизнеса.</p>
        <div class="hero-actions">${calcLink()}<a class="text-button" href="#system"><span class="play-icon">${icon('play', 12)}</span>Как это работает</a></div>
        <p class="hero-geography">${icon('pin', 16)} ДНР, ЛНР и Запорожская область</p>
      </div>
      <a class="hero-scroll" href="#system" aria-label="Перейти к схеме работы">${icon('down', 19)}</a>
    </div>
  </section>
  <div class="service-bar">
    <div class="shell service-grid">
      <div><span class="service-icon">${icon('zap', 22)}</span><p><strong>Резерв при отключениях</strong><small>Свет, связь и нужная техника</small></p></div>
      <div><span class="service-icon">${icon('sun', 22)}</span><p><strong>Расчёт под ваш объект</strong><small>По мощности или списку приборов</small></p></div>
      <div><span class="service-icon">${icon('tools', 22)}</span><p><strong>Монтаж и запуск</strong><small>Установим, подключим и настроим</small></p></div>
    </div>
  </div>`;
}

const stages = [
  ['panel', 'Панели', 'Панели вырабатывают энергию', 'Днём солнечные модули преобразуют свет в электричество.', 'panels.webp', '<span class="device-sunlight"></span>'],
  ['inverter', 'Инвертор', 'Инвертор преобразует ток', 'Питает бытовые приборы и направляет свободную энергию на заряд батареи.', 'inverter.webp', '<span class="device-output">230 В</span>'],
  ['battery', 'Аккумулятор', 'Аккумулятор накапливает заряд', 'Сохраняет запас энергии на вечер и на случай отключения сети.', 'battery.webp', '<span class="device-charge"><span class="device-charge-meter"></span><span data-charge>100%</span></span>'],
  ['house', 'Дом', 'Энергия поступает в дом', 'Вечером аккумулятор через инвертор питает свет и подключённые приборы.', 'solar-scene-on.webp', `<span class="device-light">${icon('bulb', 28)}</span>`]
];

function diagram() {
  const lastStage = stages.length - 1;
  return `<section class="section system-section" aria-labelledby="system-title">
    <div class="shell">
      <div id="system" class="diagram-timeline" data-diagram-timeline>
        <div class="diagram-stage">
          <div class="section-heading centered diagram-heading">
            ${kicker('КАК ЭТО РАБОТАЕТ')}
            <h2 id="system-title">От солнца до света в доме</h2>
            <p>Днём панели вырабатывают электричество. Часть энергии можно сохранить, чтобы пользоваться ею вечером или при отключении сети.</p>
          </div>
          <figure class="energy-diagram" data-diagram data-phase="${lastStage}">
            <div class="diagram-top">
              <span class="diagram-caption">${icon('zap', 15)} Путь энергии</span>
              <span class="diagram-scroll-hint">${icon('down', 14)} Листайте, чтобы проследить</span>
            </div>
            <div class="diagram-circuit" aria-hidden="true">
              <div class="diagram-line"><i></i><b></b></div>
              ${stages.map(() => '<span class="circuit-point" data-reached><i></i></span>').join('')}
            </div>
            <ol class="diagram-flow">
              ${stages.map(([key, label, , , photo, effect], index) => `<li class="diagram-node" data-progress="${index === lastStage ? 'active' : 'complete'}">
                <button type="button" class="diagram-step" aria-pressed="${index === lastStage}" disabled>
                  <span class="diagram-device" aria-hidden="true"><img src="/assets/${photo}" alt="" loading="lazy" decoding="async">${effect}</span>
                  <span class="diagram-step-label">${icon(key, 21)}<span>${label}</span></span>
                </button>
              </li>`).join('')}
            </ol>
            <figcaption class="diagram-foot">
              <span class="diagram-stage-count" aria-hidden="true" data-diagram-count>04 / 04</span>
              <div class="diagram-notes" aria-live="off" aria-atomic="true">
                ${stages.map(([, , title, description], index) => `<div class="diagram-note"${index === lastStage ? ' data-current' : ' aria-hidden="true"'}>
                  <p class="diagram-title">${title}</p><p class="diagram-description">${description}</p>
                </div>`).join('')}
              </div>
              <a class="diagram-skip" href="#equipment">К оборудованию ${icon('down', 15)}</a>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>`;
}

function equipmentSection() {
  return `<section id="equipment" class="section equipment-section">
    <div class="shell">
      <div class="section-heading split-heading reveal"><div>${kicker('ОБОРУДОВАНИЕ')}<h2>Что входит в систему</h2></div><p>Подберём совместимые компоненты для ваших задач. Можно установить станцию целиком или начать с резервного питания.</p></div>
      <div class="equipment-grid">
        ${equipment.map(([key, symbol, title, description, alt]) => `<article class="equipment-card reveal">
          <img src="/assets/${key}.webp" width="700" height="525" alt="${alt}" loading="lazy">
          <div class="equipment-copy"><span class="tile-icon">${icon(symbol, 22)}</span><h3>${title}</h3><p>${description}</p></div>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
}

const installationSteps = [
  ['Уточняем задачу', 'Обсуждаем список приборов и время работы от батареи. Если мощность уже известна, используем её для предварительного расчёта.'],
  ['Подбираем оборудование', 'Оцениваем условия монтажа, согласовываем состав системы и смету.'],
  ['Монтируем и запускаем', 'Подключаем оборудование, проверяем резервный режим и показываем, как пользоваться системой.']
];

function process() {
  return `<section class="section process-section">
    <div class="shell process-grid">
      <figure class="process-photo reveal"><img src="/assets/installation.webp" width="1200" height="800" loading="lazy" alt="Специалист проверяет солнечные панели на крыше"></figure>
      <div class="process-content reveal">
        <div class="section-heading">${kicker('МОНТАЖ ПОД КЛЮЧ')}<h2>От расчёта до запуска</h2></div>
        <ol class="installation-steps">${installationSteps.map(([title, detail], i) => `<li><span class="step-number">0${i + 1}</span><div><h3>${title}</h3><p>${detail}</p></div></li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

function regionList(items) {
  return `<ul class="region-list">${items.map(({ slug, name }) => `<li><a href="/regions/${slug}/">${icon('pin', 16)} <span>${name}</span> ${icon('diagonal', 15)}</a></li>`).join('')}</ul>`;
}

function regions() {
  return `<section id="regions" class="section regions-section">
    <div class="shell regions-panel reveal">
      <div class="section-heading">${kicker('ГЕОГРАФИЯ МОНТАЖА')}<h2>Где работаем</h2><p>Выезжаем в города и небольшие населённые пункты. Укажите адрес или город, и мы уточним возможность выезда.</p></div>
      ${regionList(places)}
    </div>
  </section>`;
}

function request(config, place) {
  return `<section id="request" class="section request-section">
    <div class="shell request-grid">
      <div class="request-copy reveal">
        <div class="section-heading">${kicker('ПОДБОР ОБОРУДОВАНИЯ')}<h2>Рассчитаем систему <span>${place ? escape(place.where) : 'для вас'}</span></h2>
          <p>Укажите известную мощность или выберите технику, которой нужен резерв. Мы уточним детали и подберём комплект.</p>
        </div>
        <div class="request-contact"><span class="tile-icon">${icon('phone', 23)}</span><div><small>Удобнее поговорить?</small>${contactPhone(config)}</div></div>
      </div>
      <div class="request-card reveal">
        <form class="request-form" ${config.preview ? 'method="dialog" data-preview autocomplete="off"' : 'action="/api/leads" method="post"'} data-source="${place?.slug ?? 'home'}" novalidate>
          ${config.preview ? '<p class="preview-note">Демонстрация формы. Используйте вымышленные контакты.</p>' : ''}
          <div class="form-header"><span class="form-progress" aria-hidden="true"><i class="current"></i><i></i></span><span data-step-count>Шаг 1 из 2</span></div>
          <div data-form-step="1">
            <h3 tabindex="-1">Что нужно подключить?</h3>
            <fieldset class="mode-group">
              <legend class="sr-only">Как рассчитать систему</legend>
              <label><input type="radio" name="mode" value="appliances" checked><span>${icon('bulb', 17)} По приборам</span></label>
              <label><input type="radio" name="mode" value="power"><span>${icon('zap', 17)} По мощности</span></label>
            </fieldset>
            <div data-mode-panel="appliances">
              <fieldset class="appliance-field" aria-describedby="appliance-error">
                <legend>Выберите нужные приборы</legend>
                <div class="appliances">${appliances.map(([id, label, name]) => `<label class="appliance"><input name="appliance" type="checkbox" value="${id}"><span>${icon(name, 19)} ${label}</span></label>`).join('')}</div>
                <p id="appliance-error" class="field-error" hidden>Выберите хотя бы один прибор или напишите свой ниже.</p>
              </fieldset>
              <label class="field"><span>Другие приборы <small>необязательно</small></span><input type="text" name="customAppliances" placeholder="Например, морозильная витрина" maxlength="200" aria-describedby="appliance-error"></label>
            </div>
            <div data-mode-panel="power" hidden>
              <label class="field"><span>Требуемая мощность, кВт</span><input type="text" inputmode="decimal" name="power" placeholder="Например, 5" maxlength="10" aria-describedby="power-error"></label>
              <p id="power-error" class="field-error" hidden>Введите мощность больше нуля. Например, 5 или 2,5.</p>
              <label class="field"><span>Ёмкость аккумулятора, кВт·ч <small>если известна</small></span><input type="text" inputmode="decimal" name="capacity" placeholder="Например, 10" maxlength="10" aria-describedby="capacity-error"></label>
              <p id="capacity-error" class="field-error" hidden>Введите ёмкость больше нуля или оставьте поле пустым.</p>
            </div>
            <label class="field duration-field"><span>Сколько времени нужен резерв? <small>необязательно</small></span>
              <span class="select-wrap"><select name="duration"><option value="">Выберите время работы</option>${durations.map((duration) => `<option>${duration}</option>`).join('')}</select>${icon('chevron', 17)}</span>
            </label>
            <button type="button" class="button button-primary form-next">Далее ${icon('arrow', 18)}</button>
          </div>
          <div data-form-step="2" hidden>
            <h3 tabindex="-1">Куда сообщить расчёт?</h3>
            <p class="form-selection" data-form-selection></p>
            <div class="contact-fields">
              <label class="field"><span>Ваше имя <small>необязательно</small></span><input name="name" autocomplete="${config.preview ? 'off' : 'name'}" maxlength="80" placeholder="Имя"></label>
              <label class="field"><span>Телефон</span><input type="tel" name="phone" autocomplete="${config.preview ? 'off' : 'tel'}" maxlength="28" placeholder="${config.preview ? '+7 (000) 000-00-00' : '+7 (___) ___-__-__'}" required aria-describedby="phone-error"><small id="phone-error" class="field-error" hidden>Укажите номер телефона с кодом города или оператора.</small></label>
            </div>
            <label class="field"><span>Город или населённый пункт</span><input name="city" autocomplete="${config.preview ? 'off' : 'address-level2'}" placeholder="Где нужен монтаж?" maxlength="100" value="${place && place.area !== 'Регион' ? escape(place.name) : ''}" required aria-describedby="city-error"><small id="city-error" class="field-error" hidden>Укажите, где нужен монтаж.</small></label>
            <label class="field"><span>Комментарий <small>необязательно</small></span><textarea name="notes" rows="2" maxlength="800" placeholder="Например, панели уже есть"></textarea></label>
            ${config.preview ? '' : `<div class="consent"><input type="checkbox" id="consent" name="consent" required aria-describedby="consent-error"><p><label for="consent">Согласен на обработку данных для ответа на заявку.</label> <a href="/privacy/" target="_blank" rel="noopener">Подробнее</a></p></div>
            <p id="consent-error" class="field-error" hidden>Подтвердите согласие, чтобы отправить заявку.</p>`}
            <p class="form-response field-error" data-form-error role="alert" hidden></p>
            <div class="form-actions"><button type="button" class="button button-secondary form-back">Назад</button><button type="submit" class="button button-primary">${config.preview ? 'Проверить заявку' : 'Запросить расчёт'} ${icon('arrow', 18)}</button></div>
          </div>
        </form>
        <noscript><p class="form-response">Для работы формы включите JavaScript в браузере.</p></noscript>
        <div class="form-success" tabindex="-1" hidden>
          <span class="tile-icon">${icon('check', 26)}</span><h3>${config.preview ? 'Демонстрация завершена' : 'Заявка принята'}</h3>
          <p>${config.preview ? 'Пробная заявка проверена в браузере. Отправка в демоверсии отключена.' : 'Мы свяжемся с вами по указанному номеру, чтобы уточнить расчёт.'}</p>
          <button type="button" class="button button-secondary form-reset">Оформить ещё заявку</button>
        </div>
      </div>
    </div>
  </section>`;
}

function faq() {
  return `<section class="section faq-section" id="faq">
    <div class="shell faq-grid">
      <div class="section-heading reveal">${kicker('ВОПРОСЫ И ОТВЕТЫ')}<h2>Что важно знать</h2></div>
      <div class="faq-list reveal">${questions.map(([question, answer]) => `<details name="faq"><summary>${question}<span>${icon('plus', 18)}</span></summary><p>${answer}</p></details>`).join('')}</div>
    </div>
  </section>`;
}

export function home(config) {
  return wrapper(config, {
    title: 'Солнечные панели и станции под ключ в ДНР, ЛНР и Запорожской области — Солнцеток',
    description: 'Установка солнечных панелей, инверторов и аккумуляторов под ключ. Резервное питание для дома и бизнеса. Донецк, Мариуполь, Макеевка, Горловка, ЛНР и Запорожская область.',
    path: '/',
    body: hero() + diagram() + equipmentSection() + process() + regions() + request(config) + faq(),
    isHome: true
  });
}

export function region(config, place) {
  return wrapper(config, {
    title: `Солнечные панели и резервное питание ${place.where} — монтаж | ${brand}`,
    description: place.intro,
    path: `/regions/${place.slug}/`,
    body: `<section class="local-hero">
      <img src="/assets/solar-house.webp" alt="" width="2050" height="683" fetchpriority="high">
      <div class="shell local-layout">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="/">Главная</a><span aria-hidden="true">/</span><a href="/#regions">География</a><span aria-hidden="true">/</span><span aria-current="page">${escape(place.name)}</span></nav>
        ${kicker('МОНТАЖ ПОД КЛЮЧ')}
        <h1>Солнечные станции <em>${place.where}</em></h1>
        <p>${place.intro}</p>
        ${calcLink()}
      </div>
    </section>
    <section class="section local-service"><div class="shell process-grid">
      <figure class="process-photo reveal"><img src="/assets/installation.webp" width="1200" height="800" loading="lazy" alt="Монтаж солнечных панелей на крыше"></figure>
      <div class="section-heading reveal">${kicker('ПОДБОР ПОД ОБЪЕКТ')}<h2>${place.focus}</h2><p>${place.details}</p><a class="inline-link" href="/#equipment">Смотреть оборудование ${icon('arrow', 17)}</a></div>
    </div></section>
    ${request(config, place)}
    <section class="section regions-section"><div class="shell regions-panel"><div class="section-heading">${kicker('ГЕОГРАФИЯ МОНТАЖА')}<h2>Другие направления</h2></div>${regionList(place.related.map((slug) => places.find((item) => item.slug === slug)))}</div></section>`
  });
}

export function privacy(config) {
  return wrapper(config, {
    title: `Обработка данных заявок — ${brand}`,
    description: config.preview ? 'Как устроена форма расчёта в демоверсии.' : 'Какие данные сохраняет форма расчёта и для чего они используются.',
    path: '/privacy/',
    body: `<section class="section document-section"><div class="shell document-layout">
      <nav class="breadcrumbs" aria-label="Хлебные крошки"><a href="/">Главная</a><span aria-hidden="true">/</span><span aria-current="page">Обработка данных</span></nav>
      <h1>Обработка данных заявок</h1>
      ${config.preview ? '<p>Форма демоверсии проверяет пробную заявку в браузере. Отправка и сохранение заявок в этом режиме отключены.</p>' : `
      ${config.operator ? `<p>Заявки обрабатывает ${escape(config.operator)}.</p>` : ''}
      <h2>Какие данные сохраняются</h2><p>Форма сохраняет телефон, населённый пункт и сведения, которые вы указываете для расчёта. Если вы заполнили имя или комментарий, они также входят в заявку.</p>
      <h2>Зачем нужны эти данные</h2><p>Чтобы связаться с вами, уточнить условия на объекте, подобрать оборудование и подготовить расчёт.</p>
      ${config.email ? `<h2>Вопросы о заявке</h2><p>По вопросам об обработке или удалении данных заявки напишите на <a href="mailto:${escape(config.email)}">${escape(config.email)}</a>.</p>` : ''}`}
      <a class="inline-link" href="/#request">Вернуться к заявке ${icon('arrow', 17)}</a>
    </div></section>`
  });
}

export function notFound(config) {
  return wrapper(config, {
    title: `Страница не найдена — ${brand}`,
    description: 'Перейдите на главную страницу.',
    path: '/',
    robots: 'noindex',
    body: `<section class="section document-section"><div class="shell document-layout"><h1>Страница не найдена</h1>${calcLink('На главную', '/')}</div></section>`
  });
}
