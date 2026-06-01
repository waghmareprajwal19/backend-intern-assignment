import { FormEvent, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError, Task, taskApi } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await taskApi.list({
        status: statusFilter || undefined,
        search: search || undefined,
      });
      setTasks(res.data!.tasks);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await taskApi.create({ title, description: description || undefined });
      setTitle("");
      setDescription("");
      setSuccess("Task created successfully");
      loadTasks();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to create task");
    }
  };

  const handleStatusChange = async (task: Task, status: string) => {
    setError("");
    try {
      await taskApi.update(task.id, { status });
      setSuccess("Task updated");
      loadTasks();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to update task");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this task?")) return;
    setError("");
    try {
      await taskApi.delete(id);
      setSuccess("Task deleted");
      loadTasks();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to delete task");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>Task Dashboard</h1>
          <p style={{ color: "#64748b" }}>
            {user?.name} · {user?.role}
            {user?.role === "ADMIN" && " (sees all tasks)"}
          </p>
        </div>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ marginBottom: "1rem" }}>Create task</h2>
        <form onSubmit={handleCreate}>
          <div className="form-group">
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" type="submit">
            Add task
          </button>
        </form>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
          <div className="form-group" style={{ flex: 1, minWidth: 160, marginBottom: 0 }}>
            <label>Filter status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All</option>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>
          <div className="form-group" style={{ flex: 2, minWidth: 200, marginBottom: 0 }}>
            <label>Search</label>
            <input
              placeholder="Search title or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <h2 style={{ marginBottom: "1rem" }}>Your tasks</h2>

        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p style={{ color: "#64748b" }}>No tasks yet. Create one above.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="task-item">
              <div>
                <h3>{task.title}</h3>
                {task.description && (
                  <p style={{ color: "#64748b", marginBottom: "0.5rem" }}>
                    {task.description}
                  </p>
                )}
                <span className={`badge badge-${task.status.toLowerCase()}`}>
                  {task.status.replace("_", " ")}
                </span>
                {user?.role === "ADMIN" && task.user && (
                  <p style={{ fontSize: "0.8rem", color: "#94a3b8", marginTop: "0.35rem" }}>
                    Owner: {task.user.name} ({task.user.email})
                  </p>
                )}
              </div>
              <div className="actions">
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task, e.target.value)}
                >
                  <option value="PENDING">Pending</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="COMPLETED">Completed</option>
                </select>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
