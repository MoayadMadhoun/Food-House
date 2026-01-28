const gallery = Array.from({ length: 10 }).map((_, i) => {
  const urls = [
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288",
    
  ];
  const base = urls[i % urls.length];
  return `${base}?auto=format&fit=crop&w=800&q=80`;
});

export default function Gallery() {
  return (
    <section id="gallery" className="mt-16">
      <div className="grid gap-3 md:grid-cols-5">
        {gallery.map((src, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl bg-slate-100 shadow-sm dark:bg-slate-800"
          >
            <img className="h-28 w-full object-cover md:h-32" alt="gallery" src={src} />
          </div>
        ))}
      </div>
    </section>
  );
}
