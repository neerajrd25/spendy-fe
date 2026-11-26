'use client'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PrivateLayout from "../components/layouts/PrivateLayout";
import { useRouter } from "next/router";

import { useEffect } from "react";
import Header from "../components/header.component";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const isAuthenticated = true; // Replace with actual auth logic.
  debugger;
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/public");
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <PrivateLayout>
      <Header />
      {children}</PrivateLayout>
  );
}
