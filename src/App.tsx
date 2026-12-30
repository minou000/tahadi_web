import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PublicLanding } from './components/PublicLanding';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#0D243A]" dir="rtl">
      <Header />
      <div className="flex-1">
        <PublicLanding />
      </div>
      <Footer />
    </div>
  );
}
