import React, { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext"; // 👈 استيراد سياق السلة
import { motion } from "framer-motion";
import { AppBar, Toolbar, IconButton, InputBase, Box, Typography, Badge } from "@mui/material"; // 👈 استيراد Badge
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import MenuIcon from "@mui/icons-material/Menu"; // 👈 أيقونة القائمة
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart"; // 👈 أيقونة السلة


// Styled Components (لا تغيير)
const Search = styled("div")(({ theme }) => ({
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    "&:focus-within": {
        boxShadow: `0 0 0 2px ${theme.palette.primary.main}`,
    },
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
        marginLeft: theme.spacing(1),
        width: "auto",
    },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create("width"),
        width: "100%",
        [theme.breakpoints.up("md")]: {
            width: "20ch",
            "&:focus": { // انيميشن توسع عند التركيز
                width: "30ch",
            },
        },
    },
}));

// Framer Motion Variants (لا تغيير)
const linkVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    hover: { scale: 1.05, transition: { type: "spring", stiffness: 300 } }
};

const iconButtonVariants = {
    hover: { scale: 1.2, rotate: 10, transition: { type: "spring", stiffness: 300 } },
    tap: { scale: 0.9 }
};

const Navbar = () => {
    const { darkMode, toggleDarkMode } = useContext(ThemeContext);
    // 👈 جلب حالة ودالة التحكم في الشريط الجانبي والسلة
    const { cart, toggleSidebar } = useContext(CartContext); 
    
    const [searchTerm, setSearchTerm] = useState("");
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    
    // حساب عدد العناصر في السلة
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0); 

    // fetch المنتجات مرة واحدة
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch((err) => console.error(err));
    }, []);

    // لما المستخدم يعمل submit على البحث
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim() === "") return;

        // فلترة المنتجات
        const results = products.filter((p) =>
            p.title.toLowerCase().includes(searchTerm.toLowerCase())
        );

        // نروح لصفحة المنتجات ونبعت النتايج بالـ state
        navigate("/products", { state: { results, query: searchTerm } });
        setSearchTerm("");
    };

    return (
        <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            {/* 👈 position="sticky" تجعله ثابتًا عند التمرير */}
            <AppBar position="sticky" color="primary" elevation={3}>
                <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                    
                    {/* Logo with Animation */}
                    <motion.div whileHover={{ scale: 1.1, rotate: -2 }} style={{ display: 'flex', alignItems: 'center' }}>
                        <Typography
                            variant="h5" 
                            component={Link}
                            to="/"
                            style={{ textDecoration: "none", color: "inherit", fontWeight: "900" }}
                        >
                            Koshk 🛒
                        </Typography>
                    </motion.div>

                    {/* Links with Framer Motion */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
                        
                        {/* Home Link */}
                        <motion.div
                            variants={linkVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            style={{ cursor: 'pointer' }}
                        >
                            <Typography component={Link} to="/" style={{ color: "inherit", textDecoration: "none", padding: '5px 10px' }}>
                                Home
                            </Typography>
                        </motion.div>

                        {/* Products Link */}
                        <motion.div
                            variants={linkVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            transition={{ delay: 0.1 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <Typography
                                component={Link}
                                to="/products"
                                style={{ color: "inherit", textDecoration: "none", padding: '5px 10px' }}
                            >
                                Products
                            </Typography>
                        </motion.div>
                    </Box>

                    {/* Search */}
                    <Box component="form" onSubmit={handleSearch} sx={{ display: "flex", alignItems: "center" }}>
                        <motion.div
                            initial={{ width: '25ch' }}
                            whileFocus={{ width: '30ch' }}
                            transition={{ duration: 0.3 }}
                        >
                            <Search>
                                <SearchIconWrapper>
                                    <SearchIcon />
                                </SearchIconWrapper>
                                <StyledInputBase
                                    placeholder="Search…"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    inputProps={{ 'aria-label': 'search' }}
                                />
                            </Search>
                        </motion.div>
                    </Box>

                    {/* Icons: Dark/Light Mode, Cart, Menu */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0, sm: 1 } }}>
                        
                        {/* Dark/Light Mode Toggle */}
                        <motion.div variants={iconButtonVariants} whileHover="hover" whileTap="tap">
                            <IconButton color="inherit" onClick={toggleDarkMode}>
                                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
                            </IconButton>
                        </motion.div>
                        
                        {/* 👈 زر سلة التسوق */}
                        <motion.div variants={iconButtonVariants} whileHover="hover" whileTap="tap">
                            <IconButton 
                                color="inherit" 
                                onClick={() => toggleSidebar('cart')}
                            >
                                <Badge badgeContent={cartCount} color="error">
                                    <ShoppingCartIcon />
                                </Badge>
                            </IconButton>
                        </motion.div>

                        {/* 👈 زر القائمة (يظهر فقط على الشاشات الصغيرة) */}
                        <motion.div variants={iconButtonVariants} whileHover="hover" whileTap="tap" sx={{ display: { xs: 'block', md: 'none' } }}>
                            <IconButton 
                                color="inherit" 
                                onClick={() => toggleSidebar('menu')}
                            >
                                <MenuIcon />
                            </IconButton>
                        </motion.div>
                    
                    </Box>

                </Toolbar>
            </AppBar>
        </motion.div>
    );
};

export default Navbar;