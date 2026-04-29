"use client";

import { HomeRegular, HomeFilled } from "@fluentui/react-icons";
import { AppShell, type RailItem } from "../components/AppShell";

const railItems: RailItem[] = [
  {
    href: "/",
    label: "Inicio",
    iconRegular: <HomeRegular />,
    iconFilled: <HomeFilled />,
  },
];

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell railItems={railItems}>{children}</AppShell>;
}
