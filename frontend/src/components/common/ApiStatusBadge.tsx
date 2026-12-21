import { useEffect, useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { fetchHealth, type HealthResponse } from '../../services/api';

type ConnectionState = 'checking' | 'connected' | 'unreachable';

/**
 * Lightweight API connectivity indicator showing whether the FastAPI backend
 * health endpoint (/api/v1/health) is currently reachable.
 */
export function ApiStatusBadge() {
  const [state, setState] = useState<ConnectionState>('checking');
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchHealth(controller.signal)
      .then((data) => {
        setHealth(data);
        setState(data.status === 'healthy' ? 'connected' : 'unreachable');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setHealth(null);
        setState('unreachable');
      });

    return () => controller.abort();
  }, [attempt]);

  const handleRetry = () => {
    setState('checking');
    setAttempt((prev) => prev + 1);
  };

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80"
      aria-live="polite"
    >
      {state === 'checking' && (
        <>
          <Activity className="h-3.5 w-3.5 animate-pulse text-amber-300" aria-hidden="true" />
          <span>Checking API…</span>
        </>
      )}

      {state === 'connected' && (
        <>
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>
            API Connected ({health?.application ?? 'Yogyata'} v{health?.version ?? '0.1.0'})
          </span>
        </>
      )}

      {state === 'unreachable' && (
        <>
          <AlertCircle className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
          <span>API Offline</span>
          <button
            type="button"
            onClick={handleRetry}
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-[11px] font-medium text-white hover:bg-white/10"
            title="Retry API health check"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            Retry
          </button>
        </>
      )}
    </div>
  );
}
