"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { resetProgress } from "@/lib/progressStore";
import { Row, Section } from "./shared";

export function ProgressSection() {
  const [didReset, setDidReset] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <Section id="progress" title="Progress">
      <Row label="Start the course again" hint="Clears your lessons, streak, review phrases and unlocked units">
        {didReset ? <span className="text-success">Done. Open Learn to begin again.</span>
          : confirmReset ? (
            <span className="flex gap-2">
              <Button variant="ghost" size="lg" onClick={() => setConfirmReset(false)}>Cancel</Button>
              <Button variant="danger" size="lg" onClick={() => { resetProgress(); setDidReset(true); }}>Yes, clear it</Button>
            </span>
          ) : <Button variant="secondary" size="lg" onClick={() => setConfirmReset(true)}>Start again</Button>}
      </Row>
    </Section>
  );
}
