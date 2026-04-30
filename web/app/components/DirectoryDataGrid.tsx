"use client";

import * as React from "react";
import {
  Button,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  Dropdown,
  Input,
  Menu,
  MenuItemCheckbox,
  MenuList,
  MenuPopover,
  MenuTrigger,
  Option,
  PresenceBadge,
  Text,
  Tooltip,
  createTableColumn,
  makeStyles,
  tokens,
  type MenuCheckedValueChangeData,
  type MenuCheckedValueChangeEvent,
  type TableColumnDefinition,
  type TableColumnSizingOptions,
} from "@fluentui/react-components";
import { Fade } from "@fluentui/react-motion-components-preview";
import {
  SearchRegular,
  DismissRegular,
  FilterRegular,
  TextBulletListSquareRegular,
  ChevronLeftRegular,
  ChevronRightRegular,
} from "@fluentui/react-icons";

export type GridColumn<T> = {
  key: string;
  label: string;
  filterable?: boolean;
  defaultVisible?: boolean;
  defaultWidth?: number;
  minWidth?: number;
  sortable?: boolean;
  /** Plain-text accessor — used for search, sort, and default rendering. */
  accessor: (row: T) => string;
  /** Override the default locale-numeric sort comparator. */
  compare?: (a: T, b: T) => number;
  /** Optional rich cell renderer (overrides accessor for display only). */
  render?: (row: T) => React.ReactNode;
};

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
    paddingTop: tokens.spacingVerticalM,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    flexWrap: "wrap",
  },
  search: {
    flex: 1,
    minWidth: "240px",
    maxWidth: "420px",
  },
  toolbarActions: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    marginInlineStart: "auto",
  },
  empty: {
    display: "flex",
    justifyContent: "center",
    paddingTop: tokens.spacingVerticalXXL,
    paddingBottom: tokens.spacingVerticalXXL,
    color: tokens.colorNeutralForeground3,
  },
  gridWrap: {
    overflowX: "auto",
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: tokens.spacingHorizontalS,
    paddingTop: tokens.spacingVerticalM,
    paddingBottom: tokens.spacingVerticalS,
    color: tokens.colorNeutralForeground2,
    flexWrap: "wrap",
    rowGap: tokens.spacingVerticalS,
  },
  paginationLeft: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    rowGap: tokens.spacingVerticalXS,
    flexWrap: "wrap",
  },
  paginationRight: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    columnGap: tokens.spacingHorizontalS,
    rowGap: tokens.spacingVerticalXS,
    flexWrap: "wrap",
  },
  pageDropdown: {
    minWidth: "72px",
  },
  pageSizeDropdown: {
    minWidth: "84px",
  },
  headerCell: {
    fontWeight: tokens.fontWeightSemibold,
    minWidth: 0,
  },
  headerCellLabel: {
    display: "block",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  bodyCell: {
    minWidth: 0,
  },
  cellContent: {
    display: "block",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    minWidth: 0,
    width: "100%",
  },
});

export function DirectoryDataGrid<T extends { id: string }>({
  columns,
  rows,
  searchPlaceholder = "Filtrar por palabra clave",
  pageSize: defaultPageSize = 10,
  pageSizeOptions = [10, 25, 50],
}: {
  columns: GridColumn<T>[];
  rows: T[];
  searchPlaceholder?: string;
  pageSize?: number;
  pageSizeOptions?: number[];
}) {
  const styles = useStyles();

  const [query, setQuery] = React.useState("");
  const [visibleKeys, setVisibleKeys] = React.useState<string[]>(() =>
    columns.filter((c) => c.defaultVisible !== false).map((c) => c.key),
  );
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(defaultPageSize);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      columns.some((c) => c.accessor(r).toLowerCase().includes(q)),
    );
  }, [rows, columns, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  React.useEffect(() => {
    setPage(1);
  }, [query, pageSize]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paged = React.useMemo(
    () => filtered.slice((page - 1) * pageSize, page * pageSize),
    [filtered, page, pageSize],
  );

  const onColumnsChange = (
    _: MenuCheckedValueChangeEvent,
    data: MenuCheckedValueChangeData,
  ) => {
    setVisibleKeys(data.checkedItems);
  };

  const tableColumns: TableColumnDefinition<T>[] = columns
    .filter((c) => visibleKeys.includes(c.key))
    .map((c) =>
      createTableColumn<T>({
        columnId: c.key,
        renderHeaderCell: () => c.label,
        renderCell: (row) => (c.render ? c.render(row) : c.accessor(row)),
        ...(c.sortable
          ? {
              compare:
                c.compare ??
                ((a, b) =>
                  c
                    .accessor(a)
                    .localeCompare(c.accessor(b), undefined, {
                      numeric: true,
                      sensitivity: "base",
                    })),
            }
          : {}),
      }),
    );

  const columnSizingOptions = React.useMemo<TableColumnSizingOptions>(() => {
    const opts: TableColumnSizingOptions = {};
    for (const c of columns) {
      if (c.defaultWidth == null && c.minWidth == null) continue;
      opts[c.key] = {
        ...(c.defaultWidth != null
          ? { defaultWidth: c.defaultWidth, idealWidth: c.defaultWidth }
          : {}),
        ...(c.minWidth != null ? { minWidth: c.minWidth } : {}),
      };
    }
    return opts;
  }, [columns]);

  return (
    <div className={styles.root}>
      <div className={styles.toolbar}>
        <Input
          className={styles.search}
          placeholder={searchPlaceholder}
          value={query}
          onChange={(_, data) => setQuery(data.value)}
          contentBefore={<SearchRegular />}
          contentAfter={
            query ? (
              <Button
                appearance="transparent"
                size="small"
                icon={<DismissRegular />}
                aria-label="Limpiar búsqueda"
                onClick={() => setQuery("")}
              />
            ) : undefined
          }
        />
        <div className={styles.toolbarActions}>
          <Button icon={<FilterRegular />} disabled>
            Filtros
          </Button>
          <Menu
            checkedValues={{ columns: visibleKeys }}
            onCheckedValueChange={onColumnsChange}
          >
            <MenuTrigger disableButtonEnhancement>
              <Button icon={<TextBulletListSquareRegular />}>Columnas</Button>
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                {columns.map((c) => (
                  <MenuItemCheckbox key={c.key} name="columns" value={c.key}>
                    {c.label}
                  </MenuItemCheckbox>
                ))}
              </MenuList>
            </MenuPopover>
          </Menu>
        </div>
      </div>
      <Fade appear visible>
        <div>
        <div className={styles.gridWrap}>
        <DataGrid
          items={paged}
          columns={tableColumns}
          columnSizingOptions={columnSizingOptions}
          getRowId={(row) => row.id}
          sortable
          resizableColumns
          focusMode="composite"
        >
          <DataGridHeader>
            <DataGridRow>
              {({ renderHeaderCell }) => (
                <DataGridHeaderCell className={styles.headerCell}>
                  <span className={styles.headerCellLabel}>
                    {renderHeaderCell()}
                  </span>
                </DataGridHeaderCell>
              )}
            </DataGridRow>
          </DataGridHeader>
          <DataGridBody<T>>
            {({ item, rowId }) => (
              <DataGridRow<T> key={rowId}>
                {({ renderCell }) => (
                  <DataGridCell className={styles.bodyCell}>
                    <span className={styles.cellContent}>
                      {renderCell(item)}
                    </span>
                  </DataGridCell>
                )}
              </DataGridRow>
            )}
          </DataGridBody>
        </DataGrid>
        </div>
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <Text>Sin resultados.</Text>
          </div>
        )}
        {filtered.length > 0 && (
          <div className={styles.pagination}>
            <div className={styles.paginationLeft}>
              <Text>Elementos por página</Text>
              <Dropdown
                className={styles.pageSizeDropdown}
                value={String(pageSize)}
                selectedOptions={[String(pageSize)]}
                onOptionSelect={(_, data) => {
                  if (data.optionValue) setPageSize(Number(data.optionValue));
                }}
              >
                {pageSizeOptions.map((n) => (
                  <Option key={n} value={String(n)}>
                    {String(n)}
                  </Option>
                ))}
              </Dropdown>
            </div>
            <div className={styles.paginationRight}>
              <Button
                appearance="subtle"
                icon={<ChevronLeftRegular />}
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Anterior
              </Button>
              <Text>Página</Text>
              <Dropdown
                className={styles.pageDropdown}
                value={String(page)}
                selectedOptions={[String(page)]}
                onOptionSelect={(_, data) => {
                  if (data.optionValue) setPage(Number(data.optionValue));
                }}
              >
                {Array.from({ length: totalPages }, (_, i) => (
                  <Option key={i + 1} value={String(i + 1)}>
                    {String(i + 1)}
                  </Option>
                ))}
              </Dropdown>
              <Text>de {totalPages}</Text>
              <Button
                appearance="subtle"
                iconPosition="after"
                icon={<ChevronRightRegular />}
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Siguiente
              </Button>
            </div>
          </div>
        )}
        </div>
      </Fade>
    </div>
  );
}

/* ---------- Shared cell renderers ---------- */

type PresenceStatus = React.ComponentProps<typeof PresenceBadge>["status"];

const useStatusStyles = makeStyles({
  cell: {
    display: "inline-flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
  },
});

export function StatusBadge({ value }: { value: string }) {
  const styles = useStatusStyles();
  const v = value.toLowerCase();
  const status: PresenceStatus =
    v === "activo" || v === "activa"
      ? "available"
      : v === "inactivo" || v === "inactiva"
        ? "blocked"
        : v === "mantenimiento" || v === "en mantenimiento"
          ? "away"
          : "unknown";
  return (
    <span className={styles.cell}>
      <PresenceBadge status={status} />
      <Text>{value}</Text>
    </span>
  );
}

export type Availability = string | { time: string; days: string };

export function AvailabilityCell({ value }: { value: Availability }) {
  if (typeof value === "string") {
    return <Text>{value}</Text>;
  }
  return (
    <Tooltip content={value.days} relationship="description" withArrow>
      <Text style={{ cursor: "help" }}>{value.time}</Text>
    </Tooltip>
  );
}

export function availabilityText(value: Availability): string {
  return typeof value === "string" ? value : value.time;
}
