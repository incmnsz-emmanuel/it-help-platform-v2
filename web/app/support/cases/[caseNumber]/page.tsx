"use client";

import * as React from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import {
  Avatar,
  AvatarGroup,
  AvatarGroupItem,
  AvatarGroupPopover,
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
  Button,
  Dropdown,
  Input,
  Option,
  Popover,
  PopoverSurface,
  PopoverTrigger,
  PresenceBadge,
  Tab,
  TabList,
  Tag,
  Text,
  Textarea,
  Title2,
  Tooltip,
  makeStyles,
  mergeClasses,
  partitionAvatarGroupItems,
  tokens,
  type SelectTabData,
  type SelectTabEvent,
} from "@fluentui/react-components";
import {
  AddRegular,
  ArrowLeftRegular,
  ArrowUploadRegular,
  AttachRegular,
  BuildingRegular,
  CalendarLtrRegular,
  CheckmarkCircleRegular,
  ClockRegular,
  DocumentPdfRegular,
  DocumentRegular,
  ImageRegular,
  LocationRegular,
  LockClosedRegular,
  PersonRegular,
  PersonSupportRegular,
  PlayCircleRegular,
  SendRegular,
  TagMultipleRegular,
  WrenchRegular,
} from "@fluentui/react-icons";
import { Slide } from "@fluentui/react-motion-components-preview";
import { DirectoryDataGrid, type GridColumn } from "../../../components/DirectoryDataGrid";
import { useIsNarrow } from "../../../components/auth/useIsNarrow";
import {
  CATEGORY_OPTIONS,
  ROWS,
  TOOL_OPTIONS,
  type CaseStatus,
  type SupportCase,
} from "../shared";

/* ---------- helpers ---------- */

const STATUS_TO_PRESENCE: Record<
  CaseStatus,
  React.ComponentProps<typeof PresenceBadge>["status"]
> = {
  Nuevo: "available",
  "En proceso": "busy",
  "En espera": "away",
  Resuelto: "out-of-office",
  Cerrado: "offline",
};

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const pad2 = (n: number) => String(n).padStart(2, "0");

function formatLongEs(iso: string): string {
  const d = new Date(iso);
  return `${pad2(d.getDate())} de ${MONTHS_ES[d.getMonth()]} de ${d.getFullYear()}, ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function formatShortEs(iso: string): string {
  const d = new Date(iso);
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}

function formatTimeEs(iso: string): string {
  const d = new Date(iso);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");

/* ---------- styles ---------- */

const useStyles = makeStyles({
  page: {
    height: "100%",
    display: "flex",
    flexDirection: "row",
    boxSizing: "border-box",
    overflow: "hidden",
  },
  pageNarrow: {
    flexDirection: "column",
  },
  narrowTabs: {
    paddingTop: tokens.spacingVerticalM,
    paddingInline: tokens.spacingHorizontalXXL,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    flexShrink: 0,
  },
  breadcrumbRow: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
  },
  header: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalS,
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalM,
    rowGap: tokens.spacingVerticalS,
    flexWrap: "wrap",
  },
  status: {
    display: "inline-flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    color: tokens.colorNeutralForeground2,
  },
  description: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
    maxWidth: "72ch",
  },

  /* two-area grid */
  areaLeft: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    overflowY: "auto",
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  areaLeftNoBorder: {
    borderRight: "none",
  },
  areaLeftInner: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
    padding: tokens.spacingVerticalXXXL,
  },
  areaRight: {
    width: "420px",
    flexShrink: 0,
    height: "100%",
    display: "flex",
    flexDirection: "column",
  },
  areaRightNarrow: {
    width: "100%",
    flex: 1,
  },

  /* card surface — white with shadow */
  card: {
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow8,
    borderRadius: "16px",
    padding: tokens.spacingVerticalL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
  },
  cardCompact: {
    padding: 0,
    rowGap: 0,
    boxShadow: "none",
  },
  /* details box placeholder grid */
  detailsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    columnGap: tokens.spacingHorizontalXL,
    rowGap: tokens.spacingVerticalM,
  },
  detailItem: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    columnGap: tokens.spacingHorizontalS,
    minWidth: 0,
  },
  detailIcon: {
    display: "inline-flex",
    alignItems: "center",
    color: tokens.colorNeutralForeground3,
    fontSize: "20px",
    marginTop: "2px",
  },
  detailContent: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXS,
    minWidth: 0,
  },
  detailLabel: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  detailValue: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    rowGap: tokens.spacingVerticalXS,
    minWidth: 0,
  },
  tagList: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalXS,
    rowGap: tokens.spacingVerticalXS,
    minWidth: 0,
  },
  tag: {
    maxWidth: "240px",
  },
  tagText: {
    display: "block",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    minWidth: 0,
  },
  addTagPopover: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    minWidth: "240px",
  },

  /* tab card */
  tabsHeader: {
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    paddingInline: tokens.spacingHorizontalL,
    paddingTop: tokens.spacingVerticalS,
  },
  tabPanel: {
    padding: tokens.spacingVerticalL,
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
    minHeight: "240px",
  },
  tabHelp: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },

  /* activity feed */
  activityFeed: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalL,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  activityItem: {
    display: "flex",
    alignItems: "flex-start",
    columnGap: tokens.spacingHorizontalM,
    minWidth: 0,
  },
  activityMedia: {
    flexShrink: 0,
    width: "28px",
    height: "28px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: tokens.colorNeutralForeground3,
    fontSize: "20px",
  },
  activityBody: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXS,
    minWidth: 0,
    paddingTop: "2px",
  },
  activityMessage: {
    lineHeight: tokens.lineHeightBase300,
  },
  activityTime: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  activityActor: {
    color: tokens.colorBrandForegroundLink,
    fontWeight: tokens.fontWeightSemibold,
  },
  activityTarget: {
    color: tokens.colorNeutralForeground1,
    fontWeight: tokens.fontWeightSemibold,
  },

  /* chat */
  chatBody: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalM,
    padding: tokens.spacingVerticalL,
    overflowY: "auto",
    flex: 1,
  },
  chatRow: {
    display: "flex",
    columnGap: tokens.spacingHorizontalS,
    alignItems: "flex-start",
  },
  chatRowMine: {
    flexDirection: "row-reverse",
  },
  chatBubble: {
    backgroundColor: tokens.colorNeutralBackground3,
    padding: `${tokens.spacingVerticalS} ${tokens.spacingHorizontalM}`,
    borderRadius: tokens.borderRadiusLarge,
    maxWidth: "78%",
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalXXS,
  },
  chatBubbleMine: {
    backgroundColor: tokens.colorBrandBackground2,
  },
  chatMeta: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase100,
  },
  chatSystem: {
    alignSelf: "center",
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
    backgroundColor: tokens.colorNeutralBackground2,
    padding: `${tokens.spacingVerticalXXS} ${tokens.spacingHorizontalM}`,
    borderRadius: tokens.borderRadiusCircular,
  },
  composer: {
    display: "flex",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalS,
    padding: tokens.spacingVerticalM,
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  composerInput: {
    flex: 1,
    minWidth: 0,
  },

  /* files */
  filesList: {
    display: "flex",
    flexDirection: "column",
    rowGap: tokens.spacingVerticalS,
  },
  fileRow: {
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    columnGap: tokens.spacingHorizontalM,
    alignItems: "center",
    padding: tokens.spacingVerticalS,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
  },
  fileMeta: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  uploadRow: {
    display: "flex",
    justifyContent: "flex-end",
  },
});

/* ---------- activity feed ---------- */

type ActivityEvent = {
  id: string;
  actors: string[];
  icon?: React.ReactNode;
  message: React.ReactNode;
  at: string;
};

const addMin = (iso: string, m: number) =>
  new Date(new Date(iso).getTime() + m * 60_000).toISOString();

function buildActivity(c: SupportCase): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  const requester = c.requesters[0] ?? "Solicitante";
  events.push({
    id: "created",
    actors: c.requesters.length > 0 ? [requester] : [],
    icon: c.requesters.length === 0 ? <AddRegular /> : undefined,
    message: (
      <>
        <Actor>{requester}</Actor> abrió el caso <Target>{c.caseNumber}</Target>
      </>
    ),
    at: c.createdAt,
  });

  const tech1 = c.technicians[0];
  if (tech1) {
    events.push({
      id: "assigned",
      actors: [tech1],
      message: (
        <>
          <Actor>{tech1}</Actor> fue asignado como agente responsable
        </>
      ),
      at: addMin(c.createdAt, 35),
    });
  }
  const tech2 = c.technicians[1];
  if (tech2) {
    events.push({
      id: "co-assigned",
      actors: [tech2],
      message: (
        <>
          <Actor>{tech2}</Actor> se unió al caso
        </>
      ),
      at: addMin(c.createdAt, 60),
    });
  }

  if (c.status === "En proceso") {
    events.push({
      id: "in-progress",
      actors: tech1 ? [tech1] : [],
      icon: tech1 ? undefined : <PlayCircleRegular />,
      message: (
        <>
          {tech1 ? (
            <>
              <Actor>{tech1}</Actor> inició la atención —{" "}
            </>
          ) : null}
          el caso pasó a <Target>En proceso</Target>
        </>
      ),
      at: addMin(c.createdAt, 75),
    });
  }
  if (c.status === "En espera") {
    events.push({
      id: "waiting",
      actors: [],
      icon: <ClockRegular />,
      message: (
        <>
          el caso quedó <Target>En espera</Target> de información del
          solicitante
        </>
      ),
      at: addMin(c.createdAt, 90),
    });
  }
  if (c.status === "Resuelto" || c.status === "Cerrado") {
    events.push({
      id: "resolved",
      actors: tech1 ? [tech1] : [],
      icon: tech1 ? undefined : <CheckmarkCircleRegular />,
      message: (
        <>
          {tech1 ? <Actor>{tech1}</Actor> : "El agente"} marcó el caso como{" "}
          <Target>Resuelto</Target>
        </>
      ),
      at: addMin(c.createdAt, 5 * 60),
    });
  }
  if (c.status === "Cerrado") {
    events.push({
      id: "closed",
      actors: [],
      icon: <LockClosedRegular />,
      message: (
        <>
          el caso fue <Target>cerrado</Target>
        </>
      ),
      at: addMin(c.createdAt, 26 * 60),
    });
  }
  return events;
}

/* ---------- related cases columns ---------- */

const RELATED_COLUMNS: GridColumn<SupportCase>[] = [
  {
    key: "caseNumber",
    label: "No. de caso",
    accessor: (r) => r.caseNumber,
    sortable: true,
    defaultWidth: 150,
    minWidth: 130,
  },
  {
    key: "subject",
    label: "Asunto",
    accessor: (r) => r.subject,
    defaultWidth: 280,
    minWidth: 200,
  },
  {
    key: "status",
    label: "Estatus",
    accessor: (r) => r.status,
    defaultWidth: 130,
    minWidth: 110,
  },
  {
    key: "createdAt",
    label: "Fecha",
    accessor: (r) => formatShortEs(r.createdAt),
    sortable: true,
    compare: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    defaultWidth: 130,
    minWidth: 110,
  },
];

/* ---------- chat / files mock ---------- */

type ChatItem =
  | { kind: "system"; id: string; text: string; at: string }
  | {
      kind: "message";
      id: string;
      author: string;
      mine: boolean;
      text: string;
      at: string;
    };

function buildChat(c: SupportCase): ChatItem[] {
  const base = new Date(c.createdAt).getTime();
  const items: ChatItem[] = [
    {
      kind: "system",
      id: "open",
      text: "Caso abierto en el sistema.",
      at: new Date(base).toISOString(),
    },
    {
      kind: "message",
      id: "m1",
      author: c.requesters[0] ?? "Solicitante",
      mine: false,
      text: c.description,
      at: new Date(base + 1000 * 60 * 2).toISOString(),
    },
  ];
  if (c.technicians.length > 0) {
    items.push({
      kind: "system",
      id: "assigned",
      text: `${c.technicians[0]} se unió al caso como técnico responsable.`,
      at: new Date(base + 1000 * 60 * 35).toISOString(),
    });
    items.push({
      kind: "message",
      id: "m2",
      author: c.technicians[0]!,
      mine: true,
      text: "Hola, en breve reviso el caso y te comparto los siguientes pasos.",
      at: new Date(base + 1000 * 60 * 40).toISOString(),
    });
  }
  if (c.technicians.length > 1) {
    items.push({
      kind: "system",
      id: "joined",
      text: `${c.technicians[1]} se unió al caso.`,
      at: new Date(base + 1000 * 60 * 60).toISOString(),
    });
  }
  return items;
}

type FileItem = {
  id: string;
  name: string;
  size: string;
  uploadedBy: string;
  at: string;
  kind: "image" | "pdf" | "doc";
};

function buildFiles(c: SupportCase): FileItem[] {
  if (c.technicians.length === 0) return [];
  const base = new Date(c.createdAt).getTime();
  return [
    {
      id: "f1",
      name: "captura-error.png",
      size: "248 KB",
      uploadedBy: c.requesters[0] ?? "Solicitante",
      at: new Date(base + 1000 * 60 * 5).toISOString(),
      kind: "image",
    },
    {
      id: "f2",
      name: "diagnostico-inicial.pdf",
      size: "1.2 MB",
      uploadedBy: c.technicians[0]!,
      at: new Date(base + 1000 * 60 * 50).toISOString(),
      kind: "pdf",
    },
  ];
}

/* ---------- page ---------- */

export default function CaseDetailPage() {
  const styles = useStyles();
  const router = useRouter();
  const params = useParams<{ caseNumber: string }>();
  const caseNumber = decodeURIComponent(params.caseNumber);
  const supportCase = ROWS.find((r) => r.caseNumber === caseNumber);
  const [leftTab, setLeftTab] = React.useState<"related" | "history">("related");
  const [rightTab, setRightTab] = React.useState<"chat" | "files">("chat");
  const [areaTab, setAreaTab] = React.useState<"details" | "comm">("details");
  const isNarrow = useIsNarrow("(max-width: 1024px)");
  const [categories, setCategories] = React.useState<string[]>(() =>
    supportCase ? [supportCase.category] : [],
  );
  const [tools, setTools] = React.useState<string[]>(() =>
    supportCase ? [supportCase.tool] : [],
  );

  if (!supportCase) {
    notFound();
  }
  const c = supportCase;

  const related = ROWS.filter(
    (r) =>
      r.caseNumber !== c.caseNumber &&
      (r.category === c.category || r.tool === c.tool),
  );
  const activity = buildActivity(c);
  const chat = buildChat(c);
  const files = buildFiles(c);

  const onLeftTab = (_: SelectTabEvent, data: SelectTabData) =>
    setLeftTab(data.value as "related" | "history");
  const onRightTab = (_: SelectTabEvent, data: SelectTabData) =>
    setRightTab(data.value as "chat" | "files");
  const onAreaTab = (_: SelectTabEvent, data: SelectTabData) =>
    setAreaTab(data.value as "details" | "comm");

  const showLeft = !isNarrow || areaTab === "details";
  const showRight = !isNarrow || areaTab === "comm";

  return (
    <div className={mergeClasses(styles.page, isNarrow && styles.pageNarrow)}>
      {isNarrow && (
        <div className={styles.narrowTabs}>
          <TabList selectedValue={areaTab} onTabSelect={onAreaTab}>
            <Tab value="details">Detalles</Tab>
            <Tab value="comm">Comunicación</Tab>
          </TabList>
        </div>
      )}
      {/* LEFT AREA */}
      {showLeft && (
      <div
        className={mergeClasses(
          styles.areaLeft,
          isNarrow && styles.areaLeftNoBorder,
        )}
      >
        <div className={styles.areaLeftInner}>
        <div className={styles.breadcrumbRow}>
          <Button
            appearance="subtle"
            icon={<ArrowLeftRegular />}
            aria-label="Volver"
            onClick={() => router.push("/support/cases/recent")}
          />
          <Breadcrumb size="medium">
            <BreadcrumbItem>
              <BreadcrumbButton href="/support/cases/recent">
                Casos
              </BreadcrumbButton>
            </BreadcrumbItem>
            <BreadcrumbDivider />
            <BreadcrumbItem>
              <BreadcrumbButton current>{c.caseNumber}</BreadcrumbButton>
            </BreadcrumbItem>
          </Breadcrumb>
        </div>

        <Slide appear visible animateOpacity outY="20px">
          <div className={styles.header}>
            <div className={styles.titleRow}>
              <Title2>{c.subject}</Title2>
              <Tag size="small" appearance="outline">
                {c.type}
              </Tag>
              <span className={styles.status}>
                <PresenceBadge status={STATUS_TO_PRESENCE[c.status]} />
                <Text>{c.status}</Text>
              </span>
            </div>
            <Text className={styles.description}>{c.description}</Text>
          </div>
        </Slide>

        {/* Details card — content placeholder */}
        <section className={styles.card} aria-label="Detalles del caso">
            <div className={styles.detailsGrid}>
              <DetailItem
                icon={<TagMultipleRegular />}
                label="Categoría(s)"
              >
                <EditableTags
                  values={categories}
                  onChange={setCategories}
                  options={CATEGORY_OPTIONS}
                  ariaLabel="Categorías"
                  addPlaceholder="Selecciona una categoría"
                />
              </DetailItem>
              <DetailItem icon={<WrenchRegular />} label="Herramienta(s)">
                <EditableTags
                  values={tools}
                  onChange={setTools}
                  options={TOOL_OPTIONS}
                  ariaLabel="Herramientas"
                  addPlaceholder="Selecciona una herramienta"
                />
              </DetailItem>
              <DetailItem icon={<BuildingRegular />} label="Departamento">
                <Text>{c.department}</Text>
              </DetailItem>
              <DetailItem icon={<LocationRegular />} label="Ubicación">
                <Text>{c.location}</Text>
              </DetailItem>
              <DetailItem icon={<PersonRegular />} label="Solicitante(s)">
                <PeopleStack names={c.requesters} empty="—" />
              </DetailItem>
              <DetailItem
                icon={<PersonSupportRegular />}
                label="Agente(s) asignado(s)"
              >
                <PeopleStack names={c.technicians} empty="Sin asignar" />
              </DetailItem>
              <DetailItem
                icon={<CalendarLtrRegular />}
                label="Fecha de creación"
              >
                <Text>{formatLongEs(c.createdAt)}</Text>
              </DetailItem>
            </div>
          </section>

          {/* Tabs card */}
          <section
            className={mergeClasses(styles.card, styles.cardCompact)}
            aria-label="Información relacionada"
          >
            <div className={styles.tabsHeader}>
              <TabList selectedValue={leftTab} onTabSelect={onLeftTab}>
                <Tab value="related">Casos relacionados</Tab>
                <Tab value="history">Historial de caso</Tab>
              </TabList>
            </div>
            <div className={styles.tabPanel}>
              {leftTab === "related" ? (
                <>
                  <Text className={styles.tabHelp}>
                    Casos abiertos previamente que comparten herramienta o
                    categoría con este reporte.
                  </Text>
                  {related.length > 0 ? (
                    <DirectoryDataGrid
                      columns={RELATED_COLUMNS}
                      rows={related}
                    />
                  ) : (
                    <Text className={styles.tabHelp}>
                      No se encontraron casos relacionados.
                    </Text>
                  )}
                </>
              ) : (
                <ActivityFeed events={activity} />
              )}
            </div>
          </section>
        </div>
      </div>
      )}

      {/* RIGHT AREA */}
      {showRight && (
      <div
        className={mergeClasses(
          styles.areaRight,
          isNarrow && styles.areaRightNarrow,
        )}
      >
        <div className={styles.tabsHeader}>
          <TabList selectedValue={rightTab} onTabSelect={onRightTab}>
            <Tab value="chat">Conversación</Tab>
            <Tab value="files">Archivos</Tab>
          </TabList>
        </div>
        {rightTab === "chat" ? (
          <ChatPanel chat={chat} />
        ) : (
          <FilesPanel files={files} />
        )}
      </div>
      )}
    </div>
  );
}

/* ---------- subcomponents ---------- */

function DetailItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  const styles = useStyles();
  return (
    <div className={styles.detailItem}>
      <span className={styles.detailIcon}>{icon}</span>
      <div className={styles.detailContent}>
        <Text className={styles.detailLabel}>{label}</Text>
        <div className={styles.detailValue}>{children}</div>
      </div>
    </div>
  );
}

function EditableTags({
  values,
  onChange,
  options,
  ariaLabel,
  addPlaceholder,
}: {
  values: string[];
  onChange: (next: string[]) => void;
  options: readonly string[];
  ariaLabel: string;
  addPlaceholder: string;
}) {
  const styles = useStyles();
  const [open, setOpen] = React.useState(false);

  const remove = (v: string) => onChange(values.filter((x) => x !== v));
  const available = options.filter((o) => !values.includes(o));
  const allUsed = available.length === 0;

  return (
    <div className={styles.tagList} role="list" aria-label={ariaLabel}>
      {values.map((v) => (
        <Tooltip key={v} content={v} relationship="label" withArrow>
          <Tag
            role="listitem"
            shape="circular"
            appearance="brand"
            size="small"
            className={styles.tag}
            primaryText={{ className: styles.tagText }}
            dismissible
            dismissIcon={{
              "aria-label": `Quitar ${v}`,
              onClick: () => remove(v),
            }}
          >
            {v}
          </Tag>
        </Tooltip>
      ))}
      <Popover
        open={open}
        onOpenChange={(_, data) => setOpen(data.open ?? false)}
        trapFocus
      >
        <PopoverTrigger disableButtonEnhancement>
          <Button
            size="small"
            shape="circular"
            appearance="subtle"
            icon={<AddRegular />}
            aria-label={`Añadir a ${ariaLabel.toLowerCase()}`}
            disabled={allUsed}
          />
        </PopoverTrigger>
        <PopoverSurface>
          <div className={styles.addTagPopover}>
            <Dropdown
              size="small"
              placeholder={addPlaceholder}
              selectedOptions={[]}
              onOptionSelect={(_, data) => {
                if (data.optionValue && !values.includes(data.optionValue)) {
                  onChange([...values, data.optionValue]);
                  setOpen(false);
                }
              }}
            >
              {available.map((o) => (
                <Option key={o} value={o}>
                  {o}
                </Option>
              ))}
            </Dropdown>
          </div>
        </PopoverSurface>
      </Popover>
    </div>
  );
}

function PeopleStack({ names, empty }: { names: string[]; empty: string }) {
  if (names.length === 0) {
    return (
      <Text style={{ color: tokens.colorNeutralForeground3 }}>{empty}</Text>
    );
  }
  if (names.length === 1) {
    const name = names[0]!;
    return (
      <Tooltip content={name} relationship="label" withArrow>
        <Avatar
          size={28}
          name={name}
          initials={initialsOf(name)}
          color="colorful"
        />
      </Tooltip>
    );
  }
  const { inlineItems, overflowItems } = partitionAvatarGroupItems({
    items: names,
    maxInlineItems: 4,
  });
  return (
    <AvatarGroup size={28} layout="stack">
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

function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  const styles = useStyles();
  return (
    <ol className={styles.activityFeed}>
      {events.map((e) => (
        <li key={e.id} className={styles.activityItem}>
          <span className={styles.activityMedia} aria-hidden>
            {e.actors.length > 0 ? (
              <ActivityActors names={e.actors} />
            ) : (
              e.icon
            )}
          </span>
          <div className={styles.activityBody}>
            <Text className={styles.activityMessage}>{e.message}</Text>
            <Text className={styles.activityTime}>{formatLongEs(e.at)}</Text>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ActivityActors({ names }: { names: string[] }) {
  if (names.length === 1) {
    const name = names[0]!;
    return (
      <Avatar
        size={28}
        name={name}
        initials={initialsOf(name)}
        color="colorful"
      />
    );
  }
  const { inlineItems, overflowItems } = partitionAvatarGroupItems({
    items: names,
    maxInlineItems: 2,
  });
  return (
    <AvatarGroup size={24} layout="stack">
      {inlineItems.map((name) => (
        <AvatarGroupItem
          key={name}
          name={name}
          initials={initialsOf(name)}
          color="colorful"
        />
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

function Actor({ children }: { children: React.ReactNode }) {
  const styles = useStyles();
  return <span className={styles.activityActor}>{children}</span>;
}

function Target({ children }: { children: React.ReactNode }) {
  const styles = useStyles();
  return <span className={styles.activityTarget}>{children}</span>;
}

function ChatPanel({ chat }: { chat: ChatItem[] }) {
  const styles = useStyles();
  const [draft, setDraft] = React.useState("");
  return (
    <>
      <div className={styles.chatBody}>
        {chat.map((it) =>
          it.kind === "system" ? (
            <div key={it.id} className={styles.chatSystem}>
              <Tooltip
                content={formatLongEs(it.at)}
                relationship="label"
                withArrow
              >
                <span>{it.text}</span>
              </Tooltip>
            </div>
          ) : (
            <div
              key={it.id}
              className={mergeClasses(
                styles.chatRow,
                it.mine && styles.chatRowMine,
              )}
            >
              <Avatar
                size={28}
                name={it.author}
                initials={initialsOf(it.author)}
                color="colorful"
              />
              <div
                className={mergeClasses(
                  styles.chatBubble,
                  it.mine && styles.chatBubbleMine,
                )}
              >
                <Text weight="semibold" size={200}>
                  {it.author}
                </Text>
                <Text>{it.text}</Text>
                <Text className={styles.chatMeta}>
                  {formatTimeEs(it.at)}
                </Text>
              </div>
            </div>
          ),
        )}
      </div>
      <form
        className={styles.composer}
        onSubmit={(e) => {
          e.preventDefault();
          setDraft("");
        }}
      >
        <Tooltip content="Adjuntar archivo" relationship="label" withArrow>
          <Button
            appearance="subtle"
            icon={<AttachRegular />}
            aria-label="Adjuntar archivo"
            type="button"
          />
        </Tooltip>
        <Input
          className={styles.composerInput}
          value={draft}
          onChange={(_, d) => setDraft(d.value)}
          placeholder="Escribe un mensaje…"
        />
        <Button
          appearance="primary"
          icon={<SendRegular />}
          aria-label="Enviar"
          type="submit"
          disabled={draft.trim().length === 0}
        />
      </form>
    </>
  );
}

function FilesPanel({ files }: { files: FileItem[] }) {
  const styles = useStyles();
  return (
    <div className={styles.tabPanel}>
      <div className={styles.uploadRow}>
        <Button icon={<ArrowUploadRegular />} appearance="primary">
          Subir archivo
        </Button>
      </div>
      {files.length === 0 ? (
        <Text className={styles.tabHelp}>
          Aún no se han adjuntado archivos al caso.
        </Text>
      ) : (
        <div className={styles.filesList}>
          {files.map((f) => (
            <div key={f.id} className={styles.fileRow}>
              <FileIcon kind={f.kind} />
              <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                <Text weight="semibold">{f.name}</Text>
                <Text className={styles.fileMeta}>
                  {f.size} · {f.uploadedBy} · {formatShortEs(f.at)}
                </Text>
              </div>
              <Button appearance="subtle" size="small">
                Descargar
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FileIcon({ kind }: { kind: FileItem["kind"] }) {
  if (kind === "image") return <ImageRegular fontSize={24} />;
  if (kind === "pdf") return <DocumentPdfRegular fontSize={24} />;
  return <DocumentRegular fontSize={24} />;
}
