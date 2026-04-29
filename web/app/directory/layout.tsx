"use client";

import {
  CallRegular,
  CallFilled,
  MailRegular,
  MailFilled,
} from "@fluentui/react-icons";
import { AppShell, type RailItem } from "../components/AppShell";

const railItems: RailItem[] = [
  {
    href: "/directory/contact",
    label: "Contactos",
    iconRegular: <CallRegular />,
    iconFilled: <CallFilled />,
    matchPrefix: true,
  },
  {
    href: "/directory/emails",
    label: "Correos",
    iconRegular: <MailRegular />,
    iconFilled: <MailFilled />,
    matchPrefix: true,
  },
];

export default function DirectoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell railItems={railItems}>{children}</AppShell>;
}
