import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress third-party extension errors (e.g., MetaMask/Web3 injected script rejections)
window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  const msg = (reason?.message || reason?.stack || String(reason || '')).toLowerCase();
  if (
    msg.includes('metamask') ||
    msg.includes('ethereum') ||
    msg.includes('wallet') ||
    msg.includes('rpc') ||
    msg.includes('provider')
  ) {
    event.preventDefault();
    event.stopPropagation();
  }
});

window.addEventListener('error', (event) => {
  const msg = (event.message || String(event.error || '')).toLowerCase();
  if (
    msg.includes('metamask') ||
    msg.includes('ethereum') ||
    msg.includes('wallet') ||
    msg.includes('rpc') ||
    msg.includes('provider')
  ) {
    event.preventDefault();
    event.stopPropagation();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

