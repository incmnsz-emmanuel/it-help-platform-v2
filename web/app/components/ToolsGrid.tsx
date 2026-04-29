"use client";

import * as React from "react";
import {
  Tag,
  Text,
  tokens,
  makeStyles,
  mergeClasses,
} from "@fluentui/react-components";
import {
  PersonSupportRegular,
  BookDatabaseRegular,
  ClockToolboxRegular,
  DirectionsRegular,
  LearningAppRegular,
} from "@fluentui/react-icons";
import { Fade } from "@fluentui/react-motion-components-preview";

type Tool = {
  title: string;
  description: string;
  icon: React.ReactElement;
  href: string;
  inDevelopment?: boolean;
};

const tools: Tool[] = [
  {
    title: "Soporte de TI",
    description:
      "Solicita apoyo de la Subdirección de TI, al comunicarte con el equipo de Redes e Infraestructura, Desarrollo y Mantenimiento de Sistemas y Proveedores.",
    icon: <PersonSupportRegular />,
    href: "/support/cases/recent",
  },
  {
    title: "Directorio",
    description:
      "Encuentra las extensiones telefónicas y correos electrónicos de la institución que proporcionan los departamentos de forma pública.",
    icon: <BookDatabaseRegular />,
    href: "/directory/contact/extensions",
  },
  {
    title: "Herramientas de Apoyo",
    description:
      "Encuentra las herramientas que te permiten facilitar el generar formatos en otros de áreas administrativas (formatos de vacaciones, guardias, etc).",
    icon: <ClockToolboxRegular />,
    href: "/tools/hr/vacations",
  },
  {
    title: "Guías y referencias",
    description:
      "Encuentra la documentación necesaria que el equipo de TI te proporciona para que te sea más comprensible el uso de las herramientas proporcionadas.",
    icon: <DirectionsRegular />,
    href: "#",
    inDevelopment: true,
  },
  {
    title: "Cursos",
    description:
      "Encuentra los cursos publicados por el equipo de TI y la institución te proporciona para tu aprendizaje.",
    icon: <LearningAppRegular />,
    href: "#",
    inDevelopment: true,
  },
];

const useStyles = makeStyles({
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: tokens.spacingHorizontalL,
    width: "100%",
    "@media (max-width: 1024px)": {
      gridTemplateColumns: "repeat(2, 1fr)",
    },
    "@media (max-width: 768px)": {
      gridTemplateColumns: "1fr",
    },
  },
  card: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: tokens.shadow8,
    padding: 0,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    transitionProperty: "box-shadow",
    transitionDuration: tokens.durationNormal,
    ":hover": {
      boxShadow: tokens.shadow16,
    },
  },
  cardDisabled: {
    opacity: 0.55,
    cursor: "not-allowed",
    ":hover": { boxShadow: tokens.shadow8 },
  },
  cardLink: {
    textDecoration: "none",
    color: "inherit",
    display: "block",
    height: "100%",
  },
  iconBanner: {
    height: "150px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.colorNeutralBackground3,
    position: "relative",
  },
  cardIcon: {
    fontSize: "56px",
    color: tokens.colorNeutralForeground2,
  },
  tagSlot: {
    position: "absolute",
    top: tokens.spacingVerticalS,
    right: tokens.spacingHorizontalS,
  },
  cardBody: {
    padding: tokens.spacingHorizontalL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalS,
    flex: 1,
  },
  cardTitle: {
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    color: tokens.colorNeutralForeground1,
  },
  cardDescription: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },
});

const STAGGER_MS = 60;

export function ToolsGrid() {
  const styles = useStyles();

  return (
    <div className={styles.grid}>
      {tools.map((tool, index) => {
        const cardInner = (
          <div
            className={mergeClasses(
              styles.card,
              tool.inDevelopment && styles.cardDisabled,
            )}
            aria-disabled={tool.inDevelopment || undefined}
          >
            <div className={styles.iconBanner}>
              <span className={styles.cardIcon}>{tool.icon}</span>
              {tool.inDevelopment && (
                <span className={styles.tagSlot}>
                  <Tag size="small" appearance="brand">
                    En desarrollo
                  </Tag>
                </span>
              )}
            </div>
            <div className={styles.cardBody}>
              <Text className={styles.cardTitle}>{tool.title}</Text>
              <Text className={styles.cardDescription}>
                {tool.description}
              </Text>
            </div>
          </div>
        );

        return (
          <Fade key={tool.title} appear visible delay={index * STAGGER_MS}>
            {tool.inDevelopment ? (
              <div>{cardInner}</div>
            ) : (
              <a href={tool.href} className={styles.cardLink}>
                {cardInner}
              </a>
            )}
          </Fade>
        );
      })}
    </div>
  );
}
