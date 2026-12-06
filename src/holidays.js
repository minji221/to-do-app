import { formatDate } from './date.js';

const lunarCalendar = new Intl.DateTimeFormat('en-u-ca-dangi', {
  timeZone: 'Asia/Seoul',
  month: 'numeric',
  day: 'numeric',
});

const announcedHolidays = {
  2026: [['06-03', '전국동시지방선거']],
};

export function getKoreanHolidays(year) {
  const holidays = new Map();
  const groups = [];
  const dateAt = (month, day) => new Date(year, month - 1, day);

  function addGroup(name, dates, substitute = 'none') {
    groups.push({ name, dates, substitute });
    for (const date of dates) {
      const key = formatDate(date);
      const existing = holidays.get(key);
      holidays.set(key, existing ? `${existing} · ${name}` : name);
    }
  }

  addGroup('신정', [dateAt(1, 1)]);
  addGroup('삼일절', [dateAt(3, 1)], year >= 2022 ? 'weekend' : 'none');
  if (year >= 2026) addGroup('노동절', [dateAt(5, 1)], 'weekend');
  addGroup('어린이날', [dateAt(5, 5)], year >= 2014 ? 'weekend' : 'none');
  addGroup('현충일', [dateAt(6, 6)]);
  if (year >= 2026 || year <= 2007) {
    addGroup('제헌절', [dateAt(7, 17)], year >= 2026 ? 'weekend' : 'none');
  }
  addGroup('광복절', [dateAt(8, 15)], year >= 2021 ? 'weekend' : 'none');
  addGroup('개천절', [dateAt(10, 3)], year >= 2021 ? 'weekend' : 'none');
  if (year >= 2013) addGroup('한글날', [dateAt(10, 9)], year >= 2021 ? 'weekend' : 'none');
  addGroup('성탄절', [dateAt(12, 25)], year >= 2023 ? 'weekend' : 'none');

  if (lunarCalendar.resolvedOptions().calendar === 'dangi') {
    const lunarHolidays = {
      '1/1': ['설날', [-1, 0, 1], year >= 2014 ? 'sunday' : 'none'],
      '4/8': ['부처님 오신 날', [0], year >= 2023 ? 'weekend' : 'none'],
      '8/15': ['추석', [-1, 0, 1], year >= 2014 ? 'sunday' : 'none'],
    };

    for (let day = dateAt(1, 1); day.getFullYear() === year; day.setDate(day.getDate() + 1)) {
      // 한국 시간 정오를 기준으로 음력 날짜를 구한다.
      const koreanNoon = new Date(Date.UTC(year, day.getMonth(), day.getDate(), 3));
      const holiday = lunarHolidays[lunarCalendar.format(koreanNoon)];
      if (!holiday) continue;
      const [name, offsets, substitute] = holiday;
      addGroup(name, offsets.map((offset) => dateAt(day.getMonth() + 1, day.getDate() + offset)), substitute);
    }
  }

  const substitutes = groups.filter(({ dates, substitute }) => substitute !== 'none'
    && dates.some((date) => {
      const weekday = date.getDay();
      if (weekday === 0) return true;
      if (weekday === 6) return substitute === 'weekend';
      return holidays.get(formatDate(date)).includes(' · ');
    }));

  for (const [key, name] of announcedHolidays[year] ?? []) {
    holidays.set(`${year}-${key}`, name);
  }

  substitutes.sort((first, second) => first.dates.at(-1) - second.dates.at(-1));
  const substitutedDates = new Set();
  for (const { dates, name } of substitutes) {
    const last = dates.at(-1);
    const lastKey = formatDate(last);
    if (dates.length === 1 && substitutedDates.has(lastKey)) continue;
    if (dates.length === 1) substitutedDates.add(lastKey);
    const next = dateAt(last.getMonth() + 1, last.getDate() + 1);
    while (next.getDay() === 0 || next.getDay() === 6 || holidays.has(formatDate(next))) {
      next.setDate(next.getDate() + 1);
    }
    holidays.set(formatDate(next), `${name} 대체공휴일`);
  }

  return holidays;
}
