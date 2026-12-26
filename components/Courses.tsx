import { ChevronDown, GraduationCap } from 'lucide-react';

export function Courses({ items }: { items: readonly string[] }) {
  return (
    <details className="group mt-5 border-t border-current/20">
      <summary className="flex cursor-pointer list-none items-center gap-3 py-4 text-sm font-semibold hover:underline">
        <GraduationCap size={20} aria-hidden /> Cursos y talleres ({items.length})
        <ChevronDown
          className="ml-auto transition-transform group-open:rotate-180"
          size={18}
          aria-hidden
        />
      </summary>
      <ul className="list-disc space-y-2 pb-5 pl-5 text-sm leading-6">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}
