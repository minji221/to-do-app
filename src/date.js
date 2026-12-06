export const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

export function formatDate(date) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getMonth(date, offset = 0) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

export function getMonthCells(month) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const start = month.getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const cellCount = Math.ceil((start + days) / 7) * 7;

  return Array.from({ length: cellCount }, (_, index) => {
    const day = index - start + 1;
    if (day < 1 || day > days) return null;
    return { day, value: formatDate(new Date(year, monthIndex, day)) };
  });
}

export function formatDateLabel(value) {
  const [year, month, day] = value.split('-').map(Number);
  const weekday = weekdays[new Date(year, month - 1, day).getDay()];
  return `${month}월 ${day}일 (${weekday})`;
}
