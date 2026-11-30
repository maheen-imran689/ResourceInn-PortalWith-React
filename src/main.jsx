import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import './index.css';
// import '@fontsource/roboto/300.css';
// import '@fontsource/roboto/400.css';
// import '@fontsource/roboto/500.css';
// import '@fontsource/roboto/700.css';
import App from './App.jsx'
// import 'antd/dist/reset.css';
const theme = createTheme({
  palette: {
    primary: { main: '#1e88e5' },   // put YOUR main colour here
    secondary: { main: '#ff9800' }, // put YOUR second colour here
  },
  typography: {
    fontFamily: 'Arial, sans-serif', // put YOUR original font here
  },
});
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
