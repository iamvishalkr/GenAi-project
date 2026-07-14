import { Coffee } from "lucide-react";
import { useStore } from "../zustand/store";
import { useNavigate } from "react-router-dom";

const mentors = [
  {
    id: 1,
    name: "Hitesh AI",
    image: "https://avatars.githubusercontent.com/u/11613311?v=4",
    description:
      "Master the fundamentals, build real projects, and grow your coding confidence step by step.",
  },
  {
    id: 2,
    name: "Piyush AI",
    image: "https://avatars.githubusercontent.com/u/44976328?v=4",
    description:
      "Build modern full-stack apps, explore DevOps, AI, and learn through practical projects.",
  },
];

export default function HomePage() {
  const { currentPage, setCurrentPage } = useStore();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--secondary-bg)] p-6">
      <div className="w-full max-w-5xl rounded-3xl bg-[var(--background)] shadow-xl border border-[var(--border-color)] p-10">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex px-4 py-1 rounded-full bg-[var(--primary-light)] text-[var(--primary)] text-sm font-medium">
            Choose Your Mentor
          </div>

          <div className="flex items-center justify-center mt-5 ">
            <div className="w-8 h-8 bg-amber-700 flex items-center justify-center rounded-full text-white">
              <Coffee className=" w-6 h-6" />
            </div>
            <h1 className="text-4xl font-bold text-[var(--foreground)]">
              Tea Chat
            </h1>
          </div>

          <p className="mt-3 text-gray-500 text-lg">
            Pick the mentor whose teaching style matches your journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {mentors.map((mentor) => {
            const active = currentPage === mentor.id;

            return (
              <div
                key={mentor.id}
                onClick={() => setCurrentPage(mentor.id)}
                className={`cursor-pointer rounded-2xl border transition-all duration-300 p-8
                  ${
                    active
                      ? "border-[var(--primary)] bg-[var(--primary-light)] shadow-lg scale-[1.02]"
                      : "border-[var(--border-color)] bg-white hover:border-[var(--primary)] hover:shadow-md"
                  }`}
              >
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`p-1 rounded-full ${
                      active ? "ring-4 ring-[var(--primary)]/20" : ""
                    }`}
                  >
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold text-[var(--foreground)]">
                    {mentor.name}
                  </h2>

                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {mentor.description}
                  </p>

                  {active && (
                    <span className="mt-6 rounded-full bg-[var(--primary)] text-white px-4 py-1 text-sm font-medium">
                      Selected
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-6">
            Your mentor will personalize the learning experience based on your
            goals.
          </p>

          <button
            onClick={() => {
              navigate("/dashboard");
            }}
            className="px-10 py-4 rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold text-lg hover:opacity-90 transition-all shadow-md"
          >
            Get Started →
          </button>
        </div>
      </div>
    </div>
  );
}
