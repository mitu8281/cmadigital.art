import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress third-party extension errors (e.g., MetaMask/Web3 injected script rejections)
window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  const msg = (
    reason?.message ||
    reason?.stack ||
    (typeof reason === 'string' ? reason : '') ||
    String(reason || '')
  ).toLowerCase();
  if (
    msg.includes('metamask') ||
    msg.includes('ethereum') ||
    msg.includes('wallet') ||
    msg.includes('rpc') ||
    msg.includes('provider') ||
    msg.includes('failed to connect') ||
    msg.includes('user rejected') ||
    msg.includes('eip-1193') ||
    msg.includes('chrome-extension')
  ) {
    event.preventDefault();
    event.stopPropagation();
  }
});

window.addEventListener('error', (event) => {
  const msg = (
    event.message ||
    event.filename ||
    (event.error?.message || '') ||
    String(event.error || '')
  ).toLowerCase();
  if (
    msg.includes('metamask') ||
    msg.includes('ethereum') ||
    msg.includes('wallet') ||
    msg.includes('rpc') ||
    msg.includes('provider') ||
    msg.includes('failed to connect') ||
    msg.includes('user rejected') ||
    msg.includes('eip-1193') ||
    msg.includes('chrome-extension')
  ) {
    event.preventDefault();
    event.stopPropagation();
    return true;
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

