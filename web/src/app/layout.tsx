import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "AgentOS · 电商智能助理",
  description: "三阶段电商 Agent 产品演示",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
