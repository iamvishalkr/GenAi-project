import { type Message } from ".././types";
import { useEffect, useRef, useState } from "react";
import MessageBox from "./MessageBox";
import { useStore } from "../zustand/store";

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export function ChatScreen({
  Name,
  username,
  messages,
  addMessages,
  starterMsg,
  updateMessages,
  deleteMessages,
}: {
  Name: string;
  username: string;
  messages: Message[];
  addMessages: (msg: Message) => void;
  updateMessages: (id: number, newContent: string) => void;
  deleteMessages: (id: number) => void;
  starterMsg: string;
}) {
    const {connected} = useStore()
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [errBox, setErrorBox] = useState("");

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const copyMsgs = [...messages];
    // new user msg:
    const newMessage: Message = {
      id: Date.now(),
      content: inputValue,
      role: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setErrorBox("");
    addMessages(newMessage);

    // then wait for a sec
    await new Promise((res, _rej) => {
      setTimeout(() => {
        res("done");
      }, 500);
    });

    // add ai empty typing response:
    const new_id = Date.now();
    const aiResponse: Message = {
      id: new_id,
      content: "Typing...",
      role: "assistant",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    addMessages(aiResponse);
    setInputValue("");

    try {
      const res = await fetch(`${backendUrl}/api/chat`, {
        method: "post",
        body: JSON.stringify({
          username,
          messages: [...copyMsgs, newMessage],
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        // check rate limit:
        if (res.status === 429) {
          throw new Error("RATE LIMIT!! try again in a min");
        } else {
          throw new Error("Went Offline!! try again after sometime");
        }
      }

      if (!res.body) {
        // set error msg
        throw new Error("NOT FOUND");
      }

      const resData = await res.json();

      const { success, data, error } = resData;
      if (!success || !data) {
        throw new Error(error);
      }

      const { content } = data;
      updateMessages(new_id, content);
    } catch (error) {
      setErrorBox((error as Error).message);
      // also delete typing... stale msg:
      deleteMessages(new_id);
    }
  };

  //   const handleSendMessage = async (e: React.SubmitEvent) => {
  //     e.preventDefault();
  //     if (!inputValue.trim()) return;

  //     const copyMsgs = [...messages];
  //     // new user msg:
  //     const newMessage: Message = {
  //       id: Date.now(),
  //       content: inputValue,
  //       role: "user",
  //       timestamp: new Date().toLocaleTimeString([], {
  //         hour: "2-digit",
  //         minute: "2-digit",
  //       }),
  //     };

  //     setErrorBox("");
  //     addMessages(newMessage);

  //     // then wait for a sec
  //     await new Promise((res, _rej) => {
  //       setTimeout(() => {
  //         res("done");
  //       }, 500);
  //     });

  //     // add ai empty typing response:
  //     const new_id = Date.now();
  //     const aiResponse: Message = {
  //       id: new_id,
  //       content: "Typing...",
  //       role: "assistant",
  //       timestamp: new Date().toLocaleTimeString([], {
  //         hour: "2-digit",
  //         minute: "2-digit",
  //       }),
  //     };
  //     addMessages(aiResponse);
  //     setInputValue("");

  //     try {
  //       const res = await fetch("/api/chat", {
  //         method: "POST",
  //         // body: JSON.stringify({ messages }),
  //         body: JSON.stringify({
  //           username,
  //           messages: [...copyMsgs, newMessage],
  //         }),
  //       });
  //       if (!res.ok) {
  //         // check rate limit:
  //         if (res.status === 429) {
  //           throw new Error("RATE LIMIT!! try again in a min");
  //         } else {
  //           throw new Error("Went Offline!! try again after sometime");
  //         }
  //       }
  //       if (!res.body) {
  //         // set error msg
  //         throw new Error("NOT FOUND");
  //       }
  //       const reader = res.body!.getReader();
  //       const decoder = new TextDecoder();

  //       let buffer = "";
  //       while (true) {
  //         const { done, value } = await reader.read();
  //         if (done) break;
  //         buffer += decoder.decode(value, { stream: true });

  //         const parts = buffer.split("\n\n");
  //         buffer = parts.pop() || "";

  //         for (const part of parts) {
  //           if (!part.startsWith("data: ")) continue;
  //           const { event, data } = JSON.parse(part.slice(6));

  //           if (event === "token") updateMessages(new_id, { content: data });
  //           if (event === "tool_start") setToolCallView(data.name); //showToolIndicator(data.name);
  //           if (event === "tool_end") setToolCallView(""); //hideToolIndicator(data.name);
  //           if (event === "done")
  //             updateMessages(new_id, { content: data.content });
  //           if (event === "error") setErrorBox(data.message);
  //         }
  //       }

  //       //   const resData = await res.json();

  //       //   const { content } = resData;
  //       //   updateMessages(new_id, content);
  //     } catch (error) {
  //       setErrorBox((error as Error).message);
  //       // also delete typing... stale msg:
  //       deleteMessages(new_id);
  //     }
  //   };

  return (
    <div className="flex flex-col h-full bg-[#efeae2] dark:bg-[#0b141a]">
      {/* Active Chat Header */}
      <div className="h-14 bg-secondary-bg border-b border-border-color flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center shadow-sm">
            {Name[0]}
          </div>
          <div>
            <h2 className="font-semibold text-sm text-foreground">{Name}</h2>
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              online
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
          <button className="hover:bg-black/5 dark:hover:bg-white/5 p-2 rounded-full cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </button>
          <button className="hover:bg-black/5 dark:hover:bg-white/5 p-2 rounded-full cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.122-4.1-6.924-6.924l1.293-.97a1.242 1.242 0 0 0 .417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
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
            id: 0,
            timestamp: "",
          }}
        />
        {messages.map((msg) => (
          <MessageBox key={msg.id} msg={msg} />
        ))}
        {errBox && (
          <div className={`flex justify-start`}>
            <div
              className={`max-w-[70%] rounded-lg px-3 py-2 text-sm shadow-sm relative pr-12 pb-4 bg-white dark:bg-[#202c33] text-foreground rounded-tl-none`}
            >
              <p className="wrap-break-words text-amber-800">{errBox}</p>
              <span className="text-[9px] text-gray-500 dark:text-gray-400 absolute bottom-1 right-2">
                {" "}
              </span>
            </div>
          </div>
        )}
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
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer"
        >
          Send
        </button>
      </form>
    </div>
  );
}
