const news = [
  {
    title: "The multiple nutrients of citrus fruits.",
    desc: "A powerful antioxidant and a great daily boost.",
    img: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=80",
    author: "Emma Jones",
    date: "Jan 25, 2021",
  },
  {
    title: "Why is organic food good for you?",
    desc: "Benefits of eating organic and healthy habits.",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
    author: "John Smith",
    date: "Jan 16, 2021",
  },
];

export default function LatestNews() {
  return (
    <section className="mt-16">
      <h3 className="text-center text-2xl font-extrabold">Latest news</h3>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {news.map((n) => (
          <article
            key={n.title}
            className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-900"
          >
            <img className="h-44 w-full object-cover" alt="news" src={n.img} />
            <div className="p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                By {n.author} • {n.date}
              </p>
              <h4 className="mt-2 text-sm font-extrabold">{n.title}</h4>
              <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
                {n.desc}
              </p>
              <button className="mt-4 text-xs font-semibold text-lime-700 hover:underline dark:text-lime-400">
                Discover More
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
