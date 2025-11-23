import './globals.css';

export const metadata = {
  title: 'Party - Wisata Indonesia',
  description: 'build by irwan',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
