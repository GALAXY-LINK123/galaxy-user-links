import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GALAXY通信 ユーザーサポート",
  description: "dmobileユーザー向けサービスリンク集。マイページ・サポート・お問い合わせはこちら。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#16a34a" />
      </head>
      <body>{children}</body>
    </html>
  );
}
