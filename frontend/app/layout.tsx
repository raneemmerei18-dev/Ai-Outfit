import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'StyleMatch',
  description: 'A fashion e-commerce experience with a bold, cinematic storefront.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}