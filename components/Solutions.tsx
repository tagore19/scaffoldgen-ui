export default function Solutions() {
  const items = [
    "Multi-template & language support",
    "Component & route generator",
    "Highly extensible post-processing pipeline",
  ];
  return (
    <section className="py-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold mb-4">Our Solutions</h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-700">
          {items.map((t, i) => (
            <li key={i} className="p-4 border rounded bg-white">{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
