import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MacCalendarWidgetProps {
  onClose?: () => void;
}

export const MacCalendarWidget: React.FC<MacCalendarWidgetProps> = ({ onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec",
    "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"
  ];
  const englishMonthNames = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december"
  ];

  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

  // Days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const prevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentDate(new Date(year, month + 1, 1));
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
    <div className="w-56 sm:w-60 bg-[#e8a3b8]/90 backdrop-blur-md rounded-2xl p-4 text-white shadow-[0_8px_24px_rgba(232,163,184,0.35)] border border-white/30 select-none space-y-2 relative group">
      {/* Month Header in Cursive Script (like in photo) */}
      <div className="flex items-center justify-between px-1">
        <button
          onClick={prevMonth}
          className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-white/20 rounded-full transition-opacity text-white"
          title="Previous Month"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <h3 className="font-['Caveat'] text-2xl font-bold tracking-wide text-white lowercase">
          {englishMonthNames[month]}
        </h3>

        <button
          onClick={nextMonth}
          className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-white/20 rounded-full transition-opacity text-white"
          title="Next Month"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        {onClose && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-white/80 hover:text-white text-xs font-bold transition-opacity"
            title="Hide"
          >
            ✕
          </button>
        )}
      </div>

      {/* Weekday Initials */}
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-white/80 tracking-wider">
        {daysOfWeek.map((d, i) => (
          <span key={`${d}-${i}`}>{d}</span>
        ))}
      </div>

      {/* Days Numbers Grid */}
      <div className="grid grid-cols-7 gap-y-1 gap-x-0.5 text-center text-xs">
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
                <div className="w-6 h-6 rounded-full bg-white text-[#d67b96] font-bold text-[11px] flex items-center justify-center shadow-xs">
                  {day}
                </div>
              ) : (
                <span className="text-white/90 text-[11px] font-medium">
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
