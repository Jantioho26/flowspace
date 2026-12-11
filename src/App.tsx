
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Overview from "./components/dashboard/Overview";
import Tasks from "./pages/Tasks";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Settings from "./pages/Settings";


function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("flowspace-theme") || "forest";

    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);
  return (
    <BrowserRouter>
   <div
  className="flex min-h-screen"
  style={{ backgroundColor: "var(--app-bg)" }}
>
        <Sidebar />

        <main className="min-w-0 flex-1">
          <Header />

          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetails />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
