import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
    LayoutDashboard,
    Users,
    Calendar,
    Newspaper,
    Trophy,
    Home,
    LogOut,
    ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AdminSidebar } from "@/components/admin-sidebar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
        redirect("/");
    }

    return (
        <div className="flex min-h-screen" style={{ backgroundColor: '#f1f5f9' }}>
            {/* Sidebar */}
            <AdminSidebar userName={session.user?.name || "Admin"} />

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <div className="mx-auto max-w-6xl">{children}</div>
            </main>
        </div>
    );
}
