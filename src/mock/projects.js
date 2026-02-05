import { roles } from './users';

const iso = (y, m, d) => {
  const mm = String(m).padStart(2, '0');
  const dd = String(d).padStart(2, '0');
  return `${y}-${mm}-${dd}`;
};

const task = (
  id,
  task_name,
  task_description,
  status,
  hours_consumed,
  user_assigned,
  start_date,
  end_date
) => ({
  id,
  task_name,
  task_description,
  status,
  hours_consumed,
  user_assigned,
  start_date,
  end_date,
});

export const mockProjects = [
  {
    id: 'p1',
    project_name: 'Website Redesign',
    project_description: 'Refresh marketing site UI, improve performance, and update content.',
    status: 'In Progress',
    hours_consumed: 52,
    start_date: iso(2026, 1, 6),
    end_date: iso(2026, 2, 25),
    assigned_to: ['u_mgr_1', 'u_user_1', 'u_user_2'],
    tasks: [
      task('t1', 'Audit current pages', 'Review IA, SEO basics, and performance issues.', 'Done', 6, 'u_user_1', iso(2026, 1, 6), iso(2026, 1, 7)),
      task('t2', 'Design new hero', 'Create updated hero section and responsive variants.', 'In Progress', 10, 'u_user_2', iso(2026, 1, 8), iso(2026, 1, 18)),
      task('t3', 'Implement landing layout', 'Build the new layout with reusable sections.', 'In Progress', 18, 'u_user_1', iso(2026, 1, 10), iso(2026, 2, 1)),
      task('t4', 'Performance pass', 'Optimize images, reduce JS, improve LCP.', 'To Do', 0, 'u_mgr_1', iso(2026, 2, 2), iso(2026, 2, 10)),
    ],
  },
  {
    id: 'p2',
    project_name: 'Mobile App Sprint 12',
    project_description: 'Ship onboarding improvements and bug fixes for the February release.',
    status: 'At Risk',
    hours_consumed: 61,
    start_date: iso(2026, 1, 20),
    end_date: iso(2026, 2, 14),
    assigned_to: ['u_mgr_2', 'u_user_2', 'u_user_3'],
    tasks: [
      task('t1', 'Onboarding copy refresh', 'Update screens for clarity and reduce drop-off.', 'Done', 5, 'u_user_3', iso(2026, 1, 20), iso(2026, 1, 22)),
      task('t2', 'Fix crash on login', 'Handle null token edge case.', 'In Progress', 9, 'u_user_2', iso(2026, 1, 22), iso(2026, 1, 28)),
      task('t3', 'Add progress indicator', 'Show step indicator in onboarding flow.', 'To Do', 0, 'u_user_3', iso(2026, 1, 29), iso(2026, 2, 5)),
      task('t4', 'QA regression', 'Run smoke tests on Android + iOS.', 'To Do', 0, 'u_mgr_2', iso(2026, 2, 6), iso(2026, 2, 12)),
      task('t5', 'Release checklist', 'Prepare store metadata and rollout plan.', 'To Do', 0, 'u_mgr_2', iso(2026, 2, 10), iso(2026, 2, 14)),
    ],
  },
  {
    id: 'p3',
    project_name: 'Customer Support Cleanup',
    project_description: 'Reduce backlog and improve triage process for incoming tickets.',
    status: 'In Progress',
    hours_consumed: 34,
    start_date: iso(2026, 1, 2),
    end_date: iso(2026, 2, 28),
    assigned_to: ['u_mgr_1', 'u_user_3'],
    tasks: [
      task('t1', 'Define triage labels', 'Create clear definitions for ticket labels.', 'Done', 4, 'u_mgr_1', iso(2026, 1, 2), iso(2026, 1, 3)),
      task('t2', 'Backlog review', 'Close duplicates and stale tickets.', 'In Progress', 12, 'u_user_3', iso(2026, 1, 4), iso(2026, 1, 25)),
      task('t3', 'Macro templates', 'Draft response macros for common issues.', 'To Do', 0, 'u_user_3', iso(2026, 1, 26), iso(2026, 2, 10)),
      task('t4', 'Weekly reporting', 'Create weekly support summary format.', 'To Do', 0, 'u_mgr_1', iso(2026, 2, 11), iso(2026, 2, 28)),
    ],
  },
  {
    id: 'p4',
    project_name: 'Data Pipeline Reliability',
    project_description: 'Improve data freshness and reduce failed jobs in nightly pipeline.',
    status: 'In Progress',
    hours_consumed: 79,
    start_date: iso(2025, 12, 15),
    end_date: iso(2026, 3, 1),
    assigned_to: ['u_mgr_2', 'u_user_1'],
    tasks: [
      task('t1', 'Add retry policy', 'Retry transient failures with exponential backoff.', 'Done', 11, 'u_user_1', iso(2025, 12, 15), iso(2025, 12, 20)),
      task('t2', 'Alerting rules', 'Create alerts for high failure rate and stale data.', 'In Progress', 16, 'u_mgr_2', iso(2026, 1, 5), iso(2026, 1, 25)),
      task('t3', 'Job SLA dashboard', 'Simple dashboard for SLA and freshness.', 'To Do', 0, 'u_mgr_2', iso(2026, 1, 26), iso(2026, 2, 12)),
      task('t4', 'Backfill automation', 'Automate backfills for missed partitions.', 'To Do', 0, 'u_user_1', iso(2026, 2, 13), iso(2026, 3, 1)),
      task('t5', 'Root cause review', 'Analyze top 3 recurring failures and fix.', 'To Do', 0, 'u_user_1', iso(2026, 2, 10), iso(2026, 2, 20)),
    ],
  },
  {
    id: 'p5',
    project_name: 'Internal Tools Refresh',
    project_description: 'Upgrade UI components and remove legacy dependencies.',
    status: 'Planned',
    hours_consumed: 0,
    start_date: iso(2026, 2, 10),
    end_date: iso(2026, 4, 5),
    assigned_to: ['u_mgr_1', 'u_user_2'],
    tasks: [
      task('t1', 'Inventory components', 'List components and usage across apps.', 'To Do', 0, 'u_user_2', iso(2026, 2, 10), iso(2026, 2, 14)),
      task('t2', 'Deprecation plan', 'Plan removal of legacy UI kit.', 'To Do', 0, 'u_mgr_1', iso(2026, 2, 15), iso(2026, 2, 20)),
      task('t3', 'Build new button set', 'Primary/secondary/ghost buttons, sizes.', 'To Do', 0, 'u_user_2', iso(2026, 2, 21), iso(2026, 3, 3)),
    ],
  },
  {
    id: 'p6',
    project_name: 'Security Hardening Q1',
    project_description: 'Tighten permissions and improve audit readiness.',
    status: 'In Progress',
    hours_consumed: 44,
    start_date: iso(2026, 1, 12),
    end_date: iso(2026, 3, 15),
    // Example of role assignment too (future-proof): admins always can view
    assigned_to: [roles.admin, 'u_mgr_2', 'u_user_3'],
    tasks: [
      task('t1', 'Access review', 'Review access lists and remove unused accounts.', 'In Progress', 8, 'u_mgr_2', iso(2026, 1, 12), iso(2026, 1, 22)),
      task('t2', 'Audit logging', 'Ensure critical actions are logged.', 'To Do', 0, 'u_user_3', iso(2026, 1, 23), iso(2026, 2, 10)),
      task('t3', 'Policy updates', 'Update internal security policies and docs.', 'To Do', 0, 'u_user_3', iso(2026, 2, 11), iso(2026, 2, 20)),
      task('t4', 'RBAC matrix', 'Document roles and permissions for core systems.', 'To Do', 0, 'u_mgr_2', iso(2026, 2, 21), iso(2026, 3, 15)),
    ],
  },
  {
    id: 'p7',
    project_name: 'Marketing Campaign Launch',
    project_description: 'Coordinate assets, landing pages, and analytics for new campaign.',
    status: 'Blocked',
    hours_consumed: 23,
    start_date: iso(2026, 1, 25),
    end_date: iso(2026, 2, 20),
    assigned_to: ['u_mgr_1', 'u_user_1'],
    tasks: [
      task('t1', 'Landing page draft', 'Create campaign landing page skeleton.', 'In Progress', 12, 'u_user_1', iso(2026, 1, 25), iso(2026, 2, 2)),
      task('t2', 'Analytics plan', 'Define events and KPIs to track.', 'To Do', 0, 'u_mgr_1', iso(2026, 2, 3), iso(2026, 2, 8)),
      task('t3', 'Asset approvals', 'Get approvals from stakeholders.', 'Blocked', 3, 'u_mgr_1', iso(2026, 2, 1), iso(2026, 2, 10)),
      task('t4', 'Email sequence', 'Draft 3-email launch sequence.', 'To Do', 0, 'u_user_1', iso(2026, 2, 9), iso(2026, 2, 15)),
    ],
  },
  {
    id: 'p8',
    project_name: 'Team OKR Planning',
    project_description: 'Define quarterly OKRs and align projects to outcomes.',
    status: 'Done',
    hours_consumed: 19,
    start_date: iso(2025, 12, 1),
    end_date: iso(2025, 12, 20),
    assigned_to: ['u_mgr_1', 'u_mgr_2'],
    tasks: [
      task('t1', 'Draft objectives', 'Initial set of objectives and key results.', 'Done', 7, 'u_mgr_1', iso(2025, 12, 1), iso(2025, 12, 5)),
      task('t2', 'Stakeholder review', 'Review OKRs with cross-functional leads.', 'Done', 6, 'u_mgr_2', iso(2025, 12, 6), iso(2025, 12, 10)),
      task('t3', 'Finalize and publish', 'Publish OKRs and share with team.', 'Done', 6, 'u_mgr_1', iso(2025, 12, 11), iso(2025, 12, 20)),
    ],
  },
];
