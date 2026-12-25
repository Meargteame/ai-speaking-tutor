"use client";

import { setPrefs, useSaved } from "@/lib/progressStore";
import { Row, Section, Switch } from "./shared";

export function SoundSection() {
  const saved = useSaved();
  return (
    <Section id="sound" title="Sound">
      <Row label="Sound effects" hint="The little chimes for right and wrong answers"><Switch on={saved.sounds} onChange={(v) => setPrefs({ sounds: v })} label="Sound effects" /></Row>
    </Section>
  );
}
