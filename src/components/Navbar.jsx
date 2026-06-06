function Navbar({ activePage, setActivePage }) {
  const tabs = [
    "about",
    "resume",
    "portfolio",
    "certificates",
    "contact",
  ];

  return (
    <div className="top-nav">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={
            activePage === tab
              ? "nav-btn active"
              : "nav-btn"
          }
          onClick={() => setActivePage(tab)}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default Navbar;