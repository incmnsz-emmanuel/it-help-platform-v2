"use client";

import * as React from "react";
import {
  Avatar,
  AvatarGroup,
  AvatarGroupItem,
  AvatarGroupPopover,
  Link as FluentLink,
  PresenceBadge,
  Text,
  Tooltip,
  makeStyles,
  partitionAvatarGroupItems,
  tokens,
} from "@fluentui/react-components";
import type { GridColumn } from "../../components/DirectoryDataGrid";

export type CaseStatus =
  | "Nuevo"
  | "En proceso"
  | "En espera"
  | "Resuelto"
  | "Cerrado";

export type CaseType = "Solicitud" | "Incidente";

export type SupportCase = {
  id: string;
  caseNumber: string;
  subject: string;
  status: CaseStatus;
  type: CaseType;
  category: string;
  tool: string;
  description: string;
  department: string;
  location: string;
  requesters: string[];
  createdAt: string; // ISO string
  technicians: string[];
};

export const CATEGORY_OPTIONS = [
  "Accesos",
  "Correo",
  "Cuentas",
  "Hardware",
  "Red",
  "Software",
  "Telefonía",
] as const;

export const TOOL_OPTIONS = [
  "Active Directory",
  "Adobe Acrobat",
  "Correo institucional",
  "Impresora Xerox 7800",
  "Laptop Dell Latitude",
  "Microsoft Office",
  "Outlook Web",
  "Sistema de expediente clínico",
  "Sistema de nómina",
  "Switch Cisco",
  "VPN institucional",
  "Wi-Fi institucional",
] as const;

export const ROWS: SupportCase[] = [
  {
    id: "1",
    caseNumber: "SOP-2026-0142",
    subject: "VPN no conecta desde casa",
    status: "Nuevo",
    type: "Incidente",
    category: "Red",
    tool: "VPN institucional",
    description: "No es posible conectarse a la VPN desde casa.",
    department: "Investigación",
    location: "Edificio C, Piso 3",
    requesters: ["Hugo Aragón"],
    createdAt: "2026-04-29T09:12:00",
    technicians: [],
  },
  {
    id: "2",
    caseNumber: "SOP-2026-0141",
    subject: "Alta de cuenta para nuevo ingreso",
    status: "En proceso",
    type: "Solicitud",
    category: "Cuentas",
    tool: "Active Directory",
    description: "Alta de cuenta para personal de nuevo ingreso.",
    department: "Recursos Humanos",
    location: "Edificio A, Piso 1",
    requesters: ["Elena Vargas", "Diego Alarcón"],
    createdAt: "2026-04-28T16:45:00",
    technicians: ["Carlos Núñez"],
  },
  {
    id: "3",
    caseNumber: "SOP-2026-0140",
    subject: "Impresora marca error de tóner",
    status: "En espera",
    type: "Incidente",
    category: "Hardware",
    tool: "Impresora Xerox 7800",
    description: "La impresora marca error de tóner aún con cartucho nuevo.",
    department: "Administración",
    location: "Edificio B, Piso 2",
    requesters: ["Verónica Téllez"],
    createdAt: "2026-04-28T11:05:00",
    technicians: ["Pablo Cortés"],
  },
  {
    id: "4",
    caseNumber: "SOP-2026-0139",
    subject: "Instalación de Office 365",
    status: "En proceso",
    type: "Solicitud",
    category: "Software",
    tool: "Microsoft Office",
    description: "Instalación de Office 365 en equipo nuevo.",
    department: "Dirección Médica",
    location: "Edificio D, Piso 4",
    requesters: ["Javier Mora"],
    createdAt: "2026-04-28T08:30:00",
    technicians: ["Ana Reyes", "Carlos Núñez"],
  },
  {
    id: "5",
    caseNumber: "SOP-2026-0138",
    subject: "Correo no recibe mensajes externos",
    status: "Resuelto",
    type: "Incidente",
    category: "Correo",
    tool: "Outlook Web",
    description: "El correo institucional no recibe mensajes externos.",
    department: "Comunicación Social",
    location: "Edificio A, Piso 2",
    requesters: ["Tomás Reyna"],
    createdAt: "2026-04-27T15:20:00",
    technicians: ["Ana Reyes"],
  },
  {
    id: "6",
    caseNumber: "SOP-2026-0137",
    subject: "Acceso al expediente clínico",
    status: "Nuevo",
    type: "Solicitud",
    category: "Accesos",
    tool: "Sistema de expediente clínico",
    description: "Solicitud de acceso para residente de cardiología.",
    department: "Dirección Médica",
    location: "Edificio D, Piso 1",
    requesters: ["Laura Quintero"],
    createdAt: "2026-04-27T10:50:00",
    technicians: [],
  },
  {
    id: "7",
    caseNumber: "SOP-2026-0136",
    subject: "Caídas de Wi-Fi en Edificio E",
    status: "En proceso",
    type: "Incidente",
    category: "Red",
    tool: "Wi-Fi institucional",
    description: "Caídas intermitentes de Wi-Fi en Edificio E.",
    department: "Enseñanza",
    location: "Edificio E, Piso 2",
    requesters: ["Patricia Bustamante", "Marisol Ortega"],
    createdAt: "2026-04-26T17:10:00",
    technicians: ["Ana Reyes"],
  },
  {
    id: "8",
    caseNumber: "SOP-2026-0135",
    subject: "Reposición de laptop por vida útil",
    status: "Cerrado",
    type: "Solicitud",
    category: "Hardware",
    tool: "Laptop Dell Latitude",
    description: "Reposición de equipo por término de vida útil.",
    department: "Subdirección de TI",
    location: "Edificio F, Piso 3",
    requesters: ["Ana Reyes"],
    createdAt: "2026-04-25T09:00:00",
    technicians: ["Pablo Cortés"],
  },
  {
    id: "9",
    caseNumber: "SOP-2026-0134",
    subject: "Error al generar recibos de nómina",
    status: "Cerrado",
    type: "Incidente",
    category: "Software",
    tool: "Sistema de nómina",
    description: "Error al generar recibos del periodo abril.",
    department: "Recursos Humanos",
    location: "Edificio A, Piso 1",
    requesters: ["Elena Vargas"],
    createdAt: "2026-04-24T14:30:00",
    technicians: ["Carlos Núñez", "Ana Reyes"],
  },
  {
    id: "10",
    caseNumber: "SOP-2026-0133",
    subject: "Restablecimiento de contraseña de correo",
    status: "Cerrado",
    type: "Solicitud",
    category: "Cuentas",
    tool: "Correo institucional",
    description: "Restablecimiento de contraseña de correo.",
    department: "Trabajo Social",
    location: "Edificio B, Piso 1",
    requesters: ["Daniela Pineda"],
    createdAt: "2026-04-23T11:20:00",
    technicians: ["Carlos Núñez"],
  },
  {
    id: "11",
    caseNumber: "SOP-2026-0132",
    subject: "Sin conectividad en sala de juntas",
    status: "Cerrado",
    type: "Incidente",
    category: "Hardware",
    tool: "Switch Cisco",
    description: "Pérdida de conectividad en sala de juntas.",
    department: "Dirección Médica",
    location: "Edificio D, Sala de juntas",
    requesters: ["Andrés Solís"],
    createdAt: "2026-04-22T08:15:00",
    technicians: ["Ana Reyes"],
  },
  {
    id: "12",
    caseNumber: "SOP-2026-0131",
    subject: "Licencia de Adobe Acrobat",
    status: "Cerrado",
    type: "Solicitud",
    category: "Software",
    tool: "Adobe Acrobat",
    description: "Instalación de licencia para edición de PDF.",
    department: "Comunicación Social",
    location: "Edificio A, Piso 2",
    requesters: ["Bruno Iturbe"],
    createdAt: "2026-04-21T13:40:00",
    technicians: ["Carlos Núñez"],
  },
];

/* ---------- Renderers ---------- */

type PresenceStatus = React.ComponentProps<typeof PresenceBadge>["status"];

const STATUS_TO_PRESENCE: Record<CaseStatus, PresenceStatus> = {
  Nuevo: "available",
  "En proceso": "busy",
  "En espera": "away",
  Resuelto: "out-of-office",
  Cerrado: "offline",
};

const useStatusStyles = makeStyles({
  cell: {
    display: "inline-flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
  },
});

function CaseStatusCell({ value }: { value: CaseStatus }) {
  const styles = useStatusStyles();
  return (
    <span className={styles.cell}>
      <PresenceBadge status={STATUS_TO_PRESENCE[value]} />
      <Text>{value}</Text>
    </span>
  );
}

function CaseNumberCell({ value }: { value: string }) {
  return (
    <FluentLink href={`/support/cases/${value}`} inline>
      {value}
    </FluentLink>
  );
}

const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");

function PeopleCell({ names }: { names: string[] }) {
  if (names.length === 0) {
    return <Text style={{ color: tokens.colorNeutralForeground3 }}>—</Text>;
  }
  if (names.length === 1) {
    return (
      <Tooltip content={names[0]} relationship="label" withArrow>
        <Avatar
          size={24}
          name={names[0]}
          initials={initialsOf(names[0])}
          color="colorful"
        />
      </Tooltip>
    );
  }
  const { inlineItems, overflowItems } = partitionAvatarGroupItems({
    items: names,
    maxInlineItems: 3,
  });
  return (
    <AvatarGroup size={24} layout="stack">
      {inlineItems.map((name) => (
        <Tooltip key={name} content={name} relationship="label" withArrow>
          <AvatarGroupItem
            name={name}
            initials={initialsOf(name)}
            color="colorful"
          />
        </Tooltip>
      ))}
      {overflowItems && (
        <AvatarGroupPopover>
          {overflowItems.map((name) => (
            <AvatarGroupItem
              key={name}
              name={name}
              initials={initialsOf(name)}
            />
          ))}
        </AvatarGroupPopover>
      )}
    </AvatarGroup>
  );
}

const DATE_FMT = new Intl.DateTimeFormat("es-MX", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function formatCreatedAt(iso: string): string {
  return DATE_FMT.format(new Date(iso));
}

/* ---------- Columns ---------- */

export const COLUMNS: GridColumn<SupportCase>[] = [
  {
    key: "caseNumber",
    label: "No. de caso",
    accessor: (r) => r.caseNumber,
    sortable: true,
    defaultWidth: 160,
    minWidth: 140,
    render: (r) => <CaseNumberCell value={r.caseNumber} />,
  },
  {
    key: "status",
    label: "Estatus",
    accessor: (r) => r.status,
    filterable: true,
    defaultWidth: 140,
    minWidth: 120,
    render: (r) => <CaseStatusCell value={r.status} />,
  },
  {
    key: "type",
    label: "Tipo de caso",
    accessor: (r) => r.type,
    filterable: true,
    defaultWidth: 130,
    minWidth: 110,
  },
  {
    key: "category",
    label: "Categoría",
    accessor: (r) => r.category,
    filterable: true,
    defaultWidth: 130,
  },
  {
    key: "tool",
    label: "Herramienta",
    accessor: (r) => r.tool,
    defaultWidth: 200,
    minWidth: 160,
  },
  {
    key: "description",
    label: "Descripción",
    accessor: (r) => r.description,
    defaultWidth: 320,
    minWidth: 220,
  },
  {
    key: "department",
    label: "Departamento",
    accessor: (r) => r.department,
    filterable: true,
    defaultWidth: 200,
    minWidth: 160,
  },
  {
    key: "requesters",
    label: "Solicitante(s)",
    accessor: (r) => r.requesters.join(", "),
    defaultWidth: 140,
    minWidth: 120,
    render: (r) => <PeopleCell names={r.requesters} />,
  },
  {
    key: "createdAt",
    label: "Fecha de creación",
    accessor: (r) => formatCreatedAt(r.createdAt),
    sortable: true,
    compare: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    defaultWidth: 170,
    minWidth: 150,
  },
  {
    key: "technicians",
    label: "Técnico(s)",
    accessor: (r) => r.technicians.join(", "),
    defaultWidth: 140,
    minWidth: 120,
    render: (r) => <PeopleCell names={r.technicians} />,
  },
];
