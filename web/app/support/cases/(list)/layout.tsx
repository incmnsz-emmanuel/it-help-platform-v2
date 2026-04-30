"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Tab,
  TabList,
  Title2,
  Text,
  makeStyles,
  tokens,
  type SelectTabEvent,
  type SelectTabData,
} from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";
import { NewCaseButton } from "../NewCaseButton";

const useStyles = makeStyles({
  page: {
    maxWidth: "1280px",
    marginInline: "auto",
    padding: tokens.spacingVerticalXXXL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: tokens.spacingHorizontalM,
    rowGap: tokens.spacingVerticalS,
    flexWrap: "wrap",
  },
  description: {
    color: tokens.colorNeutralForeground3,
  },
  tabs: {
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});

const TABS = [
  {
    value: "/support/cases/recent",
    label: "Recientes",
    title: "Casos recientes",
    description:
      "Consulta los casos de soporte abiertos recientemente y da seguimiento al estado de cada solicitud o incidente.",
  },
  {
    value: "/support/cases/archived",
    label: "Archivados",
    title: "Casos archivados",
    description:
      "Consulta el histórico de casos que ya fueron resueltos o cerrados por el equipo de la Subdirección de TI.",
  },
] as const;

export default function CasesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const styles = useStyles();
  const pathname = usePathname();
  const router = useRouter();

  const activeTab =
    TABS.find(
      (t) => pathname === t.value || pathname.startsWith(`${t.value}/`),
    ) ?? TABS[0];

  const onTabSelect = (_: SelectTabEvent, data: SelectTabData) => {
    router.push(data.value as string);
  };

  return (
    <div className={styles.page}>
      <div className={styles.titleRow}>
        <Slide
          key={activeTab.value}
          appear
          visible
          animateOpacity
          outY="20px"
        >
          <Title2>{activeTab.title}</Title2>
        </Slide>
        <NewCaseButton />
      </div>
      <Text className={styles.description}>{activeTab.description}</Text>
      <TabList
        className={styles.tabs}
        selectedValue={activeTab.value}
        onTabSelect={onTabSelect}
      >
        {TABS.map((t) => (
          <Tab key={t.value} value={t.value}>
            {t.label}
          </Tab>
        ))}
      </TabList>
      {children}
    </div>
  );
}
