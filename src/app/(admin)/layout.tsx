import type { ReactNode } from "react";

// TODO: Add AdminSidebar + AdminTopbar
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-matte flex flex-col">
      {/* <AdminTopbar /> */}
      <div className="flex flex-1 pt-16">
        {/* <AdminSidebar /> */}
        <main className="flex-1 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
