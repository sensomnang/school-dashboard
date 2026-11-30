type TopbarProps = {
  title: string;
};

export default function Topbar({ title }: TopbarProps) {
  return (
    <header className="topbar">
      <h1 className="topbar-title">{title}</h1>

      <div className="topbar-right">
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input type="text" placeholder="Search anything" />
        </div>

        <button className="icon-btn" aria-label="Settings">
          <i className="bi bi-gear"></i>
        </button>

        <button className="icon-btn" aria-label="Notifications">
          <i className="bi bi-bell"></i>
          <span className="dot"></span>
        </button>

        <div className="user-box">
          <div className="user-avatar">OH</div>
          <div>
            <p className="user-name">Oscar Hansen</p>
            <p className="user-role">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}