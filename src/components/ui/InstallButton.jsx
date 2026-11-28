/**
 * InstallButton — always-visible PWA install trigger styled like Chrome's
 * toolbar install pill (light chip, dark text, install glyph).
 *
 * Shows the browser's native install prompt when available; otherwise shows a
 * short how-to hint (iOS Add to Home Screen, or the browser menu).
 */
import { useState, useEffect, useRef, useCallback } from 'react';

function isStandalone() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function fallbackHint() {
  const ua = window.navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return 'Tap Share → “Add to Home Screen” to install.';
  if (/Android/i.test(ua)) return 'Open the browser menu (⋮) → “Install app”.';
  return 'Use your browser menu → “Install app”.';
}

export function InstallButton() {
  const deferredRef = useRef(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [hint, setHint] = useState(null);
  const hintTimer = useRef(null);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault(); // suppress the browser's own mini-infobar; our button is the trigger
      deferredRef.current = e;
    };
    const onInstalled = () => { setInstalled(true); deferredRef.current = null; };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const showHint = useCallback((text) => {
    setHint(text);
    clearTimeout(hintTimer.current);
    hintTimer.current = setTimeout(() => setHint(null), 4000);
  }, []);

  const onClick = async () => {
    if (deferredRef.current) {
      const evt = deferredRef.current;
      deferredRef.current = null;
      evt.prompt();
      const { outcome } = await evt.userChoice;
      if (outcome === 'accepted') setInstalled(true);
      return;
    }
    showHint(installed ? 'AskAway is already installed on this device.' : fallbackHint());
  };

  return (
    <span style={{ position: 'relative', display: 'inline-flex' }}>
      <button
        className="aw-install-pill"
        onClick={onClick}
        title={installed ? 'AskAway is installed' : 'Install AskAway as an app'}
        aria-label={installed ? 'AskAway is installed' : 'Install AskAway as an app'}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '7px 13px',
          borderRadius: '9999px',
          background: '#E9F0FB',
          border: '1px solid #D6E2F4',
          color: '#16283F',
          fontSize: '0.78rem',
          fontWeight: 600,
          fontFamily: 'inherit',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          transition: 'all 0.15s ease'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = '#DFEAF9'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = '#E9F0FB'; }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M12 8v5" />
          <path d="M9.5 10.5 12 13l2.5-2.5" />
          <path d="M8 21h8" />
        </svg>
        {installed ? 'Installed' : 'Install'}
      </button>
      {hint && (
        <span
          role="status"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            zIndex: 60,
            padding: '8px 12px',
            background: '#16283F',
            color: '#FFFFFF',
            fontSize: '0.74rem',
            fontWeight: 500,
            borderRadius: '10px',
            boxShadow: '0 8px 24px rgba(22, 40, 63, 0.28)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none'
          }}
        >
          {hint}
        </span>
      )}
    </span>
  );
}
