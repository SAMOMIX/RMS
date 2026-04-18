import * as Icons from "lucide-react";

export function ServiceGrid({ services }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => {
        const Icon = Icons[service.icon] || Icons.Sparkles;
        return (
          <article key={service.title} className="glass p-6">
            <div className="flex h-14 w-14 items-center justify-center border-2 border-black bg-[#5d82a7] text-white">
              <Icon size={24} />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-black">{service.title}</h3>
            <p className="mt-4 text-sm leading-7 text-black">{service.description}</p>
            <div className="mt-8 h-[2px] w-full bg-black" />
          </article>
        );
      })}
    </div>
  );
}
