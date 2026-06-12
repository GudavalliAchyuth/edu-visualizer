import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5">

      <h1 className="text-2xl font-bold">
        Edu
      </h1>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
	<Link to="/visualizer">Visualizer</Link>
      </div>

    </nav>
  );
}

export default Navbar;