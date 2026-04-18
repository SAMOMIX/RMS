export function Testimonials({ items }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item.name} className="glass hover-lift p-8">
          <p className="text-6xl font-bold leading-none text-[#5d82a7]">“</p>
          <p className="mt-6 text-base leading-8 text-black">{item.quote}</p>
          <div className="mt-10">
            <p className="text-lg font-semibold text-black">{item.name}</p>
            <p className="text-sm uppercase tracking-[0.24em] text-[#5d82a7]">{item.role}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
