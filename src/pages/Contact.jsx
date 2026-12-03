export default function Contact() {
  return (
    <section className="inner-page">
      <span className="tag">CONTACT US</span>
      <h1>Let's Talk About Your Needs.</h1>
      <p>Have a question? Send our team a message.</p>

      <form className="contact-form"
        onSubmit={e => {
          e.preventDefault();
          alert("Connect this form to your backend to send messages.");
        }}>
        <input placeholder="Your Name" required />
        <input type="email" placeholder="Email Address" required />
        <input placeholder="Subject" required />
        <textarea placeholder="Your Message" rows="5" required />
        <button className="primary-btn">Send Message</button>
      </form>
    </section>
  );
}