"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Bot } from "lucide-react";
import type { Message } from "@/lib/types";
import { ChatAvatar } from "./chat-avatar";
import { Markdown } from "./markdown";
import { AICanvas } from "./ai-canvas";

type ChatPanelProps = {
  messages: Message[];
  isLoading: boolean;
  onSubmit: (query: string) => Promise<void>;
};

export function ChatPanel({ messages, isLoading, onSubmit }: ChatPanelProps) {
  const [query, setQuery] = React.useState("");
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(query);
    setQuery("");
  };

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">Girish AI</h1>
        <p className="text-lg text-muted-foreground">Ask anything. Get answers. Or generate images!</p>
        <p className="text-sm text-muted-foreground">Try: "generate an image of a futuristic city"</p>
      </div>
      <div className="w-full max-w-4xl mx-auto">
        {renderInputForm("lg")}
      </div>
    </div>
  );

  const renderChat = () => (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-grow p-4 md:p-6" ref={scrollAreaRef}>
        <div className="max-w-4xl mx-auto space-y-8">
          {messages.map((msg, index) => (
            <div key={index}>
              {msg.role === 'user' ? (
                <div className="flex items-start gap-4">
                  <ChatAvatar role={msg.role} />
                  <div className="flex-1 space-y-2">
                    <p className="font-semibold">You</p>
                    <Markdown text={msg.content} />
                  </div>
                </div>
              ) : (
                <AICanvas>
                   {msg.imageUrl ? (
                      <Image src={msg.imageUrl} alt="Generated image" width={512} height={512} className="rounded-lg" data-ai-hint="photo" />
                   ) : (
                      <Markdown text={msg.content} />
                   )}
                </AICanvas>
              )}
            </div>
          ))}
          {isLoading && (
             <AICanvas>
                <div className="flex items-start gap-4">
                    <ChatAvatar role="assistant" />
                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </div>
             </AICanvas>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 bg-background/80 backdrop-blur-sm border-t">
        <div className="max-w-4xl mx-auto">
          {renderInputForm("default")}
        </div>
      </div>
    </div>
  );

  const renderInputForm = (size: "default" | "lg") => (
    <form onSubmit={handleSubmit}>
      <div className="relative">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask me anything or generate an image..."
          className={`w-full shadow-md ${
            size === 'lg' ? 'h-14 text-lg p-6' : 'h-12 p-4'
          }`}
        />
        <Button
          type="submit"
          size="icon"
          className={`absolute top-1/2 -translate-y-1/2 right-2 rounded-full ${
            size === 'lg' ? 'h-10 w-10' : 'h-8 w-8'
          }`}
          disabled={isLoading || !query.trim()}
        >
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );

  return (
    <main className="h-screen flex flex-col">
      {messages.length === 0 && !isLoading ? renderWelcome() : renderChat()}
    </main>
  );
}
