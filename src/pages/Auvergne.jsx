import { useParams } from "react-router-dom";

const Auvergne = () => {
  const { subpage } = useParams();

  const content = {
    histoire: {
      title: "Histoire de l'Auvergne",
      content:
        "Découvrez l'histoire riche de cette région depuis l'époque gauloise.",
    },
    gastronomie: {
      title: "Gastronomie Auvergnate",
      content: "Fromages, charcuteries et spécialités culinaires.",
    },
    patrimoine: {
      title: "Patrimoine",
      content: "Volcans, églises romanes et châteaux à visiter.",
    },
    randonnees: {
      title: "Randonnées",
      content: "Les plus beaux sentiers et paysages auvergnats.",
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
          <h1 style={styles.title}>Auvergne</h1>
          <p style={styles.intro}>
            Découverte de la magnifique région Auvergne, ses paysages
            volcaniques, sa riche histoire et sa délicieuse gastronomie.
          </p>
          <div style={styles.highlights}>
            <div style={styles.highlight}>🌋 Volcans</div>
            <div style={styles.highlight}>🧀 Fromages</div>
            <div style={styles.highlight}>🏰 Châteaux</div>
            <div style={styles.highlight}>🥾 Randonnées</div>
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
    backgroundColor: "#f0fff0",
    padding: "2rem",
    borderRadius: "8px",
  },
  highlights: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  highlight: {
    padding: "1rem 2rem",
    backgroundColor: "#90ee90",
    borderRadius: "20px",
    fontWeight: "bold",
  },
};

export default Auvergne;
