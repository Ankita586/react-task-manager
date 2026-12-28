import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Dashboard tasks={tasks} />}
        />

        <Route
          path="/tasks"
          element={<Tasks tasks={tasks} setTasks={setTasks} />}
        />
      </Routes>
    </>
  );
}

export default App;