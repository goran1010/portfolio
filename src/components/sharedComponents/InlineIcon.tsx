import type { ReactNode } from "react";

function InlineIcon({ children }: { children: ReactNode }) {
  return (
    <span className="mr-1 inline-block align-[-0.15em] [&_svg]:size-3.5">
      {children}
    </span>
  );
}

export { InlineIcon };
