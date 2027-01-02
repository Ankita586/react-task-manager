import { useState } from "react";

function TaskCard({ task, deleteTask, toggleTask, editTask }) {

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [date, setDate] = useState(task.date);

  const handleSave = () => {
    if (!title.trim() || !date) return;

    editTask(task.id, title.trim(), date);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4">

      <div className="flex flex-1 items-center gap-3">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="h-4 w-4 accent-violet-600"
        />

        {isEditing ? (

          <div className="flex flex-1 flex-wrap gap-2">

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="min-w-0 flex-1 rounded-lg border px-3 py-2"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border px-3 py-2"
            />

            <button
              onClick={handleSave}
              className="rounded-lg bg-violet-600 px-3 py-2 text-white"
            >
              Save
            </button>

            <button
              onClick={() => {
                setTitle(task.title);
                setDate(task.date);
                setIsEditing(false);
              }}
              className="rounded-lg bg-gray-100 px-3 py-2"
            >
              Cancel
            </button>

          </div>

        ) : (

          <div>
            <h3 className={`font-medium ${
              task.completed
                ? "text-gray-400 line-through"
                : "text-gray-800"
            }`}>
              {task.title}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              {task.date}
            </p>
          </div>

        )}

      </div>

      {!isEditing && (
        <div className="flex gap-3">

          <button
            onClick={() => setIsEditing(true)}
            className="text-sm text-violet-600 hover:underline"
          >
            Edit
          </button>

          <button
            onClick={() => deleteTask(task.id)}
            className="text-sm text-red-500 hover:underline"
          >
            Delete
          </button>

        </div>
      )}

    </div>
  );
}

export default TaskCard;