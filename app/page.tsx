import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import PerformanceChart from "../components/PerformanceChart";
import EarningsChart from "../components/EarningsChart";
import GenderChart from "../components/GenderChart";
import AttendanceChart from "../components/AttendanceChart";
import TodoList from "../components/TodoList";
import Calendar from "../components/Calendar";
import EventList from "../components/EventList";

const stats = [
  { label: "Enrolled Students", value: 1245, icon: "bi-mortarboard", color: "navy" },
  { label: "Active Teachers", value: 86, icon: "bi-person-video3", color: "pink" },
  { label: "Support Staff", value: 34, icon: "bi-person-badge", color: "navy" },
  { label: "Total Awards", value: 152, icon: "bi-trophy", color: "pink" },
] as const;

export default function Home() {
  return (
    <>
      <Topbar title="Dashboard" />

      <div className="row g-3">
        <div className="col-12 col-xxl-9">
          <div className="row g-3 mb-3">
            {stats.map((s) => (
              <div className="col-12 col-sm-6 col-xl-3" key={s.label}>
                <StatCard label={s.label} value={s.value} icon={s.icon} color={s.color} />
              </div>
            ))}
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-xl-5">
              <PerformanceChart />
            </div>
            <div className="col-12 col-xl-7">
              <EarningsChart />
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-md-6 col-xl-4">
              <GenderChart />
            </div>
            <div className="col-12 col-md-6 col-xl-4">
              <AttendanceChart />
            </div>
            <div className="col-12 col-xl-4">
              <TodoList />
            </div>
          </div>
        </div>
        <div className="col-12 col-xxl-3">
          <div className="right-col">
            <Calendar eventDays={[2, 5, 28]} />
            <EventList />
          </div>
        </div>
      </div>
    </>
  );
}