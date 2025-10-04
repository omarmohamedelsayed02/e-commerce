import React, { useContext } from "react";
import { 
    Box, 
    List, 
    ListItemButton, 
    ListItemText, 
    useTheme,
    Typography,
    Divider,
    Button,
    Snackbar,
    Alert
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import DoneIcon from '@mui/icons-material/Done';

import { motion, AnimatePresence } from "framer-motion"; 
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext"; 

// Framer Motion Variants
const sidebarVariants = {
    closed: { x: "-100%", transition: { type: "tween", duration: 0.5 } },
    open: { x: 0, transition: { type: "tween", duration: 0.5 } }
};

const Sidebar = () => {
    const { darkMode } = useContext(ThemeContext);
    // 👈 جلب الحالات والدوال من Context
    const { 
        cart, 
        total, 
        isCheckoutComplete, 
        clearCart, 
        removeItem, 
        resetCheckout,
        isSidebarOpen, // حالة الفتح
        sidebarMode, // وضع العرض ('menu' أو 'cart')
        toggleSidebar // دالة الإغلاق
    } = useContext(CartContext); 
    
    const theme = useTheme();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    // دالة إتمام الشراء
    const handleCheckout = () => {
        if (cart.length === 0) return;
        
        // محاكاة عملية الدفع
        setTimeout(() => {
            clearCart(); // تفريغ السلة وتعيين isCheckoutComplete = true
        }, 500);
        
        // إغلاق الشريط الجانبي تلقائياً
        toggleSidebar(); 
    };

    const sidebarLinks = [
        { name: "الرئيسية", path: "/" },
        { name: "المنتجات", path: "/products" },
        { name: "عروض مميزة", path: "/offers" },
        { name: "تواصل معنا", path: "/contact" },
        { name: "الإعدادات", path: "/settings" },
    ];

    return (
        <>
            {/* رسالة "تم الشراء بنجاح" */}
            <Snackbar
                open={isCheckoutComplete}
                autoHideDuration={4000}
                onClose={resetCheckout}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert 
                    onClose={resetCheckout} 
                    severity="success" 
                    sx={{ width: '100%' }}
                    icon={<DoneIcon fontSize="inherit" />}
                >
                    تم الشراء بنجاح! شكراً لثقتك بنا. 🎉
                </Alert>
            </Snackbar>

            {/* AnimatePresence لمعالجة انيميشن الخروج */}
            <AnimatePresence>
                {/* 👈 نستخدم isSidebarOpen من الـ Context */}
                {isSidebarOpen && (
                    <>
                        {/* خلفية التعتيم (Backdrop) */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            // 👈 عند الضغط على الخلفية، نغلق الشريط
                            onClick={() => toggleSidebar()} 
                            style={{
                                position: "fixed",
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                zIndex: 1400,
                            }}
                        />

                        {/* هيكل الشريط الجانبي المتحرك */}
                        <motion.div
                            initial="closed"
                            animate="open"
                            exit="closed" 
                            variants={sidebarVariants}
                            style={{
                                position: "fixed",
                                top: 0,
                                left: 0,
                                width: 350, 
                                height: "100vh",
                                backgroundColor: darkMode ? theme.palette.background.paper : '#f0f8ff',
                                zIndex: 1500,
                                boxShadow: "4px 0px 15px rgba(0,0,0,0.4)",
                                paddingTop: 80, // 👈 تترك مساحة لشريط التنقل
                                paddingBottom: 20,
                                overflowY: 'auto'
                            }}
                        >
                            {/* 👈 نستخدم sidebarMode لتحديد المحتوى */}
                            {sidebarMode === 'menu' ? (
                                <List sx={{ p: 2 }}>
                                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', px: 2 }}>القائمة الرئيسية</Typography>
                                    {/* عرض الروابط */}
                                    {sidebarLinks.map((link) => (
                                        <motion.div
                                            key={link.name}
                                            // ... (variants و styles) ...
                                        >
                                            <ListItemButton
                                                component={Link}
                                                to={link.path}
                                                // 👈 عند الضغط على أي رابط، نغلق الشريط
                                                onClick={() => toggleSidebar()} 
                                                sx={{ borderRadius: 2, my: 1 }}
                                            >
                                                <ListItemText 
                                                    primary={link.name} 
                                                    primaryTypographyProps={{ fontWeight: 'bold' }}
                                                />
                                            </ListItemButton>
                                        </motion.div>
                                    ))}
                                </List>
                            ) : (
                                // محتوى سلة التسوق (sidebarMode === 'cart')
                                <Box sx={{ p: 3 }}>
                                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }} color="primary">
                                        سلة التسوق ({cartCount})
                                    </Typography>
                                    <Divider sx={{ mb: 2 }} />

                                    {cart.length === 0 ? (
                                        <Typography variant="body1" color="text.secondary">
                                            سلتك فارغة حالياً.
                                        </Typography>
                                    ) : (
                                        <>
                                            {/* قائمة المنتجات في السلة */}
                                            {cart.map((item) => (
                                                <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', mb: 2, borderBottom: '1px solid #eee', pb: 1 }}>
                                                    <img src={item.image} alt={item.title} style={{ width: 50, height: 50, objectFit: 'contain', marginRight: 10 }} />
                                                    <Box sx={{ flexGrow: 1 }}>
                                                        <Typography variant="subtitle2" noWrap>{item.title}</Typography>
                                                        <Typography variant="body2" color="text.secondary">
                                                            ${item.price.toFixed(2)} x {item.quantity}
                                                        </Typography>
                                                    </Box>
                                                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                                        <Button variant="text" size="small" color="error" onClick={() => removeItem(item.id)} startIcon={<DeleteIcon fontSize="small" />}>
                                                            إزالة
                                                        </Button>
                                                    </motion.div>
                                                </Box>
                                            ))}

                                            <Divider sx={{ mt: 3, mb: 2 }} />

                                            {/* الإجمالي وزر إتمام الشراء */}
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                                <Typography variant="h6" fontWeight="bold">الإجمالي:</Typography>
                                                <Typography variant="h6" fontWeight="bold" color="primary">
                                                    ${total.toFixed(2)}
                                                </Typography>
                                            </Box>
                                            
                                            <Button 
                                                variant="contained" 
                                                color="success" 
                                                fullWidth 
                                                size="large"
                                                onClick={handleCheckout} 
                                                disabled={cart.length === 0}
                                            >
                                                إتمام الشراء والدفع
                                            </Button>
                                        </>
                                    )}
                                </Box>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Sidebar;