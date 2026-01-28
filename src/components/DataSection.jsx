import { useEffect, useMemo, useState } from "react";

function mapPostToItem(p) {
  return {
    id: p.id,
    title: p.title,
    description: p.body,
    image: `https://picsum.photos/seed/food-${p.id}/600/400`,
  };
}

export default function DataSection() {
  const [items, setItems] = useState([]);
  const [viewMode, setViewMode] = useState("grid"); // grid | list
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=8");
        const data = await res.json();
        setItems(data.map(mapPostToItem));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const totalItems = items.length;

  const avgTitleLength = useMemo(() => {
    if (!items.length) return 0;
    const sum = items.reduce((acc, it) => acc + it.title.length, 0);
    return Math.round(sum / items.length);
  }, [items]);

  function handleDelete(id) {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  const activeBtnStyle = (isActive) => ({
    transform: isActive ? "scale(1.02)" : "scale(1)",
    opacity: isActive ? 1 : 0.75,
  });

  return (
    <section id="menu" className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-2xl font-extrabold">Menu</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("grid")}
            style={activeBtnStyle(viewMode === "grid")}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold shadow-sm hover:bg-slate-50
                       dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
          >
            <svg className="w-5 h-5 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M9.143 4H4.857A.857.857 0 0 0 4 4.857v4.286c0 .473.384.857.857.857h4.286A.857.857 0 0 0 10 9.143V4.857A.857.857 0 0 0 9.143 4Zm10 0h-4.286a.857.857 0 0 0-.857.857v4.286c0 .473.384.857.857.857h4.286A.857.857 0 0 0 20 9.143V4.857A.857.857 0 0 0 19.143 4Zm-10 10H4.857a.857.857 0 0 0-.857.857v4.286c0 .473.384.857.857.857h4.286a.857.857 0 0 0 .857-.857v-4.286A.857.857 0 0 0 9.143 14Zm10 0h-4.286a.857.857 0 0 0-.857.857v4.286c0 .473.384.857.857.857h4.286a.857.857 0 0 0 .857-.857v-4.286a.857.857 0 0 0-.857-.857Z"/>
            </svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            style={activeBtnStyle(viewMode === "list")}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold shadow-sm hover:bg-slate-50
                       dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
          >
            <svg className="w-5 h-5 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M11 9h6m-6 3h6m-6 3h6M6.996 9h.01m-.01 3h.01m-.01 3h.01M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 md:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total items</p>
          <p className="mt-1 text-2xl font-extrabold">{totalItems}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">Average title length</p>
          <p className="mt-1 text-2xl font-extrabold">{avgTitleLength}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">View mode</p>
          <p className="mt-1 text-2xl font-extrabold capitalize">{viewMode}</p>
        </div>
      </div>

      <div className="mt-8">
        {loading ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">Loading...</p>
        ) : (
          <div className={viewMode === "grid" ? "grid gap-5 md:grid-cols-4" : "grid gap-3"}>
            {items.map((it) => (
              <div
                key={it.id}
                className={
                  viewMode === "grid"
                    ? "overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-900"
                    : "flex gap-4 overflow-hidden rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900"
                }
              >
                <img
                  alt={it.title}
                  src={it.image}
                  className={
                    viewMode === "grid"
                      ? "h-32 w-full object-cover"
                      : "h-24 w-32 flex-none rounded-xl object-cover"
                  }
                />

                <div className={viewMode === "grid" ? "p-4" : "flex-1"}>
                  <h4 className="text-sm font-extrabold line-clamp-1">{it.title}</h4>
                  <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300 line-clamp-2">
                    {it.description}
                  </p>

                  <button
                    onClick={() => handleDelete(it.id)}
                    className="mt-4 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
