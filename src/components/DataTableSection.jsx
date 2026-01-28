import { useEffect, useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import { useTheme } from "../context/ThemeContext.jsx";

export default function DataTableSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=8");
      const data = await res.json();
      setRows(
        data.map((p) => ({
          id: p.id,
          title: p.title,
          body: p.body,
        }))
      );
    }
    load();
  }, []);

  const columns = useMemo(
    () => [
      { name: "ID", selector: (row) => row.id, sortable: true, width: "80px" },
      { name: "Title", selector: (row) => row.title, sortable: true, grow: 2 },
      { name: "Description", selector: (row) => row.body, grow: 3 },
      {
        name: "Actions",
        cell: (row) => (
          <button
            onClick={() => setRows((prev) => prev.filter((x) => x.id !== row.id))}
            className="rounded-full bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
          >
            Delete
          </button>
        ),
        ignoreRowClick: true,
        allowOverflow: true,
        button: true,
      },
    ],
    []
  );

  const customStyles = useMemo(() => {
    if (!isDark) return {};
    return {
      table: { style: { backgroundColor: "#0b1220", color: "#e5e7eb" } },
      tableWrapper: { style: { backgroundColor: "#0b1220" } },
      headRow: { style: { backgroundColor: "#0f172a", color: "#e5e7eb" } },
      headCells: { style: { backgroundColor: "#0f172a", color: "#e5e7eb" } },
      rows: {
        style: { backgroundColor: "#0b1220", color: "#e5e7eb" },
        highlightOnHoverStyle: { backgroundColor: "#111827", color: "#e5e7eb" },
      },
      cells: { style: { color: "#e5e7eb" } },
      pagination: { style: { backgroundColor: "#0b1220", color: "#e5e7eb" } },
    };
  }, [isDark]);

  return (
    <section className="mt-16">
      <h3 className="text-2xl font-extrabold">Table View (External Library)</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
        Same data displayed in a table using{" "}
        <span className="font-semibold">react-data-table-component</span>.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl shadow-sm bg-white dark:bg-slate-900">
        <DataTable
          columns={columns}
          data={rows}
          pagination
          highlightOnHover
          dense
          customStyles={customStyles}
        />
      </div>
    </section>
  );
}
