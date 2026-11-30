import { useState } from "react";
import { STATUSES } from "../../data/taskOptions";
import TaskCard from "./TaskCard";
import TaskColumn from "./TaskColumn";

export default function TaskBoard({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onStatusSwitchTask,
  onViewTask,
}) {
  const [activeColumn, setActiveColumn] = useState(null);

  function handleExpandedColumn(status) {
    setActiveColumn((previousColumn) =>
      previousColumn === status.id ? null : status.id,
    );
  }
  // Form-close workflow: clear the active column after the form is submitted or cancelled.
  function handleCloseForm() {
    setActiveColumn(null);
  }
  // Drag-over workflow: prevent the browser default so the column can accept a dropped task.
  function handleDragOver(event) {
    event.preventDefault();
  }

  // Drop workflow: find the dragged task and update it to the destination column's status.
  function handleDrop(event, status) {
    event.preventDefault();

    const taskId = Number(event.dataTransfer.getData("text/plain"));

    const draggedTask = tasks.find((task) => task.id === taskId);

    if (!draggedTask) return;

    onStatusSwitchTask({
      ...draggedTask,
      status: status.id,
    });
  }

  return (
    <section
      className="task-board min-w-0 overflow-x-auto overscroll-x-contain"
      id="my-tasks"
      aria-label="Task board"
    >
      <div className="task-board__columns grid min-w-max grid-flow-col auto-cols-[18rem] items-start gap-5 lg:auto-cols-[16rem]">
        {STATUSES.map((status) => {
          const statusTasks = tasks.filter((task) => task.status === status.id);

          return (
            <TaskColumn
              key={status.id}
              title={status.label}
              status={status}
              count={statusTasks.length}
              onToggleAddForm={() => handleExpandedColumn(status)}
              onAddTask={onAddTask}
              isExpanded={activeColumn === status.id}
              onCloseForm={handleCloseForm}
              onDragOver={handleDragOver}
              onDrop={(event) => handleDrop(event, status)}
            >
              {statusTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onUpdateTask={onUpdateTask}
                  onDeleteTask={onDeleteTask}
                  onStatusSwitchTask={onStatusSwitchTask}
                  onViewTask={onViewTask}
                />
              ))}
            </TaskColumn>
          );
        })}
      </div>
    </section>
  );
}
