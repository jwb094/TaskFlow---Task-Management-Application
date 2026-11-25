import { createPortal } from "react-dom";
import { CATEGORIES, PRIORITIES } from "../../data/taskOptions";
import "./taskModal.css";

function formatTaskDate(dateValue) {
  const [year, month, day] = dateValue.slice(0, 10).split("-");
  return `${day}-${month}-${year}`;
}

export default function TaskDetailModal({ task, onClose }) {
  const category = CATEGORIES.find((item) => item.id === task.category);
  const priority = PRIORITIES.find((item) => item.id === task.priority);

  return createPortal(
    <div className="modal-container s_modal_show">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-title"
        aria-describedby="task-detail-description"
        tabIndex={-1}
      >
        <div className="modal-header-element">
          <div className="modal-title-group">
            <h2 id="task-detail-title">{task.title}</h2>
            <span
              className={`modal-priority modal-priority--${priority?.value ?? "unset"}`}
            >
              <span className="sr-only">Priority: </span>
              {priority?.label ?? "Unspecified"}
            </span>
          </div>
          <button
            className="btn-close"
            type="button"
            aria-label={`Close details for ${task.title}`}
            onClick={onClose}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="modal-body">
          <p id="task-detail-description">{task.description}</p>
          <p className="modal-category">
            Category: {category?.label ?? "Uncategorized"}
          </p>
          {task.dueDate && <p>Due date: {formatTaskDate(task.dueDate)}</p>}
          {task.createdAt && (
            <p>Created date: {formatTaskDate(task.createdAt)}</p>
          )}
          <section
            className="modal-labels"
            aria-labelledby="task-detail-labels-heading"
          >
            <h3 id="task-detail-labels-heading">Labels</h3>
            {task.labels?.length ? (
              <ul>
                {task.labels.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            ) : (
              <p>No labels yet.</p>
            )}
          </section>
        </div>
        <div className="modal-bottom-content">
          <section
            className="modal-comments"
            aria-labelledby="task-detail-comments-heading"
          >
            <h3 id="task-detail-comments-heading">Comments</h3>
            {task.comments?.length ? (
              <ul>
                {task.comments.map((comment) => (
                  <li key={comment.id}>{comment.content}</li>
                ))}
              </ul>
            ) : (
              <p>No comments yet.</p>
            )}
          </section>
        </div>
        <div className="modal-footer-element">
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
