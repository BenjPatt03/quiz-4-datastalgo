import { Fragment, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  fetchProjects,
  selectProjectsError,
  selectProjectsStatus,
  selectVisibleProjects,
} from '../features/projects/projectsSlice';
import { selectExpandedProjectRows, toggleRow } from '../features/ui/uiSlice';
import { selectAuth } from '../features/auth/authSlice';
import { formatDate, formatHours } from '../utils/format';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector(selectAuth);

  const status = useAppSelector(selectProjectsStatus);
  const error = useAppSelector(selectProjectsError);
  const projects = useAppSelector(selectVisibleProjects);
  const expanded = useAppSelector(selectExpandedProjectRows);

  useEffect(() => {
    if (!isAuthenticated) return;
    if (status === 'idle') dispatch(fetchProjects());
  }, [dispatch, status, isAuthenticated]);

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => (a.project_name || '').localeCompare(b.project_name || ''));
  }, [projects]);

  if (!isAuthenticated) {
    return (
      <div className="page">
        <div className="card">
          <h1 className="h1">Dashboard</h1>
          <p className="muted">Select a user in the top bar to login.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="h1">Dashboard</h1>
          <p className="muted">Projects you can access (RBAC enforced).</p>
        </div>
      </div>

      {status === 'loading' && <div className="card">Loading projects…</div>}
      {status === 'failed' && <div className="card card--error">{error}</div>}

      {status === 'succeeded' && (
        <div className="card">
          <div className="tableWrap">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '40%' }}>Project</th>
                  <th>Status</th>
                  <th>Hours</th>
                  <th>Dates</th>
                  <th style={{ width: 140 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {sortedProjects.map((p) => {
                  const isOpen = Boolean(expanded[p.id]);
                  return (
                    <Fragment key={p.id}>
                      <tr
                        className={`row ${isOpen ? 'row--open' : ''}`}
                        onClick={() => dispatch(toggleRow(p.id))}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') dispatch(toggleRow(p.id));
                        }}
                      >
                        <td>
                          <div className="row__title">
                            <span className="chev">{isOpen ? '▾' : '▸'}</span>
                            {p.project_name}
                          </div>
                          <div className="muted small">ID: {p.id}</div>
                        </td>
                        <td>
                          <span className={`badge badge--${String(p.status).toLowerCase().replace(/\s+/g, '-')}`}>
                            {p.status}
                          </span>
                        </td>
                        <td>{formatHours(p.hours_consumed)}</td>
                        <td>
                          {formatDate(p.start_date)} → {formatDate(p.end_date)}
                        </td>
                        <td>
                          <Link
                            className="btn btn--primary"
                            to={`/projects/${p.id}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            View Project
                          </Link>
                        </td>
                      </tr>

                      {isOpen && (
                        <tr className="accordion">
                          <td colSpan={5}>
                            <div className="accordion__grid">
                              <div>
                                <div className="label">Description</div>
                                <div>{p.project_description}</div>
                              </div>
                              <div>
                                <div className="label">Quick stats</div>
                                <div className="kv">
                                  <div className="kv__row">
                                    <span className="muted">Tasks</span>
                                    <span>{p.tasks?.length ?? 0}</span>
                                  </div>
                                  <div className="kv__row">
                                    <span className="muted">Hours consumed</span>
                                    <span>{formatHours(p.hours_consumed)}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}

                {sortedProjects.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty">
                      No projects assigned to you.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
