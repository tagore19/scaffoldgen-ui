import "./globals.css";

export const metadata = {
  title: "ScaffoldGen",
  description: "Next-level project bootstrapper",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
