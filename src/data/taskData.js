export const taskStatuses = ['Pending', 'In Progress', 'Blocked', 'Completed']

export const taskPriorities = ['High', 'Medium', 'Low']

export const initialTasks = [
  {
    id: 101,
    title: 'Build team capacity dashboard',
    description:
      'Create an overview of weekly capacity, assigned hours, and utilization trends for the current reporting period.',
    project: 'TeamPulse',
    assigneeId: 1,
    status: 'In Progress',
    priority: 'High',
    startDate: '2026-11-02',
    dueDate: '2026-11-20',
    estimatedHours: 24,
  },
  {
    id: 102,
    title: 'Refactor authentication middleware',
    description:
      'Simplify the token validation flow and add structured logging for failed authentication attempts.',
    project: 'Auth Service',
    assigneeId: 2,
    status: 'Blocked',
    priority: 'High',
    startDate: '2026-11-04',
    dueDate: '2026-11-18',
    estimatedHours: 32,
    blockerReason: 'Waiting on security team approval for the new token format.',
  },
  {
    id: 103,
    title: 'Design onboarding flow mockups',
    description:
      'Prepare high-fidelity mockups for the first-run experience, including empty states and guided setup.',
    project: 'Portal Redesign',
    assigneeId: 3,
    status: 'In Progress',
    priority: 'Medium',
    startDate: '2026-11-06',
    dueDate: '2026-11-25',
    estimatedHours: 18,
  },
  {
    id: 104,
    title: 'Expand regression test coverage',
    description:
      'Add end-to-end tests for the billing settings page and the existing notification preferences.',
    project: 'QA Pipeline',
    assigneeId: 4,
    status: 'Completed',
    priority: 'Medium',
    startDate: '2026-11-01',
    dueDate: '2026-11-12',
    estimatedHours: 16,
  },
  {
    id: 105,
    title: 'Integrate payment webhook handlers',
    description:
      'Implement idempotent handlers for payment succeeded and payment failed events from the billing provider.',
    project: 'Billing Platform',
    assigneeId: 5,
    status: 'In Progress',
    priority: 'High',
    startDate: '2026-11-09',
    dueDate: '2026-11-27',
    estimatedHours: 36,
  },
  {
    id: 106,
    title: 'Configure staging environment alerts',
    description:
      'Set up latency and error-rate alerts for the staging environment and document the escalation path.',
    project: 'Infrastructure',
    assigneeId: 6,
    status: 'Pending',
    priority: 'Low',
    startDate: '2026-11-16',
    dueDate: '2026-12-02',
    estimatedHours: 12,
  },
  {
    id: 107,
    title: 'Polish directory filter interactions',
    description:
      'Refine hover, focus, and empty-result states in the team directory so filters feel consistent.',
    project: 'TeamPulse',
    assigneeId: 1,
    status: 'Completed',
    priority: 'Low',
    startDate: '2026-11-03',
    dueDate: '2026-11-14',
    estimatedHours: 10,
  },
  {
    id: 108,
    title: 'Add audit log endpoint',
    description:
      'Expose a paginated audit log endpoint for administrative users with filtering by actor and date.',
    project: 'Auth Service',
    assigneeId: 2,
    status: 'Blocked',
    priority: 'Medium',
    startDate: '2026-11-10',
    dueDate: '2026-11-30',
    estimatedHours: 28,
    blockerReason: 'Database migration for the audit table is still pending review.',
  },
  {
    id: 109,
    title: 'Prototype portal navigation patterns',
    description:
      'Test two navigation approaches with representative users and summarize the findings for the design review.',
    project: 'Portal Redesign',
    assigneeId: 3,
    status: 'Pending',
    priority: 'Medium',
    startDate: '2026-11-18',
    dueDate: '2026-12-04',
    estimatedHours: 20,
  },
]

export function getTaskSummary(tasks) {
  return tasks.reduce(
    (summary, task) => {
      summary.total += 1

      if (task.status === 'Pending') summary.pending += 1
      if (task.status === 'In Progress') summary.inProgress += 1
      if (task.status === 'Completed') summary.completed += 1
      if (task.status === 'Blocked') summary.blocked += 1

      return summary
    },
    { total: 0, pending: 0, inProgress: 0, completed: 0, blocked: 0 },
  )
}
