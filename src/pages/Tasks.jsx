
import { useState } from "react";
import TaskCard from "../components/TaskCard";

function Tasks({ tasks, setTasks }) {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const [filter, setFilter] = useState("all");

  const [editingTask, setEditingTask] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedDate, setEditedDate] = useState("");

  // Get unique dates from tasks
  const allDates = tasks.map((task) => task.date);

  const dates = allDates.filter(
    (date, index) => date && allDates.indexOf(date) === index
  );

  // Get tasks for selected date
  const selectedTasks = tasks.filter(
    (task) => task.date === selectedDate
  );

  // Apply status filter
  const filteredTasks = selectedTasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  // Add task
  function handleAddTask(e) {
    e.preventDefault();

    if (taskTitle.trim() === "" || taskDate === "") return;

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      completed: false,
      date: taskDate,
    };

    setTasks([...tasks, newTask]);

    setSelectedDate(taskDate);
    setTaskTitle("");
  }

  // Complete task
  function handleToggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete task
  function handleDeleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // Edit task
  function handleEdit(task) {
    setEditingTask(task);
    setEditedTitle(task.title);
    setEditedDate(task.date);
  }

  // Update task
  function handleUpdateTask(e) {
    e.preventDefault();

    if (editedTitle.trim() === "" || editedDate === "") return;

    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id
          ? {
              ...task,
              title: editedTitle,
              date: editedDate,
            }
          : task
      )
    );

    setSelectedDate(editedDate);
    setEditingTask(null);
    setEditedTitle("");
    setEditedDate("");
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

      <h2 className="text-2xl font-bold text-slate-800">
        My Tasks
      </h2>

      <p className="text-slate-500 text-sm mt-1 mb-6">
        Plan your tasks day by day.
      </p>

      {/* Add task */}
      <form
        onSubmit={handleAddTask}
        className="bg-white border rounded-xl p-4 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          placeholder="Enter task..."
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          className="flex-1 min-w-0 border rounded-lg px-3 py-3"
        />

        <input
          type="date"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
          required
          className="border rounded-lg px-3 py-3"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg px-5 py-3"
        >
          Add Task
        </button>
      </form>

      {/* Date boxes */}
      <div className="mt-8">
        <h3 className="font-semibold text-lg mb-4">
          Your Schedule
        </h3>

        {dates.length === 0 ? (
          <p className="text-slate-400 text-sm">
            No scheduled tasks yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">

            {dates.map((date) => (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`border rounded-xl p-4 text-left ${
                  selectedDate === date
                    ? "border-blue-500 bg-blue-50"
                    : "bg-white hover:border-blue-300"
                }`}
              >
                <p className="text-sm text-slate-500">
                  {date}
                </p>

                <p className="text-lg font-bold mt-1">
                  {tasks.filter((task) => task.date === date).length} Tasks
                </p>
              </button>
            ))}

          </div>
        )}
      </div>

      {/* Tasks for selected date */}
      <div className="mt-8">

        <h3 className="font-semibold text-lg mb-4">
          Tasks for {selectedDate || "Select a date"}
        </h3>

        {/* Status filters */}
        <div className="flex flex-wrap gap-2 mb-5">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>

        {/* Task list */}
        <div className="space-y-3">

          {filteredTasks.length === 0 ? (
            <p className="text-slate-400">
              Select a date to see your tasks.
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div key={task.id}>

                <TaskCard
                  task={task}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                  onEdit={handleEdit}
                />

                {editingTask?.id === task.id && (
                  <form
                    onSubmit={handleUpdateTask}
                    className="flex flex-col sm:flex-row gap-2 mt-3 p-3 border rounded-lg"
                  >
                    <input
                      value={editedTitle}
                      onChange={(e) => setEditedTitle(e.target.value)}
                      className="flex-1 min-w-0 border rounded-lg p-2"
                    />

                    <input
                      type="date"
                      value={editedDate}
                      onChange={(e) => setEditedDate(e.target.value)}
                      required
                      className="border rounded-lg p-2"
                    />

                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg">
                      Save
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingTask(null)}
                      className="border px-4 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                  </form>
                )}

              </div>
            ))
          )}

        </div>
      </div>

    </section>
  );
}

export default Tasks;
