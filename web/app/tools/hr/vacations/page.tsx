"use client";

import * as React from "react";
import {
  Field,
  Input,
  Combobox,
  Option,
  Dropdown,
  SpinButton,
  Textarea,
  Title2,
  Text,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  SplitButton,
  makeStyles,
  tokens,
  type ComboboxProps,
  type DropdownProps,
  type SpinButtonProps,
  type SpinButtonOnChangeData,
} from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import { TimePicker } from "@fluentui/react-timepicker-compat";
import {
  formatDateEs,
  parseDateEs,
  spanishCalendarStrings,
} from "../../../components/spanishCalendar";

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
  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    columnGap: tokens.spacingHorizontalXL,
    rowGap: tokens.spacingVerticalL,
  },
  authorizerRow: {
    display: "flex",
    flexDirection: "row",
    columnGap: tokens.spacingHorizontalM,
    "> :first-child": { flex: "0 0 auto" },
    "> :last-child": { flex: "1 1 auto", minWidth: 0 },
  },
  datesRow: {
    gridColumn: "1 / -1",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    columnGap: tokens.spacingHorizontalL,
    rowGap: tokens.spacingVerticalL,
  },
  hoursRow: {
    gridColumn: "1 / -1",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    columnGap: tokens.spacingHorizontalXL,
    rowGap: tokens.spacingVerticalL,
  },
  fullRow: {
    gridColumn: "1 / -1",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    paddingTop: tokens.spacingVerticalM,
  },
  fillField: { width: "100%" },
});

const DEPARTMENTS = [
  "Dirección General",
  "Dirección Médica",
  "Dirección de Enseñanza",
  "Dirección de Investigación",
  "Dirección de Administración",
  "Subdirección de TI",
  "Redes e Infraestructura",
  "Desarrollo y Mantenimiento de Sistemas",
  "Subdirección de Medicina",
  "Subdirección de Cirugía",
  "Subdirección de Servicios Auxiliares",
  "Subdirección de Enfermería",
  "Subdirección de Epidemiología Hospitalaria",
  "Subdirección de Servicios Paramédicos",
  "Recursos Humanos",
  "Recursos Materiales",
  "Recursos Financieros",
  "Servicios Generales",
  "Conservación y Mantenimiento",
  "Administración",
  "Contabilidad",
  "Presupuesto",
  "Tesorería",
  "Compras",
  "Almacén",
  "Inventarios",
  "Archivo Clínico",
  "Estadística",
  "Admisión Hospitalaria",
  "Consulta Externa",
  "Urgencias",
  "Hospitalización",
  "Quirófanos",
  "Terapia Intensiva",
  "Banco de Sangre",
  "Laboratorio Clínico",
  "Laboratorio de Patología",
  "Imagenología y Radiología",
  "Medicina Nuclear",
  "Anatomía Patológica",
  "Farmacia",
  "Nutrición Clínica",
  "Trabajo Social",
  "Psicología Clínica",
  "Rehabilitación Física",
  "Cardiología",
  "Endocrinología",
  "Gastroenterología",
  "Geriatría",
  "Hematología",
  "Infectología",
  "Nefrología",
  "Neumología",
  "Neurología",
  "Oncología",
  "Reumatología",
  "Cirugía General",
  "Anestesiología",
  "Comunicación Social",
  "Asuntos Jurídicos",
  "Planeación",
  "Calidad y Seguridad del Paciente",
  "Bioética",
  "Vigilancia",
  "Intendencia",
  "Lavandería",
];

const AUTH_TITLES = ["Jefe", "Jefa", "Encargado", "Encargada"] as const;

const PERIOD_OPTIONS = [
  "Día económico",
  "Vacaciones de 1° periodo",
  "Vacaciones de 2° periodo",
  "Vacaciones de estímulo",
  "Riesgos",
] as const;

const SHIFT_OPTIONS = ["Matutino", "Vespertino", "Nocturno"] as const;

type FormatVariant = "complete" | "half";

function inclusiveDays(start: Date, end: Date): number {
  const a = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const b = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86_400_000) + 1;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

export default function VacationsPage() {
  const styles = useStyles();

  const [name, setName] = React.useState("");
  const [employeeId, setEmployeeId] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [departmentQuery, setDepartmentQuery] = React.useState("");
  const [authTitle, setAuthTitle] = React.useState("");
  const [authName, setAuthName] = React.useState("");
  const [period, setPeriod] = React.useState("");
  const [shift, setShift] = React.useState("");
  const [startDate, setStartDate] = React.useState<Date | null>(null);
  const [endDate, setEndDate] = React.useState<Date | null>(null);
  const [startTime, setStartTime] = React.useState<Date | null>(null);
  const [endTime, setEndTime] = React.useState<Date | null>(null);
  const [notes, setNotes] = React.useState("");

  const totalDays =
    startDate && endDate ? Math.max(1, inclusiveDays(startDate, endDate)) : 0;

  const onStartDate = (date: Date | null | undefined) => {
    const d = date ?? null;
    setStartDate(d);
    if (d && endDate && endDate.getTime() < d.getTime()) {
      setEndDate(d);
    }
  };

  const onEndDate = (date: Date | null | undefined) => {
    const d = date ?? null;
    if (d && startDate && d.getTime() < startDate.getTime()) {
      setEndDate(startDate);
    } else {
      setEndDate(d);
    }
  };

  const onTotalDaysChange: SpinButtonProps["onChange"] = (
    _,
    data: SpinButtonOnChangeData,
  ) => {
    if (!startDate) return;
    const next =
      typeof data.value === "number"
        ? data.value
        : data.displayValue
          ? Number(data.displayValue)
          : NaN;
    if (!Number.isFinite(next) || next < 1) return;
    setEndDate(addDays(startDate, Math.floor(next) - 1));
  };

  const filteredDepartments = React.useMemo(() => {
    const q = departmentQuery.trim().toLocaleLowerCase("es");
    if (!q) return DEPARTMENTS;
    return DEPARTMENTS.filter((d) => d.toLocaleLowerCase("es").includes(q));
  }, [departmentQuery]);

  const onDepartmentSelect: ComboboxProps["onOptionSelect"] = (_, data) => {
    setDepartment(data.optionValue ?? "");
    setDepartmentQuery(data.optionText ?? "");
  };

  const onAuthTitleSelect: DropdownProps["onOptionSelect"] = (_, data) => {
    setAuthTitle(data.optionValue ?? "");
  };
  const onPeriodSelect: DropdownProps["onOptionSelect"] = (_, data) => {
    setPeriod(data.optionValue ?? "");
  };
  const onShiftSelect: DropdownProps["onOptionSelect"] = (_, data) => {
    setShift(data.optionValue ?? "");
  };

  const isValid =
    name.trim() !== "" &&
    employeeId.trim() !== "" &&
    department.trim() !== "" &&
    authTitle !== "" &&
    authName.trim() !== "" &&
    period !== "" &&
    shift !== "" &&
    startDate !== null &&
    endDate !== null &&
    startTime !== null &&
    endTime !== null;

  const onGenerate = (variant: FormatVariant) => {
    if (!isValid) return;
    // Placeholder: form generation hook will land here.
    console.log("Generar formato", variant, {
      name,
      employeeId,
      department,
      authTitle,
      authName,
      period,
      shift,
      startDate,
      endDate,
      totalDays,
      startTime,
      endTime,
      notes,
    });
  };

  return (
    <div className={styles.page}>
      <Slide appear visible animateOpacity outY="20px">
        <Title2>Vacaciones</Title2>
      </Slide>
      <Text className={styles.description}>
        Genera el formato de solicitud de vacaciones del personal.
      </Text>

      <div className={styles.form}>
        <Field label="Nombre del solicitante" required>
          <Input
            value={name}
            onChange={(_, data) => setName(data.value)}
            placeholder="Nombre completo"
          />
        </Field>

        <Field label="Número de empleado (solicitante)" required>
          <Input
            value={employeeId}
            onChange={(_, data) => setEmployeeId(data.value)}
            placeholder="Número de empleado"
          />
        </Field>

        <Field label="Departamento (solicitante)" required>
          <Combobox
            freeform
            clearable
            placeholder="Buscar departamento"
            value={departmentQuery}
            selectedOptions={department ? [department] : []}
            onInput={(e) =>
              setDepartmentQuery((e.target as HTMLInputElement).value)
            }
            onOptionSelect={onDepartmentSelect}
          >
            {filteredDepartments.map((d) => (
              <Option key={d} value={d}>
                {d}
              </Option>
            ))}
            {filteredDepartments.length === 0 && (
              <Option key="empty" disabled value="">
                Sin resultados
              </Option>
            )}
          </Combobox>
        </Field>

        <Field label="¿Quién autoriza?" required>
          <div className={styles.authorizerRow}>
            <Dropdown
              style={{ minWidth: 0, width: 120 }}
              placeholder="Título"
              value={authTitle}
              selectedOptions={authTitle ? [authTitle] : []}
              onOptionSelect={onAuthTitleSelect}
            >
              {AUTH_TITLES.map((t) => (
                <Option key={t} value={t}>
                  {t}
                </Option>
              ))}
            </Dropdown>
            <Input
              placeholder="Nombre"
              value={authName}
              onChange={(_, data) => setAuthName(data.value)}
            />
          </div>
        </Field>

        <Field label="Periodo requerido" required>
          <Dropdown
            placeholder="Selecciona un periodo"
            value={period}
            selectedOptions={period ? [period] : []}
            onOptionSelect={onPeriodSelect}
          >
            {PERIOD_OPTIONS.map((p) => (
              <Option key={p} value={p}>
                {p}
              </Option>
            ))}
          </Dropdown>
        </Field>

        <Field label="Jornada laboral" required>
          <Dropdown
            placeholder="Selecciona una jornada"
            value={shift}
            selectedOptions={shift ? [shift] : []}
            onOptionSelect={onShiftSelect}
          >
            {SHIFT_OPTIONS.map((s) => (
              <Option key={s} value={s}>
                {s}
              </Option>
            ))}
          </Dropdown>
        </Field>

        <div className={styles.datesRow}>
          <Field label="Fecha de inicio" required>
            <DatePicker
              style={{ width: "100%" }}
              placeholder="dd/mm/aaaa"
              value={startDate}
              onSelectDate={onStartDate}
              strings={spanishCalendarStrings}
              formatDate={formatDateEs}
              parseDateFromString={parseDateEs}
              allowTextInput
            />
          </Field>
          <Field label="Fecha de fin" required>
            <DatePicker
              style={{ width: "100%" }}
              placeholder="dd/mm/aaaa"
              value={endDate}
              minDate={startDate ?? undefined}
              onSelectDate={onEndDate}
              strings={spanishCalendarStrings}
              formatDate={formatDateEs}
              parseDateFromString={parseDateEs}
              disabled={!startDate}
              allowTextInput
            />
          </Field>
          <Field label="Número de días" required>
            <SpinButton
              min={1}
              value={totalDays || 1}
              displayValue={totalDays ? String(totalDays) : ""}
              onChange={onTotalDaysChange}
              disabled={!startDate}
            />
          </Field>
        </div>

        <div className={styles.hoursRow}>
          <Field label="Horario de inicio" required>
            <TimePicker
              style={{ width: "100%" }}
              placeholder="hh:mm"
              hourCycle="h12"
              startHour={0}
              endHour={24}
              increment={30}
              selectedTime={startTime}
              onTimeChange={(_, data) => setStartTime(data.selectedTime)}
            />
          </Field>
          <Field label="Horario de fin" required>
            <TimePicker
              style={{ width: "100%" }}
              placeholder="hh:mm"
              hourCycle="h12"
              startHour={0}
              endHour={24}
              increment={30}
              selectedTime={endTime}
              onTimeChange={(_, data) => setEndTime(data.selectedTime)}
            />
          </Field>
        </div>

        <Field className={styles.fullRow} label="Observaciones (opcional)">
          <Textarea
            value={notes}
            onChange={(_, data) => setNotes(data.value)}
            rows={4}
            resize="vertical"
          />
        </Field>

        <div className={`${styles.fullRow} ${styles.actions}`}>
          <Menu positioning="below-end">
            <MenuTrigger disableButtonEnhancement>
              {(triggerProps) => (
                <SplitButton
                  appearance="primary"
                  disabled={!isValid}
                  menuButton={triggerProps}
                  primaryActionButton={{
                    onClick: () => onGenerate("complete"),
                  }}
                >
                  Generar formato
                </SplitButton>
              )}
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                <MenuItem onClick={() => onGenerate("complete")}>
                  Carta completo
                </MenuItem>
                <MenuItem onClick={() => onGenerate("half")}>
                  Media carta
                </MenuItem>
              </MenuList>
            </MenuPopover>
          </Menu>
        </div>
      </div>
    </div>
  );
}
