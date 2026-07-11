import React from 'react';
import PriorityBadge from './PriorityBadge.jsx';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div
      className={`flex items-start gap-3 bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task._id)}
        className="mt-1 h-4 w-4 accent-primary-500 cursor-pointer"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3
            className={`font-medium text-gray-900 ${
              task.completed ? 'line-through text-gray-400' : ''
            }`}
          >
            {task.title}
          </h3>
          <PriorityBadge priority={task.priority} />
        </div>
        {task.description && (
          <p className="text-sm text-gray-500 mt-1 break-words">
            {task.description}
          </p>
        )}
        {task.dueDate && (
          <p className="text-xs text-gray-400 mt-1">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}
      </div>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="text-xs font-medium px-2 py-1 rounded-md bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="text-xs font-medium px-2 py-1 rounded-md bg-red-50 text-red-600 hover:bg-red-100 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
