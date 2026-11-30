type EventItem = {
  id: number;
  date: string;
  time: string;
  name: string;
  target: string;
};

const events: EventItem[] = [
  { id: 1, date: "March 2", time: "09:00 AM - 12:00 PM", name: "Annual Sport Competition", target: "All Classes" },
  { id: 2, date: "March 5", time: "02:00 PM - 04:00 PM", name: "Parent-Teacher Meeting", target: "7A, 7B" },
  { id: 3, date: "March 28", time: "09:00 AM - 05:00 PM", name: "Annual Science Fair", target: "All Classes" },
];

export default function EventList() {
  return (
    <div className="events-card">
      <h2 className="chart-title">Events</h2>

      {events.map((e) => (
        <div className="event-item" key={e.id}>
          <div className="event-meta">
            <span className="event-badge">{e.date}</span>
            <span>{e.time}</span>
          </div>
          <p className="event-name">{e.name}</p>
          <p className="event-target">
            <i className="bi bi-people me-1"></i>
            {e.target}
          </p>
        </div>
      ))}
    </div>
  );
}