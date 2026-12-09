const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) setMenu(false);
});

const dialog = document.querySelector('.contact-dialog');
if (dialog) {
  document.querySelectorAll('[data-contact]').forEach((button) => {
    button.addEventListener('click', () => dialog.showModal());
  });
  dialog.querySelectorAll('[data-close-dialog]').forEach((control) => {
    control.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = (element) => {
    element.classList.remove('awaiting-reveal');
    element.classList.add('revealed');
  };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal(entry.target);
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add('awaiting-reveal');
    observer.observe(element);
    element.addEventListener('focusin', () => {
      if (!element.classList.contains('awaiting-reveal')) return;
      reveal(element);
      observer.unobserve(element);
    }, { once: true });
  });
}

const hero = document.querySelector('[data-hero-light]');
if (hero && !reducedMotion.matches) {
  hero.dataset.lighting = 'dark';
  const images = [...hero.querySelectorAll('.hero-picture img')];
  const ready = Promise.allSettled(images.map((image) => image.decode()));

  function turnOnLights() {
    ready.then(() => {
      setTimeout(() => { hero.dataset.lighting = 'lit'; }, 900);
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      turnOnLights();
    }, { threshold: 0.35 });
    observer.observe(hero);
  } else {
    turnOnLights();
  }
}

const diagram = document.querySelector('[data-diagram]');
if (diagram) {
  const timeline = document.querySelector('[data-diagram-timeline]');
  const caption = diagram.querySelector('.diagram-foot');
  const count = diagram.querySelector('[data-diagram-count]');
  const status = diagram.querySelector('[data-diagram-status]');
  const description = diagram.querySelector('[data-diagram-description]');
  const charge = diagram.querySelector('[data-charge]');
  const steps = [...diagram.querySelectorAll('.diagram-step')];
  const points = [...diagram.querySelectorAll('.circuit-point')];
  const lastStep = steps.length - 1;
  const finish = 0.90;
  const phaseLength = finish / lastStep;
  const clamp = (value) => Math.min(1, Math.max(0, value));
  let frame = 0;
  let scrollRange;
  let previousProgress;
  let previousStep;

  function render(progress) {
    if (progress === previousProgress) return;
    previousProgress = progress;
    const flow = clamp(progress / finish);
    const battery = clamp((progress - 2 * phaseLength) / phaseLength);
    diagram.style.setProperty('--flow', flow);
    diagram.style.setProperty('--charge', battery);
    diagram.style.setProperty('--delivery', clamp((progress - finish) / (1 - finish)));
    diagram.style.setProperty('--reflection', clamp(progress / phaseLength));
    const percentage = Math.round(battery * 100) + '%';
    if (charge.textContent !== percentage) charge.textContent = percentage;

    const index = Math.min(lastStep, Math.floor(flow * lastStep + 0.0001));
    if (index === previousStep) return;
    previousStep = index;
    diagram.dataset.phase = index;
    count.textContent = '0' + (index + 1) + ' / 0' + steps.length;
    status.textContent = steps[index].dataset.title;
    description.textContent = steps[index].dataset.description;
    steps.forEach((step, position) => {
      step.setAttribute('aria-pressed', String(position === index));
      step.parentElement.dataset.progress = position < index ? 'complete' : position === index ? 'active' : 'pending';
      points[position].toggleAttribute('data-reached', position <= index);
    });
  }

  function updateScroll() {
    frame = 0;
    if (!scrollRange) return;
    const distance = scrollRange.start - timeline.getBoundingClientRect().top;
    const progress = clamp(distance / scrollRange.distance);
    render(Math.round(progress * 10000) / 10000);
  }

  function queueScroll() {
    if (!scrollRange || frame) return;
    frame = requestAnimationFrame(updateScroll);
  }

  function measure() {
    const tracking = !reducedMotion.matches;
    timeline.toggleAttribute('data-scroll', tracking);
    if (!tracking) {
      timeline.removeAttribute('data-pinned');
      scrollRange = undefined;
      caption.setAttribute('aria-live', 'polite');
      render(1);
      return;
    }

    caption.setAttribute('aria-live', 'off');
    const minTop = parseFloat(getComputedStyle(timeline).getPropertyValue('--pin-floor'));
    const verticalSpace = innerHeight - diagram.offsetHeight - minTop;
    const pinned = verticalSpace >= 10;
    const pinTop = minTop + Math.max(0, Math.round(verticalSpace / 2));
    timeline.style.setProperty('--pin-top', pinTop + 'px');
    timeline.toggleAttribute('data-pinned', pinned);
    scrollRange = pinned
      ? { start: pinTop, distance: timeline.offsetHeight - diagram.offsetHeight }
      : { start: innerHeight * 0.74, distance: Math.max(130, innerHeight * 0.45) };
    queueScroll();
  }

  steps.forEach((step, index) => {
    step.disabled = false;
    step.addEventListener('click', () => {
      const target = index === lastStep ? 1 : (index + 0.45) * phaseLength;
      if (scrollRange) {
        const start = scrollY + timeline.getBoundingClientRect().top - scrollRange.start;
        window.scrollTo({ top: Math.ceil(start + scrollRange.distance * target), behavior: 'instant' });
      } else {
        render(target);
      }
    });
  });

  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', measure, { passive: true });
  reducedMotion.addEventListener('change', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(diagram);
  measure();
}

const form = document.querySelector('.request-form');
if (form) {
  const isPreview = form.hasAttribute('data-preview');
  const fields = form.elements;
  const firstStep = form.querySelector('[data-form-step="1"]');
  const secondStep = form.querySelector('[data-form-step="2"]');
  const meters = [...form.querySelectorAll('.form-progress i')];
  const formError = form.querySelector('[data-form-error]');
  const success = document.querySelector('.form-success');
  const submitButton = secondStep.querySelector('[type="submit"]');
  const submitContent = submitButton.innerHTML;
  let step = 1;
  let inFlight = false;
  let previousAttempt;

  function syncMode() {
    const mode = fields.mode.value;
    form.querySelectorAll('[data-mode-panel]').forEach((panel) => {
      panel.hidden = mode !== panel.dataset.modePanel;
    });
  }

  function goToStep(number) {
    step = number;
    firstStep.hidden = step !== 1;
    secondStep.hidden = step !== 2;
    form.querySelector('[data-step-count]').textContent = `Шаг ${step} из 2`;
    meters.forEach((meter, index) => meter.classList.toggle('current', index < step));
    const heading = (step === 1 ? firstStep : secondStep).querySelector('h3');
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().top < 76) form.scrollIntoView({ block: 'start' });
  }

  function showFieldError(input, errorId, invalid) {
    document.getElementById(errorId).hidden = !invalid;
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    return invalid;
  }

  const decimal = (value) => /^\d{1,5}(?:[.,]\d{1,4})?$/.test(value) && Number(value.replace(',', '.')) > 0;
  const selectedAppliances = () => [...form.querySelectorAll('input[name="appliance"]:checked')];

  function newRequestId() {
    if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
  }

  function validateLoad() {
    if (fields.mode.value === 'appliances') {
      const selected = selectedAppliances();
      const custom = fields.customAppliances.value.trim();
      const valid = selected.length > 0 || custom.length > 0;
      if (showFieldError(fields.customAppliances, 'appliance-error', !valid)) {
        form.querySelector('input[name="appliance"]').focus();
        return false;
      }
      const summary = selected.map((input) => input.nextElementSibling.textContent.trim());
      if (custom) summary.push(custom);
      form.querySelector('[data-form-selection]').textContent = summary.join(', ');
      return true;
    }

    const power = fields.power.value.trim();
    const capacity = fields.capacity.value.trim();
    const invalidPower = showFieldError(fields.power, 'power-error', !decimal(power));
    const invalidCapacity = showFieldError(fields.capacity, 'capacity-error', Boolean(capacity) && !decimal(capacity));
    if (invalidPower || invalidCapacity) {
      (invalidPower ? fields.power : fields.capacity).focus();
      return false;
    }
    form.querySelector('[data-form-selection]').textContent = `${power} кВт${capacity ? ` · аккумулятор ${capacity} кВт·ч` : ''}`;
    return true;
  }

  function validateContact() {
    const phone = fields.phone.value.trim();
    const validPhone = /^[+\d() .-]{10,28}$/.test(phone) && /^\d{10,15}$/.test(phone.replace(/\D/g, ''));
    const tests = [
      [fields.phone, 'phone-error', !validPhone],
      [fields.city, 'city-error', fields.city.value.trim().length < 2]
    ];
    if (!isPreview) tests.push([fields.consent, 'consent-error', !fields.consent.checked]);
    const invalid = tests.filter(([input, id, failed]) => showFieldError(input, id, failed));
    if (invalid.length) invalid[0][0].focus();
    return !invalid.length;
  }

  function dataToSend() {
    const data = Object.fromEntries(new FormData(form));
    delete data.appliance;
    data.appliances = selectedAppliances().map((input) => input.value);
    data.source = form.dataset.source;
    data.consent = fields.consent.checked;
    const key = JSON.stringify(data);
    if (key !== previousAttempt?.key) previousAttempt = { key, id: newRequestId() };
    return { ...data, id: previousAttempt.id };
  }

  form.addEventListener('input', (event) => {
    const input = event.target;
    if (input.name === 'mode') syncMode();
    if (input.name === 'appliance' || input.name === 'customAppliances') {
      showFieldError(fields.customAppliances, 'appliance-error', false);
    }
    if (input.getAttribute('aria-invalid') && input.hasAttribute('aria-describedby')) {
      showFieldError(input, input.getAttribute('aria-describedby'), false);
    }
  });

  form.querySelector('.form-next').addEventListener('click', () => {
    if (validateLoad()) goToStep(2);
  });
  form.querySelector('.form-back').addEventListener('click', () => {
    if (!inFlight) goToStep(1);
  });
  success.querySelector('.form-reset').addEventListener('click', () => {
    form.reset();
    previousAttempt = undefined;
    syncMode();
    success.hidden = true;
    form.hidden = false;
    goToStep(1);
  });

  function showSuccess() {
    form.hidden = true;
    success.hidden = false;
    success.focus({ preventScroll: true });
    if (success.getBoundingClientRect().top < 76) success.scrollIntoView({ block: 'start' });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (inFlight) return;
    if (step === 1) {
      if (validateLoad()) goToStep(2);
      return;
    }
    if (!validateContact()) return;
    if (isPreview) {
      form.reset();
      showSuccess();
      return;
    }

    inFlight = true;
    formError.hidden = true;
    submitButton.disabled = true;
    submitButton.textContent = 'Отправляем…';
    form.setAttribute('aria-busy', 'true');
    let response;
    try {
      response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend()),
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok || !(await response.json()).ok) throw new Error('Заявка не сохранена');
      showSuccess();
    } catch {
      if (response?.status === 409) previousAttempt = undefined;
      formError.textContent = 'Не удалось сохранить заявку. Проверьте соединение и попробуйте ещё раз.';
      formError.hidden = false;
    } finally {
      inFlight = false;
      form.removeAttribute('aria-busy');
      submitButton.disabled = false;
      submitButton.innerHTML = submitContent;
    }
  });
}
