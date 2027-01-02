import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import { TaskContext } from "../context/TaskContext";
function Tasks() {
  const { tasks, addTask, deleteTask, toggleTask, editTask } =
    useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !date) return;

    addTask(title.trim(), date);

    setTitle("");
    setDate("");
  };

  // Group tasks by date
  const groupedTasks = tasks.reduce((groups, task) => {
    if (!groups[task.date]) {
      groups[task.date] = [];
    }

    groups[task.date].push(task);

    return groups;
  }, {});

  const sortedDates = Object.keys(groupedTasks).sort();

  const formatDate = (date) => {
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>

        <p className="mt-2 text-gray-500">Organize your daily tasks.</p>
      </div>

      {/* Add Task Form */}

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-4 rounded-xl border bg-white p-6"
      >
        <input
          type="text"
          placeholder="Enter task name..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="min-w-48 flex-1 rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-violet-500"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-violet-500"
        />

        <button
          type="submit"
          className="rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
        >
          + Add Task
        </button>
      </form>

      {/* Date-wise Task Groups */}

      <div className="space-y-8">
        {sortedDates.length === 0 ? (
          <div className="rounded-xl border border-dashed p-10 text-center">
            <h2 className="font-semibold text-gray-700">No tasks yet</h2>

            <p className="mt-2 text-sm text-gray-500">
              Add your first task to get started.
            </p>
          </div>
        ) : (
          sortedDates.map((date) => (
            <div key={date}>
              <h2 className="mb-4 font-semibold text-gray-700">
                {formatDate(date)}
              </h2>

              <div className="space-y-3">
                {groupedTasks[date].map((task) => (
                  <div key={task.id} className="space-y-2">
                    <TaskCard
                      task={task}
                      deleteTask={deleteTask}
                      toggleTask={toggleTask}
                      editTask={editTask}
                    />

                    <div className="px-2">
                      <Link
                        to={`/tasks/${task.id}`}
                        className="text-xs text-violet-600 hover:underline"
                      >
                        View details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Tasks;
