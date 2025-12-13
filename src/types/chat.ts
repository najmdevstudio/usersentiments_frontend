export type SentimentType =
  | "POSITIVE"
  | "NEGATIVE"
  | "QUERY"
  | "COMPLAINT"
  | "UNKNOWN";

export interface ChatRequest {
  message: string;
}

export interface ChatResponseDto {
  userMessage: string;
  sentimentType: SentimentType;
  response: string;
  ticketId: string | null;
}

export interface ChatHistoryItem {
  id: string;
  timestamp: string;
  request: ChatRequest;
  response: ChatResponseDto;
}
