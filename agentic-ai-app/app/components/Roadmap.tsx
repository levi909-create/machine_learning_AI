"use client";

import { useEffect, useState } from "react";
import { modules } from "../data/curriculum";

const STORAGE_KEY = "agentic-ai-progress-v1";

export default function Roadmap() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [open, setOpen] = useState<Record<string, boolean>>({
    [modules[0].id]: true,
  });
  const [loaded, setLoaded] = useState(false);

  // Load saved progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  // Persist progress
  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  }, [done, loaded]);

  const completed = modules.filter((m) => done[m.id]).length;
  const pct = Math.round((completed / modules.length) * 100);

  const toggleDone = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDone((d) => ({ ...d, [id]: !d[id] }));
  };
  const toggleOpen = (id: string) =>
    setOpen((o) => ({ ...o, [id]: !o[id] }));

  return (
    <>
      <div className="progress-wrap">
        <span className="progress-label">
          {completed} / {modules.length} modules
        </span>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="progress-label">{pct}% complete</span>
      </div>

      {modules.map((m) => (
        <div className="module" key={m.id}>
          <div className="module-head" onClick={() => toggleOpen(m.id)}>
            <div
              className={`module-check${done[m.id] ? " done" : ""}`}
              onClick={(e) => toggleDone(m.id, e)}
              role="checkbox"
              aria-checked={!!done[m.id]}
              aria-label={`Mark ${m.title} complete`}
            >
              {done[m.id] ? "✓" : ""}
            </div>
            <div className="module-meta">
              <span className={`module-level lvl-${m.level}`}>{m.level}</span>
              <div className="module-title">{m.title}</div>
              <div className="module-blurb">{m.blurb}</div>
            </div>
            <div className="module-hours">{m.hours}</div>
            <svg
              className={`chevron${open[m.id] ? " open" : ""}`}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          {open[m.id] && (
            <div className="lessons">
              {m.lessons.map((l) => (
                <div className="lesson" key={l.title}>
                  <div className="lesson-title">{l.title}</div>
                  <div className="lesson-detail">{l.detail}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </>
  );
}
