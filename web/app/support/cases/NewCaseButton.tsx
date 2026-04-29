"use client";

import * as React from "react";
import {
  Button,
  Combobox,
  Dropdown,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  Input,
  Option,
  Textarea,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { AddRegular, DismissRegular } from "@fluentui/react-icons";

const CASE_TYPES = ["Solicitud", "Incidente"] as const;
const CATEGORIES = [
  "Red",
  "Hardware",
  "Software",
  "Cuentas",
  "Accesos",
  "Correo",
];
const DEPARTMENTS = [
  "Subdirección de TI",
  "Recursos Humanos",
  "Administración",
  "Dirección Médica",
  "Enseñanza",
  "Investigación",
  "Trabajo Social",
  "Comunicación Social",
  "Servicios Generales",
];

const useStyles = makeStyles({
  body: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
});

type Draft = {
  type: string;
  category: string;
  tool: string;
  description: string;
  department: string;
  requester: string;
};

const EMPTY: Draft = {
  type: "",
  category: "",
  tool: "",
  description: "",
  department: "",
  requester: "",
};

export function NewCaseButton() {
  const styles = useStyles();
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Draft>(EMPTY);
  const [departmentQuery, setDepartmentQuery] = React.useState("");

  const close = () => {
    setOpen(false);
    setDraft(EMPTY);
    setDepartmentQuery("");
  };

  const isValid =
    draft.type &&
    draft.category &&
    draft.tool.trim() &&
    draft.description.trim() &&
    draft.department &&
    draft.requester.trim();

  const onSave = () => {
    if (!isValid) return;
    console.log("Nuevo caso", draft);
    close();
  };

  const filteredDepartments = DEPARTMENTS.filter((d) =>
    d.toLowerCase().includes(departmentQuery.toLowerCase()),
  );

  return (
    <>
      <Button
        appearance="primary"
        icon={<AddRegular />}
        onClick={() => setOpen(true)}
      >
        Nuevo caso
      </Button>
      <Drawer
        position="end"
        open={open}
        onOpenChange={(_, data) => {
          if (!data.open) close();
        }}
        size="medium"
      >
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button
                appearance="subtle"
                aria-label="Cerrar"
                icon={<DismissRegular />}
                onClick={close}
              />
            }
          >
            Nuevo caso
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          <div className={styles.body}>
            <Field className={styles.field} label="Tipo de caso" required>
              <Dropdown
                placeholder="Selecciona un tipo"
                value={draft.type}
                selectedOptions={draft.type ? [draft.type] : []}
                onOptionSelect={(_, data) =>
                  setDraft((d) => ({ ...d, type: data.optionValue ?? "" }))
                }
              >
                {CASE_TYPES.map((t) => (
                  <Option key={t} value={t}>
                    {t}
                  </Option>
                ))}
              </Dropdown>
            </Field>
            <Field className={styles.field} label="Categoría" required>
              <Dropdown
                placeholder="Selecciona una categoría"
                value={draft.category}
                selectedOptions={draft.category ? [draft.category] : []}
                onOptionSelect={(_, data) =>
                  setDraft((d) => ({ ...d, category: data.optionValue ?? "" }))
                }
              >
                {CATEGORIES.map((c) => (
                  <Option key={c} value={c}>
                    {c}
                  </Option>
                ))}
              </Dropdown>
            </Field>
            <Field className={styles.field} label="Herramienta" required>
              <Input
                placeholder="Ej. VPN institucional"
                value={draft.tool}
                onChange={(_, data) =>
                  setDraft((d) => ({ ...d, tool: data.value }))
                }
              />
            </Field>
            <Field className={styles.field} label="Departamento" required>
              <Combobox
                freeform
                clearable
                placeholder="Selecciona o escribe un departamento"
                value={draft.department || departmentQuery}
                selectedOptions={draft.department ? [draft.department] : []}
                onInput={(e) =>
                  setDepartmentQuery((e.target as HTMLInputElement).value)
                }
                onOptionSelect={(_, data) => {
                  const v = data.optionValue ?? "";
                  setDraft((d) => ({ ...d, department: v }));
                  setDepartmentQuery(v);
                }}
              >
                {filteredDepartments.map((d) => (
                  <Option key={d} value={d}>
                    {d}
                  </Option>
                ))}
              </Combobox>
            </Field>
            <Field className={styles.field} label="Solicitante" required>
              <Input
                placeholder="Nombre del solicitante"
                value={draft.requester}
                onChange={(_, data) =>
                  setDraft((d) => ({ ...d, requester: data.value }))
                }
              />
            </Field>
            <Field className={styles.field} label="Descripción" required>
              <Textarea
                rows={5}
                resize="vertical"
                placeholder="Describe el problema o la solicitud"
                value={draft.description}
                onChange={(_, data) =>
                  setDraft((d) => ({ ...d, description: data.value }))
                }
              />
            </Field>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button appearance="secondary" onClick={close}>
            Cancelar
          </Button>
          <Button
            appearance="primary"
            onClick={onSave}
            disabled={!isValid}
          >
            Crear caso
          </Button>
        </DrawerFooter>
      </Drawer>
    </>
  );
}
