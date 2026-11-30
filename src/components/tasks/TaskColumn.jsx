import { Children, useId, useState } from "react";
import TaskForm from "./TaskForm";

export default function TaskColumn({
  // Column heading workflow: provide the title displayed above its tasks.
  title = "To do",
  // Task-count workflow: show the supplied count or fall back to rendered children.
  count,
  // Task-list workflow: render the task cards inside this column.
  children,
  // Add-task workflow: control whether the new-task form is visible.
  isExpanded = false,
  // Add-task workflow: ask the board to open or close this column's form.
  onToggleAddForm,
  // Task-creation workflow: provide the status assigned to a new task.
  status,
  // Task-creation workflow: send the submitted task details to the board.
  onAddTask,
  // Form-close workflow: reset the board's active column after submit or cancel.
  onCloseForm,
  // Task-edit workflow: send edited task details back to the board.
  onUpdateTask,
  // Drag-over workflow: let the board handle a task hovering over this column.
  onDragOver,
  // Drop workflow: let the board handle a task dropped into this column.
  onDrop,
}) {
  // Generate a unique heading ID for this column's accessible label.
  const headingId = useId();
  // Use the provided task count, or count rendered task cards when it is omitted.
  const taskCount = count ?? Children.count(children);
  // Track the column's editing state for task-card workflows.
  const [isEditing, setEditing] = useState(false);

  // Cancel the add-task workflow and return control to the board.
  function onCancel() {
    onToggleAddForm();
  }

  return (
    // Column workflow: render the heading, add control, form, and task list.
    <section
      className="task-column flex min-w-0 max-h-[calc(100dvh-12rem)] min-h-80 w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
      aria-labelledby={headingId}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <header className="task-column__header flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        {/* Header workflow: show the column title and current task count. */}
        <div className="task-column__heading flex min-w-0 items-center gap-2">
          <span
            className="task-column__title truncate text-2xl font-semibold text-black"
            id={headingId}
          >
            {title}
          </span>
          <span className="task-column__count inline-flex min-w-6 items-center justify-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {taskCount}
          </span>
        </div>

        {/* Add-task workflow: toggle the task form open or closed. */}
        {onToggleAddForm && (
          <button
            className="task-column__add-button inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            type="button"
            aria-label={`Add task to ${title}`}
            onClick={onToggleAddForm}
          >
            <svg
              className="task-column__add-icon size-5"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 5v14m-7-7h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </header>

      <div
        className="task-column__content flex 
      min-h-0 flex-1 flex-col gap-3 overflow-y-auto 
      overscroll-y-contain p-3"
      >
        {/* Form workflow: collect and submit a task for this status. */}
        {/* Close workflow uses onCloseForm; update workflow uses onUpdateTask. */}
        {isExpanded && (
          <TaskForm
            status={status}
            onAddTask={onAddTask}
            onCancel={onCloseForm}
            onUpdateTask={onUpdateTask}
          />
        )}
        {/* Task-list workflow: render existing cards or an empty-column prompt. */}
        {Children.count(children) > 0
          ? children
          : !isExpanded && (
              <p className="task-column__empty rounded-lg border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">
                No tasks in this column yet.
              </p>
            )}
      </div>
    </section>
  );
}
