import { useState } from "react";
import type { ChatResponseDto, ChatHistoryItem } from "../../types/chat";
import { ResponseCard } from "./ResponseCard";
import { HistoryPanel } from "./HistoryPanel";
import { MetricsPanel } from "../metrics/MetricsPanel";
import { sendChat } from "../../lib/api";
import { nanoid } from "nanoid";

export function ChatPanel() {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<ChatHistoryItem[]>([]);
  const [currentResponse, setCurrentResponse] =
    useState<ChatResponseDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend() {
    if (!message.trim()) return;
    setLoading(true);
    setError(null);

    const req = { message: message.trim() };

    try {
      const res = await sendChat(req);
      const item: ChatHistoryItem = {
        id: nanoid(),
        timestamp: new Date().toISOString(),
        request: req,
        response: res,
      };

      setHistory((prev) => [item, ...prev]);
      setCurrentResponse(res);
      setMessage("");
    } catch (e: any) {
      setError(e.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleSelectHistory(item: ChatHistoryItem) {
    setCurrentResponse(item.response);
  }

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full">
      <div className="flex-1 flex flex-col gap-4">
        <div className="border border-slate-800 rounded-xl bg-slate-900/70 p-4 flex flex-col gap-3">
          <label className="text-xs font-medium text-slate-300">Message</label>
          <textarea
            className="w-full h-28 resize-none rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            placeholder="AskAway... Provide your feedback.."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={loading}
          />

          <div className="flex items-center justify-between gap-2">
            {error && <span className="text-xs text-rose-400">{error}</span>}
            <button
              onClick={handleSend}
              disabled={loading}
              className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 text-xs font-semibold shadow-sm"
            >
              {loading ? "Sending ...." : "Send"}
            </button>
          </div>
        </div>
        {currentResponse && <ResponseCard response={currentResponse} />}

        <MetricsPanel />
      </div>

      <div className="w-full lg:w-80">
        <HistoryPanel history={history} onSelect={handleSelectHistory} />
      </div>
    </div>
  );
}
