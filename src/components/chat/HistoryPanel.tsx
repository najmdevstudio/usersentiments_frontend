import type { ChatHistoryItem } from "../../types/chat";

interface Props {
  history: ChatHistoryItem[];
  onSelect: (item: ChatHistoryItem) => void;
}

export function HistoryPanel({ history, onSelect }: Props) {
  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900/70 p-3 h-full flex flex-col">
      <h3 className="text-sm font-semibold text-slate-100 mb-2">History</h3>

      {history.length === 0 ? (
        <p className="text-xs text-slate-500">
          No messages yet. Start chatting to see history.
        </p>
      ) : (
        <div className="space-y-2 overflow-y-auto text-xs">
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className="w-full text-left px-2 py-2 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-900 transition flex flex-col gap-1"
            >
              <span className="truncate text-slate-100">
                {item.request.message}
              </span>
              <span className="text-[10px] text-slate-500 flex justify-between">
                <span>{item.response.sentiment}</span>
                <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
