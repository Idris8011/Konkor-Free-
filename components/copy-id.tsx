"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyId({ id }: { id: string }) {
  const [label, setLabel] = useState("کپی آیدی");

  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      setLabel("کپی شد");
    } catch {
      setLabel("آیدی را دستی کپی کنید");
    }
  }

  return (
    <Button type="button" variant="outline" onClick={copy}>
      {label}
    </Button>
  );
}
