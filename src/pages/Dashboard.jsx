import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import TaskBoard from "../components/tasks/TaskBoard";
import initialTasks from "../data/initialTasks";
import { PRIORITIES, STATUSES, CATEGORIES } from "../data/taskOptions";
import TaskDetailModal from "../components/tasks/TaskDetailModal";

export default function Dashboard() {
  // Keep the task list as the source of truth for all board columns.
  const [tasks, setTasks] = useState(initialTasks);
  // These controlled values determine which tasks are shown and in what order.
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  // Track the task selected for the detail-view workflow.
  const [selectedTask, setSelectedTask] = useState(null);
  // Append a new task while deriving its ID from the latest task list.
  function handleAddTask(newTask) {
    setTasks((previousTasks) => {
      // Assign the new task an ID after the highest existing ID.
      const nextId = Math.max(0, ...previousTasks.map((task) => task.id)) + 1;

      return [
        ...previousTasks,
        {
          ...newTask,
          id: nextId,
        },
      ];
    });
  }

  // Apply task edits against the latest state to avoid using stale task data.
  function handleUpdateTask(updatedTask) {
    setTasks((previousTasks) =>
      // Replace the matching task and preserve every other task unchanged.
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );

    setSelectedTask(updatedTask);
  }

  // Delete workflow: remove the selected task from the current task list.
  function handleDeleteTask(taskToBeDeleted) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskToBeDeleted.id),
    );
  }

  // Update a task's status while preserving the rest of the task list.
  function handleStatusSwitchTask(taskStatus) {
    setTasks((previousTasks) =>
      // Replace the matching task and preserve every other task unchanged.
      previousTasks.map((task) =>
        task.id === taskStatus.id
          ? { ...taskStatus, status: taskStatus.status }
          : task,
      ),
    );
  }

  // Filter tasks by search text and each selected task attribute.
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(normalizedSearchTerm) &&
      (statusFilter === "all" || task.status === Number(statusFilter)) &&
      (priorityFilter === "all" || task.priority === Number(priorityFilter)) &&
      (categoryFilter === "all" || task.category === Number(categoryFilter)),
  );

  // Sort a copy of the filtered tasks so the original task order remains intact.
  // Tasks without due dates stay last for either due-date sort.
  const sortedTasks =
    sortBy === "default"
      ? filteredTasks
      : [...filteredTasks].sort((a, b) => {
          switch (sortBy) {
            case "due-earliest":
              if (!a.dueDate) return b.dueDate ? 1 : 0;
              if (!b.dueDate) return -1;
              return a.dueDate.localeCompare(b.dueDate);
            case "due-latest":
              if (!a.dueDate) return b.dueDate ? 1 : 0;
              if (!b.dueDate) return -1;
              return b.dueDate.localeCompare(a.dueDate);
            case "priority-highest":
              return b.priority - a.priority;
            case "priority-lowest":
              return a.priority - b.priority;
            case "created-recent":
              return b.createdAt.localeCompare(a.createdAt);
            case "created-oldest":
              return a.createdAt.localeCompare(b.createdAt);
            default:
              return 0;
          }
        });

  // Select a task to open its detail modal.
  function handleViewTask(task) {
    setSelectedTask(task);
  }

  // Clear the selection to close the detail modal.
  function handleCloseTaskModal() {
    setSelectedTask(null);
  }
  return (
    <main
      className="dashboard__main flex w-full min-w-0 flex-1 flex-col lg:flex-row"
      id="overview"
    >
      {/* Combine workspace navigation with the task board. */}
      <Sidebar />
      <div className="dashboard__content min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Introduce the task view before displaying the board. */}
        <header className="dashboard__header mb-8">
          <h1 className="dashboard__title !mb-2 !mt-0 !text-3xl !tracking-tight !text-slate-900">
            Your tasks
          </h1>
          <p className="dashboard__description text-sm text-slate-600 sm:text-base">
            Keep track of what needs to get done.
          </p>
        </header>
        {/* Search, filter, and sort controls combine to shape the board view. */}
        <section className="c-filters mb-6 flex w-full flex-col gap-4 sm:flex-row sm:items-end">
          <div className="w-full min-w-0 sm:flex-1">
            <label
              className="block text-xs font-semibold text-slate-700"
              htmlFor="task-search"
            >
              Search tasks
            </label>
            <input
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="task-search"
              name="search"
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
          <div className="w-full min-w-0 sm:flex-1">
            <label
              className="block text-xs font-semibold text-slate-700"
              htmlFor="status-filter"
            >
              Status
            </label>
            <select
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="status-filter"
              name="status"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status.id} value={status.id}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full min-w-0 sm:flex-1">
            <label
              className="block text-xs font-semibold text-slate-700"
              htmlFor="priority-filter"
            >
              Priority
            </label>
            <select
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="priority-filter"
              name="priority"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
            >
              <option value="all">All priorities</option>
              {[...PRIORITIES].reverse().map((priority) => (
                <option key={priority.id} value={priority.id}>
                  {priority.label}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full min-w-0 sm:flex-1">
            <label
              className="block text-xs font-semibold text-slate-700"
              htmlFor="category-filter"
            >
              Category
            </label>
            <select
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="category-filter"
              name="category"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
            >
              <option value="all">All categories</option>
              {[...CATEGORIES]
                .sort((a, b) => a.label.localeCompare(b.label))
                .map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
            </select>
          </div>
          <div className="w-full min-w-0 sm:flex-1">
            <label
              className="block text-xs font-semibold text-slate-700"
              htmlFor="task-sort"
            >
              Sort by
            </label>
            <select
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="task-sort"
              name="sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="default">Default order</option>
              <option value="due-earliest">Due date (earliest first)</option>
              <option value="due-latest">Due date (latest first)</option>
              <option value="priority-highest">Priority (highest first)</option>
              <option value="priority-lowest">Priority (lowest first)</option>
              <option value="created-recent">Recently created</option>
              <option value="created-oldest">Oldest created</option>
            </select>
          </div>
          {/* Reset every search, filter, and sort selection to its default. */}
          <button
            className="w-full shrink-0 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
            type="button"
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("all");
              setPriorityFilter("all");
              setCategoryFilter("all");
              setSortBy("default");
            }}
          >
            Clear filters
          </button>
        </section>
        {/* Announce the result count or prompt when no tasks match. */}
        <section className="results-and-messages mb-4" aria-live="polite">
          {sortedTasks.length > 0 && (
            <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
              Number of Results: {filteredTasks.length}
            </span>
          )}
          {sortedTasks.length === 0 && (
            <p className="inline-flex rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
              No tasks match your current filters. Try adjusting your search or
              filters.
            </p>
          )}
        </section>
        {/* Pass the sorted results and task callbacks down to the board. */}
        <TaskBoard
          tasks={sortedTasks}
          onAddTask={handleAddTask}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
          onStatusSwitchTask={handleStatusSwitchTask}
          searchTaskTerm={searchTerm}
          onViewTask={handleViewTask}
        />
        {/* The selected-task state controls whether the detail modal is shown. */}
        {selectedTask && (
          <TaskDetailModal
            task={selectedTask}
            onClose={handleCloseTaskModal}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </div>
    </main>
  );
}
