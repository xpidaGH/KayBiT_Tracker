import React from 'react';
import { X, Check, Palette } from 'lucide-react';
import { ThemeId } from '../types';

interface ThemeOption {
  id: ThemeId;
  name: string;
  subtitle: string;
  typography: string;
  swatches: {
    canvas: string;
    surface: string;
    border: string;
    accent: string;
    secondary: string;
  };
  radiusPreview: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'editorial',
    name: 'Editorial & Refined',
    subtitle: 'Serif fonts, generous whitespace, clean light background',
    typography: 'Playfair Display · Source Serif 4',
    swatches: {
      canvas: '#faf9f6',
      surface: '#ffffff',
      border: '#e4e4e7',
      accent: '#0f766e',
      secondary: '#b45309'
    },
    radiusPreview: 'rounded-md'
  },
  {
    id: 'technical',
    name: 'Technical & Systematic',
    subtitle: 'Monospace fonts, high-density, visible grid borders',
    typography: 'JetBrains Mono · IBM Plex Mono',
    swatches: {
      canvas: '#070b14',
      surface: '#0d1424',
      border: '#26354d',
      accent: '#38bdf8',
      secondary: '#22d3ee'
    },
    radiusPreview: 'rounded-sm'
  },
  {
    id: 'warm',
    name: 'Warm & Approachable',
    subtitle: 'Pastel cards, rounded pill buttons, soft corners',
    typography: 'Plus Jakarta Sans · DM Sans',
    swatches: {
      canvas: '#fffdf9',
      surface: '#fff7ed',
      border: '#fed7aa',
      accent: '#ea580c',
      secondary: '#d97706'
    },
    radiusPreview: 'rounded-2xl'
  },
  {
    id: 'elegant-dark',
    name: 'Elegant Dark',
    subtitle: 'Sleek dark mode with tailored high-contrast accents',
    typography: 'Outfit · Manrope',
    swatches: {
      canvas: '#020617',
      surface: '#0f172a',
      border: '#1e293b',
      accent: '#06b6d4',
      secondary: '#10b981'
    },
    radiusPreview: 'rounded-xl'
  },
  {
    id: 'vibrant',
    name: 'Vibrant Palette',
    subtitle: 'High-energy, bold color schemes',
    typography: 'Bricolage Grotesque · Plus Jakarta Sans',
    swatches: {
      canvas: '#0b0719',
      surface: '#150e2e',
      border: '#3b277a',
      accent: '#f43f5e',
      secondary: '#a855f7'
    },
    radiusPreview: 'rounded-xl'
  }
];

interface ThemeSettingsModalProps {
  isOpen: boolean;
  currentTheme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  onClose: () => void;
}

export const ThemeSettingsModal: React.FC<ThemeSettingsModalProps> = ({
  isOpen,
  currentTheme,
  onSelectTheme,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-modal-title"
    >
      <div
        className="theme-card w-full max-w-2xl shadow-2xl overflow-hidden transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b theme-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 theme-accent-soft border theme-btn">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 id="theme-modal-title" className="text-lg font-bold theme-text-primary">
                Theme Settings
              </h2>
              <p className="text-xs theme-text-muted">
                Select an interface theme. Changes apply immediately and persist across sessions.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-semibold theme-surface-elevated border theme-border theme-btn hover:opacity-80 transition-opacity flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Close theme settings"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        {/* Theme Options List */}
        <div className="p-6 space-y-3 max-h-[70vh] overflow-y-auto">
          {THEME_OPTIONS.map((option, index) => {
            const isSelected = currentTheme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectTheme(option.id)}
                className={`w-full text-left p-4 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer ${option.radiusPreview} ${
                  isSelected
                    ? 'theme-accent-soft ring-2 ring-[var(--accent-primary)]'
                    : 'theme-surface-elevated theme-border hover:border-[var(--accent-primary)]'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono theme-text-muted tabular-nums">
                      0{index + 1}.
                    </span>
                    <span className="text-sm font-bold theme-text-primary">
                      {option.name}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold theme-accent-text">
                        <Check className="w-3.5 h-3.5" />
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs theme-text-secondary">
                    {option.subtitle}
                  </p>
                  <p className="text-[11px] font-mono theme-text-muted">
                    {option.typography}
                  </p>
                </div>

                {/* Live Palette Swatch Preview */}
                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className="w-7 h-7 rounded-md border"
                    style={{
                      backgroundColor: option.swatches.canvas,
                      borderColor: option.swatches.border
                    }}
                    title="Canvas background"
                  />
                  <div
                    className="w-7 h-7 rounded-md border"
                    style={{
                      backgroundColor: option.swatches.surface,
                      borderColor: option.swatches.border
                    }}
                    title="Surface background"
                  />
                  <div
                    className="w-7 h-7 rounded-md border"
                    style={{
                      backgroundColor: option.swatches.accent,
                      borderColor: option.swatches.border
                    }}
                    title="Primary accent"
                  />
                  <div
                    className="w-7 h-7 rounded-md border"
                    style={{
                      backgroundColor: option.swatches.secondary,
                      borderColor: option.swatches.border
                    }}
                    title="Secondary accent"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t theme-border flex items-center justify-between text-xs theme-text-muted">
          <span>Saved automatically to localStorage</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold theme-accent-bg theme-btn hover:opacity-90 transition-opacity cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
