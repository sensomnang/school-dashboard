"use client";

import { useState } from "react";

type CalendarProps = {
  eventDays?: number[]; // ថ្ងៃដែលមានព្រឹត្តិការណ៍ (ក្នុងខែដែលកំពុងបង្ហាញ)
  initialYear?: number;
  initialMonth?: number; // 0 = មករា
  today?: number;
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const dows = ["S", "M", "T", "W", "T", "F", "S"];

type Cell = { day: number; other: boolean };

export default function Calendar({
  eventDays = [],
  initialYear = 2035,
  initialMonth = 2,
  today = 15,
}: CalendarProps) {
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(initialMonth);

  function prevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  // ===== គណនាក្រឡា =====
  const firstWeekday = new Date(year, month, 1).getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: Cell[] = [];

  // ថ្ងៃចុងខែមុន
  for (let i = firstWeekday - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, other: true });
  }
  // ថ្ងៃក្នុងខែនេះ
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, other: false });
  }
  // ថ្ងៃដើមខែបន្ទាប់ (បំពេញឱ្យគ្រប់ជួរ)
  let next = 1;
  while (cells.length % 7 !== 0) {
    cells.push({ day: next++, other: true });
  }

  const isDefaultMonth = year === initialYear && month === initialMonth;

  return (
    <div className="calendar-card">
      <div className="calendar-header">
        <h2 className="calendar-title">
          {monthNames[month]} {year}
        </h2>
        <div className="calendar-nav">
          <button onClick={prevMonth} aria-label="Previous month">
            <i className="bi bi-chevron-left"></i>
          </button>
          <button onClick={nextMonth} aria-label="Next month">
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {dows.map((d, i) => (
          <div className="calendar-dow" key={i}>
            {d}
          </div>
        ))}

        {cells.map((c, i) => {
          const isEvent = !c.other && isDefaultMonth && eventDays.includes(c.day);
          const isToday = !c.other && isDefaultMonth && c.day === today;
          const cls = [
            "calendar-day",
            c.other ? "other" : "",
            isEvent ? "event" : "",
            isToday ? "today" : "",
          ].join(" ");

          return (
            <div key={i}>
              <div className={cls}>{c.day}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}