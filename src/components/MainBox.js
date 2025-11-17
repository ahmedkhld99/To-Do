import { useState, useEffect } from "react";
import MainButtons from "./MainButtons";
import AddForm from "./AddForm";
import TaskList from "./TaskList";
import { BsEmojiExpressionless } from "react-icons/bs";

export default function MainBox() {
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [hasLoaded, setHasLoaded] = useState(false);

  // تحميل المهام من localStorage عند بدء التطبيق
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load tasks from localStorage");
      }
    }
    setHasLoaded(true);
  }, []);

  // حفظ المهام في localStorage كل ما تتغير
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, hasLoaded]);

  // ---------- فلترة + ترتيب المهام ----------
  let filteredTasks = tasks.filter((task) => {
    if (filter === "todo") return task.fulfillment < 100;
    if (filter === "completed") return task.fulfillment === 100;
    return true;
  });

  // ترتيب حسب الأولوية فقط عند All أو To-Do
  if (filter === "all" || filter === "todo") {
    const priorityOrder = { High: 0, Medium: 1, Low: 2 };
    filteredTasks = [...filteredTasks].sort((a, b) => {
      const prioA = priorityOrder[a.priority] ?? 3;
      const prioB = priorityOrder[b.priority] ?? 3;
      return prioA - prioB;
    });
  }
  // -------------------------------------------

  // حفظ أو تعديل مهمة
  const handleSave = (newTask) => {
    const taskToSave = {
      ...newTask,
      fulfillment: Number(newTask.fulfillment) || 0,
    };

    if (editTask !== null) {
      setTasks(tasks.map((t, i) => (i === editTask ? taskToSave : t)));
    } else {
      setTasks([...tasks, taskToSave]);
    }
    setShowForm(false);
    setEditTask(null);
  };

  // تعديل مهمة
  const handleEdit = (index) => {
    setEditTask(index);
    setShowForm(true);
  };

  // حذف مهمة
  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="mainBox-cont">
      <h1>React To-Do List</h1>
      <div className="content-cont">
        {showForm ? (
          <AddForm
            task={editTask !== null ? tasks[editTask] : null}
            onSave={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditTask(null);
            }}
          />
        ) : (
          <>
            <MainButtons
              onAdd={() => setShowForm(true)}
              filter={filter}
              setFilter={setFilter}
              hasTasks={hasLoaded && tasks.length > 0}
            />
            {tasks.length === 0 ? (
              <h1 style={{ marginTop: "50px", color: "#555" }}>
                Add your task
              </h1>
            ) : filteredTasks.length === 0 ? (
              <h2
                style={{
                  marginTop: "60px",
                  color: "#4b4b4bff",
                  textAlign: "center",
                  fontWeight: "normal",
                }}>
                There is no task completed yet <BsEmojiExpressionless />
              </h2>
            ) : (
              <TaskList
                tasks={filteredTasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
