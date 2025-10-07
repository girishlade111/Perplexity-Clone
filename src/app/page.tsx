"use client";

import * as React from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ChatPanel } from "@/components/chat-panel";
import type { Conversation, Message } from "@/lib/types";
import { useChatHistory } from "@/hooks/use-chat-history";
import { handleSearch } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { v4 as uuidv4 } from 'uuid';

const generateId = () => {
    return uuidv4();
};

export default function ProdigyApp() {
  const { conversations, loadConversations, saveConversations, clearConversations } = useChatHistory();
  const [activeConversationId, setActiveConversationId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const handleSelectConversation = (id: string) => {
    const conversation = conversations.find((c) => c.id === id);
    if (conversation) {
      setActiveConversationId(id);
      setMessages(conversation.messages);
    }
  };

  const handleNewChat = () => {
    setActiveConversationId(null);
    setMessages([]);
  };

  const handleSubmit = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: Message = { role: "user", content: query };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const result = await handleSearch(query);
      
      const aiMessage: Message = { 
        role: "assistant", 
        content: result.response || "",
        imageUrl: result.imageUrl,
      };

      if (!result.response && !result.imageUrl) {
        aiMessage.content = "Sorry, I couldn't generate a response.";
      }
      
      const updatedMessages = [...newMessages, aiMessage];
      setMessages(updatedMessages);

      let convoId = activeConversationId;
      if (!convoId) {
        convoId = generateId();
        setActiveConversationId(convoId);
        const newConversation: Conversation = {
          id: convoId,
          title: query.substring(0, 30),
          messages: updatedMessages,
          createdAt: new Date().toISOString(),
        };
        saveConversations([newConversation, ...conversations]);
      } else {
        const updatedConversations = conversations.map((c) =>
          c.id === convoId ? { ...c, messages: updatedMessages, title: query.substring(0, 30) } : c
        );
        saveConversations(updatedConversations);
      }
    } catch (error) {
      console.error("Error during search:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response. Please try again.",
      });
      setMessages(newMessages); 
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <AppSidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={handleSelectConversation}
          onNewChat={handleNewChat}
          onClearHistory={clearConversations}
        />
        <SidebarInset>
          <ChatPanel
            messages={messages}
            isLoading={isLoading}
            onSubmit={handleSubmit}
          />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
