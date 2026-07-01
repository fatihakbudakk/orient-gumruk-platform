import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Orient Gümrük Müşavirliği',
  description: 'Dijital gümrük müşavirliği ve müşteri takip portalı'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="tr"><body>{children}</body></html>;
}
