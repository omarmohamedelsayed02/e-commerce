import React, { useContext, useEffect, useState } from "react";
import { 
    Box, 
    Typography, 
    Button, 
    CircularProgress, 
    Rating, 
    Grid, 
    Chip, 
    Alert,
    Container,
    Snackbar, // 👈 لاستخدام إشعار الإضافة للسلة
} from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";

// 👈 استيراد سياق سلة التسوق
import { CartContext } from "../context/CartContext"; 

// تأكد أن هذا المسار لملف Axios صحيح في مشروعك
import axiosClient from "../api/axiosClient"; 

// ---------------------------------------------------
// Framer Motion Variants
// ---------------------------------------------------
const detailsVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
        opacity: 1, 
        x: 0, 
        transition: { type: "spring", stiffness: 100, delay: 0.3 } 
    }
};
const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
        opacity: 1, 
        scale: 1, 
        transition: { type: "spring", stiffness: 50, duration: 1 } 
    }
};

const ProductDetails = () => {
    const { darkMode } = useContext(ThemeContext);
    const { addItem } = useContext(CartContext); // 👈 جلب دالة الإضافة للسلة
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [snackbarOpen, setSnackbarOpen] = useState(false); // 👈 حالة الإشعار
    
    // جلب البيانات من الـ API 
    useEffect(() => {
        if (!id || isNaN(Number(id))) {
            setError("هوية المنتج غير صالحة.");
            setLoading(false);
            return;
        }

        const fetchProduct = async () => {
            try {
                const res = await axiosClient.get(`/products/${id}`); 
                setProduct(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch product details:", err);
                if (err.response && err.response.status === 404) {
                     setError(`المنتج ذو الهوية ${id} غير موجود.`);
                } else {
                     setError("فشل في تحميل تفاصيل المنتج. تحقق من اتصالك أو هوية المنتج.");
                }
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    // 👈 دالة إضافة المنتج للسلة
    const handleAddToCart = () => {
        if (product) {
            addItem(product);
            setSnackbarOpen(true); // فتح إشعار التنبيه
        }
    };

    // حالات التحميل والخطأ
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <CircularProgress size={60} />
            </Box>
        );
    }

    if (error) {
        return (
            <Container sx={{ mt: 5 }}>
                <Alert severity="error" sx={{ textAlign: 'right' }}>{error}</Alert>
                 <Button 
                    variant="outlined" 
                    onClick={() => navigate(-1)} 
                    sx={{ mt: 2 }}
                    startIcon={<ArrowBackIcon />}
                >
                    العودة
                </Button>
            </Container>
        );
    }
    
    // استخراج بيانات المنتج 
    const productTitle = product.title || 'Product Name';
    const productPrice = product.price ? product.price.toFixed(2) : '0.00';
    const productRating = product.rating?.rate || 0;
    const ratingCount = product.rating?.count || 0;
    const productDescription = product.description || 'No description available.';

    return (
        <Box 
            sx={{ 
                p: { xs: 2, md: 5 }, 
                bgcolor: darkMode ? "background.default" : "grey.50", 
                minHeight: "100vh" 
            }}
        >
             <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
            >
                <Alert onClose={() => setSnackbarOpen(false)} severity="info" sx={{ width: '100%' }}>
                    تمت إضافة **{productTitle}** إلى السلة.
                </Alert>
            </Snackbar>

            <Typography variant="caption" sx={{ mb: 1, display: 'block' }}>
                ID: {id}
            </Typography>
            
            <Button 
                variant="outlined" 
                onClick={() => navigate(-1)} 
                sx={{ mb: 4 }}
                startIcon={<ArrowBackIcon />}
            >
                العودة للتسوق
            </Button>
            
            <Grid container spacing={5}>
                
                {/* 1. قسم الصورة (لا تغيير) */}
                <Grid item xs={12} md={6}>
                    <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                        style={{
                            backgroundColor: darkMode ? '#333' : '#fff',
                            borderRadius: 12,
                            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                            padding: 20,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: 500 
                        }}
                    >
                        <motion.img
                            src={product.image}
                            alt={productTitle}
                            style={{ 
                                maxHeight: "100%", 
                                maxWidth: "100%", 
                                objectFit: "contain"
                            }}
                            whileHover={{ scale: 1.05 }}
                        />
                    </motion.div>
                </Grid>

                {/* 2. قسم التفاصيل (لا تغيير ما عدا الزر) */}
                <Grid item xs={12} md={6}>
                    <motion.div
                        variants={detailsVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <Typography 
                            variant="h3" 
                            fontWeight={700} 
                            sx={{ mb: 1, color: "text.primary" }}
                        >
                            {productTitle}
                        </Typography>
                        
                        <Chip 
                            label={product.category || 'Uncategorized'} 
                            color="secondary" 
                            sx={{ mb: 3, fontWeight: 'bold' }}
                        />

                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                            <Rating value={productRating} readOnly precision={0.1}/>
                            <Typography variant="body1" sx={{ ml: 1, color: "text.secondary" }}>
                                ({productRating} / 5) - {ratingCount} Ratings
                            </Typography>
                        </Box>
                        
                        <Typography 
                            variant="body1" 
                            sx={{ mb: 3, color: "text.secondary", lineHeight: 1.8 }}
                        >
                            {productDescription}
                        </Typography>
                        
                        <Typography 
                            variant="h4" 
                            fontWeight={900} 
                            color="primary" 
                            sx={{ mb: 4 }}
                        >
                            ${productPrice}
                        </Typography>
                        
                        {/* 👈 التعديل: إضافة دالة handleAddToCart */}
                        <Button 
                            variant="contained" 
                            color="primary"
                            size="large"
                            endIcon={<AddShoppingCartIcon />}
                            component={motion.button}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95, rotate: 2 }}
                            onClick={handleAddToCart} 
                        >
                            أضف للسلة الآن
                        </Button>
                        
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ProductDetails;