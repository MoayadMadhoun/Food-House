const imgs = [
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1505576633757-0ac1084af824?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
];

export default function About() {
  return (
    <section id="about" className="mt-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          {imgs.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
              <img className="h-40 w-full object-cover" alt="about" src={src} />
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-3xl font-extrabold leading-tight">
            Discover more<br />about us
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
            We craft healthy meals with balanced nutrition, premium ingredients, and
            delicious flavor. Our mission is to make clean food accessible and enjoyable.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Choose from seasonal menus, fresh salads, and high-protein bowls — made daily
            and delivered fast.
          </p>
        </div>
      </div>
    </section>
  );
}
