"use client";

import { Title2, Text, makeStyles, tokens } from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";

const useStyles = makeStyles({
  page: {
    maxWidth: "780px",
    padding: tokens.spacingVerticalXXXL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
  },
  description: {
    color: tokens.colorNeutralForeground3,
  },
});

export default function DayWatchPage() {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <Slide appear visible animateOpacity outY="20px">
        <Title2>Guardias</Title2>
      </Slide>
      <Text className={styles.description}>
        Genera el formato de rol de guardias del personal.
      </Text>
    </div>
  );
}
