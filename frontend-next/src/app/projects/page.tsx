import { getProjects } from "@/lib/api";

export default async function Projects() {
  const items = await getProjects();

  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">Projects</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((p: any) => (
          <div
            key={p.name}
            className="border border-zinc-800 p-4 rounded-xl bg-zinc-950/60"
          >
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-zinc-400 text-sm mt-1">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
