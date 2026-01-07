import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task CRUD Application",
  description: "Manage your tasks efficiently with our beautiful CRUD app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
