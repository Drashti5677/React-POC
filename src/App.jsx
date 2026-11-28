import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import SummaryCards from "./components/SummaryCards";
import WorkloadTable from "./components/WorkloadTable";
import RecentTasks from "./components/RecentTasks";
import TeamPage from "./components/TeamPage";
import TasksPage from "./components/TasksPage";
import { MenuIcon } from "./components/icons";
import {
  buildMember,
  getCapacitySummary,
  getSummaryStats,
  reportingPeriod,
  teamMembers,
  recentTasks,
} from "./data/teamData";
import SettingsPage from "./components/SettingsPage";
import { initialTasks } from "./data/taskData";
import "./App.css";

const THEME_STORAGE_KEY = "teampulse-theme";
const THEMES = ["light", "dark"];

function getStoredTheme() {
  if (typeof window === "undefined") return "light";

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return THEMES.includes(storedTheme) ? storedTheme : "light";
  } catch {
    return "light";
  }
}

function App() {
  const [activePage, setActivePage] = useState("team");
  const [theme, setTheme] = useState(getStoredTheme);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [members, setMembers] = useState(() => teamMembers);
  const [tasks, setTasks] = useState(() => initialTasks);
  const [workloadFilter, setWorkloadFilter] = useState("all");
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  useEffect(() => {
    if (typeof document === "undefined") return undefined;

    document.documentElement.setAttribute("data-theme", theme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      return undefined;
    }

    return undefined;
  }, [theme]);

  const summaryStats = useMemo(() => getSummaryStats(members), [members]);
  const capacitySummary = useMemo(() => getCapacitySummary(members), [members]);

  const filteredMembers = useMemo(
    () =>
      workloadFilter === "all"
        ? members
        : members.filter((member) => member.status === workloadFilter),
    [members, workloadFilter],
  );

  const tasksWithOwners = useMemo(
    () =>
      recentTasks.map((task) => ({
        ...task,
        owner:
          members.find((member) => member.id === task.ownerId)?.name ??
          task.owner,
      })),
    [members],
  );

  function handleNavigate(page) {
    setActivePage(page);
  }

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  function handleSummarySelect(filter) {
    setWorkloadFilter((current) =>
      filter === "all" || current === filter ? "all" : filter,
    );
  }

  function clearWorkloadFilter() {
    setWorkloadFilter("all");
  }

  function handleMemberSelect(memberId) {
    setSelectedMemberId((current) => (current === memberId ? null : memberId));
  }

  function handleTaskSelect(taskId) {
    setSelectedTaskId((current) => (current === taskId ? null : taskId));
  }

  function handleSaveMember(memberData) {
    if (memberData.id) {
      setMembers((current) =>
        current.map((member) =>
          member.id === memberData.id
            ? buildMember({ ...member, ...memberData })
            : member,
        ),
      );
      return;
    }

    setMembers((current) => {
      const nextId = current.reduce(
        (highest, member) => Math.max(highest, member.id),
        0,
      );
      const newMember = buildMember({
        ...memberData,
        id: nextId + 1,
        assignedHours: 0,
        capacityHours: 40,
      });

      return [...current, newMember];
    });
  }

  function handleReassignTask(taskId, assigneeId) {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, assigneeId } : task,
      ),
    );
  }

  function handleUpdateTaskStatus(taskId, status) {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );
  }

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <main className="app-main">
        <div className="mobile-header">
          <button
            type="button"
            className="menu-button"
            onClick={openSidebar}
            aria-label="Open navigation menu"
            aria-expanded={isSidebarOpen}
            aria-controls="main-sidebar"
          >
            <MenuIcon size={20} />
          </button>
          <span className="mobile-header__brand">TeamPulse</span>
        </div>

        {activePage === "team" ? (
          <TeamPage members={members} onSaveMember={handleSaveMember} />
        ) : activePage === "tasks" ? (
          <TasksPage
            tasks={tasks}
            members={members}
            onReassignTask={handleReassignTask}
            onUpdateStatus={handleUpdateTaskStatus}
          />
        ) : activePage === "settings" ? (
          <SettingsPage theme={theme} onThemeChange={setTheme} />
        ) : (
          <>
            <header className="page-header">
              <div className="page-header__text">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-description">
                  Monitor team capacity, workload distribution, and delivery
                  risks at a glance.
                </p>
              </div>
              <div className="page-period">
                <span className="page-period__label">Reporting Period</span>
                <span className="page-period__value">{reportingPeriod}</span>
              </div>
            </header>

            <SummaryCards
              stats={summaryStats}
              activeFilter={workloadFilter}
              onSelect={handleSummarySelect}
            />
            <WorkloadTable
              members={filteredMembers}
              totalMembers={members.length}
              capacity={capacitySummary}
              activeFilter={workloadFilter}
              onClearFilter={clearWorkloadFilter}
              selectedMemberId={selectedMemberId}
              onMemberSelect={handleMemberSelect}
            />
            <RecentTasks
              tasks={tasksWithOwners}
              selectedTaskId={selectedTaskId}
              onTaskSelect={handleTaskSelect}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
