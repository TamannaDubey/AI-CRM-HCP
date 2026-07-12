import "./Navbar.css";

const Navbar = () => {

    const username = localStorage.getItem("username");

    return (
        <div className="navbar">

            <h2>AI-First CRM HCP</h2>

            <div className="profile">

                <span>
                    Welcome, <b>{username || "User"}</b>
                </span>

                <img
                    src="https://i.pravatar.cc/40"
                    alt="Profile"
                />

            </div>

        </div>
    );

};

export default Navbar;