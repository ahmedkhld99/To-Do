import { useState, useEffect } from "react";
import "../index.css";

export default function AddForm({ task, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    date: "",
    time: "",
    priority: "",
    fulfillment: 0,
  });

  const [errors, setErrors] = useState({});

  // ملء النموذج عند التعديل
  useEffect(() => {
    if (task) {
      setFormData({
        name: task.name || "",
        description: task.description || "",
        category: task.category || "",
        date: task.date || "",
        time: task.time || "",
        priority: task.priority || "",
        fulfillment: task.fulfillment || 0,
      });
      setErrors({});
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // إزالة الخطأ عند الكتابة
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // التحقق من الحقول المطلوبة
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.priority) newErrors.priority = "Please select a priority";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const newTask = {
      ...formData,
      fulfillment: Number(formData.fulfillment),
    };
    onSave(newTask);
  };

  return (
    <div className="add-form">
      <h2>{task ? "Edit to-do:" : "Add a new to-do:"}</h2>
      <div className="add-form-child">
        <div className="first-divs">
          <div>
            <label htmlFor="name">Title:</label>
            <div style={{ position: "relative" }}>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="name for the task..."
                style={{
                  borderColor: errors.name ? "red" : "#303030",
                }}
              />
              {errors.name && (
                <span
                  style={{
                    color: "red",
                    fontSize: "12px",
                    position: "absolute",
                    left: 0,
                    top: "100%",
                    whiteSpace: "nowrap",
                  }}>
                  {errors.name}
                </span>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="desc">Description:</label>
            <textarea
              id="desc"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="a short description..."
            />
          </div>

          <div>
            <label htmlFor="cat">Category:</label>
            <input
              id="cat"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. household, school, work"
            />
          </div>

          <div>
            <label htmlFor="date">Date:</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              placeholder="dd/mm/yyyy - can be omitted"
            />
          </div>

          <div>
            <label htmlFor="time">Time:</label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              placeholder="hh:mm - can be omitted"
            />
          </div>
        </div>

        <div className="sec-divs">
          <div className="sec-divs-child">
            <div>
              <label>Priority:</label>
              <div style={{ position: "relative" }}>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  style={{
                    borderColor: errors.priority ? "red" : "#303030",
                    width: "200px",
                  }}>
                  <option value="">select from dropdown</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                {errors.priority && (
                  <span
                    style={{
                      color: "red",
                      fontSize: "12px",
                      position: "absolute",
                      left: 0,
                      top: "100%",
                    }}>
                    {errors.priority}
                  </span>
                )}
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <label>Fulfillment:</label>
              <input
                type="range"
                name="fulfillment"
                min="0"
                max="100"
                value={formData.fulfillment}
                onChange={handleChange}
              />
              <span style={{ position: "absolute", right: "0", top: "20px" }}>
                {formData.fulfillment}%
              </span>
            </div>
          </div>

          <div className="opts-btns">
            <button onClick={handleSubmit}>Save</button>
            <button onClick={onCancel}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
