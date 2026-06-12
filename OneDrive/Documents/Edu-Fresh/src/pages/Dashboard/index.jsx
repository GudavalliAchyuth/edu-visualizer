import Navbar from "../../components/Navbar/Navbar";
import ProgressChart from "../../components/Charts/ProgressChart";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white p-10">

        <h1 className="text-4xl font-bold">
          Welcome, Achyuth 👋
        </h1>

        <p className="text-gray-400 mt-2">
          Continue your placement preparation journey.
        </p>

        {/* Placement Score */}
        <div className="mt-10 bg-slate-800 p-6 rounded-2xl">

          <h2 className="text-2xl font-bold">
            Placement Readiness
          </h2>

          <div className="w-full bg-slate-700 h-4 rounded-full mt-4">

            <div
              className="bg-blue-500 h-4 rounded-full"
              style={{ width: "72%" }}
            ></div>

          </div>

          <p className="mt-2">
            72%
          </p>

        </div>

        {/* Progress Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-xl font-bold">
              💻 Coding
            </h3>
            <p className="mt-2">
              Progress: 60%
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-xl font-bold">
              🧠 Aptitude
            </h3>
            <p className="mt-2">
              Progress: 75%
            </p>
          </div>

          <div className="bg-slate-800 p-6 rounded-2xl">
            <h3 className="text-xl font-bold">
              🌳 DSA
            </h3>
            <p className="mt-2">
              Progress: 50%
            </p>
          </div>

        </div>

        {/* AI Mentor */}
        <div className="mt-10 bg-slate-800 p-6 rounded-2xl">

          <h2 className="text-2xl font-bold">
            🤖 AI Mentor Suggestions
          </h2>

          <ul className="mt-4 space-y-2">

            <li>
              Complete Linked List concepts.
            </li>

            <li>
              Practice Number System aptitude.
            </li>

            <li>
              Solve 5 coding questions today.
            </li>

          </ul>

        </div>
	 <div className="mt-10 bg-slate-800 p-6 rounded-2xl">

          <h2 className="text-2xl font-bold mb-4">
            Weekly Progress Analytics
          </h2>

          <ProgressChart />

        </div>

      </div>
    </>
  );
}

export default Dashboard;