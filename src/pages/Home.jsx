const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Bienvenue sur mon Mini Blog</h1>
      <p style={styles.paragraph}>
        Ce blog présente mes passions : l'aquarelle, la pétanque, l'Auvergne et
        bien plus encore.
      </p>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Aquarelles</h3>
          <p>Découvrez mes œuvres et techniques de peinture à l'aquarelle.</p>
        </div>
        <div style={styles.card}>
          <h3>Pétanque</h3>
          <p>Actualités, conseils et résultats de compétitions de pétanque.</p>
        </div>
        <div style={styles.card}>
          <h3>Auvergne</h3>
          <p>Exploration de cette belle région de France.</p>
        </div>
        <div style={styles.card}>
          <h3>Contact</h3>
          <p>N'hésitez pas à me contacter pour échanger.</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  title: {
    color: "#333",
    textAlign: "center",
    marginBottom: "2rem",
  },
  paragraph: {
    fontSize: "1.1rem",
    lineHeight: "1.6",
    textAlign: "center",
    marginBottom: "3rem",
    color: "#666",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
  },
  card: {
    backgroundColor: "white",
    padding: "1.5rem",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.3s",
  },
};

export default Home;
