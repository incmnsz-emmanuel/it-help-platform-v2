"use client";

import { DirectoryDataGrid } from "../../../../components/DirectoryDataGrid";
import { COLUMNS, ROWS } from "../../shared";

export default function ArchivedCasesTab() {
  const rows = ROWS.filter((r) => r.status === "Cerrado");
  return <DirectoryDataGrid columns={COLUMNS} rows={rows} />;
}
