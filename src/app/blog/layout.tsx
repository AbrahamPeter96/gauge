import { blogMetadata } from "./metadata";
import type { Metadata } from "next";

export const metadata: Metadata = blogMetadata;

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
