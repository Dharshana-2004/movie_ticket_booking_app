import "./TheatreSelection.css";

const getNextDates = (count = 7) => {
  const days = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      full: d.toISOString().split("T")[0],
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      date: d.getDate(),
      month: d.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return days;
};

function DateSelector({ selectedDate, onSelectDate }) {
  const dates = getNextDates();

  return (
    <div className="date-selector">
      {dates.map((d) => (
        <button
          key={d.full}
          className={`date-pill ${selectedDate === d.full ? "active" : ""}`}
          onClick={() => onSelectDate(d.full)}
        >
          <span className="day">{d.day}</span>
          <span className="date">{d.date}</span>
          <span className="month">{d.month}</span>
        </button>
      ))}
    </div>
  );
}

export default DateSelector;