import { createTheme } from '@mui/material/styles';
export default createTheme({
  palette: { primary: { main: '#1a1a1a' }, secondary: { main: '#5b3df5' } },
  typography: { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none', fontWeight: 600, borderRadius: 6 } },
    },
    MuiTextField: { defaultProps: { size: 'small', fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 6, background: '#fff' } } },
  },
});