import { Link } from "react-router-dom";
import logo from "../../assets/images/ashok-leyland-logo.png";

function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Templates", path: "/create-template" },
    { name: "Fill Form", path: "/fill-template" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg border-b border-slate-200">
      <div className="container-custom flex items-center justify-between h-20">
        
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-4"
        >
          <img
            src={logo}
            alt="Ashok Leyland"
            className="h-12 w-auto"
          />

          <div>
            <h1 className="text-xl font-bold text-[#003B73] tracking-wide">
              ASHOK LEYLAND
            </h1>

            <p className="text-sm text-slate-500">
              Production Management System
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="font-medium text-slate-700 hover:text-[#003B73] transition duration-300"
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/login"
            className="bg-[#003B73] text-white px-6 py-2.5 rounded-xl hover:bg-[#0056A6] transition duration-300 shadow-md"
          >
            Login
          </Link>
        </nav>

        {/* Mobile Button */}
        <button className="md:hidden text-[#003B73] text-3xl">
          ☰
        </button>
      </div>
    </header>
  );
}

export default Navbar;