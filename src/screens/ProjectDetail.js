import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectCurrentUser, selectRole } from '../features/auth/authSlice';
import {
  fetchProjects,
  makeSelectProjectById,
  selectProjectsStatus,
} from '../features/projects/projectsSlice';
import { showMessage } from '../features/ui/uiSlice';
import { formatDate, formatHours } from '../utils/format';
import { canViewProject } from '../utils/rbac';

const TASK_STATUSES = ['All', 'To Do', 'In Progress', 'Blocked', 'Done'];

function compareIso(a, b) {
  const aa = a ? new Date(a).getTime() : 0;
  const bb = b ? new Date(b).getTime() : 0;
  return aa - bb;
}

export default function ProjectDetail() {
  const { projectId } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const role = useAppSelector(selectRole);
  const user = useAppSelector(selectCurrentUser);
  const status = useAppSelector(selectProjectsStatus);

  const selectProject = useMemo(makeSelectProjectById, []);
  const project = useAppSelector((state) => selectProject(state, projectId));

  const [taskStatus, setTaskStatus] = useState('All');
  const [sortBy, setSortBy] = useState('start_date'); // start_date | end_date | hours_consumed

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProjects());
  }, [dispatch, status]);

  useEffect(() => {
    if (!projectId) return;
    if (status !== 'succeeded') return;

    if (!project) {
      dispatch(showMessage({ type: 'error', text: 'Project not found.' }));
      navigate('/', { replace: true });
      return;
    }

    if (!canViewProject({ role, project, user })) {
      dispatch(showMessage({ type: 'error', text: 'Unauthorized: you cannot access that project.' }));
      navigate('/', { replace: true });
    }
  }, [projectId, status, project, role, user, dispatch, navigate]);

  const tasks = useMemo(() => {
    const all = project?.tasks ?? [];
    const filtered = taskStatus === 'All' ? all : all.filter((t) => t.status === taskStatus);

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'hours_consumed') return (b.hours_consumed ?? 0) - (a.hours_consumed ?? 0);
      if (sortBy === 'end_date') return compareIso(a.end_date, b.end_date);
      return compareIso(a.start_date, b.start_date);
    });

    return sorted;
  }, [project, taskStatus, sortBy]);

  if (status === 'loading' || status === 'idle') {
    return (
      <div className="page">
        <div className="card">Loading project…</div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <div className="crumbs">
            <Link to="/" className="link">
              Dashboard
            </Link>
            <span className="muted">/</span>
            <span>{project.project_name}</span>
          </div>
          <h1 className="h1">{project.project_name}</h1>
          <p className="muted">Project details and tasks</p>
        </div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="sectionTitle">Project</div>
          <div className="kv">
            <div className="kv__row">
              <span className="muted">project_name</span>
              <span>{project.project_name}</span>
            </div>
            <div className="kv__row">
              <span className="muted">project_description</span>
              <span>{project.project_description}</span>
            </div>
            <div className="kv__row">
              <span className="muted">status</span>
              <span>{project.status}</span>
            </div>
            <div className="kv__row">
              <span className="muted">hours_consumed</span>
              <span>{formatHours(project.hours_consumed)}</span>
            </div>
            <div className="kv__row">
              <span className="muted">start_date</span>
              <span>{formatDate(project.start_date)}</span>
            </div>
            <div className="kv__row">
              <span className="muted">end_date</span>
              <span>{formatDate(project.end_date)}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="sectionTitle">Tasks</div>
          <div className="filters">
            <div className="field">
              <div className="label">Filter (status)</div>
              <select value={taskStatus} onChange={(e) => setTaskStatus(e.target.value)} className="input">
                {TASK_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <div className="label">Sort</div>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input">
                <option value="start_date">Start date</option>
                <option value="end_date">End date</option>
                <option value="hours_consumed">Hours (desc)</option>
              </select>
            </div>
          </div>

          <div className="tableWrap">
            <table className="table table--compact">
              <thead>
                <tr>
                  <th>task_name</th>
                  <th>status</th>
                  <th>hours_consumed</th>
                  <th>user_assigned</th>
                  <th>start_date</th>
                  <th>end_date</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <div className="row__title">{t.task_name}</div>
                      <div className="muted small">{t.task_description}</div>
                    </td>
                    <td>
                      <span className={`badge badge--${String(t.status).toLowerCase().replace(/\s+/g, '-')}`}>
                        {t.status}
                      </span>
                    </td>
                    <td>{formatHours(t.hours_consumed)}</td>
                    <td>{t.user_assigned}</td>
                    <td>{formatDate(t.start_date)}</td>
                    <td>{formatDate(t.end_date)}</td>
                  </tr>
                ))}
                {tasks.length === 0 && (
                  <tr>
                    <td colSpan={6} className="empty">
                      No tasks match that filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
