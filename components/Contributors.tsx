export default function Contributors() {
  const users = [
    "Anusha K.",
    "Harry K.",
    "Hermione G.",
    "Rajat S.",
    "Priya M.",
    "Dev Team",
  ];

  return (
    <section className="py-8 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-2xl font-bold mb-6">Major Contributors</h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {users.map((name,i)=>(
            <div key={i} className="p-4 border rounded bg-white text-center">{name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
