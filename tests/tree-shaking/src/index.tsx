import { Button, ThemeProvider } from 'buccl-ui';
import { IconBlank } from 'buccl-ui/icon';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <Button leadingContent={<IconBlank />}>Button</Button>
    </ThemeProvider>
  </StrictMode>,
);
