
function TaskCard({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-center">
      <div>
        <h3
          className={`font-semibold ${
            task.completed
              ? "line-through text-slate-400"
              : "text-slate-800"
          }`}
        >
          {task.title}
        </h3>

        <p className="text-sm text-slate-400 mt-1">
          {task.completed ? "Completed" : "Pending"}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => onEdit(task)}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          Edit
        </button>

        <button
          onClick={() => onToggle(task.id)}
          className="text-sm text-blue-600"
        >
          {task.completed ? "undo" : "Complete"}
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="text-sm text-red-500"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
