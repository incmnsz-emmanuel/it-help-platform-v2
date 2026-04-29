"use client";

import {
  BriefcaseRegular,
  BriefcaseFilled,
} from "@fluentui/react-icons";
import { AppShell, type RailItem } from "../components/AppShell";

const railItems: RailItem[] = [
  {
    href: "/support/cases",
    label: "Casos",
    iconRegular: <BriefcaseRegular />,
    iconFilled: <BriefcaseFilled />,
    matchPrefix: true,
  },
];

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell railItems={railItems}>{children}</AppShell>;
}
