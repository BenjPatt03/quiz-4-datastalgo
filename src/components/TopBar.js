import { mockUsers } from '../mock/users';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { login, logout, selectAuth } from '../features/auth/authSlice';

export default function TopBar() {
  const dispatch = useAppDispatch();
  const { currentUser, isAuthenticated } = useAppSelector(selectAuth);

  return (
    <div className="topbar">
      <div className="topbar__brand">ClickUp Lite</div>

      <div className="topbar__controls">
        {!isAuthenticated ? (
          <>
            <span className="topbar__label">Login as</span>
            <select
              className="topbar__select"
              defaultValue=""
              onChange={(e) => {
                const id = e.target.value;
                if (id) dispatch(login(id));
              }}
              aria-label="Select a user to login"
            >
              <option value="" disabled>
                Select user…
              </option>
              {mockUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} — {u.role}
                </option>
              ))}
            </select>
          </>
        ) : (
          <>
            <div className="topbar__user">
              {currentUser?.name} <span className="muted">({currentUser?.role})</span>
            </div>
            <button className="btn btn--ghost" onClick={() => dispatch(logout())}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
