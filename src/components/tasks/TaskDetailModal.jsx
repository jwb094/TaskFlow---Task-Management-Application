import { createPortal } from "react-dom";
import { CATEGORIES, PRIORITIES } from "../../data/taskOptions";
import "./taskModal.css";
import { useState } from "react";
import TaskForm from "./TaskForm";
function formatTaskDate(dateValue) {
  const [year, month, day] = dateValue.slice(0, 10).split("-");
  return `${day}-${month}-${year}`;
}

export default function TaskDetailModal({
  task,
  onClose,
  onUpdateTask,
  onDeleteTask,
}) {
  const category = CATEGORIES.find((item) => item.id === task.category);
  const priority = PRIORITIES.find((item) => item.id === task.priority);

  // Track whether this card shows task details or the edit workflow.
  const [isEditing, setEditing] = useState(false);



  function handleDeleteClick(taskToBeDeleted) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${taskToBeDeleted.title}"?`,
    );

    if (!confirmed) return;
    onDeleteTask(taskToBeDeleted);
    onClose();
  }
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

        {isEditing ? (
          <TaskForm
            initialTask={task}
            onUpdateTask={onUpdateTask}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <>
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
          </>
        )}

        <div className="modal-footer-element">
          <button
            type="button"
            onClick={() => setEditing((previousState) => !previousState)}
          >
            {isEditing ? (   <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>) : (
                       <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  )}
          </button>

          {/* Delete Button */}
          <button
            aria-label={`Delete ${task.title}`}
            className="rounded-full"
            onClick={() => handleDeleteClick(task)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
