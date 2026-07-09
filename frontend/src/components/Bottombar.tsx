import { User } from "lucide-react";
import { useStore } from "../zustand/store";

const Bottombar = () => {
  const { currentPage, setCurrentPage } = useStore();
  const users = [
    { name: "Hitesh", pageIndex: 0 },
    { name: "Piyush", pageIndex: 1 },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-secondary-bg border-t border-border-color h-16 flex items-center justify-around z-20">
      {users.map((user) => {
        const isActive = currentPage === user.pageIndex;
        return (
          <div
            onClick={() => {
              setCurrentPage(user.pageIndex);
            }}
            key={user.name}
            className={`flex flex-col items-center justify-center flex-1 h-full cursor-pointer transition-colors ${
              isActive
                ? "text-primary font-semibold"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
            }`}
          >
            <User
              className={`w-5 h-5 mb-0.5 ${
                isActive ? "stroke-[2.5px]" : "stroke-[1.5px]"
              }`}
            />
            <span className="text-xs">{user.name}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Bottombar;
