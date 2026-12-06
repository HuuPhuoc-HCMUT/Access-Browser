import { createElement, useEffect, useRef, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, FluentProvider, Input, MessageBar, MessageBarBody, Toolbar, webLightTheme } from '@fluentui/react-components';
import { ArrowLeft20Regular, ArrowRight20Regular, ArrowClockwise20Regular } from '@fluentui/react-icons';
import { resolveAddress } from './navigation.mjs';
import './style.css';

type BrowserView = HTMLElement & { loadURL(url: string): Promise<void>; canGoBack(): boolean; canGoForward(): boolean; goBack(): void; goForward(): void; reload(): void; getURL(): string };
function App() {
  const view = useRef<BrowserView | null>(null);
  const [address, setAddress] = useState('https://www.wikipedia.org/');
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [history, setHistory] = useState({ back: false, forward: false });
  useEffect(() => {
    const browser = view.current;
    if (!browser) return;
    const update = () => { setReady(true); setAddress(browser.getURL()); setHistory({ back: browser.canGoBack(), forward: browser.canGoForward() }); };
    const failed = (event: Event) => { const detail = event as Event & { errorDescription?: string; isMainFrame?: boolean; errorCode?: number }; if (detail.isMainFrame && detail.errorCode !== -3) setError(detail.errorDescription || 'The page could not be loaded.'); };
    browser.addEventListener('dom-ready', update);
    browser.addEventListener('did-navigate', update);
    browser.addEventListener('did-navigate-in-page', update);
    browser.addEventListener('did-fail-load', failed);
    return () => { browser.removeEventListener('dom-ready', update); browser.removeEventListener('did-navigate', update); browser.removeEventListener('did-navigate-in-page', update); browser.removeEventListener('did-fail-load', failed); };
  }, []);
  function navigate(event: FormEvent) {
    event.preventDefault();
    const url = resolveAddress(address);
    if (!url) { setError('Enter a valid HTTP or HTTPS address.'); return; }
    setError('');
    view.current?.loadURL(url).catch(() => setError('The page could not be loaded.'));
  }
  return <FluentProvider theme={webLightTheme} className="application">
    <header><Toolbar aria-label="Browser navigation">
      <Button aria-label="Back" icon={<ArrowLeft20Regular />} disabled={!ready || !history.back} onClick={() => view.current?.goBack()} />
      <Button aria-label="Forward" icon={<ArrowRight20Regular />} disabled={!ready || !history.forward} onClick={() => view.current?.goForward()} />
      <Button aria-label="Reload" icon={<ArrowClockwise20Regular />} disabled={!ready} onClick={() => { setError(''); view.current?.reload(); }} />
      <form className="address" onSubmit={navigate}><Input aria-label="Address or search" value={address} onChange={(_, data) => setAddress(data.value)} /><Button appearance="primary" type="submit" disabled={!ready}>Go</Button></form>
    </Toolbar></header>
    {error && <MessageBar intent="error"><MessageBarBody>{error}</MessageBarBody></MessageBar>}
    {createElement('webview', { ref: view, src: 'https://www.wikipedia.org/', className: 'browser-view' })}
  </FluentProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
