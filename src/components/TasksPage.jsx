import { useEffect, useMemo, useState } from "react";
import EmptyState from "./EmptyState";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  SearchIcon,
  TeamIcon,
} from "./icons";
import { formatDate, getInitials } from "../data/teamData";
import {
  getTaskSummary,
  taskPriorities,
  taskStatuses,
} from "../data/taskData";
import "./SummaryCards.css";
import "./TasksPage.css";

const statusBadgeClass = {
  Pending: "task-pending",
  "In Progress": "task-progress",
  Blocked: "task-blocked",
  Completed: "task-completed",
};

const priorityClass = {
  High: "high",
  Medium: "medium",
  Low: "low",
};

function StatusBadge({ status }) {
  return (
    <span className={`badge badge--${statusBadgeClass[status] ?? "task-pending"}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}

function PriorityChip({ priority }) {
  return (
    <span className={`priority-chip priority-chip--${priorityClass[priority] ?? "low"}`}>
      <span className="priority-chip__dot" />
      {priority} priority
    </span>
  );
}

function TaskSummaryCards({ summary, activeFilter, onSelect }) {
  const cards = [
    {
      id: "total",
      label: "Total Tasks",
      value: summary.total,
      filter: "all",
      icon: TeamIcon,
      color: "indigo",
    },
    {
      id: "progress",
      label: "In Progress",
      value: summary.inProgress,
      filter: "In Progress",
      icon: ClockIcon,
      color: "amber",
    },
    {
      id: "completed",
      label: "Completed",
      value: summary.completed,
      filter: "Completed",
      icon: CheckCircleIcon,
      color: "green",
    },
    {
      id: "blocked",
      label: "Blocked",
      value: summary.blocked,
      filter: "Blocked",
      icon: AlertTriangleIcon,
      color: "red",
    },
  ];

  return (
    <div className="summary-cards task-summary-cards">
      {cards.map((card) => {
        const CardIcon = card.icon;
        const isActive = activeFilter === card.filter;

        return (
          <button
            key={card.id}
            type="button"
            className={`summary-card summary-card--${card.color}${
              isActive ? " summary-card--active" : ""
            }`}
            aria-pressed={isActive}
            aria-label={`${card.label}: ${card.value}. Filter tasks by ${card.label.toLowerCase()}.`}
            onClick={() => onSelect(card.filter)}
          >
            <span className="summary-card__icon">
              <CardIcon size={22} />
            </span>
            <span className="summary-card__body">
              <span className="summary-card__value">{card.value}</span>
              <span className="summary-card__label">{card.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TaskFilters({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  hasActiveFilters,
  onClearFilters,
  visibleCount,
  totalCount,
}) {
  return (
    <div className="panel-toolbar tasks-toolbar">
      <div className="search-field tasks-toolbar__search">
        <SearchIcon size={16} className="search-field__icon" />
        <input
          type="search"
          className="search-field__input"
          placeholder="Search by task or project"
          aria-label="Search tasks by task name or project"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="search-field__clear"
            onClick={() => onSearchChange("")}
            aria-label="Clear task search"
          >
            ×
          </button>
        )}
      </div>

      <select
        className="select"
        value={statusFilter}
        onChange={(event) => onStatusChange(event.target.value)}
        aria-label="Filter tasks by status"
      >
        <option value="all">All statuses</option>
        {taskStatuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select
        className="select"
        value={priorityFilter}
        onChange={(event) => onPriorityChange(event.target.value)}
        aria-label="Filter tasks by priority"
      >
        <option value="all">All priorities</option>
        {taskPriorities.map((priority) => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <button
          type="button"
          className="button button--ghost"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      )}

      <span className="tasks-toolbar__count" aria-live="polite">
        Showing {visibleCount} of {totalCount} tasks
      </span>
    </div>
  );
}

function TaskCard({ task, assignee, onViewDetails }) {
  return (
    <article className="task-card">
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <StatusBadge status={task.status} />
      </div>

      <span className="project-tag">{task.project}</span>

      <div className="task-card__labels">
        <PriorityChip priority={task.priority} />
      </div>

      <dl className="task-card__meta">
        <div>
          <dt>Assignee</dt>
          <dd className="task-card__assignee">
            {assignee ? (
              <>
                <span className="avatar">{getInitials(assignee.name)}</span>
                <span>{assignee.name}</span>
              </>
            ) : (
              <span>Unassigned</span>
            )}
          </dd>
        </div>
        <div>
          <dt>Due date</dt>
          <dd className="task-card__date">{formatDate(task.dueDate)}</dd>
        </div>
        <div>
          <dt>Effort</dt>
          <dd>{task.estimatedHours} hrs</dd>
        </div>
      </dl>

      <div className="task-card__footer">
        <button
          type="button"
          className="button task-card__details"
          onClick={() => onViewDetails(task.id)}
        >
          View Details
        </button>
      </div>
    </article>
  );
}

function TaskDetailsDrawer({
  task,
  members,
  onClose,
  onReassign,
  onUpdateStatus,
}) {
  const [assigneeId, setAssigneeId] = useState(task.assigneeId);
  const [status, setStatus] = useState(task.status);
  const assignee = members.find((member) => member.id === task.assigneeId);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="drawer-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="drawer task-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-drawer-title"
      >
        <header className="drawer-header">
          <div className="drawer-profile">
            <div className="drawer-profile__text">
              <h2 className="drawer-name" id="task-drawer-title">
                {task.title}
              </h2>
              <p className="drawer-role">{task.project}</p>
            </div>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close task details"
          >
            ×
          </button>
        </header>

        <div className="drawer-body">
          <section className="drawer-section">
            <h3 className="drawer-section__title">Description</h3>
            <p className="task-drawer__description">{task.description}</p>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-section__title">Task Information</h3>
            <dl className="info-grid">
              <div className="info-item">
                <dt>Project</dt>
                <dd>{task.project}</dd>
              </div>
              <div className="info-item">
                <dt>Assigned team member</dt>
                <dd>{assignee?.name ?? "Unassigned"}</dd>
              </div>
              <div className="info-item">
                <dt>Priority</dt>
                <dd>
                  <PriorityChip priority={task.priority} />
                </dd>
              </div>
              <div className="info-item">
                <dt>Status</dt>
                <dd>
                  <StatusBadge status={task.status} />
                </dd>
              </div>
              <div className="info-item">
                <dt>Start date</dt>
                <dd>{formatDate(task.startDate)}</dd>
              </div>
              <div className="info-item">
                <dt>Due date</dt>
                <dd>{formatDate(task.dueDate)}</dd>
              </div>
              <div className="info-item">
                <dt>Estimated effort</dt>
                <dd>{task.estimatedHours} hrs</dd>
              </div>
            </dl>
          </section>

          {task.status === "Blocked" && task.blockerReason && (
            <section className="drawer-section">
              <h3 className="drawer-section__title">Blocker Reason</h3>
              <p className="blocker-note">{task.blockerReason}</p>
            </section>
          )}

          <section className="drawer-section">
            <h3 className="drawer-section__title">Change Status</h3>
            <div className="task-status-update">
              <label className="form-label" htmlFor="task-status-select">
                Status
              </label>
              <select
                id="task-status-select"
                className="form-select"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {taskStatuses.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="button button--primary task-status-update__button"
                disabled={status === task.status}
                onClick={() => onUpdateStatus(task.id, status)}
              >
                Update Status
              </button>
            </div>
          </section>

          <section className="drawer-section">
            <h3 className="drawer-section__title">Reassign Task</h3>
            <div className="task-reassign">
              <label className="form-label" htmlFor="task-reassign-select">
                New assignee
              </label>
              <select
                id="task-reassign-select"
                className="form-select"
                value={assigneeId}
                onChange={(event) => setAssigneeId(Number(event.target.value))}
              >
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name} · {member.role}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="button button--primary task-reassign__button"
                disabled={assigneeId === task.assigneeId}
                onClick={() => onReassign(task.id, assigneeId)}
              >
                Reassign Task
              </button>
            </div>
          </section>
        </div>

        <footer className="drawer-footer">
          <button type="button" className="button" onClick={onClose}>
            Close
          </button>
        </footer>
      </aside>
    </div>
  );
}

function TasksPage({ tasks, members, onReassignTask, onUpdateStatus }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [activeTaskId, setActiveTaskId] = useState(null);

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const hasActiveFilters =
    normalizedSearch !== "" || statusFilter !== "all" || priorityFilter !== "all";

  const summary = useMemo(() => getTaskSummary(tasks), [tasks]);
  const membersById = useMemo(
    () => new Map(members.map((member) => [member.id, member])),
    [members],
  );
  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const matchesSearch =
          normalizedSearch === "" ||
          task.title.toLowerCase().includes(normalizedSearch) ||
          task.project.toLowerCase().includes(normalizedSearch);
        const matchesStatus =
          statusFilter === "all" || task.status === statusFilter;
        const matchesPriority =
          priorityFilter === "all" || task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
      }),
    [tasks, normalizedSearch, statusFilter, priorityFilter],
  );

  const activeTask = tasks.find((task) => task.id === activeTaskId) ?? null;

  function clearFilters() {
    setSearchTerm("");
    setStatusFilter("all");
    setPriorityFilter("all");
  }

  function closeDetails() {
    setActiveTaskId(null);
  }

  return (
    <>
      <header className="page-header tasks-page-header">
        <div className="page-header__text">
          <h1 className="page-title">Tasks</h1>
          <p className="page-description">
            Manage task assignments, track progress, and identify blockers.
          </p>
        </div>
      </header>

      <TaskSummaryCards
        summary={summary}
        activeFilter={statusFilter}
        onSelect={setStatusFilter}
      />

      <section className="panel" aria-labelledby="task-board-title">
        <div className="panel-header">
          <div className="panel-header__text">
            <h2 className="panel-title" id="task-board-title">
              Task Board
            </h2>
            <p className="panel-subtitle">
              Review assignments by status, priority, and project.
            </p>
          </div>
        </div>

        <TaskFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
          visibleCount={filteredTasks.length}
          totalCount={tasks.length}
        />

        {filteredTasks.length > 0 ? (
          <div className="task-grid">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                assignee={membersById.get(task.assigneeId)}
                onViewDetails={setActiveTaskId}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchIcon}
            title="No tasks found"
            message="No tasks match your search and filters. Try adjusting the search term or choosing different filters."
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              ) : null
            }
          />
        )}
      </section>

      {activeTask && (
        <TaskDetailsDrawer
          key={activeTask.id}
          task={activeTask}
          members={members}
          onClose={closeDetails}
          onReassign={onReassignTask}
          onUpdateStatus={onUpdateStatus}
        />
      )}
    </>
  );
}

export default TasksPage;
