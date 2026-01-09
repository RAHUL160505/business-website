function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
  };

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required /><br />
        <input type="email" placeholder="Email" required /><br />
        <textarea placeholder="Message" required></textarea><br />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
