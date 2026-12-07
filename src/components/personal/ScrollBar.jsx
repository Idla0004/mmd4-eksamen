import * as React from "react";
import { ScrollArea } from "radix-ui";

export default function ScrollBar({
  children,
  color = "light-purple",
}) {
  return (
    <ScrollArea.Root
      type="always"
      className="ScrollAreaRoot"
      data-color={color}
    >
      <ScrollArea.Viewport className="ScrollAreaViewport">
        {children}
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        className="ScrollAreaScrollbar"
        orientation="vertical"
      >
        <ScrollArea.Thumb className="ScrollAreaThumb" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner className="ScrollAreaCorner" />
    </ScrollArea.Root>
  );
}
