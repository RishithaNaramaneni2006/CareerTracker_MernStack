
import React, { useMemo, useState } from "react";

const STATUS_STYLES = {
  Applied: {
    background: "#dbeafe",
    border: "#3b82f6",
    text: "#1e40af",
    label: "Applied",
  },
  Assessment: {
    background: "#ede9fe",
    border: "#8b5cf6",
    text: "#6d28d9",
    label: "Assessment scheduled",
  },
  Interview: {
    background: "#ffedd5",
    border: "#f97316",
    text: "#c2410c",
    label: "Interview scheduled",
  },
  Selected: {
    background: "#dcfce7",
    border: "#22c55e",
    text: "#15803d",
    label: "Selected",
  },
  Rejected: {
    background: "#fee2e2",
    border: "#ef4444",
    text: "#b91c1c",
    label: "Rejected",
  },
};

const getDateKey = (value) => {
  if (!value) return null;

  if (typeof value === "string") {
    const dateOnly = /^(\d{4}-\d{2}-\d{2})(?:$|T)/.exec(value);
    if (dateOnly) return dateOnly[1];
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
};

const getLocalDate = (year, month, day) =>
  `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

export default function Insights({ jobs = [] }) {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthName = currentMonth.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Create calendar events from saved applications.
  const events = useMemo(() => {
    const result = {};

    jobs.forEach((job) => {
      const status = job.status || "Applied";

      let eventDate;

      if (status === "Assessment") {
        eventDate =
          job.assessmentDate ||
          job.nextActionDate ||
          job.appliedDate;
      } else if (status === "Interview") {
        eventDate =
          job.interviewDate ||
          job.nextActionDate ||
          job.appliedDate;
      } else {
        eventDate = job.appliedDate;
      }

      const dateKey = getDateKey(eventDate);

      if (!dateKey) return;

      if (!result[dateKey]) {
        result[dateKey] = [];
      }

      result[dateKey].push({
        id: job._id || job.id || `${job.company}-${dateKey}`,
        company: job.company || "Company",
        role: job.role || "",
        status,
        date: dateKey,
        nextAction: job.nextAction || "",
      });
    });

    return result;
  }, [jobs]);

  // Generate calendar dates. Monday is the first day.
  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const startOffset = (firstDay.getDay() + 6) % 7;
    const totalDays = lastDay.getDate();

    const days = [];

    for (let i = 0; i < startOffset; i++) {
      days.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      days.push(day);
    }

    while (days.length % 7 !== 0) {
      days.push(null);
    }

    return days;
  }, [year, month]);

  const previousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const goToToday = () => {
    setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedDate(getLocalDate(today.getFullYear(), today.getMonth(), today.getDate()));
  };

  const getEventsForDay = (day) => {
    if (!day) return [];

    const key = getLocalDate(year, month, day);
    return events[key] || [];
  };

  const statusCounts = useMemo(() => {
    const counts = {
      Applied: 0,
      Assessment: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
    };

    jobs.forEach((job) => {
      if (counts[job.status] !== undefined) {
        counts[job.status]++;
      }
    });

    return counts;
  }, [jobs]);

  const selectedEvents = selectedDate ? events[selectedDate] || [] : [];

  return (
    <div className="insights-container">
      <style>{`
        .insights-container {
          width: 100%;
          color: #1e293b;
          font-family: inherit;
        }

        .insights-heading {
          margin-bottom: 22px;
        }

        .insights-heading h2 {
          font-size: 25px;
          margin: 0 0 7px;
          font-weight: 750;
        }

        .insights-heading p {
          color: #64748b;
          font-size: 14px;
          margin: 0;
        }

        .insights-stats {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }

        .insight-stat {
          padding: 15px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: white;
          min-width: 0;
        }

        .insight-stat span {
          display: block;
          font-size: 12px;
          color: #64748b;
          margin-bottom: 8px;
        }

        .insight-stat strong {
          font-size: 25px;
        }

        .calendar-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);
        }

        .calendar-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .calendar-toolbar h3 {
          font-size: 21px;
          margin: 0;
          font-weight: 700;
        }

        .calendar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .calendar-actions button {
          border: 1px solid #e2e8f0;
          background: white;
          padding: 8px 13px;
          border-radius: 8px;
          cursor: pointer;
          color: #334155;
          font-weight: 600;
        }

        .calendar-actions button:hover {
          background: #f1f5f9;
        }

        .calendar-weekdays,
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 8px;
        }

        .calendar-weekdays {
          margin-bottom: 9px;
        }

        .calendar-weekdays div {
          text-align: center;
          padding: 10px 2px;
          font-size: 12px;
          font-weight: 700;
          color: #64748b;
        }

        .calendar-day {
          min-width: 0;
          min-height: 112px;
          padding: 9px 7px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #f8fafc;
          text-align: left;
          cursor: pointer;
          transition: 0.15s ease;
          overflow: hidden;
        }

        .calendar-day:hover {
          border-color: #94a3b8;
          transform: translateY(-2px);
        }

        .calendar-day.empty {
          background: transparent;
          border: none;
          cursor: default;
        }

        .calendar-day.today {
          outline: 2px solid #2563eb;
          outline-offset: -2px;
        }

        .calendar-day.selected {
          box-shadow: inset 0 0 0 2px #0f172a;
        }

        .day-number {
          font-size: 13px;
          font-weight: 750;
          color: #334155;
          margin-bottom: 7px;
        }

        .calendar-event {
          padding: 6px;
          border-radius: 6px;
          margin-top: 5px;
          border-left: 3px solid;
          overflow: hidden;
          overflow-wrap: anywhere;
        }

        .calendar-event strong {
          display: block;
          font-size: 11px;
          line-height: 1.35;
          font-weight: 750;
        }

        .calendar-event span {
          display: block;
          font-size: 10px;
          line-height: 1.35;
          margin-top: 3px;
        }

        .more-events {
          font-size: 10px;
          font-weight: 700;
          margin-top: 5px;
          color: #334155;
        }

        .calendar-legend {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 20px;
          padding-top: 15px;
          border-top: 1px solid #e2e8f0;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #475569;
        }

        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: 3px;
        }

        .selected-date-panel {
          margin-top: 20px;
          border: 1px solid #e2e8f0;
          padding: 17px;
          border-radius: 12px;
          background: #f8fafc;
        }

        .selected-date-panel h4 {
          margin: 0 0 12px;
          font-size: 16px;
        }

        .selected-event {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          padding: 12px;
          margin-top: 8px;
        }

        .selected-event strong {
          font-size: 14px;
        }

        .selected-event small {
          display: block;
          color: #64748b;
          margin-top: 4px;
        }

        .selected-event-label {
          padding: 6px 9px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
        }

        .no-events {
          color: #64748b;
          font-size: 13px;
        }

        @media(max-width: 900px) {
          .insights-stats {
            grid-template-columns: repeat(3, 1fr);
          }

          .calendar-day {
            min-height: 95px;
          }
        }

        @media(max-width: 600px) {
          .calendar-card {
            padding: 10px;
          }

          .calendar-grid,
          .calendar-weekdays {
            gap: 3px;
          }

          .calendar-day {
            min-height: 78px;
            padding: 5px 3px;
            border-radius: 6px;
          }

          .day-number {
            font-size: 11px;
          }

          .calendar-event {
            padding: 4px 3px;
            margin-top: 3px;
          }

          .calendar-event strong {
            font-size: 9px;
          }

          .calendar-event span {
            font-size: 8px;
          }

          .calendar-weekdays div {
            font-size: 10px;
          }

          .insights-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="insights-heading">
        <h2>Career Insights</h2>
        <p>Track your job applications and upcoming career activities.</p>
      </div>

      <div className="insights-stats">
        {Object.entries(STATUS_STYLES).map(([status, style]) => (
          <div className="insight-stat" key={status}>
            <span>{style.label}</span>
            <strong style={{ color: style.text }}>
              {statusCounts[status]}
            </strong>
          </div>
        ))}
      </div>

      <div className="calendar-card">
        <div className="calendar-toolbar">
          <h3>{monthName}</h3>

          <div className="calendar-actions">
            <button onClick={previousMonth}>←</button>
            <button onClick={goToToday}>Today</button>
            <button onClick={nextMonth}>→</button>
          </div>
        </div>

        <div className="calendar-weekdays">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day) => (
              <div key={day}>{day}</div>
            )
          )}
        </div>

        <div className="calendar-grid">
          {calendarDays.map((day, index) => {
            if (!day) {
              return (
                <div
                  key={`empty-${index}`}
                  className="calendar-day empty"
                />
              );
            }

            const dateKey = getLocalDate(year, month, day);
            const dayEvents = getEventsForDay(day);
            const isToday =
              dateKey ===
              getLocalDate(
                today.getFullYear(),
                today.getMonth(),
                today.getDate()
              );

            const isSelected = selectedDate === dateKey;

            // Apply the event status color to the WHOLE date cell.
            const primaryEvent = dayEvents[0];
            const style = primaryEvent
              ? STATUS_STYLES[primaryEvent.status]
              : null;

            return (
              <button
                key={dateKey}
                className={`calendar-day ${
                  isToday ? "today" : ""
                } ${isSelected ? "selected" : ""}`}
                onClick={() => setSelectedDate(dateKey)}
                style={
                  style
                    ? {
                        background: style.background,
                        borderColor: style.border,
                      }
                    : {}
                }
              >
                <div
                  className="day-number"
                  style={style ? { color: style.text } : {}}
                >
                  {day}
                </div>

                {dayEvents.slice(0, 2).map((event) => {
                  const eventStyle =
                    STATUS_STYLES[event.status] ||
                    STATUS_STYLES.Applied;

                  return (
                    <div
                      key={event.id}
                      className="calendar-event"
                      style={{
                        background: eventStyle.background,
                        borderColor: eventStyle.border,
                        color: eventStyle.text,
                      }}
                    >
                      <strong>{event.company}</strong>
                      <span>
                        {eventStyle.label}
                      </span>
                    </div>
                  );
                })}

                {dayEvents.length > 2 && (
                  <div className="more-events">
                    +{dayEvents.length - 2} more
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="calendar-legend">
          {Object.entries(STATUS_STYLES).map(([status, style]) => (
            <div className="legend-item" key={status}>
              <div
                className="legend-color"
                style={{ background: style.border }}
              />
              {style.label}
            </div>
          ))}
        </div>
      </div>

      {selectedDate && (
        <div className="selected-date-panel">
          <h4>
            Activities on{" "}
            {new Date(
              Number(selectedDate.slice(0, 4)),
              Number(selectedDate.slice(5, 7)) - 1,
              Number(selectedDate.slice(8, 10))
            ).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </h4>

          {selectedEvents.length === 0 ? (
            <p className="no-events">
              No application activities on this date.
            </p>
          ) : (
            selectedEvents.map((event) => {
              const style =
                STATUS_STYLES[event.status] ||
                STATUS_STYLES.Applied;

              return (
                <div className="selected-event" key={event.id}>
                  <div>
                    <strong>{event.company}</strong>
                    <small>{event.role}</small>
                  </div>

                  <span
                    className="selected-event-label"
                    style={{
                      background: style.background,
                      color: style.text,
                    }}
                  >
                    {style.label}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
