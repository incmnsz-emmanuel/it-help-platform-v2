"use client";

import * as React from "react";
import Link from "next/link";
import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger,
  Link as FluentLink,
  Text,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { DismissRegular } from "@fluentui/react-icons";

const useStyles = makeStyles({
  brandLink: {
    color: tokens.colorNeutralForeground2,
    textDecorationLine: "none",
    ":hover": {
      color: tokens.colorNeutralForeground1,
      textDecorationLine: "underline",
    },
    ":focus-visible": {
      textDecorationLine: "underline",
    },
  },
  footerLink: {
    color: tokens.colorNeutralForeground2,
    ":hover": {
      color: tokens.colorNeutralForeground1,
    },
  },
  inlineLink: {
    fontFamily: "inherit",
    fontSize: "inherit",
    lineHeight: "inherit",
    textDecorationLine: "none",
    ":hover": {
      textDecorationLine: "underline",
    },
  },
  root: {
    minHeight: "100%",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    isolation: "isolate",
    backgroundColor: tokens.colorNeutralBackground2,
    overflow: "hidden",
    "::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      zIndex: -1,
      backgroundImage:
        "radial-gradient(ellipse 80% 60% at 25% 20%, var(--auth-glow-1), transparent 60%), radial-gradient(ellipse 60% 80% at 75% 75%, var(--auth-glow-2), transparent 65%), radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, var(--auth-veil) 100%)",
      opacity: 1,
    },
    "--auth-glow-1": tokens.colorBrandBackground2,
    "--auth-glow-2": tokens.colorNeutralBackground1Selected,
    "--auth-veil": "transparent",
  },
  body: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: tokens.spacingVerticalXL,
    paddingBottom: tokens.spacingVerticalXL,
    paddingLeft: tokens.spacingHorizontalXL,
    paddingRight: tokens.spacingHorizontalXL,
    "@media (max-width: 520px)": {
      alignItems: "stretch",
      paddingTop: 0,
      paddingBottom: 0,
      paddingLeft: 0,
      paddingRight: 0,
    },
  },
  footer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    rowGap: tokens.spacingVerticalS,
    paddingTop: tokens.spacingVerticalL,
    paddingBottom: tokens.spacingVerticalXL,
    paddingLeft: tokens.spacingHorizontalL,
    paddingRight: tokens.spacingHorizontalL,
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
    textAlign: "center",
  },
  links: {
    display: "flex",
    columnGap: tokens.spacingHorizontalXXL,
    rowGap: tokens.spacingVerticalS,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  privacy: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
  },
});

export function AuthShell({ children }: { children: React.ReactNode }) {
  const styles = useStyles();
  return (
    <div className={styles.root}>
      <div className={styles.body}>{children}</div>
      <footer className={styles.footer}>
        <div className={styles.links}>
          <Link href="/about" className={styles.brandLink}>
            Acerca de
          </Link>
          <Link href="/terms" className={styles.brandLink}>
            Términos de uso
          </Link>
          <Link href="/privacy" className={styles.brandLink}>
            Privacidad
          </Link>
        </div>
        <Text className={styles.privacy}>
          Usa la navegación privada si este no es tu dispositivo.{" "}
          <Dialog>
            <DialogTrigger disableButtonEnhancement>
              <FluentLink
                as="button"
                type="button"
                inline
                className={styles.inlineLink}
              >
                Más información
              </FluentLink>
            </DialogTrigger>
            <DialogSurface>
              <DialogBody>
                <DialogTitle
                  action={
                    <DialogTrigger disableButtonEnhancement>
                      <Button
                        appearance="subtle"
                        icon={<DismissRegular />}
                        aria-label="Cerrar"
                      />
                    </DialogTrigger>
                  }
                >
                  Navegación privada
                </DialogTitle>
                <DialogContent>
                  Si estás en un equipo compartido, abre una ventana en modo
                  privado o de incógnito para iniciar sesión. Tu navegador no
                  guardará el historial, las cookies ni los datos de inicio de
                  sesión, así nadie más podrá acceder a tu cuenta cuando
                  cierres la ventana.
                </DialogContent>
              </DialogBody>
            </DialogSurface>
          </Dialog>
        </Text>
      </footer>
    </div>
  );
}
