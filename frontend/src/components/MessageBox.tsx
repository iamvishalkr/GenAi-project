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
          <Markdown className="markdown_box">{msg.content}</Markdown>
        </div>
        <span className="text-[9px] text-gray-500 dark:text-gray-400 absolute bottom-1 right-2">
          {msg.timestamp}
        </span>
      </div>
    </div>
  );
};

export default MessageBox;
