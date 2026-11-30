type StatCardProps = {
  label: string;
  value: number;
  icon: string;
  color: "navy" | "pink";
};

export default function StatCard({ label, value, icon, color }: StatCardProps) {
  return (
    <div className="stat-card">
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value.toLocaleString()}</p>
      </div>
      <div className={`stat-icon ${color}`}>
        <i className={`bi ${icon}`}></i>
      </div>
    </div>
  );
}