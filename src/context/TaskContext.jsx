import { createContext, useState } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {

  const [tasks, setTasks] = useState([]);

  // Add task
  const addTask = (title, date) => {
    const newTask = {
      id: Date.now(),
      title,
      date,
      completed: false
    };

    setTasks(prev => [...prev, newTask]);
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Edit task
  const editTask = (id, title, date) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, title, date }
          : task
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        editTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}