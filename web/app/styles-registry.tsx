"use client";

import * as React from "react";
import { useServerInsertedHTML } from "next/navigation";
import {
  RendererProvider,
  SSRProvider,
  createDOMRenderer,
  renderToStyleElements,
} from "@fluentui/react-components";

export function StylesRegistry({ children }: { children: React.ReactNode }) {
  const [renderer] = React.useState(() => createDOMRenderer());
  const didRender = React.useRef(false);

  useServerInsertedHTML(() => {
    if (didRender.current) return null;
    didRender.current = true;
    return <>{renderToStyleElements(renderer)}</>;
  });

  return (
    <RendererProvider renderer={renderer}>
      <SSRProvider>{children}</SSRProvider>
    </RendererProvider>
  );
}
