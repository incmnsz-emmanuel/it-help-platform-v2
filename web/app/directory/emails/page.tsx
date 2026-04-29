"use client";

import { Title2, Text, makeStyles, tokens } from "@fluentui/react-components";
import { Slide } from "@fluentui/react-motion-components-preview";
import {
  AvailabilityCell,
  DirectoryDataGrid,
  StatusBadge,
  availabilityText,
  type Availability,
  type GridColumn,
} from "../../components/DirectoryDataGrid";

type Email = {
  id: string;
  email: string;
  area: string;
  subArea: string;
  location: string;
  status: string;
  availability: Availability;
};

const ROWS: Email[] = [
  {
    id: "1",
    email: "soporte.ti@incmnsz.mx",
    area: "Subdirección de TI",
    subArea: "Mesa de ayuda",
    location: "Edificio A, Piso 2",
    status: "Activo",
    availability: { time: "09:00 - 18:00", days: "Lunes a Viernes" },
  },
  {
    id: "2",
    email: "redes@incmnsz.mx",
    area: "Subdirección de TI",
    subArea: "Redes e Infraestructura",
    location: "Edificio A, Piso 2",
    status: "Activo",
    availability: { time: "09:00 - 18:00", days: "Lunes a Viernes" },
  },
  {
    id: "3",
    email: "sistemas@incmnsz.mx",
    area: "Subdirección de TI",
    subArea: "Desarrollo de Sistemas",
    location: "Edificio A, Piso 2",
    status: "Activo",
    availability: { time: "09:00 - 18:00", days: "Lunes a Viernes" },
  },
  {
    id: "4",
    email: "rh.reclutamiento@incmnsz.mx",
    area: "Recursos Humanos",
    subArea: "Reclutamiento",
    location: "Edificio B, Piso 1",
    status: "Activo",
    availability: { time: "09:00 - 15:00", days: "Lunes, Martes, Miércoles" },
  },
  {
    id: "5",
    email: "rh.capacitacion@incmnsz.mx",
    area: "Recursos Humanos",
    subArea: "Capacitación",
    location: "Edificio B, Piso 1",
    status: "Inactivo",
    availability: "No disponible",
  },
  {
    id: "6",
    email: "mantenimiento@incmnsz.mx",
    area: "Servicios Generales",
    subArea: "Mantenimiento",
    location: "Edificio C, Planta baja",
    status: "Activo",
    availability: "24/7",
  },
  {
    id: "7",
    email: "urgencias@incmnsz.mx",
    area: "Dirección Médica",
    subArea: "Urgencias",
    location: "Edificio D, Planta baja",
    status: "Activo",
    availability: "24/7",
  },
];

const COLUMNS: GridColumn<Email>[] = [
  {
    key: "email",
    label: "Correo electrónico",
    accessor: (r) => r.email,
    defaultWidth: 280,
    minWidth: 200,
    sortable: true,
  },
  {
    key: "area",
    label: "Área o Departamento",
    accessor: (r) => r.area,
    filterable: true,
  },
  {
    key: "subArea",
    label: "Sub-área o descripción",
    accessor: (r) => r.subArea,
  },
  {
    key: "location",
    label: "Ubicación",
    accessor: (r) => r.location,
    filterable: true,
  },
  {
    key: "status",
    label: "Estatus",
    accessor: (r) => r.status,
    filterable: true,
    render: (r) => <StatusBadge value={r.status} />,
  },
  {
    key: "availability",
    label: "Disponibilidad",
    accessor: (r) => availabilityText(r.availability),
    filterable: true,
    render: (r) => <AvailabilityCell value={r.availability} />,
  },
];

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
});

export default function EmailsPage() {
  const styles = useStyles();
  return (
    <div className={styles.page}>
      <Slide appear visible animateOpacity outY="20px">
        <Title2>Correos electrónicos</Title2>
      </Slide>
      <Text className={styles.description}>
        Consulta los correos electrónicos institucionales que los departamentos
        comparten de forma pública.
      </Text>
      <DirectoryDataGrid columns={COLUMNS} rows={ROWS} />
    </div>
  );
}
