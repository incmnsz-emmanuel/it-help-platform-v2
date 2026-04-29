"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Button,
  Menu,
  MenuDivider,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Popover,
  PopoverSurface,
  PopoverTrigger,
  Text,
  Tooltip,
  makeStyles,
  tokens,
  mergeClasses,
} from "@fluentui/react-components";
import { SlideSnappy } from "@fluentui/react-motion-components-preview";
import {
  QuestionRegular,
  SettingsRegular,
  GridDotsRegular,
  PersonSupportRegular,
  BookDatabaseRegular,
  ClockToolboxRegular,
  DirectionsRegular,
  LearningAppRegular,
} from "@fluentui/react-icons";
import { SettingsDrawer } from "./SettingsDrawer";
import Link from "next/link";

export type RailItem = {
  href: string;
  label: string;
  iconRegular: React.ReactNode;
  iconFilled: React.ReactNode;
  matchPrefix?: boolean;
};

function useIsNarrow(query = "(max-width: 768px)") {
  const [isNarrow, setIsNarrow] = React.useState(false);
  React.useEffect(() => {
    const mql = window.matchMedia(query);
    setIsNarrow(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsNarrow(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return isNarrow;
}

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    backgroundColor: tokens.colorNeutralBackground2,
  },
  header: {
    display: "flex",
    alignItems: "center",
    height: "48px",
    paddingLeft: tokens.spacingHorizontalM,
    paddingRight: tokens.spacingHorizontalM,
    backgroundColor: tokens.colorNeutralBackground2,
    columnGap: tokens.spacingHorizontalM,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    textDecoration: "none",
    color: "inherit",
    paddingTop: tokens.spacingVerticalXS,
    paddingBottom: tokens.spacingVerticalXS,
    paddingLeft: tokens.spacingHorizontalS,
    paddingRight: tokens.spacingHorizontalS,
    borderRadius: tokens.borderRadiusMedium,
    ":hover": {
      backgroundColor: tokens.colorNeutralBackground2Hover,
    },
  },
  brandTitle: {
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightSemibold,
  },
  brandSection: {
    color: tokens.colorNeutralForeground2,
  },
  spacer: { flex: 1 },
  launcherSurface: {
    padding: tokens.spacingHorizontalM,
    width: "320px",
    borderRadius: "12px",
  },
  launcherGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: tokens.spacingHorizontalXS,
  },
  launcherItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    rowGap: tokens.spacingVerticalXS,
    paddingTop: tokens.spacingVerticalS,
    paddingBottom: tokens.spacingVerticalS,
    paddingLeft: tokens.spacingHorizontalXS,
    paddingRight: tokens.spacingHorizontalXS,
    borderRadius: tokens.borderRadiusMedium,
    color: tokens.colorNeutralForeground1,
    textDecoration: "none",
    textAlign: "center",
    ":hover": {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  launcherIcon: {
    fontSize: "32px",
    color: tokens.colorNeutralForeground2,
  },
  launcherItemDisabled: {
    opacity: 0.55,
    cursor: "not-allowed",
    ":hover": { backgroundColor: "transparent" },
  },
  launcherLabel: {
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalXS,
  },
  body: {
    display: "flex",
    flex: 1,
    minHeight: 0,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  rail: {
    width: "68px",
    height: "100%",
    paddingTop: tokens.spacingVerticalM,
    paddingLeft: tokens.spacingHorizontalS,
    paddingRight: tokens.spacingHorizontalS,
    backgroundColor: tokens.colorNeutralBackground2,
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    rowGap: tokens.spacingVerticalXS,
  },
  railItem: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: tokens.spacingVerticalS,
    paddingBottom: tokens.spacingVerticalS,
    paddingLeft: tokens.spacingHorizontalXS,
    paddingRight: tokens.spacingHorizontalXS,
    borderRadius: tokens.borderRadiusMedium,
    color: tokens.colorNeutralForeground2,
    textDecoration: "none",
    fontSize: tokens.fontSizeBase200,
    rowGap: tokens.spacingVerticalXXS,
    textAlign: "center",
    minWidth: 0,
    ":hover": {
      backgroundColor: tokens.colorNeutralBackground2Hover,
      color: tokens.colorNeutralForeground1,
    },
  },
  railItemActive: {
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightSemibold,
    "::before": {
      content: '""',
      position: "absolute",
      left: `calc(${tokens.spacingHorizontalXS} * -1)`,
      top: "10px",
      bottom: "10px",
      width: "3px",
      borderRadius: tokens.borderRadiusCircular,
      backgroundColor: tokens.colorNeutralForeground1,
    },
    ":hover": {
      color: tokens.colorNeutralForeground1,
    },
  },
  railIcon: { fontSize: "24px" },
  railLabel: {
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  panelGroup: {
    position: "relative",
    zIndex: 2,
    flex: 1,
    minWidth: 0,
    display: "flex",
  },
  content: {
    position: "relative",
    zIndex: 2,
    flex: 1,
    minWidth: 0,
    overflowY: "auto",
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow16,
    borderTopLeftRadius: "12px",
  },
  subNavWrap: {
    position: "relative",
    zIndex: 1,
    display: "flex",
  },
  railSlot: {
    position: "relative",
    zIndex: 0,
    flexShrink: 0,
    display: "flex",
    width: "84px",
    overflow: "hidden",
    transitionProperty: "width",
    transitionDuration: "120ms",
    transitionTimingFunction: tokens.curveEasyEase,
    "> *": { flex: 1, display: "flex" },
  },
  railSlotCollapsed: { width: 0 },
  subNavSlot: {
    position: "relative",
    zIndex: 1,
    flexShrink: 0,
    display: "flex",
    width: "260px",
    marginRight: "-12px",
    paddingRight: "12px",
    boxSizing: "content-box",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow16,
    borderTopLeftRadius: "12px",
    transitionProperty: "width, margin-right",
    transitionDuration: "120ms",
    transitionTimingFunction: tokens.curveEasyEase,
    "> *": { flex: 1, display: "flex" },
  },
  subNavSlotCollapsed: { width: 0, marginRight: 0 },
});

export function AppShell({
  railItems,
  subNav,
  children,
}: {
  railItems: RailItem[];
  subNav?: React.ReactNode;
  children: React.ReactNode;
}) {
  const styles = useStyles();
  const pathname = usePathname();
  const isNarrow = useIsNarrow();
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  const isActive = (item: RailItem) => {
    if (item.matchPrefix) {
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    }
    return pathname === item.href;
  };

  const showLauncher = pathname !== "/";

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        {showLauncher && (
          <Popover positioning="below-start" withArrow={false}>
            <PopoverTrigger disableButtonEnhancement>
              <Tooltip content="Aplicaciones" relationship="label">
                <Button
                  appearance="subtle"
                  icon={<GridDotsRegular />}
                  aria-label="Aplicaciones"
                />
              </Tooltip>
            </PopoverTrigger>
            <PopoverSurface className={styles.launcherSurface}>
              <div className={styles.launcherGrid}>
                <Link
                  href="/support/cases/recent"
                  className={styles.launcherItem}
                >
                  <span className={styles.launcherIcon}>
                    <PersonSupportRegular />
                  </span>
                  <Text className={styles.launcherLabel}>Soporte</Text>
                </Link>
                <Link
                  href="/directory/contact/extensions"
                  className={styles.launcherItem}
                >
                  <span className={styles.launcherIcon}>
                    <BookDatabaseRegular />
                  </span>
                  <Text className={styles.launcherLabel}>Directorio</Text>
                </Link>
                <Link
                  href="/tools/hr/vacations"
                  className={styles.launcherItem}
                >
                  <span className={styles.launcherIcon}>
                    <ClockToolboxRegular />
                  </span>
                  <Text className={styles.launcherLabel}>Herramientas</Text>
                </Link>
                <div
                  className={mergeClasses(
                    styles.launcherItem,
                    styles.launcherItemDisabled,
                  )}
                  aria-disabled
                >
                  <span className={styles.launcherIcon}>
                    <DirectionsRegular />
                  </span>
                  <Text className={styles.launcherLabel}>Guías</Text>
                </div>
                <div
                  className={mergeClasses(
                    styles.launcherItem,
                    styles.launcherItemDisabled,
                  )}
                  aria-disabled
                >
                  <span className={styles.launcherIcon}>
                    <LearningAppRegular />
                  </span>
                  <Text className={styles.launcherLabel}>Cursos</Text>
                </div>
              </div>
            </PopoverSurface>
          </Popover>
        )}
        <Link href="/" className={styles.brand} aria-label="Ir al inicio">
          <Text className={styles.brandTitle}>Centro de apoyo de TI</Text>
        </Link>
        <div className={styles.spacer} />
        <div className={styles.headerActions}>
          <Menu>
            <MenuTrigger disableButtonEnhancement>
              <Tooltip content="Preguntas frecuentes" relationship="label">
                <Button
                  appearance="subtle"
                  icon={<QuestionRegular />}
                  aria-label="Preguntas frecuentes"
                />
              </Tooltip>
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                <Menu openOnHover hoverDelay={100}>
                  <MenuTrigger disableButtonEnhancement>
                    <MenuItem
                      onClick={() =>
                        window.open(
                          "https://www.incmnsz.mx/opencms/contenido/administracion/subINF/objetivo.html",
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                    >
                      Subdirección de TI
                    </MenuItem>
                  </MenuTrigger>
                  <MenuPopover>
                    <MenuList>
                      <MenuItem
                        onClick={() =>
                          window.open(
                            "https://www.incmnsz.mx/opencms/contenido/administracion/subINF/Informatica/objetivo.html",
                            "_blank",
                            "noopener,noreferrer",
                          )
                        }
                      >
                        Redes e Infraestructura
                      </MenuItem>
                      <MenuItem
                        onClick={() =>
                          window.open(
                            "https://www.incmnsz.mx/opencms/contenido/administracion/subINF/Sistemas/objetivo.html",
                            "_blank",
                            "noopener,noreferrer",
                          )
                        }
                      >
                        Desarrollo y Mante. de Sistemas
                      </MenuItem>
                    </MenuList>
                  </MenuPopover>
                </Menu>
                <MenuDivider />
                <MenuItem onClick={() => router.push("/terms")}>
                  Términos y condiciones
                </MenuItem>
                <MenuItem onClick={() => router.push("/privacy")}>
                  Política de privacidad
                </MenuItem>
                <MenuItem onClick={() => router.push("/about")}>
                  Acerca de
                </MenuItem>
              </MenuList>
            </MenuPopover>
          </Menu>
          <Tooltip content="Opciones" relationship="label">
            <Button
              appearance="subtle"
              icon={<SettingsRegular />}
              aria-label="Opciones"
              onClick={() => setSettingsOpen(true)}
            />
          </Tooltip>
          <Button
            appearance="subtle"
            onClick={() => router.push("/signin")}
          >
            Iniciar sesión
          </Button>
        </div>
      </header>
      <div className={styles.body}>
        <div
          className={mergeClasses(
            styles.railSlot,
            isNarrow && styles.railSlotCollapsed,
          )}
        >
        <SlideSnappy
          visible={!isNarrow}
          unmountOnExit
          outX="-100%"
          animateOpacity
          duration={120}
          exitDuration={120}
        >
          <nav className={styles.rail} aria-label="Navegación principal">
            {railItems.map((item) => {
              const active = isActive(item);
              return (
                <Tooltip
                  key={item.href}
                  content={item.label}
                  relationship="label"
                  positioning="after"
                  withArrow
                >
                  <Link
                    href={item.href}
                    className={mergeClasses(
                      styles.railItem,
                      active && styles.railItemActive,
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className={styles.railIcon}>
                      {active ? item.iconFilled : item.iconRegular}
                    </span>
                    <span className={styles.railLabel}>{item.label}</span>
                  </Link>
                </Tooltip>
              );
            })}
          </nav>
        </SlideSnappy>
        </div>
        <div className={styles.panelGroup}>
          {subNav && (
            <div
              className={mergeClasses(
                styles.subNavSlot,
                isNarrow && styles.subNavSlotCollapsed,
              )}
            >
              <SlideSnappy
                visible={!isNarrow}
                unmountOnExit
                outX="-100%"
                animateOpacity
                duration={120}
                exitDuration={120}
              >
                <div className={styles.subNavWrap}>{subNav}</div>
              </SlideSnappy>
            </div>
          )}
          <main className={styles.content}>{children}</main>
        </div>
      </div>
      <SettingsDrawer open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  );
}
