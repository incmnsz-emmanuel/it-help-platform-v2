"use client";

import * as React from "react";
import { makeStyles } from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";

export type StepDirection = "forward" | "back";

const useStyles = makeStyles({
  shell: {
    width: "440px",
    maxWidth: "100%",
    display: "flex",
    "@media (max-width: 520px)": {
      width: "100%",
      minHeight: "100%",
    },
  },
  inner: {
    flex: 1,
    display: "flex",
  },
});

export function StepTransition({
  step,
  direction,
  children,
}: {
  step: string;
  direction: StepDirection;
  children: React.ReactNode;
}) {
  const styles = useStyles();
  return (
    <div className={styles.shell}>
      <Slide
        key={step}
        appear
        visible
        animateOpacity
        outX={direction === "forward" ? "24px" : "-24px"}
        duration={200}
      >
        <div className={styles.inner}>{children}</div>
      </Slide>
    </div>
  );
}
