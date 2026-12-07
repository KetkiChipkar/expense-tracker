import { useSyncExternalStore } from 'react';
import { VIEWS } from '../utils/nav';

const subscribe = (callback) => {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
};
const getSnapshot = () => window.location.hash.replace('#', '');

// The current page lives in the URL hash (#analytics), so refresh and the
// browser's back button keep working without a router library.
export default function useHashView() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, () => '');
  const view = VIEWS.includes(hash) ? hash : 'dashboard';

  const setView = (next) => {
    window.location.hash = next;
    window.scrollTo(0, 0);
  };

  return [view, setView];
}
