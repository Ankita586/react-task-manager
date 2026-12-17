import { useState } from "react";

const Tasks = () => {
  // State: Stores all tasks
  const [tasks, setTasks] = useState([]);

  // State: Controls the task title and date input fields
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");

  

  // Add a new task to the task list
  const handleAddTask = (e) => {
    e.preventDefault();

    // Prevent adding an empty task
    if (!taskTitle.trim()) return;

    // Create a new task object
    const newTask = {
      id: Date.now(),
      title: taskTitle.trim(),
      date: taskDate,
      completed: false,
    };

    // Add the new task without modifying the existing array
    setTasks((prevTasks) => [...prevTasks, newTask]);

    // Reset input fields after adding the task
    setTaskTitle("");
    setTaskDate("");
  };

  // Toggle the completion status of a task
  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Delete a task using its unique ID
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Sort tasks: pending tasks first, completed tasks last
  const sortedTasks = [...tasks].sort((a, b) => a.completed - b.completed);


//Create the grouped data
  const groupedDates = [
    ...new Set(sortedTasks.map((task) => task.date)),
  ].sort();
const groupedTasks = tasks.reduce((groups, task) => {
  const date = task.date;

  if (!groups[date]) {
    groups[date] = [];
  }

  groups[date].push(task);

  return groups;
}, {});

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Page Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>

        <p className="text-gray-500 mt-2">
          Organize your day, one task at a time.
        </p>
      </div>

      {/* Add Task Form */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 mb-8">
        <h2 className="text-lg font-semibold mb-4">Add a New Task</h2>

        <form onSubmit={handleAddTask}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Task Title Input */}
            <input
              type="text"
              placeholder="Enter your task"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Task Date Input */}
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3"
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>

      {/* Task List Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {/* Task List Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-semibold">Your Tasks</h2>

          <span className="text-sm text-gray-500">{tasks.length} Tasks</span>
        </div>

        {/* Conditional Rendering: Empty State or Task List */}
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No tasks yet. Add your first task!
          </p>
        ) : (
          <div className="space-y-3">
            {/* Render Each Task */}
            {sortedTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3">
                {/* Completion Checkbox */}
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />

                {/* Task Title */}
                <span
                  className={task.completed ? "line-through text-gray-400" : ""}
                >
                  {task.title}
                </span>

                {/* Delete Button */}
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tasks;
