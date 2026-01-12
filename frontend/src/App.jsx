import { useEffect, useState } from "react";

function App() {
  const API = "http://127.0.0.1:8000";

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await fetch(`${API}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await fetch(`${API}/tasks?title=${title}`, { method: "POST" });
    setTitle("");
    fetchTasks();
  };

  const toggleTask = async (id) => {
    await fetch(`${API}/tasks/${id}`, { method: "PUT" });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  useEffect(() => {
    const loadTasks = async () => {
      await fetchTasks();
    };
    loadTasks();
  }, []);

  const completed = tasks.filter((t) => t.completed).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const insight =
    progress === 100
      ? "🎉 All tasks completed!"
      : progress >= 50
      ? "🔥 You're making great progress!"
      : "⚠️ Let's complete some tasks!";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Task Board</h1>

        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 flex-1 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        <div className="mb-3 font-medium">{insight}</div>

        <div className="mb-4">
          <div className="h-2 bg-gray-200 rounded">
            <div
              className="h-2 bg-green-500 rounded"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm mt-1">Progress: {progress}%</p>
        </div>

                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex justify-between items-center mb-2"
                  >
                    <div>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                        className="mr-2"
                      />
                      <span className={task.completed ? "line-through" : ""}>
                        {task.title}
                      </span>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="bg-red-500 text-white px-3 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        
        export default App;
