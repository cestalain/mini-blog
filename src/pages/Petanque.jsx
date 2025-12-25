import { useParams } from "react-router-dom";

const Petanque = () => {
  const { subpage } = useParams();

  const content = {
    regles: {
      title: "Règles de la Pétanque",
      content: "Les règles officielles et comment jouer correctement.",
    },
    competitions: {
      title: "Compétitions",
      content: "Calendrier des tournois et résultats des compétitions.",
    },
    conseils: {
      title: "Conseils de Jeu",
      content: "Techniques de tir et de pointage pour progresser.",
    },
    equipement: {
      title: "Équipement",
      content: "Choix des boules, sacs et accessoires essentiels.",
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
          <h1 style={styles.title}>Pétanque</h1>
          <p style={styles.intro}>
            Tout sur la pétanque : règles, compétitions, conseils et équipement.
          </p>
          <div style={styles.info}>
            <div style={styles.infoCard}>
              <h3>🎯 Le Tir</h3>
              <p>Maîtrisez les différentes techniques de tir.</p>
            </div>
            <div style={styles.infoCard}>
              <h3>📍 Le Pointage</h3>
              <p>Apprenez à placer vos boules avec précision.</p>
            </div>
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
    backgroundColor: "#f0f8ff",
    padding: "2rem",
    borderRadius: "8px",
  },
  info: {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap",
  },
  infoCard: {
    flex: "1",
    minWidth: "250px",
    backgroundColor: "#e6f7ff",
    padding: "1.5rem",
    borderRadius: "8px",
  },
};

export default Petanque;
