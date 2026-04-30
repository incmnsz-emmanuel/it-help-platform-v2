"use client";

import { DirectoryDataGrid } from "../../../../components/DirectoryDataGrid";
import { COLUMNS, ROWS } from "../../shared";

export default function RecentCasesTab() {
  const rows = ROWS.filter((r) => r.status !== "Cerrado");
  return <DirectoryDataGrid columns={COLUMNS} rows={rows} />;
}
