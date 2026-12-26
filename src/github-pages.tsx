// Static-only entry for GitHub Pages; shares the same website as the Lovable app.
import { createRoot } from 'react-dom/client';
import { StudioWebsite } from './components/studio-website';
import './styles.css';
const root = document.getElementById('root');
if (!root) throw new Error('Website root missing');
createRoot(root).render(<StudioWebsite />);
