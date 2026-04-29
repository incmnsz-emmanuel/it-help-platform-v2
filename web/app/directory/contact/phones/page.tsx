"use client";

import {
  DirectoryDataGrid,
  type GridColumn,
} from "../../../components/DirectoryDataGrid";

type Phone = {
  id: string;
  phone: string;
  description: string;
};

const ROWS: Phone[] = [
  {
    id: "1",
    phone: "55 5487 0900",
    description: "Conmutador general",
  },
  {
    id: "2",
    phone: "55 5487 0911",
    description: "Mesa de ayuda de TI",
  },
  {
    id: "3",
    phone: "55 5487 0925",
    description: "Recursos Humanos",
  },
  {
    id: "4",
    phone: "55 5487 0950",
    description: "Atención a usuarios",
  },
  {
    id: "5",
    phone: "55 5487 0970",
    description: "Servicios Generales",
  },
  {
    id: "6",
    phone: "800 226 4669",
    description: "Línea sin costo (informes)",
  },
];

const COLUMNS: GridColumn<Phone>[] = [
  {
    key: "phone",
    label: "Teléfono",
    accessor: (r) => r.phone,
  },
  {
    key: "description",
    label: "Descripción",
    accessor: (r) => r.description,
  },
];

export default function PhonesTab() {
  return <DirectoryDataGrid columns={COLUMNS} rows={ROWS} />;
}
