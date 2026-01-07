"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, RefreshCw, Filter } from "lucide-react";
import { Task, TaskStats, tasksApi } from "@/lib/api";
import { Button } from "@/components/Button";
import { TaskCard } from "@/components/TaskCard";
import { TaskForm } from "@/components/TaskForm";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [filterPriority, setFilterPriority] = useState<string>("");

  // Fetch tasks and stats
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const [tasksData, statsData] = await Promise.all([
        tasksApi.getAll(0, 100, filterStatus || undefined, filterPriority || undefined),
        tasksApi.getStats(),
      ]);
      setTasks(tasksData);
      setStats(statsData);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to fetch tasks";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus, filterPriority]);

  // Handle edit
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Handle delete
  const handleDelete = async (taskId: number) => {
    if (confirm("Are you sure you want to delete this task?")) {
      try {
        await tasksApi.delete(taskId);
        toast.success("Task deleted successfully!");
        fetchTasks();
      } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to delete task";
        toast.error(message);
      }
    }
  };

  // Handle form success
  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingTask(null);
    fetchTasks();
  };

  // Handle form cancel
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Management</h1>
          <p className="text-gray-600">Organize and manage your tasks efficiently</p>
        </div>

        {/* Stats Section */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <p className="text-gray-600 text-sm font-medium mb-1">Total Tasks</p>
              <p className="text-3xl font-bold text-blue-600">{stats.total_tasks}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
              <p className="text-gray-600 text-sm font-medium mb-1">Pending</p>
              <p className="text-3xl font-bold text-yellow-600">
                {stats.by_status["pending"] || 0}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
              <p className="text-gray-600 text-sm font-medium mb-1">In Progress</p>
              <p className="text-3xl font-bold text-purple-600">
                {stats.by_status["in_progress"] || 0}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <p className="text-gray-600 text-sm font-medium mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-600">
                {stats.by_status["completed"] || 0}
              </p>
            </div>
          </div>
        )}

        {/* Controls Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="flex items-center gap-2">
                <Filter size={20} className="text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Filter:</span>
              </div>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              {/* Priority Filter */}
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="">All Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={fetchTasks}
                isLoading={loading}
                icon={<RefreshCw size={18} />}
              >
                Refresh
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setEditingTask(null);
                  setShowForm(true);
                }}
                icon={<Plus size={18} />}
              >
                New Task
              </Button>
            </div>
          </div>
        </div>

        {/* Tasks List Section */}
        <div>
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin">
                <RefreshCw size={32} className="text-blue-500" />
              </div>
              <p className="text-gray-600 mt-4">Loading tasks...</p>
            </div>
          )}

          {!loading && tasks.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-12 text-center border border-gray-200">
              <p className="text-gray-600 mb-4">No tasks found</p>
              <Button
                variant="primary"
                onClick={() => {
                  setEditingTask(null);
                  setShowForm(true);
                }}
                icon={<Plus size={18} />}
              >
                Create Your First Task
              </Button>
            </div>
          )}

          {!loading && tasks.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={editingTask || undefined}
          onSuccess={handleFormSuccess}
          onCancel={handleFormCancel}
        />
      )}
    </main>
  );
}
