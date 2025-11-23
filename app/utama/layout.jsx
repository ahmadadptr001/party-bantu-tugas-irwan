import Footer from '@/components/Footer';
import '../globals.css';
import Header from '@/components/Header';
import ButtonBackTop from '@/components/ButtonBackTop';

export const metadata = {
  title: 'Party - Wisata Indonesia',
  description: 'build by irwan',
};

export default function RootLayout({ children }) {
  return (
    <div>
      <Header />
      {children}
      <ButtonBackTop />
      <Footer />
    </div>
  );
}
