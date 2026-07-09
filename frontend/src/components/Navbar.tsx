import { Coffee } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-primary text-primary-foreground h-16 w-full flex items-center gap-4 px-4 shadow-sm z-10">
      <div className="w-8 h-8 bg-amber-700 flex items-center justify-center rounded-full">
        <Coffee className=" w-6 h-6" />
      </div>{" "}
      <h1 className="text-xl font-semibold">Teachat</h1>
    </nav>
  );
};

export default Navbar;
