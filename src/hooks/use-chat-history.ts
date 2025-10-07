"use client";

import * as React from "react";
import type { Conversation } from "@/lib/types";

const STORAGE_KEY = "prodigyai-chat-history";

export function useChatHistory() {
  const [conversations, setConversations] = React.useState<Conversation[]>([]);

  const loadConversations = React.useCallback(() => {
    try {
      const storedHistory = localStorage.getItem(STORAGE_KEY);
      if (storedHistory) {
        setConversations(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load conversations from localStorage:", error);
    }
  }, []);

  const saveConversations = (newConversations: Conversation[]) => {
    try {
      setConversations(newConversations);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newConversations));
    } catch (error) {
      console.error("Failed to save conversations to localStorage:", error);
    }
  };

  const clearConversations = () => {
    try {
      setConversations([]);
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear conversations from localStorage:", error);
    }
  };


  return {
    conversations,
    loadConversations,
    saveConversations,
    clearConversations,
  };
}
