/**
 * DIESEL ✖ OFFICIAL DESIGN SYSTEM
 * Derived from the athletic, victorious sports identity of the reference photo:
 * - Electric Blaugrana Royal Blue (#004D98 / #185EE0)
 * - Deep Garnet / Crimson Red (#A50044 / #C8102E)
 * - Champion Trophy Gold (#FFD700 / #EDBB00 / #D4AF37)
 * - Deep Midnight Stadium Navy (#070D1E / #0B132B / #0F172A)
 */

export const DIESEL_THEME = {
  name: 'DIESEL ✖ Official Sports Design System',
  
  // Color Palette Tokens
  colors: {
    // Brand Foundation
    brand: {
      blaugranaBlue: '#004D98',
      blaugranaBlueLight: '#185EE0',
      blaugranaBlueElectric: '#38BDF8',
      garnetRed: '#A50044',
      garnetRedVibrant: '#C8102E',
      garnetRedDeep: '#7F0922',
      championGold: '#FFD700',
      championGoldDark: '#D4AF37',
      championGoldAmber: '#F59E0B',
    },

    // Dark Mode Theme (Primary Official Reference)
    dark: {
      background: '#070D1E',
      backgroundAlt: '#0B132B',
      cardBg: '#0F1E3D',
      cardBgHover: '#14254D',
      cardBorder: '#1E293B',
      cardBorderGold: 'rgba(255, 215, 0, 0.35)',
      cardBorderBlue: 'rgba(0, 77, 152, 0.4)',
      textPrimary: '#FFFFFF',
      textSecondary: '#94A3B8',
      textMuted: '#64748B',
      accentGlow: 'rgba(255, 215, 0, 0.25)',
      stadiumAura: 'radial-gradient(ellipse at 50% -20%, rgba(0, 77, 152, 0.35), rgba(165, 0, 68, 0.25), transparent 70%)',
    },

    // Light Mode Theme (Crisp Stadium Arena)
    light: {
      background: '#F1F5F9',
      backgroundAlt: '#FFFFFF',
      cardBg: '#FFFFFF',
      cardBgHover: '#F8FAFC',
      cardBorder: '#E2E8F0',
      cardBorderGold: 'rgba(212, 175, 55, 0.5)',
      cardBorderBlue: 'rgba(0, 77, 152, 0.25)',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      textMuted: '#94A3B8',
      accentGlow: 'rgba(212, 175, 55, 0.15)',
    },

    // Functional & Analytics Status Colors
    status: {
      success: '#10B981', // Win / Value Bet High Edge
      successBg: 'rgba(16, 185, 129, 0.15)',
      warning: '#F59E0B', // Draw / Caution
      warningBg: 'rgba(245, 158, 11, 0.15)',
      danger: '#EF4444',  // Loss / High Risk
      dangerBg: 'rgba(239, 68, 68, 0.15)',
      live: '#10B981',    // Live in-play pulse
      vip: '#FFD700',     // Premium VIP pass
    }
  },

  // Typography Specifications
  typography: {
    fontDisplay: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontMono: '"JetBrains Mono", monospace',
    tracking: {
      wide: '0.05em',
      wider: '0.1em',
      widest: '0.2em',
    }
  },

  // Geometric Metrics & Radii
  radii: {
    badge: '9999px',
    button: '14px',
    card: '20px',
    modal: '28px',
    avatar: '18px',
  },

  // Shadow Ramps
  shadows: {
    goldGlow: '0 0 25px rgba(255, 215, 0, 0.25)',
    blueGlow: '0 0 25px rgba(0, 77, 152, 0.35)',
    crimsonGlow: '0 0 25px rgba(165, 0, 68, 0.3)',
    cardElevated: '0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)',
  }
};
