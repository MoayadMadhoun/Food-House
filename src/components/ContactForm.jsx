import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault(); // prevent refresh
    setSubmitted(true);
  }

  return (
    <section id="contact" className="mt-16 pb-10">
      <h3 className="text-2xl font-extrabold">Contact us</h3>
      <form
        onSubmit={onSubmit}
        className="mt-6 grid gap-4 rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900 md:grid-cols-2"
      >
        <div>
          <label className="text-xs font-semibold">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-200
                       dark:border-slate-800 dark:bg-slate-950 dark:focus:ring-lime-900/30"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="text-xs font-semibold">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-200
                       dark:border-slate-800 dark:bg-slate-950 dark:focus:ring-lime-900/30"
            placeholder="you@email.com"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs font-semibold">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={onChange}
            rows={4}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-lime-200
                       dark:border-slate-800 dark:bg-slate-950 dark:focus:ring-lime-900/30"
            placeholder="Write your message..."
          />
        </div>

        <div className="flex items-center justify-between md:col-span-2">
          <button className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-90 dark:bg-white dark:text-slate-900">
            Send Message
          </button>

          {submitted && (
            <span className="text-xs font-semibold text-lime-700 dark:text-lime-400">
              Thank you, your message sent successfully 
            </span>
          )}
        </div>
      </form>
    </section>
  );
}
