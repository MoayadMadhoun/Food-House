import styles from "../styles/featureCard.module.css";

const features = [
  { title: "Quality Food", desc: "Top ingredients and chef-crafted recipes.", icon: "🥗" },
  { title: "100% Organic Guarantee", desc: "Fresh organic options every day.", icon: "🍃" },
  { title: "Fast Delivery", desc: "Your meal delivered quickly and safely.", icon: "🚚" },
];

export default function Features() {
  return (
    <section className="mt-10">
      <div className="grid gap-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 md:grid-cols-3 md:p-6">
        {features.map((f) => (
          <div
            key={f.title}
            className={`${styles.card} rounded-2xl border border-slate-100 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-900`}
          >
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-slate-50 text-2xl dark:bg-slate-800">
              {f.icon}
            </div>
            <h3 className="text-sm font-bold">{f.title}</h3>
            <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
