"use client";

import { useEffect, useState } from "react";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const isAuthed = useAdminAuthStore((s) => s.isAuthed);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return isAuthed ? <AdminDashboard /> : <AdminLogin />;
}
