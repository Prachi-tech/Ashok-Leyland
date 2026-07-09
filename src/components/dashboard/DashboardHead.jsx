import { HiUserCircle } from "react-icons/hi2";

function DashboardHead() {

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">

      <div>

        <h1 className="text-4xl font-bold text-[#003B73]">
          Welcome Back 👋
        </h1>

        <p className="text-slate-500 mt-2">
          {today}
        </p>

      </div>

      <div className="flex items-center gap-4 bg-white rounded-2xl shadow-md px-6 py-4">

        <HiUserCircle
          className="text-5xl text-[#003B73]"
        />

        <div>

          <h3 className="font-semibold">
            Executive
          </h3>

          <p className="text-sm text-slate-500">
            Production Department
          </p>

        </div>

      </div>

    </div>
  );
}

export default DashboardHead;