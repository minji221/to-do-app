import { useMemo } from 'react';
import { formatDateLabel, getMonthCells, weekdays } from '../date.js';
import { getKoreanHolidays } from '../holidays.js';
import { priorityLabels } from '../priority.js';

export default function Calendar({ month, today, selectedDate, dayStatus, onSelect, onMove, onToday }) {
  const year = month.getFullYear();
  const monthLabel = `${year}년 ${month.getMonth() + 1}월`;
  const holidays = useMemo(() => getKoreanHolidays(year), [year]);

  return (
    <section className="calendar" aria-label="달력">
      <header className="calendar-header">
        <h1 aria-live="polite">{monthLabel}</h1>
        <div className="calendar-actions">
          <button type="button" className="today-button" onClick={onToday}>오늘</button>
          <button type="button" aria-label="이전 달" onClick={() => onMove(-1)}>‹</button>
          <button type="button" aria-label="다음 달" onClick={() => onMove(1)}>›</button>
        </div>
      </header>
      <div className="calendar-grid" aria-hidden="true">
        {weekdays.map((day, index) => (
          <span className="weekday" data-weekday={index} key={day}>{day}</span>
        ))}
      </div>
      <div className="calendar-grid">
        {getMonthCells(month).map((cell, index) => {
          if (!cell) return <span key={index} aria-hidden="true" />;

          const status = dayStatus.get(cell.value);
          const dateLabel = formatDateLabel(cell.value);
          const allDone = status?.pending === -1;
          const priority = allDone ? status.completed : status?.pending;
          const statusLabel = allDone ? '할 일 모두 완료' : '남은 할 일 있음';
          const holiday = holidays.get(cell.value);
          const accessibleLabel = [
            dateLabel,
            holiday,
            status && statusLabel,
            status && priorityLabels[priority],
          ].filter(Boolean).join(', ');

          return (
            <button
              key={cell.value}
              className="calendar-day"
              type="button"
              aria-label={accessibleLabel}
              data-weekday={index % 7}
              data-holiday={Boolean(holiday)}
              title={holiday}
              aria-current={cell.value === today ? 'date' : undefined}
              aria-pressed={cell.value === selectedDate}
              onClick={() => onSelect(cell.value)}
            >
              {cell.day}
              {status && (
                <span
                  className="calendar-dot"
                  data-priority={priority}
                  data-done={allDone}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
