import { useParams } from "react-router-dom";

const Aquarelles = () => {
  const { subpage } = useParams();

  const content = {
    techniques: {
      title: "Techniques d'Aquarelle",
      content:
        "Exploration des différentes techniques : mouillé sur mouillé, sec sur sec, glacis...",
    },
    galerie: {
      title: "Galerie d'Aquarelles",
      content: "Découvrez mes dernières créations et tableaux préférés.",
    },
    materiel: {
      title: "Matériel pour l'Aquarelle",
      content:
        "Guide complet du matériel : papiers, pinceaux, pigments et accessoires.",
    },
    tutoriels: {
      title: "Tutoriels",
      content: "Apprenez pas à pas avec mes tutoriels détaillés.",
    },
  };

  const pageContent = subpage ? content[subpage] : null;

  return (
    <div style={styles.container}>
      {pageContent ? (
        <>
          <h1 style={styles.title}>{pageContent.title}</h1>
          <p style={styles.content}>{pageContent.content}</p>
        </>
      ) : (
        <>
          <h1 style={styles.title}>Aquarelles</h1>
          <p style={styles.intro}>
            Bienvenue dans la section aquarelles. Explorez les différentes
            rubriques pour découvrir mes techniques, ma galerie et mes conseils
            matériels.
          </p>
          <div style={styles.gallery}>
            <div style={styles.imagePlaceholder}>🖌️</div>
            <div style={styles.imagePlaceholder}>🎨</div>
            <div style={styles.imagePlaceholder}>🖼️</div>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "800px",
    margin: "0 auto",
  },
  title: {
    color: "#333",
    marginBottom: "1rem",
  },
  intro: {
    fontSize: "1.1rem",
    lineHeight: "1.6",
    marginBottom: "2rem",
  },
  content: {
    fontSize: "1.2rem",
    lineHeight: "1.8",
    backgroundColor: "#f9f9f9",
    padding: "2rem",
    borderRadius: "8px",
  },
  gallery: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  imagePlaceholder: {
    width: "200px",
    height: "150px",
    backgroundColor: "#e0e0e0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "3rem",
    borderRadius: "8px",
  },
};

export default Aquarelles;
