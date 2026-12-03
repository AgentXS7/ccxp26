import type { ThemePresetId } from '../types';

export interface ThemePresetMeta {
  id: ThemePresetId;
  label: string;
  subtitle: string;
  swatch: string;
  badgeText: string;
  /** Cor da barra de status do celular / PWA (igual ao fundo do tema) */
  statusBar: string;
  /** Cor de destaque secundária (ícones, títulos) */
  highlight: string;
}

export const THEME_PRESETS: ThemePresetMeta[] = [
  {
    id: 'hoyolab',
    label: 'Expresso Astral',
    subtitle: 'Star Rail • Índigo Estelar',
    swatch: '#657EF8',
    badgeText: 'Padrão',
    statusBar: '#0C0F1D',
    highlight: '#E5B869',
  },
  {
    id: 'geo',
    label: 'Cajado da Elfa',
    subtitle: 'Frieren • Dourado Arcano',
    swatch: '#DFA94A',
    badgeText: 'Arcano',
    statusBar: '#110F0B',
    highlight: '#8FD6BD',
  },
  {
    id: 'anemo',
    label: 'Brisa de Hyrule',
    subtitle: 'Zelda • Turquesa Sheikah',
    swatch: '#3DC6B5',
    badgeText: 'Sheikah',
    statusBar: '#071312',
    highlight: '#E8C15A',
  },
  {
    id: 'pyro',
    label: 'Phantom Thieves',
    subtitle: 'Persona • Carmesim Rebelde',
    swatch: '#E8424E',
    badgeText: 'Persona',
    statusBar: '#0C0707',
    highlight: '#F5DC5A',
  },
  {
    id: 'electro',
    label: 'Neo Tokyo Arcade',
    subtitle: 'Cyber • Violeta Neon',
    swatch: '#A77BFF',
    badgeText: 'Arcade',
    statusBar: '#0A0815',
    highlight: '#4FE3EC',
  },
  {
    id: 'sakura',
    label: 'Pétala de Shibuya',
    subtitle: 'Lo-Fi • Rosa Sakura',
    swatch: '#F082B2',
    badgeText: 'Sakura',
    statusBar: '#120A11',
    highlight: '#FFC29F',
  },
];

/** Aplica o tema no <html> e sincroniza a cor da barra de status (PWA / navegador). */
export function applyThemePreset(id: ThemePresetId | undefined) {
  if (typeof document === 'undefined') return;
  const preset = THEME_PRESETS.find((p) => p.id === id) ?? THEME_PRESETS[0];
  const root = document.documentElement;
  if (preset.id === 'hoyolab') {
    delete root.dataset.theme;
  } else {
    root.dataset.theme = preset.id;
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', preset.statusBar);
}

export const AVATAR_BADGES = [
  '🎮',
  '👾',
  '⚔️',
  '🪄',
  '🦊',
  '🐉',
  '🎌',
  '🍡',
  '🍜',
  '🧋',
  '🧭',
  '⭐',
  '⚡',
  '🎧',
  '🎬',
  '🎡',
];
