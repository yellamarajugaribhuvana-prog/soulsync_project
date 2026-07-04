import type { Theme } from '../types/database';

export const themes: { id: Theme; name: string; gradient: string; bg: string; card: string; text: string; accent: string }[] = [
  { id: 'light', name: 'Pink Bloom', gradient: 'from-pink-50 via-white to-fuchsia-50', bg: 'bg-white', card: 'bg-white/80 backdrop-blur-xl border border-pink-200/50', text: 'text-gray-900', accent: 'bg-pink-500' },
  { id: 'dark', name: 'Dark Rose', gradient: 'from-gray-900 via-gray-800 to-gray-900', bg: 'bg-gray-900', card: 'bg-gray-800/80 backdrop-blur-xl border border-gray-700/50', text: 'text-gray-100', accent: 'bg-pink-400' },
  { id: 'pink', name: 'Romantic Pink', gradient: 'from-pink-50 via-rose-50 to-fuchsia-50', bg: 'bg-pink-50', card: 'bg-white/70 backdrop-blur-xl border border-pink-200/50', text: 'text-pink-900', accent: 'bg-pink-500' },
  { id: 'blue', name: 'Lavender Dream', gradient: 'from-purple-50 via-fuchsia-50 to-pink-50', bg: 'bg-purple-50', card: 'bg-white/70 backdrop-blur-xl border border-purple-200/50', text: 'text-purple-900', accent: 'bg-purple-500' },
  { id: 'golden', name: 'Rose Gold', gradient: 'from-rose-50 via-pink-50 to-fuchsia-50', bg: 'bg-rose-50', card: 'bg-white/70 backdrop-blur-xl border border-rose-200/50', text: 'text-rose-900', accent: 'bg-rose-500' },
];

export function getTheme(id: Theme) {
  return themes.find((t) => t.id === id) || themes[0];
}

export function setTheme(theme: Theme) {
  localStorage.setItem('soulsync-theme', theme);
}

export function getStoredTheme(): Theme {
  return (localStorage.getItem('soulsync-theme') as Theme) || 'light';
}
