"use client";

import {
  DocumentBulletListRegular,
  DocumentBulletListFilled,
} from "@fluentui/react-icons";
import { AppShell, type RailItem } from "../components/AppShell";
import { ToolsSubNav, type SubNavConfig } from "../components/ToolsSubNav";

const railItems: RailItem[] = [
  {
    href: "/tools",
    label: "Formatos",
    iconRegular: <DocumentBulletListRegular />,
    iconFilled: <DocumentBulletListFilled />,
    matchPrefix: true,
  },
];

const subNavConfig: SubNavConfig = {
  sections: [
    {
      label: "Recursos Humanos",
      items: [
        {
          href: "/tools/hr/vacations",
          label: "Vacaciones",
          matchPrefix: true,
        },
        {
          href: "/tools/hr/day-watch",
          label: "Guardias",
          matchPrefix: true,
        },
      ],
    },
  ],
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell railItems={railItems} subNav={<ToolsSubNav config={subNavConfig} />}>
      {children}
    </AppShell>
  );
}
