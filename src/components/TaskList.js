import EditNoteIcon from "@mui/icons-material/EditNote";
import DeleteIcon from "@mui/icons-material/Delete";

export default function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <div className="task-table">
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Category</th>
            <th>When</th>
            <th>Priority</th>
            <th>Fulfillment</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, index) => (
            <tr key={index}>
              <td>{task.name}</td>
              <td style={{ maxWidth: "100px", padding: "8px 4px" }}>
                <td
                  style={{
                    maxWidth: "150px",
                    wordWrap: "break-word",
                  }}>
                  {task.description}
                </td>
              </td>
              <td>{task.category}</td>
              <td>
                {task.date} {task.time}
              </td>
              <td>{task.priority}</td>
              <td>{task.fulfillment}%</td>
              <td className="td-btns">
                <EditNoteIcon onClick={() => onEdit(index)} />
                <DeleteIcon onClick={() => onDelete(index)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
