import { Link, useLocation } from "react-router-dom";

// eslint-disable-next-line no-unused-vars
const SubNavbar = ({ currentPage }) => {
  // Définition des sous-rubriques pour chaque page
  const subPages = {
    aquarelles: [
      { name: "Techniques", slug: "techniques" },
      { name: "Galerie", slug: "galerie" },
      { name: "Matériel", slug: "materiel" },
      { name: "Tutoriels", slug: "tutoriels" },
    ],
    petanque: [
      { name: "Règles", slug: "regles" },
      { name: "Compétitions", slug: "competitions" },
      { name: "Conseils", slug: "conseils" },
      { name: "Équipement", slug: "equipement" },
    ],
    auvergne: [
      { name: "Histoire", slug: "histoire" },
      { name: "Gastronomie", slug: "gastronomie" },
      { name: "Patrimoine", slug: "patrimoine" },
      { name: "Randonnées", slug: "randonnees" },
    ],
    contact: [
      { name: "Formulaire", slug: "formulaire" },
      { name: "Coordonnées", slug: "coordonnees" },
      { name: "FAQ", slug: "faq" },
      { name: "Réseaux", slug: "reseaux" },
    ],
  };

  const location = useLocation();
  const currentPath = location.pathname.split("/")[1];
  const currentSubPages = subPages[currentPath] || [];

  if (!currentSubPages.length) return null;

  return (
    <nav style={styles.subNavbar}>
      <ul style={styles.subNavList}>
        {currentSubPages.map((page) => (
          <li key={page.slug} style={styles.subNavItem}>
            <Link to={`/${currentPath}/${page.slug}`} style={styles.subNavLink}>
              {page.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const styles = {
  subNavbar: {
    backgroundColor: "#f0f0f0",
    padding: "0.5rem",
    borderBottom: "1px solid #ddd",
  },
  subNavList: {
    display: "flex",
    listStyle: "none",
    gap: "1.5rem",
    justifyContent: "center",
    margin: 0,
    padding: 0,
  },
  subNavItem: {
    margin: 0,
  },
  subNavLink: {
    color: "#333",
    textDecoration: "none",
    fontSize: "1rem",
    padding: "0.5rem 1rem",
    borderRadius: "4px",
    transition: "background-color 0.3s",
  },
};

export default SubNavbar;
