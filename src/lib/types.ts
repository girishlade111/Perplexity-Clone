export type Message = {
  role: "user" | "assistant";
  content: string;
  imageUrl?: string;
};

export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
};

export type SummarizeSearchResultsOutput = {
  summary: string;
};
