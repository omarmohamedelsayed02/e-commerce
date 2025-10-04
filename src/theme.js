import { createTheme } from "@mui/material/styles";

export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#4caf50" },
          background: { default: "#f5f5f5", paper: "#fff" },
          text: { primary: "#333" },
        }
      : {
          primary: { main: "#90caf9" },
          background: { default: "#121212", paper: "#1d1d1d" },
          text: { primary: "#f5f5f5" },
        }),
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
  },
});

export const getMuiTheme = (mode) => createTheme(getDesignTokens(mode));
