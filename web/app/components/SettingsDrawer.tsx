"use client";

import * as React from "react";
import {
  Button,
  Dropdown,
  Field,
  OverlayDrawer,
  DrawerHeader,
  DrawerHeaderTitle,
  DrawerBody,
  DrawerFooter,
  Option,
  Subtitle2,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { DismissRegular } from "@fluentui/react-icons";
import { useThemeMode, type ThemeMode } from "../providers";

const MODE_LABEL: Record<ThemeMode, string> = {
  system: "Sistema",
  light: "Claro",
  dark: "Obscuro",
};
const MODES: ThemeMode[] = ["system", "light", "dark"];

const useStyles = makeStyles({
  body: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXL,
  },
  section: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
  },
  sectionTitle: {
    color: tokens.colorNeutralForeground2,
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    columnGap: tokens.spacingHorizontalS,
  },
});

export function SettingsDrawer({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const styles = useStyles();
  const { mode, setMode } = useThemeMode();
  const [draftMode, setDraftMode] = React.useState<ThemeMode>(mode);

  React.useEffect(() => {
    if (open) setDraftMode(mode);
  }, [open, mode]);

  const handleSave = () => {
    setMode(draftMode);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setDraftMode(mode);
    onOpenChange(false);
  };

  return (
    <OverlayDrawer
      position="end"
      open={open}
      onOpenChange={(_, data) => onOpenChange(data.open)}
    >
      <DrawerHeader>
        <DrawerHeaderTitle
          action={
            <Button
              appearance="subtle"
              aria-label="Cerrar"
              icon={<DismissRegular />}
              onClick={handleCancel}
            />
          }
        >
          Opciones
        </DrawerHeaderTitle>
      </DrawerHeader>
      <DrawerBody>
        <div className={styles.body}>
          <section className={styles.section}>
            <Subtitle2 className={styles.sectionTitle}>Apariencia</Subtitle2>
            <Field label="Tema">
              <Dropdown
                value={MODE_LABEL[draftMode]}
                selectedOptions={[draftMode]}
                onOptionSelect={(_, data) => {
                  if (data.optionValue) setDraftMode(data.optionValue as ThemeMode);
                }}
              >
                {MODES.map((m) => (
                  <Option key={m} value={m}>
                    {MODE_LABEL[m]}
                  </Option>
                ))}
              </Dropdown>
            </Field>
          </section>
        </div>
      </DrawerBody>
      <DrawerFooter>
        <div className={styles.footer}>
          <Button appearance="secondary" onClick={handleCancel}>
            Cancelar
          </Button>
          <Button appearance="primary" onClick={handleSave}>
            Guardar
          </Button>
        </div>
      </DrawerFooter>
    </OverlayDrawer>
  );
}
