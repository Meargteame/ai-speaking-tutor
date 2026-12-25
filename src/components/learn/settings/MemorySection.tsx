"use client";

import { Button } from "@/components/ui/Button";
import { useActiveCourse } from "@/lib/courseStore";
import { forgetAll, forgetFact, useFacts } from "@/lib/memory";
import { Section } from "./shared";

export function MemorySection() {
  const { meta } = useActiveCourse();
  const facts = useFacts();
  return (
    <Section id="memory" title={`What ${meta.partner} remembers`} intro="Small things you mention in a checkpoint, so she can ask about them next time. They stay on this device.">
      {facts.length === 0 ? <p className="text-ink-muted">Nothing yet.</p> : (
        <>
          <ul className="flex flex-wrap gap-2">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-full bg-surface-2 py-1.5 pl-4 pr-2">
                {f}
                <button type="button" aria-label={`Forget: ${f}`} onClick={() => forgetFact(f)} className="grid size-8 place-items-center rounded-full hover:bg-primary-soft">✕</button>
              </li>
            ))}
          </ul>
          <div className="mt-4"><Button variant="secondary" size="lg" onClick={forgetAll}>Forget everything</Button></div>
        </>
      )}
    </Section>
  );
}
