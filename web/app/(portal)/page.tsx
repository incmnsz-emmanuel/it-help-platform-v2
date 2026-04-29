"use client";

import { Title2, makeStyles, tokens } from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";
import { ToolsGrid } from "../components/ToolsGrid";

const useStyles = makeStyles({
  page: {
    maxWidth: "1280px",
    marginInline: "auto",
    padding: `${tokens.spacingVerticalXXXL} ${tokens.spacingHorizontalXXL}`,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXXL,
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: tokens.spacingVerticalS,
    textAlign: "center",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXL,
  },
});

export default function Home() {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <Slide appear visible animateOpacity outY="20px">
          <Title2>Centro de apoyo de TI</Title2>
        </Slide>
      </div>
      <section className={styles.section}>
        <ToolsGrid />
      </section>
    </div>
  );
}
