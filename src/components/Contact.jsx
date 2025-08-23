export default function Contact() {
  return (
    <section id="contact" className="py-20 container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-6">Contact</h2>
      <form className="max-w-md mx-auto space-y-4">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded-lg" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded-lg" />
        <textarea placeholder="Your Message" className="w-full p-3 border rounded-lg" rows="5"></textarea>
        <button type="submit" className="w-full bg-primary text-primary-foreground py-3 rounded-lg">Send</button>
      </form>
    </section>
  );
}
