import type { ReactNode } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      <aside className="w-72 border-r border-slate-800 bg-slate-900/60 backdrop-blur-md p-4 flex flex-col gap-4">
        <div className="font-semibold text-xl tracking-tight">
          Sentiment Support AI
        </div>
        <p className="text-xs text-slate-400">
          Multi-agent sentiment, ticket & query assistant.
        </p>
        <div className="mt-4 text-xs text-slate-500">
          <div className="font-medium text-slate-300 mb-1">Sentiment Types</div>
          <div>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full m-1 p-0.5 bg-emerald-500" />
              POSITIVE
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full m-1 p-0.5 bg-amber-500" />
              NEGATIVE
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full m-1 p-0.5 bg-sky-500" />
              QUERY
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full m-1 p-0.5 bg-rose-500" />
              COMPLAINT
            </span>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col gap-4 p-4">{children}</main>
    </div>
  );
}
