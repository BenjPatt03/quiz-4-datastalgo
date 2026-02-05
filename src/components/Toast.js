import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { clearMessage, selectMessage } from '../features/ui/uiSlice';

export default function Toast() {
  const dispatch = useAppDispatch();
  const message = useAppSelector(selectMessage);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => dispatch(clearMessage()), 3500);
    return () => clearTimeout(t);
  }, [message, dispatch]);

  if (!message) return null;

  return (
    <div className={`toast toast--${message.type || 'info'}`} role="status" aria-live="polite">
      <div className="toast__text">{message.text}</div>
      <button className="toast__close" onClick={() => dispatch(clearMessage())} aria-label="Close">
        ×
      </button>
    </div>
  );
}
