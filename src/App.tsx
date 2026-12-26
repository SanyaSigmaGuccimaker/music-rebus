import { useEffect, useState } from 'react';
import { GuestScreen } from './components/GuestScreen';
import { HostScreen } from './components/HostScreen';
import { StartScreen } from './components/StartScreen';

type Route = 'home' | 'host' | 'guest';

function readRoute(): Route {
  const params = new URLSearchParams(window.location.search);
  const queryScreen = params.get('screen');
  if (queryScreen === 'guest') return 'guest';
  if (queryScreen === 'host') return 'host';
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (hash === 'host') return 'host';
  if (hash === 'guest') return 'guest';
  return 'home';
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute);
  useEffect(() => {
    const update = () => setRoute(readRoute());
    window.addEventListener('hashchange', update);
    window.addEventListener('popstate', update);
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('popstate', update);
    };
  }, []);
  return route;
}

export default function App() {
  const route = useRoute();

  useEffect(() => {
    document.body.dataset.route = route;
    document.title = route === 'host'
      ? 'Пульт ведущего — Музыкальный ребус'
      : route === 'guest'
        ? 'Экран гостей — Музыкальный ребус'
        : 'Музыкальный ребус';
  }, [route]);

  if (route === 'guest') return <GuestScreen />;
  if (route === 'host') return <HostScreen />;
  return <StartScreen />;
}
