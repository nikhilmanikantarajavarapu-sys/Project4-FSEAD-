import React from "react";

const Contact = () => {
  return (
    
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.header}>
        <h1 style={styles.title}>📞 Contact Us</h1>
        <p style={styles.subtitle}>
          We’d love to hear from you! Reach out anytime.
        </p>
      </div>

      {/* Contact Info Section */}
      <div style={styles.infoSection}>
        <div style={styles.card}>
          <h3>📍 Address</h3>
          <p>Hyderabad, Telangana, India</p>
        </div>

        <div style={styles.card}>
          <h3>📧 Email</h3>
          <p>support@example.com</p>
        </div>

        <div style={styles.card}>
          <h3>📱 Phone</h3>
          <p>+91 98765 43210</p>
        </div>
      </div>

      {/* Contact Form */}
      <div style={styles.formContainer}>
        <h2 style={{ marginBottom: "15px" }}>✉️ Send Us a Message</h2>

        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Your Email" style={styles.input} />
          <textarea
            placeholder="Your Message"
            rows="4"
            style={styles.textarea}
          ></textarea>
          <button style={styles.button}>Send Message</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "30px",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
  },
  title: {
    fontSize: "42px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    opacity: 0.9,
  },
  infoSection: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: "20px",
    borderRadius: "12px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  formContainer: {
    maxWidth: "500px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    color: "#333",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  button: {
    padding: "12px",
    backgroundColor: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
  },
};

export default Contact;
