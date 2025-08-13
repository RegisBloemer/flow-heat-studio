export const metadata = {
  title: 'Flow & Heat Studio',
  description: 'Bomba × Sistema, Moody e linha de energia – Next.js + JS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body style={{ fontFamily: 'system-ui, Arial, sans-serif', padding: 16, maxWidth: 1200, margin: '0 auto' }}>
        <header style={{ display: 'flex', gap: 12, alignItems: 'baseline', marginBottom: 16 }}>
          <h1 style={{ margin: 0 }}>Flow & Heat Studio</h1>
          <nav style={{ display: 'flex', gap: 12 }}>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ textDecoration: 'underline' }}>Home</a>
            <a href="/pump" style={{ textDecoration: 'underline' }}>Bomba × Sistema</a>
            <a href="/moody" style={{ textDecoration: 'underline' }}>Moody</a>
            <a href="/energy" style={{ textDecoration: 'underline' }}>Linha de energia</a>
          </nav>
        </header>
        {children}
        <footer style={{ marginTop: 32, fontSize: 12, opacity: 0.7 }}>
          © {new Date().getFullYear()} Flow & Heat Studio • Protótipo educacional
        </footer>
      </body>
    </html>
  );
}
