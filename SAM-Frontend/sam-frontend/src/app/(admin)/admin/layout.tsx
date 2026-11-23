import type { Metadata } from "next";
import AdminLayout from "@/src/components/layouts/AdminLayout";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}