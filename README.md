<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project. -->

# TeamPulse POC

TeamPulse is a React-based proof-of-concept applications for managing team capacity, workload, skills, project associations, and task delivery from a single interface.

## Overview

The POC provides a lightweight team operations dashboard where users can:

- Monitor team capacity and utilization.
- Identify available, fully allocated, and overloaded teaam memvers.
- Browse a searchable and filterable team directory.
- View member skills, specializations, expertise, and project associations.
- Add and edit team member information.
- Track tasks by status, priority, projects, assignee, due date, and effort.
- Review task details, blockers, and assignments.
- Reassign task and update task status.

## Technology Stack

- React
- Javascript
- Vite
- CSS
- React Hooks (`useState`, `useMemo`, `useEffect`)

## Main Application Areas

### Dashboard

The dashboard gives a high-level view of team workload for the reporting period.

It includes:

- Total team memberss
- Available members
- Fully allocated members
- Overloaded members
- Overall capacity and assigned hours
- Workload filtering
- Recent task information

Workload status is calculated from utilization:

- **Available:** below 80%
- **Fully Allocated:** 80% to 100%
- **Overloaded:** above 100%

### Team Directory

The team page provides detailed information about each team member, including:

- Name and email
- Job title
- Department
- Technical skills
- Professional specialization
- Areas of expertise
- Project associations
- Member-since date

Users can search and filter member by department, role, and skill.

### Member Profile

Selecting a team member opens a detailed profile drawer containing basic information, skills and expertise, and project associations.

The POC also supports editing member information through the member form.

### Tasks

The Task page supports task tracking and assignment management.

Task information can include:

- Task title ans description
- Project
- Assignee
- Priority
- Status
- Start date
- Due date
- Estimated effort
- Blocker reason

Tasks can be searched and filtered by status and priority. The task details drawer also supports status updates and reassignment.

## Project Structure

````text

## 📂 Project Structure

```text
── src/
    │
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── SummaryCards.jsx
    │   ├── Workload.jsx
    │   ├── RecentTask.jsx
    │   ├── TeamPage.jsx
    │   ├── MemberDrawer.jsx
    │   ├── MemberForm.jsx
    │   ├── TaskPage.jsx
    │   ├── EmptyState.jsx
    │   └── Icon.jsx
    │
    ├── data/
    │   ├── teamData.js
    │   └── taskData.js
    │
    ├── App.jsx
    ├── App.css
    └── main.jsx
````

## Data Model

Team member data contains fields such as:

```js
{
  (id,
    name,
    role,
    department,
    email,
    joinedDate,
    skills,
    specialization,
    expertise,
    projects,
    assignedHours,
    capacityHours);
}
```

Calculated fields include

```js
remainingHours;
utlization;
status;
```

A project association uses the following structure:

```js
{
    name: "TeamPulse",
    role: "Frontend Lead"
}
```

## Running the project

Install dependencies:

```bash
npm install
```

Start the devlelopment server:

```bash
npm run dev
```

Open the local URL displayed by Vite in the terminal.

## Key Utility Functions

### `getUtlization()`

Calculates utlization percentage from assigned and capacity hours.

### `getWorkloadStatus()`

Converts utlization into `Available`, `Fully Allocated`, or `Overloaded`.

### `buildMember()`

Adds calculated workload information to a team member.

### `getCapacitySummary()`

Calculates total team capacity, assigned hours, remaining hours, and overall utilization.

### `getSummaryStats()`

Generates the values displayed in the dashboard summary cards.

### `formaDate()`

Formats ISO dates for display in the UI.

### `getInitials()`

Generates initials for member avatars.

## POC Scope

This project is currently a proof of concept. Data is stored locally in Javascript data files and application state. Changes made in the UI are not persisted after a browser refresh unless persistence is added separately.

## Future Enhancements

Potential next steps include:

- Backend/API integration
- Database persistence
- Authentication and authorization
- React Router-based URL routing
- Task creation and editing
- Project management views
- Capacity planning by reporting period
- Persistent filters
- Form validation
- Automated tests
- Loading and error states for API requests

## Purpose

Teampulse demonstrates how a unified React interface can provide visibility into team capacity, utlization, expertise, project allocation, and task delivery while keeping the POC architecture simple and extensible.
