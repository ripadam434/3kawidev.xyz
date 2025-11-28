import { useState } from "react";
import { SectionOverlay } from "../SectionOverlay";
import { Button } from "@/components/ui/button";

export default function SectionOverlayExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="p-4 bg-background min-h-[400px]">
      <Button onClick={() => setIsOpen(true)}>Open Overlay</Button>
      <SectionOverlay
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Example Section"
        maxWidth="2xl"
      >
        <div className="space-y-4">
          <p className="text-foreground">
            This is an example overlay with scrollable content inside.
          </p>
          <p className="text-muted-foreground">
            Click the X button or press Escape to close this overlay.
          </p>
        </div>
      </SectionOverlay>
    </div>
  );
}
