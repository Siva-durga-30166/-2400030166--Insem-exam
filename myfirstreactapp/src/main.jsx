import React, { useState } from "react";

const events = [
  { date: "2025-10-12", title: "Team Meeting", description: "Discuss project updates." },
  { date: "2025-10-15", title: "Workshop", description: "AI & ML workshop at 10 AM." },
  { date: "2025-10-20", title: "Presentation", description: "Final presentation of IoT project." },
];

export default function InteractiveCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDateClick = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateStr);
  };

  const filteredEvents = events.filter((e) => e.date === selectedDate);

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-2 text-center">
        {today.toLocaleString("default", { month: "long" })} {year}
      </h2>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isSelected = selectedDate === dateStr;

          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              className={`p-2 rounded-full ${
                isSelected ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-blue-100"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div className="bg-gray-100 p-3 rounded-lg">
          <h3 className="font-semibold text-lg mb-2">Events on {selectedDate}</h3>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
              <div key={index} className="border-t border-gray-300 mt-2 pt-2">
                <p className="font-bold">{event.title}</p>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events for this date.</p>
          )}
        </div>
      )}
    </div>
  );
}
