import { useState } from "react";
import "./styles/main.css";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

function App() {
  const [activePage, setActivePage] = useState("about");

  const renderPage = () => {
    switch (activePage) {
      case "resume":
        return <Resume />;
      case "portfolio":
        return <Portfolio />;
      case "certificates":
        return <Certificates />;
      case "contact":
        return <Contact />;
      default:
        return <About />;
    }
  };

  return (
    <div className="app">
      <Sidebar />

      <div className="main-content">
        <Navbar
          activePage={activePage}
          setActivePage={setActivePage}
        />

        {renderPage()}
      </div>
    </div>
  );
}

export default App;