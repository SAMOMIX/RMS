import { Plus } from "lucide-react";

export function FAQAccordion({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details key={item.question} className="glass group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left">
            <span className="text-lg font-medium text-black">{item.question}</span>
            <Plus className="text-black transition group-open:rotate-45 group-open:text-[#5d82a7]" />
          </summary>
          <p className="px-6 pb-6 text-sm leading-7 text-black">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
