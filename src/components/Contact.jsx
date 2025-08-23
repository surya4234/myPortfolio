import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const validEmail = (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).toLowerCase());

  const isValid = () =>
    form.name.trim().length >= 2 &&
    validEmail(form.email) &&
    form.message.trim().length >= 10;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid() || submitting) return;
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await emailjs.send(
        "service_98h2zhs",     // ✅ your service ID
        "template_7i7mn3j",   // ✅ your template ID
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "Pg1oGIFesIoSPrPKV"   // ✅ your public key
      );

      console.log("✅ Email sent:", result.text);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("❌ EmailJS error:", err);
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 container mx-auto px-6"
      aria-labelledby="contact-title"
    >
      <div className="max-w-xl mx-auto">
        <h2
          id="contact-title"
          className="text-3xl font-bold text-center mb-6"
        >
          Contact
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-blue-50/70 via-purple-50/70 to-pink-50/70 
                     dark:from-gray-800/70 dark:via-gray-900/70 dark:to-gray-800/70
                     backdrop-blur-md rounded-2xl shadow-xl p-6 space-y-4 border border-white/20"
          noValidate
        >
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message (min 10 characters)"
            required
            rows={5}
            className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            disabled={!isValid() || submitting}
            className={`w-full py-3 rounded-lg text-white font-medium transition-transform transform hover:scale-[1.02] ${
              submitting
                ? "bg-blue-400 cursor-wait"
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-95"
            }`}
          >
            {submitting ? "Sending…" : "Send"}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-600 mt-2">
              ✅ Message sent. I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600 mt-2">
              ❌ Something went wrong. Check console for details.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
