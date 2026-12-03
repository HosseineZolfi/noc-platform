import TopBar from "@/components/layout/TopBar";
import SideNav from "@/components/layout/SideNav";
import MobileNav from "@/components/layout/MobileNav";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <div className="mx-auto flex w-full max-w-[1680px]">
        <SideNav />
        <div className="min-w-0 flex-1">
          <MobileNav />
          <main className="px-4 pb-16 pt-5 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
