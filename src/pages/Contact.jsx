import { useParams } from "react-router-dom";
import { useState } from "react";

const Contact = () => {
  const { subpage } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const content = {
    formulaire: {
      title: "Formulaire de Contact",
      content: "Envoyez-moi un message directement",
    },
    coordonnees: {
      title: "Coordonnées",
      content: "Email: contact@miniblog.fr | Tél: 01 23 45 67 89",
    },
    faq: {
      title: "FAQ",
      content: "Questions fréquentes et réponses",
    },
    reseaux: {
      title: "Réseaux Sociaux",
      content: "Suivez-moi sur Facebook, Instagram et Twitter",
    },
  };

  const pageContent = subpage ? content[subpage] : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé !");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={styles.container}>
      {pageContent ? (
        <>
          <h1 style={styles.title}>{pageContent.title}</h1>
          <p style={styles.content}>{pageContent.content}</p>

          {subpage === "formulaire" && (
            <form onSubmit={handleSubmit} style={styles.form}>
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
              <textarea
                name="message"
                placeholder="Votre message"
                value={formData.message}
                onChange={handleChange}
                style={styles.textarea}
                rows="5"
                required
              />
              <button type="submit" style={styles.button}>
                Envoyer
              </button>
            </form>
          )}
        </>
      ) : (
        <>
          <h1 style={styles.title}>Contact</h1>
          <p style={styles.intro}>
            N'hésitez pas à me contacter pour toute question, suggestion ou
            collaboration.
          </p>
          <div style={styles.contactInfo}>
            <div style={styles.contactCard}>
              <h3>📧 Email</h3>
              <p>contact@miniblog.fr</p>
            </div>
            <div style={styles.contactCard}>
              <h3>📱 Téléphone</h3>
              <p>01 23 45 67 89</p>
            </div>
            <div style={styles.contactCard}>
              <h3>📍 Adresse</h3>
              <p>123 Rue du Blog, 63000 Clermont-Ferrand</p>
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
    backgroundColor: "#fff0f5",
    padding: "2rem",
    borderRadius: "8px",
    marginBottom: "2rem",
  },
  contactInfo: {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap",
  },
  contactCard: {
    flex: "1",
    minWidth: "200px",
    backgroundColor: "#fff5f5",
    padding: "1.5rem",
    borderRadius: "8px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    marginTop: "2rem",
  },
  input: {
    padding: "0.8rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
  },
  textarea: {
    padding: "0.8rem",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
    resize: "vertical",
  },
  button: {
    padding: "1rem",
    backgroundColor: "#333",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "1rem",
  },
};

export default Contact;
