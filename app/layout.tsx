import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Li.Fi AI Cross-Chain Frontend',
  description: 'Cross-chain bridge & swap operations with natural language',
  keywords: ['DeFi', 'Cross-chain', 'Li.Fi', 'Ethereum', 'Bridge', 'Swap'],
  authors: [{ name: 'Li.Fi Team' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-gradient-to-br from-blue-500 to-purple-600 min-h-screen antialiased">
        <div className="container mx-auto px-4 py-8">
          <main className="min-h-screen">
            {children}
          </main>
        </div>
        
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)] opacity-20"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
        </div>
      </body>
    </html>
  );
}