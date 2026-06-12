import Navbar from "../../components/Navbar/Navbar";

function Landing() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">

        <h1 className="text-7xl font-bold">
          Edu
        </h1>

        <p className="mt-6 text-xl text-gray-300 max-w-2xl">
          Personalized AI-powered Placement Learning Platform
          with Coding, Aptitude, DSA, Interview Preparation,
          and Interactive 3D Visualizations.
        </p>

        <button className="mt-8 px-8 py-4 bg-blue-600 rounded-xl text-lg hover:bg-blue-700">
          Start Learning
        </button>

      </section>

      {/* Features Section */}
      <section className="py-24 px-10">

        <h2 className="text-4xl font-bold text-center mb-16">
          Everything You Need For Placements
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">💻 Coding</h3>
            <p>
              Learn Python, Java, C++, DSA,
              Competitive Programming and
              company-specific questions.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">🧠 Aptitude</h3>
            <p>
              Quantitative Aptitude,
              Reasoning and Verbal Ability
              with AI-guided practice.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">🎯 Placement Prep</h3>
            <p>
              Company-wise preparation
              roadmap for TCS, Infosys,
              Accenture, Cognizant and more.
            </p>
          </div>

        </div>

      </section>

      {/* 3D Learning Section */}
      <section className="py-24 text-center">

        <h2 className="text-5xl font-bold">
          Learn Concepts in 3D
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
          Visualize Data Structures,
          Algorithms and Computer Science
          concepts interactively.
        </p>

      </section>
	
	<section className="py-24 px-10">

  <h2 className="text-5xl font-bold text-center mb-16">
    Why Edu?
  </h2>

  <div className="grid md:grid-cols-4 gap-8">

    <div className="bg-slate-800 p-6 rounded-2xl">
      <h3 className="text-xl font-bold mb-3">
        🤖 AI Mentor
      </h3>
      <p>
        Personalized learning guidance.
      </p>
    </div>

    <div className="bg-slate-800 p-6 rounded-2xl">
      <h3 className="text-xl font-bold mb-3">
        📊 Progress Tracking
      </h3>
      <p>
        Track coding, aptitude and DSA growth.
      </p>
    </div>

    <div className="bg-slate-800 p-6 rounded-2xl">
      <h3 className="text-xl font-bold mb-3">
        🎯 Placement Ready
      </h3>
      <p>
        Company-specific preparation plans.
      </p>
    </div>

    <div className="bg-slate-800 p-6 rounded-2xl">
      <h3 className="text-xl font-bold mb-3">
        🌐 3D Learning
      </h3>
      <p>
        Interactive concept visualization.
      </p>
    </div>

  </div>

</section>

    </>
  );
}

export default Landing;