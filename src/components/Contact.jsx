import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // null | "success" | "error"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const validEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).toLowerCase());

  const isValid = () =>
    form.name.trim().length >= 2 && validEmail(form.email) && form.message.trim().length >= 10;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid() || submitting) return;
    setSubmitting(true);
    setStatus(null);

    try {
      // Replace with real submit (fetch/post) as needed.
      await new Promise((res) => setTimeout(res, 800));
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 container mx-auto px-6" aria-labelledby="contact-title">
      <div className="max-w-xl mx-auto">
        <h2 id="contact-title" className="text-3xl font-bold text-center mb-6">
          Contact
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white/90 dark:bg-gray-900/80 rounded-xl shadow-md p-6 space-y-4"
          noValidate
          aria-live="polite"
        >
          <label htmlFor="name" className="sr-only">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            aria-required="true"
            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <label htmlFor="email" className="sr-only">
            Your email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            aria-required="true"
            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <label htmlFor="message" className="sr-only">
            Your message
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message (min 10 characters)"
            required
            aria-required="true"
            rows={5}
            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={!isValid() || submitting}
            aria-busy={submitting}
            className={`w-full py-3 rounded-lg text-white font-medium ${
              submitting ? "bg-blue-400 cursor-wait" : "bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-95"
            }`}
          >
            {submitting ? "Sending…" : "Send"}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-600 dark:text-green-400 mt-2">Message sent. I&apos;ll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600 dark:text-red-400 mt-2">Something went wrong. Please try again later.</p>
          )}
        </form>
      </div>
    </section>
  );
}
