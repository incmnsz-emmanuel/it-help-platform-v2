"use client";

import * as React from "react";
import {
  Title2,
  Title3,
  Body1,
  makeStyles,
  mergeClasses,
  tokens,
} from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

const useStyles = makeStyles({
  page: {
    maxWidth: "1280px",
    marginInline: "auto",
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
  layout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 800px) 240px",
    gap: tokens.spacingHorizontalXXL,
    alignItems: "start",
    justifyContent: "center",
    "@media (max-width: 900px)": {
      gridTemplateColumns: "minmax(0, 800px)",
    },
  },
  content: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXL,
    minWidth: 0,
  },
  section: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
    scrollMarginTop: tokens.spacingVerticalXXL,
  },
  paragraph: {
    color: tokens.colorNeutralForeground2,
    lineHeight: tokens.lineHeightBase400,
  },
  toc: {
    position: "sticky",
    top: tokens.spacingVerticalXXL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXS,
    paddingLeft: tokens.spacingHorizontalM,
    borderLeft: `1px solid ${tokens.colorNeutralStroke2}`,
    "@media (max-width: 900px)": {
      display: "none",
    },
  },
  tocLabel: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    marginBottom: tokens.spacingVerticalXS,
  },
  tocLink: {
    position: "relative",
    display: "block",
    padding: `${tokens.spacingVerticalXS} 0 ${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
    color: tokens.colorNeutralForeground2,
    textDecoration: "none",
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    borderRadius: tokens.borderRadiusSmall,
    transitionProperty: "color, background-color",
    transitionDuration: tokens.durationNormal,
    ":hover": {
      color: tokens.colorNeutralForeground1,
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  tocLinkActive: {
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightSemibold,
    "::before": {
      content: '""',
      position: "absolute",
      left: "-13px",
      top: "8px",
      bottom: "8px",
      width: "2px",
      borderRadius: tokens.borderRadiusCircular,
      backgroundColor: tokens.colorNeutralForeground1,
    },
  },
});

function useActiveSection(ids: string[]) {
  const [active, setActive] = React.useState<string | null>(ids[0] ?? null);

  React.useEffect(() => {
    if (!ids.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export function LegalView({
  title,
  sections,
}: {
  title: string;
  sections: LegalSection[];
}) {
  const styles = useStyles();
  const ids = React.useMemo(() => sections.map((s) => s.id), [sections]);
  const active = useActiveSection(ids);

  const handleJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <Slide appear visible animateOpacity outY="20px">
          <Title2>{title}</Title2>
        </Slide>
      </div>
      <div className={styles.layout}>
        <div className={styles.content}>
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.section}
            >
              <Title3>{section.heading}</Title3>
              {section.paragraphs.map((p, i) => (
                <Body1 key={i} className={styles.paragraph}>
                  {p}
                </Body1>
              ))}
            </section>
          ))}
        </div>
        <nav className={styles.toc} aria-label="Índice">
          <span className={styles.tocLabel}>En esta página</span>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => handleJump(e, section.id)}
              className={mergeClasses(
                styles.tocLink,
                active === section.id && styles.tocLinkActive,
              )}
            >
              {section.heading}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
