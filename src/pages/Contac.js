import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <h2>Contáctanos</h2>
      <p>Si tienes dudas o sugerencias, completa el siguiente formulario:</p>

      <form className="contact-form">
        <input type="text" placeholder="Nombre completo" required />
        <input type="email" placeholder="Correo electrónico" required />
        <textarea placeholder="Mensaje" rows="5" required></textarea>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
