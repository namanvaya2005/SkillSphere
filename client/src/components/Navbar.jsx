import logo from "../assets/skillsphere-logo.webp";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <img src= "New+Skillsphere+logo.webp" style={styles.logo} />
      </div>

      <div style={styles.right}>
        <button style={styles.login}>Login</button>
        <button style={styles.signup}>Sign Up</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "70px",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 40px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  left: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    height: "45px",
  },
  right: {
    display: "flex",
    gap: "15px",
  },
  login: {
    background: "transparent",
    border: "none",
    fontSize: "16px",
    cursor: "pointer",
    color: "#374151",
  },
  signup: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    fontSize: "15px",
    cursor: "pointer",
  },
};

export default Navbar;
