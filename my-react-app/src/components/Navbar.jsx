import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-primary shadow-lg">
      <div className="section flex justify-between items-center h-20">

        <Link
          to="/"
          className="text-white font-bold text-xl"
        >
          Engr. Shabi
        </Link>

        <div className="flex gap-8 text-white font-medium">

          <Link to="/">Home</Link>

          <Link to="/biography">Biography</Link>

          <Link to="/achievements">Achievements</Link>

          <Link to="/projects">Projects</Link>

          <Link to="/gallery">Gallery</Link>

          <Link to="/contact">Contact</Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;