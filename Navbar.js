import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-6">
      <Link to="/">Notes</Link>
      <Link to="/archive">Archive</Link>
      <Link to="/trash">Trash</Link>
    </nav>
  );
}

export default Navbar;
