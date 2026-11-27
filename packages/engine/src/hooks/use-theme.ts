import { useContext } from 'react';

import ThemeContext from '../context';

import type { Theme } from '@buccl-ui/theme';

const useTheme = (): Theme => useContext(ThemeContext);

export default useTheme;
