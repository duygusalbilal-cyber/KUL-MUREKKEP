import "./globals.css";

export const metadata = {
  title: "Kül & Mürekkep",
  description: "Yapay zekâ destekli içerik stüdyosu",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
