import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { AuthProvider } from '@/hooks/useAuth';

console.log("APP_START: main.tsx executing");
document.body.insertAdjacentHTML('afterbegin', '<!-- APP_INITIALIZED -->');

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <AuthProvider>
      <App />
    </AuthProvider>
  );
} else {
  console.error("APP_ERROR: root element not found");
}
