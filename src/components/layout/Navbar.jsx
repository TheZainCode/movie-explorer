import { NavLink } from "react-router-dom";

function Navbar() {
    const navItems = [
        { name: "Home", to: "/" },
        { name: "Favorites", to: "/favorites" }
    ];

    return (
       <header className="fixed top-0 left-0 right-0 h-16 px-6 bg-white shadow-sm flex items-center justify-between z-50">
        <div className="text-xl font-bold text-blue-600">Movie Explorer</div>
        <nav className="flex gap-4">
            {navItems.map((link) => (
                <NavLink 
                    key={link.to}
                    className={({ isActive }) => 
                        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            isActive ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
                        }`
                    } 
                    to={link.to}
                >
                    {link.name}
                </NavLink>
            ))}
        </nav>
       </header>
    );
}

export default Navbar;