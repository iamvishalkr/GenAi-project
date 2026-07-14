import { CheckCircle2, Coffee, GlobeX, Loader2 } from "lucide-react";
import { useStore } from "../zustand/store";
import { useEffect } from "react";

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

const Navbar = () => {
  const { connected, setConnected } = useStore();
  const connectToBackend = async () => {
    try {
      const res = await fetch(`${backendUrl}/`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!res.ok) {
        setConnected(false);
      } else {
        setConnected(true);
      }
    } catch (error) {
      setConnected(false);
    }
  };
  useEffect(() => {
    if (!connected) {
      connectToBackend();
    }
  }, []);

  return (
    <nav className="bg-primary text-primary-foreground h-16 w-full flex items-center gap-4 px-4 shadow-sm z-10">
      <div className="w-8 h-8 bg-amber-700 flex items-center justify-center rounded-full">
        <Coffee className=" w-6 h-6" />
      </div>{" "}
      <h1 className="text-xl font-semibold">Teachat</h1>
      <div className="flex-1"></div>
      <div className="flex items-center gap-1 text-sm">
        {connected === null && (
          <>
            <span>Connecting Backend</span>{" "}
            <Loader2 className="h-4 w-4 animate-spin" />
          </>
        )}
        {connected === false && (
          <>
            <span>Failed to Connect</span> <GlobeX className="h-5 w-5" />
          </>
        )}
        {connected === true && (
          <>
            <span>Connected</span> <CheckCircle2 className="h-4 w-4" />
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
