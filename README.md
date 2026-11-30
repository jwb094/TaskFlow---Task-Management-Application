# TaskFlow – Task Management Application

TaskFlow is a responsive task management application built with **React, Vite and Tailwind CSS**. It helps users organise, manage and track tasks across different workflow stages using an interactive Kanban-style board.

## Features

### Task Management
- Create tasks with titles, descriptions, categories, priorities and due dates.
- View individual task details.
- Edit existing tasks.
- Delete tasks.
- Organise tasks across workflow columns.

### Task Organisation
- Interactive Kanban-style task board.
- Drag and drop tasks between status columns using the native HTML Drag and Drop API.
- Automatically update task statuses when moved between columns.
- Display task counts for each status column.

### Search, Filtering and Sorting
- Search tasks by title.
- Filter tasks by status, priority and category.
- Combine multiple filters.
- Clear active filters.
- Sort tasks by:
  - Earliest due date.
  - Latest due date.
  - Highest priority.
  - Lowest priority.
  - Most recently created.
  - Oldest created.

### User Interface
- Responsive application layout.
- Task detail modal.
- Expandable task creation forms.
- Empty-column messaging.
- Visual task priority indicators.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Component-based user interface and application state |
| Vite | Development server and build tooling |
| JavaScript (JSX) | Application logic |
| Tailwind CSS | Utility-first styling |
| Custom CSS | Additional component styling and presentation |
| HTML5 Drag and Drop API | Moving tasks between workflow columns |

## Application in Action

![TaskFlow application screenshot](docs/img/Screenshot%202026-11-30%20at%2015.55.44.png)

![TaskFlow application screenshot](docs/img/Screenshot%202026-11-30%20at%2015.56.09.png)

![TaskFlow application screenshot](docs/img/Screenshot%202026-11-30%20at%2015.56.19.png)

![TaskFlow application screenshot](docs/img/Screenshot%202026-11-30%20at%2015.56.56.png)

![TaskFlow application screenshot](docs/img/Screenshot%202026-11-30%20at%2015.57.09.png)

## Getting Started

### Prerequisites

Before getting started, ensure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/jwb094/TaskFlow---Task-Management-Application
```

**2. Navigate into the project directory**

```bash
cd TaskFlow
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### Production Build

To generate an optimised production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
TaskFlow/
├── index.html
├── package.json
├── docs/
│   └── img/                  # Application screenshots
└── src/
    ├── assets/
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx
    │   │   └── Sidebar.jsx
    │   └── tasks/
    │       ├── TaskBoard.jsx
    │       ├── TaskColumn.jsx
    │       ├── TaskCard.jsx
    │       ├── TaskForm.jsx
    │       ├── TaskDetailModal.jsx
    │       └── taskModal.css
    ├── data/
    │   ├── initialTasks.js
    │   └── taskOptions.js
    ├── pages/
    │   └── Dashboard.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

### Component Architecture

The application follows a component-based architecture:

```text
App
├── Navbar
└── Dashboard
    ├── Sidebar
    ├── TaskBoard
    │   └── TaskColumn
    │       ├── TaskForm
    │       └── TaskCard
    │           └── TaskForm (editing)
    └── TaskDetailModal
```

**Key component responsibilities:**

| Component | Responsibility |
|---|---|
| `App.jsx` | Main application shell |
| `Dashboard.jsx` | Manages task state, searching, filtering, sorting and selected tasks |
| `Navbar.jsx` | Application navigation |
| `Sidebar.jsx` | Dashboard sidebar and filtering controls |
| `TaskBoard.jsx` | Renders workflow columns and coordinates drag and drop |
| `TaskColumn.jsx` | Displays tasks belonging to an individual status |
| `TaskCard.jsx` | Displays an individual task and its available actions |
| `TaskForm.jsx` | Handles task creation and editing |
| `TaskDetailModal.jsx` | Displays detailed task information and editing/deletion actions |

## Future Improvements

Potential features and enhancements for future development:

### Task Management
- Add comments to individual tasks.
- Introduce activity history and task change tracking.
- Add labels and tags for more detailed task organisation.

### Application Enhancements
- Implement persistent task storage using a backend and database.
- Introduce user authentication.
- Support individual user accounts and task boards.

## What I Learned

Building TaskFlow provided practical experience with:

- Developing reusable React components.
- Managing application state using React hooks.
- Passing data and callback functions between components.
- Implementing Create, Read, Update and Delete (CRUD) functionality.
- Working with derived state for searching, filtering and sorting.
- Building interactive forms and modal interfaces.
- Implementing the native HTML Drag and Drop API.
- Creating responsive layouts using Tailwind CSS and custom CSS.
- Organising a React application using a reusable component architecture.

## License

This project is available for learning and portfolio purposes.
