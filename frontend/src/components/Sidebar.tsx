import { useStore } from "../zustand/store";

const Sidebar = () => {
  const { currentPage, setCurrentPage } = useStore();
  const users = [
    {
      id: 1,
      name: "Hitesh Choudhary",
      description: "Chai Aur Code",
      avatar: "https://avatars.githubusercontent.com/u/11613311?v=4",
    },
    {
      id: 2,
      name: "Piyush Garg",
      description: "Technology Educator",
      avatar: "https://avatars.githubusercontent.com/u/44976328?v=4",
    },
  ];

  return (
    <aside className="hidden lg:flex border-r border-border-color bg-background flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b border-border-color bg-secondary-bg">
        <h2 className="font-semibold text-lg text-foreground">Chats</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {users.map((u) => {
          const isActive = currentPage === u.id;
          return (
            <div
              onClick={() => {
                setCurrentPage(u.id);
              }}
              key={u.id}
              className={`flex items-center p-3 border-b border-border-color hover:bg-secondary-bg cursor-pointer transition-colors ${
                isActive
                  ? "bg-secondary-bg border-l-4 border-l-primary pl-2"
                  : ""
              }`}
            >
              <div
                style={{ backgroundImage: `url(${u.avatar})` }}
                className="w-12 h-12 bg-center bg-cover rounded-full bg-gray-300_ mr-4 shrink-0 overflow-hidden flex items-center justify-center"
              >
                {/* <span className="text-gray-600 font-bold">{u.name[0]}</span> */}
              </div>
              <div className="flex-1 overflow-hidden text-left">
                <h3 className="font-semibold text-sm text-foreground truncate">
                  {u.name}
                </h3>
                <p className="text-xs text-gray-500 truncate">
                  {u.description}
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
