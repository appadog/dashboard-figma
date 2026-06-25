// Design System Colors - Brand & System

export const colors = {
  // Brand Colors - Primary (Teal)
  primary: {
    5: '#edfffc',
    10: '#bee9e2',
    20: '#8ed3c7',
    30: '#5fbdad',
    40: '#2fa792',
    50: '#009178',  // Main brand color
    60: '#007460',
    70: '#005748',
    80: '#003a30',
    90: '#001d18',
  },

  // System Colors - Red
  red: {
    5: '#fdefec',
    10: '#fcdfd9',
    20: '#f7afa1',
    30: '#f48771',
    40: '#f05f42',
    50: '#de3412',
    60: '#bd2c0f',
    70: '#8a240f',
    80: '#5c180a',
    90: '#390d05',
  },

  // System Colors - Orange
  orange: {
    5: '#fcefe8',
    10: '#fae0d2',
    20: '#f5c0a4',
    30: '#efa177',
    40: '#ea8149',
    50: '#e5621c',
    60: '#b74e16',
    70: '#893b11',
    80: '#5c270b',
    90: '#2e1406',
  },

  // System Colors - Yellow
  yellow: {
    5: '#fff3db',
    10: '#ffe0a3',
    20: '#ffc95c',
    30: '#ffb114',
    40: '#c78500',
    50: '#9e6a00',
    60: '#8a5c00',
    70: '#614100',
    80: '#422c00',
    90: '#2e1f00',
  },

  // System Colors - Green
  green: {
    5: '#eaf6ec',
    10: '#d8eedd',
    20: '#a9dab4',
    30: '#7ec88e',
    40: '#3fa654',
    50: '#228738',
    60: '#267337',
    70: '#285d33',
    80: '#1f4727',
    90: '#122b18',
  },

  // System Colors - Blue
  blue: {
    5: '#e7f4fe',
    10: '#d3ebfd',
    20: '#9ed2fa',
    30: '#5fb5f7',
    40: '#2098f3',
    50: '#0b78cb',
    60: '#096ab3',
    70: '#085691',
    80: '#053961',
    90: '#03253f',
  },

  // System Colors - Purple
  purple: {
    5: '#f6e3f6',
    10: '#f0d0f0',
    20: '#e5a9e5',
    30: '#d983d9',
    40: '#ce5cce',
    50: '#c236c2',
    60: '#9b2b9b',
    70: '#742074',
    80: '#4e164e',
    90: '#270b27',
  },

  // Gray (Neutral) Colors
  gray: {
    5: '#f4f5f9',
    10: '#e6e8ea',
    20: '#cdd1d5',
    30: '#b1b8be',
    40: '#8a949e',
    50: '#6d7882',
    60: '#58616a',
    70: '#464c53',
    80: '#33363d',
    90: '#1e2124',
    95: '#131416',
  },

  // Alpha (Transparency) Colors
  alpha: {
    transparent: 'rgba(255, 255, 255, 0)',
    white: {
      5: 'rgba(255, 255, 255, 0.05)',
      10: 'rgba(255, 255, 255, 0.1)',
      25: 'rgba(255, 255, 255, 0.25)',
      50: 'rgba(255, 255, 255, 0.5)',
      75: 'rgba(255, 255, 255, 0.75)',
      100: 'rgba(255, 255, 255, 1)',
    },
    black: {
      5: 'rgba(0, 0, 0, 0.05)',
      10: 'rgba(0, 0, 0, 0.1)',
      25: 'rgba(0, 0, 0, 0.25)',
      50: 'rgba(0, 0, 0, 0.5)',
      75: 'rgba(0, 0, 0, 0.75)',
      100: 'rgba(0, 0, 0, 1)',
    },
  },

  // Semantic Colors (mapped from base colors)
  background: {
    white: '#ffffff',
    light: '#f4f5f9',      // gray.5
    hover: '#e6e8ea',      // gray.10
    selected: '#edfffc',   // primary.5
  },

  border: {
    light: '#e6e8ea',      // gray.10
    default: '#cdd1d5',    // gray.20
    dark: '#b1b8be',       // gray.30
  },

  text: {
    primary: '#1e2124',    // gray.90
    secondary: '#6d7882',  // gray.50
    tertiary: '#8a949e',   // gray.40
    white: '#ffffff',
  },

  status: {
    git: {
      bg: '#d3ebfd',       // blue.10
      text: '#096ab3',     // blue.60
    },
    zip: {
      bg: '#ffe0a3',       // yellow.10
      text: '#9e6a00',     // yellow.50
    },
    direct: {
      bg: '#d8eedd',       // green.10
      text: '#228738',     // green.50
    },
    version: {
      bg: '#e7f4fe',       // blue.5
      text: '#096ab3',     // blue.60
    },
    running: {
      bg: '#d3ebfd',       // blue.10
      text: '#096ab3',     // blue.60
      icon: '#096ab3',     // blue.60
    },
    stopped: {
      bg: '#fae0d2',       // orange.10
      text: '#e5621c',     // orange.50
      icon: '#e5621c',     // orange.50
    },
  },

  shadow: {
    card: '0 4px 12px rgba(0, 145, 120, 0.15)',  // primary.50 with opacity
    hover: '0 8px 24px rgba(0, 145, 120, 0.2)',
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  xxl: '24px',
  xxxl: '32px',
};

export const borderRadius = {
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
};

export const fontSize = {
  xs: '12px',
  sm: '13px',
  md: '14px',
  lg: '16px',
  xl: '32px',
};

export const fontWeight = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
};
