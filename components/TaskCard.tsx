"use client";

import { Task } from "@/lib/api";
import { Edit2, Trash2, Calendar, AlertCircle } from "lucide-react";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const statusColors = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    in_progress: "bg-blue-100 text-blue-800 border-blue-200",
    completed: "bg-green-100 text-green-800 border-green-200",
    cancelled: "bg-red-100 text-red-800 border-red-200",
  };

  const priorityColors = {
    low: "text-gray-600",
    medium: "text-yellow-600",
    high: "text-orange-600",
    critical: "text-red-600",
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-5 border border-gray-200 hover:border-blue-300">
      {/* Header with Title and Actions */}
      <div className="flex justify-between items-start gap-4 mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-600 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Edit task"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <div className="mb-4 pb-4 border-b border-gray-100">
          <p className="text-sm text-gray-600 line-clamp-3">
            {task.description}
          </p>
        </div>
      )}

      {/* Status and Priority Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium border ${
            statusColors[task.status]
          }`}
        >
          {task.status.replace("_", " ")}
        </span>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${priorityColors[task.priority]}`}
        >
          <AlertCircle size={14} />
          {task.priority}
        </span>
      </div>

      {/* Footer with Timestamps */}
      <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1">
          <Calendar size={14} />
          <span>Created: {formatDate(task.created_at)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar size={14} />
          <span>Updated: {formatDate(task.updated_at)}</span>
        </div>
      </div>
    </div>
  );
}
