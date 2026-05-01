"use client";

import { Title2, makeStyles, tokens } from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";

const useStyles = makeStyles({
  page: {
    padding: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXL}`,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXL,
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: tokens.spacingVerticalS,
    textAlign: "center",
  },
});

export function SimpleView({ title }: { title: string }) {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <Slide appear visible animateOpacity outY="20px">
          <Title2>{title}</Title2>
        </Slide>
      </div>
    </div>
  );
}
