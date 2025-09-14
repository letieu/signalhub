import { AppSidebar } from "@/components/app-sidebar";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      <div className="bg-background w-full">
        <header className="bg-sidebar border-b border-sidebar-border flex h-10 shrink-0 items-center gap-2 fixed w-full justify-end inset-x-0 md:pl-[52px]"></header>
        <main className="px-4 pt-14 pb-12">{children}</main>
        <footer className="bg-sidebar border-t border-sidebar-border flex h-7 shrink-0 items-center gap-2 w-full p-1 inset-x-0 fixed bottom-0 justify-end md:pl-[52px]">
          <ThemeSwitcher />
        </footer>
      </div>
    </SidebarProvider>
  );
}
