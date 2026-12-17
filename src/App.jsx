import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
const App=()=> {
 const [activePage, setActivePage] = useState("Dashboard");
  return (
   <div className="min-h-screen bg-gray-50">

            <Navbar 
            activePage={activePage}
                setActivePage={setActivePage}
                />
            {activePage === "Dashboard" && <Dashboard />}

            {activePage === "Tasks" && <Tasks />}
            
        </div>  
  )
}

export default App;