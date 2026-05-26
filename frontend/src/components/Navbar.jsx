import { Link, useNavigate } from "react-router-dom";
import { logout, isLoggedIn } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.nav}>
      {/* LOGO */}
      <h3 style={styles.logo}>Pinterest Clone</h3>

      {/* LINKS */}
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>

        <Link to="/upload" style={styles.link}>
          Upload
        </Link>

        {/* SHOW ONLY IF NOT LOGGED IN */}
        {!isLoggedIn() && (
          <>
            <Link to="/login" style={styles.link}>
              Login
            </Link>

            <Link to="/register" style={styles.link}>
              Register
            </Link>
          </>
        )}

        {/* SHOW ONLY IF LOGGED IN */}
        {isLoggedIn() && (
          <button onClick={handleLogout} style={styles.btn}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    borderBottom: "1px solid #eee",
    alignItems: "center",
    position: "sticky",
    top: 0,
    background: "white",
    zIndex: 1000,
  },

  logo: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "bold",
  },

  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },

  link: {
    textDecoration: "none",
    color: "black",
    fontWeight: "500",
  },

  btn: {
    padding: "6px 12px",
    border: "none",
    background: "black",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Navbar;