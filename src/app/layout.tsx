import type { Metadata } from 'next';
import '../globals.css';
export const metadata: Metadata = { title: 'SulitLoad | Philippine Mobile Load', description: 'Fast and secure mobile load and data promos.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
