function ContactPage() {
  return (
    <section className="page-content page-enter">
      <p className="section-kicker">Get In Touch</p>
      <h1>Join the Movement</h1>
      <p className="section-lead">
        Join the Studio and be the first to know about new releases, events, and exclusive content.
      </p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Full Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Email Address
            <input type="email" name="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="your message here..."
            />
          </label>
          <button type="submit">Join the Studio</button>
        </form>

        <aside className="contact-card">
          <h3>AYUB studio</h3>
          <p>By Email only</p>
          <p>18 Rue de l'Elegance, Paris</p>
          <p>+33 1 45 67 89 10</p>
          <p>concierge@ayubstudio.com</p>
        </aside>
      </div>
    </section>
  );
}

export default ContactPage;
