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

const useStyles = makeStyles({
  page: {
    maxWidth: "1280px",
    marginInline: "auto",
    padding: tokens.spacingVerticalXXXL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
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
    value: "/directory/contact/extensions",
    label: "Extensiones",
    title: "Extensiones",
    description:
      "Consulta las extensiones telefónicas internas de cada departamento de la institución.",
  },
  {
    value: "/directory/contact/phones",
    label: "Teléfonos",
    title: "Teléfonos",
    description:
      "Consulta los números telefónicos directos que los departamentos comparten de forma pública.",
  },
] as const;

export default function ContactLayout({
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
      <Slide
        key={activeTab.value}
        appear
        visible
        animateOpacity
        outY="20px"
      >
        <Title2>{activeTab.title}</Title2>
      </Slide>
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
