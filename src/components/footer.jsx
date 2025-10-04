import React, { useContext } from "react";
import { Box, Typography, Link as MuiLink } from "@mui/material";
import { ThemeContext } from "../context/ThemeContext";

const Footer = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Box
      sx={{
        bgcolor: darkMode ? "#121212" : "#00796b",
        color: darkMode ? "#ccc" : "#fff",
        py: 4,
        px: 2,
        textAlign: "center",
        mt: 6,
      }}
    >
      <Typography variant="h6" sx={{ mb: 2 }}>
        Koshk E-Commerce
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        جميع الحقوق محفوظة © {new Date().getFullYear()}
      </Typography>
      <Typography variant="body2">
        تابعنا على{" "}
        <MuiLink href="#" sx={{ color: darkMode ? "#90caf9" : "#ffc107" }}>
          فيسبوك
        </MuiLink>{" "}
        |{" "}
        <MuiLink href="#" sx={{ color: darkMode ? "#90caf9" : "#ffc107" }}>
          تويتر
        </MuiLink>{" "}
        |{" "}
        <MuiLink href="#" sx={{ color: darkMode ? "#90caf9" : "#ffc107" }}>
          انستجرام
        </MuiLink>
      </Typography>
    </Box>
  );
};

export default Footer;
