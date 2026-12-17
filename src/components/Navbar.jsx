const Navbar=({ activePage, setActivePage })=> {
    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="text-xl font-bold text-blue-600">
                    MiniWorkspace
                </div>

                {/* Navigation Links */}
                <div className="flex items-center gap-8">
                <button
                        onClick={() => setActivePage("Dashboard")}
                        className={activePage === "Dashboard"
                            ? "text-blue-600 font-semibold"
                            : "text-gray-600 hover:text-blue-600"}
                    >
                        Dashboard
                    </button>

                    <button
                        onClick={() => setActivePage("Tasks")}
                        className={activePage === "Tasks"
                            ? "text-blue-600 font-semibold"
                            : "text-gray-600 hover:text-blue-600"}
                    >
                        Tasks
                    </button>

                    {/* Theme Icon - UI only */}
                    <button className="text-gray-600 text-xl">
                        ☾
                    </button>


                </div>
            </div>
        </nav>
    );
}

export default Navbar;