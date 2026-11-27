import { type Theme, theme } from '@buccl-ui/theme';
import { createContext } from 'react';

const ThemeContext = createContext<Theme>(theme.light);

if (process.env.NODE_ENV !== 'production') {
  ThemeContext.displayName = 'ThemeContext';
}

export default ThemeContext;
