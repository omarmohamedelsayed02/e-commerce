import React, { useContext } from "react";
import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const { darkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/products");
  };

  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 4,
        bgcolor: darkMode ? "#121212" : "#f0f8ff",
        backgroundImage: darkMode
          ? "linear-gradient(135deg, #1e1e1e, #2c2c2c)"
          : "linear-gradient(135deg, #e0f7fa, #fff)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: "bold",
            mb: 3,
            color: darkMode ? "#fff" : "#00796b",
          }}
        >
          أهلاً بك في Koshk
        </Typography>
        <Typography
          variant="h5"
          sx={{
            mb: 5,
            color: darkMode ? "#ccc" : "#555",
            maxWidth: 600,
            mx: "auto",
          }}
        >
          اكتشف أفضل المنتجات التقنية وطور تجربتك الشرائية مع تصميم عصري وسلس.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handleShopNow}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          تسوق الآن
        </Button>
      </motion.div>
    </Box>
  );
};

export default HeroSection;
