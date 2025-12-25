import { Link } from "react-router-dom";

const Navbar = () => {
  const navItems = [
    { name: "Accueil", path: "/" },
    { name: "Aquarelles", path: "/aquarelles" },
    { name: "Petanque", path: "/petanque" },
    { name: "Auvergne", path: "/auvergne" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>Mon Mini Blog</div>
      <ul style={styles.navList}>
        {navItems.map((item) => (
          <li key={item.name} style={styles.navItem}>
            <Link to={item.path} style={styles.navLink}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#333",
    padding: "1rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    color: "white",
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  navList: {
    display: "flex",
    listStyle: "none",
    gap: "2rem",
    margin: 0,
    padding: 0,
  },
  navItem: {
    margin: 0,
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "1.1rem",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    transition: "background-color 0.3s",
  },
};

export default Navbar;
