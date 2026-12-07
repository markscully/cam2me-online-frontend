import { AuthProvider } from '../context/AuthContext';
import '../styles/globals.css';
import '@livekit/components-styles';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
      <Footer />
    <CookieBanner />
    </AuthProvider>
  );
}
