import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import Toast from './Toast';

export default function AppShell() {
  return (
    <div className="app">
      <TopBar />
      <main className="main">
        <Outlet />
      </main>
      <Toast />
    </div>
  );
}
