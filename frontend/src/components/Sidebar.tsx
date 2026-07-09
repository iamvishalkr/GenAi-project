import { useStore } from "../zustand/store";

const Sidebar = () => {
  const { currentPage, setCurrentPage } = useStore();
  const dummyChats = [
    {
      id: 1,
      name: "Hitesh Choudhary",
      pageIndex: 0,
      description: "Chai Aur Code",
    },
    {
      id: 2,
      name: "Piyush Garg",
      pageIndex: 1,
      description: "Technology Educator",
    },
  ];

  return (
    <aside className="hidden lg:flex border-r border-border-color bg-background flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b border-border-color bg-secondary-bg">
        <h2 className="font-semibold text-lg text-foreground">Chats</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {dummyChats.map((chat) => {
          const isActive = currentPage === chat.pageIndex;
          return (
            <div
              onClick={() => {
                setCurrentPage(chat.pageIndex);
              }}
              key={chat.id}
              className={`flex items-center p-3 border-b border-border-color hover:bg-secondary-bg cursor-pointer transition-colors ${
                isActive
                  ? "bg-secondary-bg border-l-4 border-l-primary pl-2"
                  : ""
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 shrink-0 overflow-hidden flex items-center justify-center">
                <span className="text-gray-600 font-bold">{chat.name[0]}</span>
              </div>
              <div className="flex-1 overflow-hidden text-left">
                <h3 className="font-semibold text-sm text-foreground truncate">
                  {chat.name}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {chat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
