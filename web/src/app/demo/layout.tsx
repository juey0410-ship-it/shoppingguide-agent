import { AppShell } from "@/components/demo/app-shell";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
