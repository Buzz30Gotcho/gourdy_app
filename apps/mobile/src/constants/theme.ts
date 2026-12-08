// Couleurs provisoires : à remplacer par celles de la charte Gourdy.
export const Colors = {
  light: {
    text: '#0F2533',
    textSecondary: '#526673',
    background: '#F5FAFD',
    surface: '#FFFFFF',
    primary: '#0B6FB8',
    onPrimary: '#FFFFFF',
    danger: '#B3261E',
    primarySoft: '#D6ECFA',
    border: '#D5E1E8',
  },
  dark: {
    text: '#EDF6FB',
    textSecondary: '#A3B6C2',
    background: '#0B171F',
    surface: '#14242F',
    primary: '#5CB8F5',
    onPrimary: '#0B171F',
    danger: '#FFB4AB',
    primarySoft: '#173B52',
    border: '#263B48',
  },
} as const;

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const Radius = { md: 12, lg: 20 } as const;
