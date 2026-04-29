"use client";

import * as React from "react";
import Link from "next/link";
import {
  Button,
  Tag,
  Text,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { ArrowLeftRegular } from "@fluentui/react-icons";

const useStyles = makeStyles({
  card: {
    width: "100%",
    maxWidth: "440px",
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: "8px",
    boxShadow: tokens.shadow16,
    paddingTop: "40px",
    paddingBottom: "40px",
    paddingLeft: "40px",
    paddingRight: "40px",
    display: "flex",
    flexDirection: "column",
    rowGap: "20px",
    boxSizing: "border-box",
    "@media (max-width: 520px)": {
      maxWidth: "100%",
      minHeight: "100%",
      borderRadius: 0,
      boxShadow: "none",
      backgroundColor: "transparent",
      paddingTop: "32px",
      paddingBottom: "32px",
      paddingLeft: "24px",
      paddingRight: "24px",
    },
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    minHeight: "32px",
  },
  back: {
    position: "absolute",
    left: 0,
  },
  brandText: {
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    fontWeight: tokens.fontWeightRegular,
    color: tokens.colorNeutralForeground4,
    textDecorationLine: "none",
    paddingTop: "4px",
    paddingBottom: "4px",
    paddingLeft: "8px",
    paddingRight: "8px",
    borderRadius: tokens.borderRadiusMedium,
    ":hover": {
      backgroundColor: tokens.colorSubtleBackgroundHover,
      color: tokens.colorNeutralForeground2,
    },
    ":active": {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
    },
    ":focus-visible": {
      outlineStyle: "solid",
      outlineWidth: "2px",
      outlineColor: tokens.colorStrokeFocus2,
    },
  },
  emailWrap: {
    display: "flex",
    justifyContent: "center",
  },
  titleBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: "12px",
    textAlign: "center",
  },
  title: {
    margin: 0,
    fontSize: tokens.fontSizeBase600,
    lineHeight: tokens.lineHeightBase600,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
  },
  description: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  body: {
    display: "flex",
    flexDirection: "column",
    rowGap: "16px",
  },
});

export function AuthCard({
  onBack,
  email,
  title,
  description,
  children,
}: {
  onBack?: () => void;
  email?: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  const styles = useStyles();
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        {onBack && (
          <Button
            className={styles.back}
            appearance="subtle"
            icon={<ArrowLeftRegular />}
            aria-label="Atrás"
            onClick={onBack}
          />
        )}
        <Link href="/" className={styles.brandText}>
          Centro de apoyo de TI
        </Link>
      </div>
      {email && (
        <div className={styles.emailWrap}>
          <Tag shape="circular" size="small" appearance="outline">
            {email}
          </Tag>
        </div>
      )}
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{title}</h1>
        {description && (
          <Text className={styles.description}>{description}</Text>
        )}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
