import { fallbackProjects } from '../data/projects';
export { fallbackProjects } from '../data/projects';

const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '/api';

export async function fetchProjects() {
  // GitHub Pages has no API server. Keep the portfolio complete on static hosting.
  if (!import.meta.env.DEV && !import.meta.env.VITE_API_BASE_URL) return fallbackProjects;
  const res = await fetch(`${API_BASE}/projects`);
  if (!res.ok) {
    throw new Error('Failed to fetch projects');
  }
  return res.json();
}
