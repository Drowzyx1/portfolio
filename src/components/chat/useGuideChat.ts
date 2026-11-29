"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

export type Message = {
  role: "user" | "assistant";
  content: string;
  projectSlugs?: string[];
};

// Shown under "Ask the guide" in both the home console and the docked panel.
export const INVITATION =
  "Tell me about the role you're hiring for and I'll show you where he fits, or ask about his projects.";

// Both guide headers carry the invitation, so the greeting stays short.
const GREETING: Message = {
  role: "assistant",
  content: `Hi! I'm here to guide you through ${profile.name}'s work.`,
};

export function useGuideChat() {
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.text || "...",
          projectSlugs:
            Array.isArray(data.projects) && data.projects.length
              ? data.projects
              : undefined,
        },
      ]);
    } catch {
      setError("Something went wrong. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  // Only a typed message clears the input; a starter question keeps the draft.
  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    setInput("");
    send(input);
  }

  return { messages, input, setInput, loading, error, send, sendMessage };
}
