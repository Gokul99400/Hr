import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCircle2, Sparkles } from 'lucide-react';

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  unread?: boolean;
}

const sampleNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'AI Resume Analysis ready for Senior Frontend Engineer (Demo)',
    time: '5m ago',
    unread: true,
  },
  {
    id: '2',
    title: 'Assessment submitted by Candidate #104 (Demo)',
    time: '1h ago',
    unread: true,
  },
  {
    id: '3',
    title: 'Onboarding checklist updated by HR (Demo)',
    time: 'Yesterday',
    unread: false,
  },
];

interface NotificationDropdownProps {
  items?: NotificationItem[];
}

/**
 * Topbar notification bell with clean dropdown list.
 */
export function NotificationDropdown({
  items = sampleNotifications,
}: NotificationDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const unreadCount = items.filter((n) => n.unread).length;

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900 cursor-pointer"
        aria-label="Toggle notifications"
        aria-expanded={open}
      >
        <Bell className="h-4.5 w-4.5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-violet-600 ring-2 ring-white" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl z-50">
          <div className="mb-2 flex items-center justify-between px-2 py-1">
            <span className="text-sm font-semibold text-navy-900">Notifications</span>
            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-semibold text-violet-700">
              {unreadCount} Demo
            </span>
          </div>

          <div className="space-y-1">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-2.5 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-700">
                  {item.unread ? (
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium leading-snug text-navy-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
