import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { LogosBar } from '@/components/LogosBar';
import { Services } from '@/components/Services';
import { Pricing } from '@/components/Pricing';
import { SelfHosted } from '@/components/SelfHosted';
import { Features } from '@/components/Features';
import { Testimonials } from '@/components/Testimonials';
import { AiAssistant } from '@/components/AiAssistant';
import { Support } from '@/components/Support';
import { Footer } from '@/components/Footer';
import { StatusPage } from '@/components/StatusPage';
import { AuthPage } from '@/components/AuthPage';
import { Dashboard } from '@/components/Dashboard';
import { UnsubscribeView } from '@/components/StatusSubscribe';

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1));

  useEffect(() => {
    const onChange = () => setRoute(window.location.hash.slice(1));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

function App() {
  const route = useHashRoute();

  if (route === '/status') {
    return (
      <div className="min-h-screen bg-ink-900">
        <Navbar />
        <StatusPage />
      </div>
    );
  }

  if (route === '/login') {
    return (
      <div className="min-h-screen bg-ink-900">
        <AuthPage mode="login" />
      </div>
    );
  }

  if (route === '/register') {
    return (
      <div className="min-h-screen bg-ink-900">
        <AuthPage mode="register" />
      </div>
    );
  }

  if (route === '/dashboard') {
    return (
      <div className="min-h-screen bg-ink-900">
        <Dashboard />
      </div>
    );
  }

  if (route.startsWith('/unsubscribe/')) {
    const token = route.replace('/unsubscribe/', '');
    return <UnsubscribeView token={token} />;
  }

  return (
    <div className="min-h-screen bg-ink-900">
      <Navbar />
      <main>
        <Hero />
        <LogosBar />
        <Services />
        <Pricing />
        <SelfHosted />
        <Features />
        <Testimonials />
        <AiAssistant />
        <Support />
      </main>
      <Footer />
    </div>
  );
}

export default App;
