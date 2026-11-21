import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MacCalendarWidgetProps {
  onClose?: () => void;
}

export const MacCalendarWidget: React.FC<MacCalendarWidgetProps> = ({ onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const [monthStep, setMonthStep] = useState(0);

  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

  // Days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const changeMonth = (step: number, event: React.MouseEvent) => {
    event.stopPropagation();
    setMonthStep(step);
    setCurrentDate(date => new Date(date.getFullYear(), date.getMonth() + step, 1));
  };

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  // Calendar cells
  const cells = [];
  for (let i = 0; i < firstDayIndex; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  return (
    <div className="mac-calendar w-56 sm:w-60 bg-[#e8a3b8]/90 backdrop-blur-md rounded-2xl p-4 text-white shadow-[0_8px_24px_rgba(232,163,184,0.35)] border border-white/30 select-none space-y-2 relative group">
      <div className="mac-month-toolbar">
        <h3 aria-live="polite">{currentDate.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</h3>
        <button title="Previous Month" onClick={event => changeMonth(-1, event)}><ChevronLeft size={15} /></button>
        <button title="Return to current month" onClick={() => { setMonthStep(0); setCurrentDate(new Date()); }}>Today</button>
        <button title="Next Month" onClick={event => changeMonth(1, event)}><ChevronRight size={15} /></button>
        {onClose && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="mac-calendar-hide absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 text-white/80 hover:text-white text-xs font-bold transition-opacity"
            title="Hide"
          >
            ✕
          </button>
        )}
      </div>

      {/* Weekday Initials */}
      <div className="mac-weekdays grid grid-cols-7 text-center">
        {daysOfWeek.map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>

      {/* Days Numbers Grid */}
      <div key={`${year}-${month}`} data-step={monthStep}
        className="mac-calendar-days grid grid-cols-7 gap-x-0.5 text-center text-xs">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-6" />;
          }
          const isToday = isCurrentMonth && day === today.getDate();
          return (
            <div
              key={`day-${day}`}
              className="h-6 flex items-center justify-center"
            >
              {isToday ? (
                <div aria-current="date" className="mac-today">
                  {day}
                </div>
              ) : (
                <span className="mac-day">
                  {day}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
