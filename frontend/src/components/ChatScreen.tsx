import { type Message } from ".././types";
import { useEffect, useRef, useState } from "react";
import MessageBox from "./MessageBox";
import { useStore } from "../zustand/store";
import { BrushCleaning, Play } from "lucide-react";
import GitSvg from "./GitSvg";
import { getUserFinferPrintId } from "../utils";

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export function ChatScreen({
  Name,
  username,
  messages,
  addMessages,
  starterMsg,
  updateMessages,
  avatar,
}: {
  Name: string;
  username: string;
  messages: Message[];
  addMessages: (msg: Message) => void;
  updateMessages: (id: string, newContent: Partial<Message>) => void;
  avatar: string;
  starterMsg: string;
}) {
  const { connected, currentPage } = useStore();
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const text = inputValue.trim();
    if (!text) return;

    setInputValue("");

    // user message
    const userId = crypto.randomUUID();
    const userMessage: Message = {
      id: userId,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "complete",
    };

    addMessages(userMessage);

    const assistantId = crypto.randomUUID();

    const assistantMessage: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "pending",
    };

    addMessages(assistantMessage);

    try {
      const visitorId = await getUserFinferPrintId();
      console.log({visitorId});
      
      const res = await fetch(`${backendUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-visitor-id": visitorId || "",
        },
        body: JSON.stringify({
          username,
          // only completed messages become history
          messages: [...messages, userMessage]
            .filter((m) => m.status === "complete")
            .map(({ role, content }) => ({
              role,
              content,
            })),
        }),
      });

      if (!res.ok) {
        if (res.status === 429) {
          throw new Error("Rate limit reached. Try again in a minute.");
        }
        throw new Error("Server unavailable.");
      }

      const { success, data, error } = await res.json();
      if (!success || !data) {
        throw new Error(error);
      }

      updateMessages(assistantId, {
        content: data.content,
        status: "complete",
      });
    } catch (error) {
      updateMessages(userId, {
        status: "failed",
      });
      updateMessages(assistantId, {
        content: (error as Error).message,
        status: "failed",
      });
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#efeae2] dark:bg-[#0b141a]">
      {/* Active Chat Header */}
      <div className="h-14 bg-secondary-bg border-b border-border-color flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div
            style={{ backgroundImage: `url(${avatar})` }}
            className="w-10 h-10 rounded-full bg-primary_ bg-cover bg-center text-primary-foreground font-bold flex items-center justify-center shadow-sm"
          ></div>
          <div>
            <h2 className="font-semibold text-sm text-foreground">{Name}</h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
          <span>Tools:</span>
          <button
            className="_hover_:bg-black/5 dark:_hover_:bg-white/5 p-2 rounded-full bg-primary"
            title="Github"
          >
            <GitSvg />
          </button>
          <button
            className="_hover_:bg-black/5 dark:_hover_:bg-white/5 p-2 rounded-full bg-primary"
            title="Youtube"
          >
            <Play className="w-5 h-5 text-gray-500_ text-white" />
          </button>
          <button
            className="hover:bg-black/5 dark:hover:bg-white/5 p-2 rounded-full cursor-pointer"
            title="cleanup"
            onClick={() => {
              if (confirm("Are you sure to clear chats?")) {
                const st = sessionStorage.getItem("app-session-storage");
                if (!st) {
                  return;
                }
                const sav = JSON.parse(st);
                if (currentPage === 1) {
                  sav.state.hiteshMsgs = [];
                } else if (currentPage === 2) {
                  sav.state.piyushMsgs = [];
                }
                sessionStorage.setItem(
                  "app-session-storage",
                  JSON.stringify(sav)
                );
                window.location.reload();
              }
            }}
          >
            <BrushCleaning className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* default starter */}
        <MessageBox
          msg={{
            content: starterMsg,
            role: "assistant",
            id: "0",
            timestamp: "",
            status: "complete",
          }}
        />
        {messages.map((msg) => (
          <MessageBox key={msg.id} msg={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input Box at bottom */}
      <form
        onSubmit={handleSendMessage}
        className="bg-secondary-bg border-t border-border-color p-3 flex items-center gap-2 w-full overflow-x-auto shrink-0"
      >
        <button
          type="button"
          className="text-gray-500 hover:text-gray-700 p-2 rounded-full cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z"
            />
          </svg>
        </button>
        <button
          type="button"
          className="hidden lg:inline-block text-gray-500 hover:text-gray-700 p-2 rounded-full cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.625-11.25a9 9 0 0 1-9 9"
            />
          </svg>
        </button>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a message"
          className="flex-1 bg-white dark:bg-[#2a3942] text-foreground rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-border-color"
        />
        <button
          disabled={!connected}
          type="submit"
          className="bg-primary disabled:bg-primary/50 hover:bg-primary/90 text-primary-foreground font-semibold px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer"
        >
          Send
        </button>
      </form>
    </div>
  );
}
