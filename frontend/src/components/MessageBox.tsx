import { type Message } from ".././types";
import Markdown from "markdown-to-jsx";

const MessageBox = ({ msg }: { msg: Message }) => {
  return (
    <div
      className={`flex ${
        msg.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[70%] rounded-lg px-3 py-2 text-sm shadow-sm relative pr-12 pb-4 ${
          msg.role === "user"
            ? "bg-primary-light text-foreground rounded-tr-none"
            : "bg-white dark:bg-[#202c33] text-foreground rounded-tl-none"
        }`}
      >
        <div className="wrap-break-words">
          {msg.role === "assistant" ? (
            <>
              {msg.status === "pending" && <TypingBubble />}

              {msg.status === "complete" && (
                <div>
                  <Markdown className="markdown_box">{msg.content}</Markdown>
                </div>
              )}

              {msg.status === "failed" && (
                <div className="text-amber-800">Error: {msg.content}</div>
              )}
            </>
          ) : (
            <>
              <Markdown className="markdown_box">{msg.content}</Markdown>
            </>
          )}
        </div>
        <span className="text-[9px] text-gray-500 dark:text-gray-400 absolute bottom-1 right-2">
          {msg.timestamp}
        </span>
      </div>
    </div>
  );
};

export default MessageBox;

function TypingBubble() {
  return (
    <div className="flex items-center gap-1 py-2 px-3 w-fit rounded-2xl ">
      <span className="h-2 w-2 rounded-full bg-neutral-600 animate-bounce [animation-delay:-0.3s]" />
      <span className="h-2 w-2 rounded-full bg-neutral-600 animate-bounce [animation-delay:-0.15s]" />
      <span className="h-2 w-2 rounded-full bg-neutral-600 animate-bounce" />
    </div>
  );
}
