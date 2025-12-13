import type { ChatResponseDto, SentimentType } from "../../types/chat";

interface Props {
  response: ChatResponseDto;
}

function sentimentColor(sentiment: SentimentType): string {
  switch (sentiment) {
    case "POSITIVE":
      return "bg-emerald-500/10 text-emerald-300 border-emerald-500/40";
    case "NEGATIVE":
      return "bg-amber-500/10 text-amber-300 border-amber-500/40";
    case "COMPLAINT":
      return "bg-rose-500/10 text-rose-300 border-rose-500/40";
    case "QUERY":
      return "bg-sky-500/10 text-sky-300 border-sky-500/40";
    default:
      return "bg-slate-500/10 text-slate-300 border-slate-500/40";
  }
}

export function ResponseCard({ response }: Props) {
  const badgeClass = sentimentColor(response.sentimentType);

  return (
    <div className="border border-slate-800 rounded-xl bg-slate-900/70 p-4 flex flex-col gap-3">
      <header className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-sm text-slate-100">AI Response</h3>
        <span
          className={`text-xs px-2.5 py-1 rounded-full border ${badgeClass}`}
        >
          {response.sentimentType}
        </span>
      </header>

      <div className="text-sm text-slate-200 whitespace-pre-line">
        {response.response}
      </div>

      <footer className="mt-2 flex justify-between items-center text-xs text-slate-500">
        <span>User: {response.userMessage}</span>
        <span>
          Ticket:{" "}
          {response.ticketId ? (
            <span className="font-mono text-emerald-300">
              {response.ticketId}
            </span>
          ) : (
            <span className="italic text-slate-500">None</span>
          )}
        </span>
      </footer>
    </div>
  );
}
