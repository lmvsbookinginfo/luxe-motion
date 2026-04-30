type FlatpickrInstance = {
  selectedDates: Date[];
  set: (option: string, value: unknown) => void;
  clear: () => void;
  input: HTMLInputElement;
  open: () => void;
};

type FlatpickrFactory = (element: HTMLInputElement, options: Record<string, unknown>) => FlatpickrInstance;

declare global {
  interface Window {
    flatpickr?: FlatpickrFactory;
  }
}

let flatpickrLoaderPromise: Promise<FlatpickrFactory> | null = null;

const FLATPICKR_SCRIPT_SRC = 'https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/flatpickr.min.js';

const getFlatpickr = () => window.flatpickr;

const loadFlatpickr = async () => {
  if (flatpickrLoaderPromise) return flatpickrLoaderPromise;

  flatpickrLoaderPromise = new Promise((resolve, reject) => {
    const existing = getFlatpickr();
    if (existing) {
      resolve(existing);
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>('script[data-flatpickr-loader="true"]');
    if (existingScript) {
      existingScript.addEventListener('load', () => {
        const loaded = getFlatpickr();
        if (loaded) resolve(loaded);
        else reject(new Error('Flatpickr failed to initialize'));
      });
      existingScript.addEventListener('error', () => reject(new Error('Flatpickr failed to load')));
      return;
    }

    const script = document.createElement('script');
    script.src = FLATPICKR_SCRIPT_SRC;
    script.setAttribute('data-flatpickr-loader', 'true');
    script.onload = () => {
      const loaded = getFlatpickr();
      if (loaded) resolve(loaded);
      else reject(new Error('Flatpickr failed to initialize'));
    };
    script.onerror = () => reject(new Error('Flatpickr failed to load'));
    document.head.appendChild(script);
  });

  return flatpickrLoaderPromise;
};

const isSameLocalDate = (left: Date, right: Date) =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate();

const roundUpMinutes = (date: Date, increment: number) => {
  const rounded = new Date(date);
  rounded.setSeconds(0, 0);

  const minutes = rounded.getMinutes();
  const remainder = minutes % increment;
  if (remainder !== 0) {
    rounded.setMinutes(minutes + (increment - remainder));
  }

  return rounded;
};

const formatTimeValue = (date: Date) =>
  `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

const getFlatpickrInstance = (input: HTMLInputElement | null) =>
  (input as (HTMLInputElement & { _flatpickr?: FlatpickrInstance }) | null)?._flatpickr ?? null;

const resolvePairedInputName = (inputName: string) => {
  if (inputName === 'date') return 'time';
  if (inputName === 'time') return 'date';
  if (inputName.endsWith('Date')) return inputName.replace(/Date$/, 'Time');
  if (inputName.endsWith('Time')) return inputName.replace(/Time$/, 'Date');
  return null;
};

const findPairedInput = (input: HTMLInputElement) => {
  const inputName = input.name;
  const targetName = resolvePairedInputName(inputName);
  if (!targetName) return null;
  const form = input.closest('form');
  return form?.querySelector<HTMLInputElement>(`input[name="${targetName}"]`) ?? null;
};

const configureTimeBounds = (
  datePicker: FlatpickrInstance | null,
  timePicker: FlatpickrInstance,
  minuteIncrement: number
) => {
  const now = new Date();
  const selectedDate = datePicker?.selectedDates[0] ?? null;
  const isToday = selectedDate ? isSameLocalDate(selectedDate, now) : false;
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);

  const minTime = isToday ? roundUpMinutes(now, minuteIncrement) : startOfDay;
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 0, 0);
  if (isToday && minTime > endOfToday) {
    minTime.setHours(23, 59, 0, 0);
  }
  const minTimeValue = formatTimeValue(minTime);

  timePicker.set('minTime', minTimeValue);
  timePicker.set('maxTime', '23:59');

  const selectedTime = timePicker.input.value;
  if (isToday && selectedTime && selectedTime < minTimeValue) {
    timePicker.clear();
  }
};

export const enhanceDateTimeFields = async (scope: ParentNode) => {
  const flatpickr = await loadFlatpickr();
  const minuteIncrement = 30;

  const dateInputs = Array.from(scope.querySelectorAll<HTMLInputElement>('input[type="date"]'));
  const timeInputs = Array.from(scope.querySelectorAll<HTMLInputElement>('input[type="time"]'));

  dateInputs.forEach((input) => {
    if (input.dataset.flatpickrInitialized === 'true') return;
    input.dataset.flatpickrInitialized = 'true';
    input.min = new Date().toISOString().split('T')[0] ?? '';

    const timeInput = findPairedInput(input);

    const datePicker = flatpickr(input, {
      altInput: true,
      altFormat: 'd-m-Y',
      allowInput: false,
      clickOpens: true,
      dateFormat: 'Y-m-d',
      disableMobile: true,
      minDate: 'today',
      monthSelectorType: 'static',
      nextArrow: '&rsaquo;',
      prevArrow: '&lsaquo;',
      altInputClass: 'luxe-flatpickr-input luxe-flatpickr-input-date',
      onChange: () => {
        const timePicker = getFlatpickrInstance(timeInput);
        if (timePicker) configureTimeBounds(datePicker, timePicker, minuteIncrement);
      },
      onOpen: () => {
        const timePicker = getFlatpickrInstance(timeInput);
        if (timePicker) configureTimeBounds(datePicker, timePicker, minuteIncrement);
      },
    });

    input.addEventListener('focus', () => datePicker.open());
    if (input.nextElementSibling instanceof HTMLInputElement) {
      input.nextElementSibling.addEventListener('focus', () => datePicker.open());
    }

    if (timeInput) {
      const flatpickrTime = getFlatpickrInstance(timeInput);
      if (flatpickrTime) configureTimeBounds(datePicker, flatpickrTime, minuteIncrement);
    }
  });

  timeInputs.forEach((input) => {
    if (input.dataset.flatpickrInitialized === 'true') return;
    input.dataset.flatpickrInitialized = 'true';
    input.step = String(minuteIncrement * 60);

    const dateInput = findPairedInput(input);
    const timePicker = flatpickr(input, {
      altInput: true,
      altFormat: 'H:i',
      allowInput: false,
      clickOpens: true,
      dateFormat: 'H:i',
      disableMobile: true,
      enableTime: true,
      noCalendar: true,
      time_24hr: true,
      minuteIncrement,
      altInputClass: 'luxe-flatpickr-input luxe-flatpickr-input-time',
      onOpen: () => {
        const datePicker = getFlatpickrInstance(dateInput);
        configureTimeBounds(datePicker, timePicker, minuteIncrement);
      },
    });

    input.addEventListener('focus', () => timePicker.open());
    if (input.nextElementSibling instanceof HTMLInputElement) {
      input.nextElementSibling.addEventListener('focus', () => timePicker.open());
    }

    const datePicker = getFlatpickrInstance(dateInput);
    configureTimeBounds(datePicker, timePicker, minuteIncrement);
  });
};
