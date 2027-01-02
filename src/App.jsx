import { BrowserRouter, Routes, Route } from "react-router-dom";

import { TaskProvider } from "./context/TaskContext";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import TaskDetails from "./pages/TaskDetails";
import NotFound from "./pages/NotFound";

function App() {

  return (
    <TaskProvider>

      <BrowserRouter>

        <Navbar />

        <main className="mx-auto max-w-6xl px-8 py-10">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/tasks" element={<Tasks />} />

            <Route path="/tasks/:id" element={<TaskDetails />} />

            <Route path="*" element={<NotFound />} />

          </Routes>

        </main>

      </BrowserRouter>

    </TaskProvider>
  );
}

export default App;