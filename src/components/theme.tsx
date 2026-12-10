'use client';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import type { ReactNode } from 'react';
const theme = createTheme({ palette: { mode: 'light', background: { default: '#ffffff', paper: '#ffffff' }, primary: { main: '#CC1028', dark: '#A70C20', contrastText: '#fff' }, text: { primary: '#101C2B', secondary: '#596573' } }, typography: { fontFamily: 'Inter, Arial, Helvetica, sans-serif', button: { textTransform: 'none', fontWeight: 600 } }, shape: { borderRadius: 5 }, components: { MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 50, padding: '12px 23px', fontWeight: 700 } } }, MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: '#fff', borderRadius: 7, minHeight: 46 } } } } });
export function Providers({ children }: {
    children: ReactNode;
}) { return <AppRouterCacheProvider><ThemeProvider theme={theme}>{children}</ThemeProvider></AppRouterCacheProvider>; }
