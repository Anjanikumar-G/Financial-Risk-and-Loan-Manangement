import Sidebar from "@/components/Sidebar/Sidebar";
import "./employee-layout.css";

export default function EmployeeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="employee-layout">
      <Sidebar />
      <main className="employee-main">{children}</main>
    </div>
  );
}
