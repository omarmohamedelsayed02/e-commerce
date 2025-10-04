import React, { useState, useEffect, useContext } from 'react';
import { Box, Typography, Card, CardMedia, CardContent, Button, CircularProgress } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

// تأكد أن مسار axiosClient صحيح
import axiosClient from '../api/axiosClient';

// ----------------------------------------------------------------

const ProductSlider = () => {
    const { addItem } = useContext(CartContext);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // جلب المنتجات المميزة (سنفترض أول 5 منتجات)
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // جلب قائمة المنتجات وتقييدها
                const res = await axiosClient.get('/products?limit=5'); 
                setProducts(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch products for slider:", err);
                setError("فشل في تحميل المنتجات المميزة.");
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Typography color="error" variant="h6" sx={{ p: 5, textAlign: 'center' }}>
                {error}
            </Typography>
        );
    }

    return (
        <Box 
            sx={{ 
                p: { xs: 1, md: 5 }, 
                mb: 5, 
                backgroundColor: 'rgba(0, 0, 0, 0.05)', 
                borderRadius: 2
            }}
        >
            <Typography 
                variant="h4" 
                fontWeight="bold" 
                color="primary" 
                gutterBottom
                sx={{ mb: 4, textAlign: 'center' }}
            >
                🔥 عروضنا اليومية المميزة 🔥
            </Typography>

            <Swiper
                modules={[Pagination, Navigation, Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                breakpoints={{
                    600: { slidesPerView: 2 },
                    900: { slidesPerView: 3 },
                    1200: { slidesPerView: 4 },
                }}
                pagination={{ clickable: true }}
                navigation={true}
                loop={true}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                style={{ paddingBottom: '50px' }} // مسافة للـ Pagination
            >
                {products.map((product) => (
                    <SwiperSlide key={product.id}>
                        <motion.div whileHover={{ translateY: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }} transition={{ duration: 0.3 }}>
                            <Card 
                                sx={{ height: 400, display: 'flex', flexDirection: 'column' }}
                            >
                                <CardMedia
                                    component="img"
                                    image={product.image}
                                    alt={product.title}
                                    sx={{ height: 180, objectFit: 'contain', p: 1 }}
                                />
                                <CardContent sx={{ flexGrow: 1, textAlign: 'right' }}>
                                    <Typography variant="subtitle1" component="div" noWrap fontWeight="bold">
                                        {product.title}
                                    </Typography>
                                    <Typography variant="h6" color="error.main" sx={{ my: 1 }}>
                                        ${product.price.toFixed(2)}
                                    </Typography>
                                    <Button 
                                        variant="outlined" 
                                        size="small" 
                                        component={Link} 
                                        to={`/products/${product.id}`}
                                        sx={{ ml: 1 }}
                                    >
                                        التفاصيل
                                    </Button>
                                    <Button 
                                        variant="contained" 
                                        size="small" 
                                        onClick={() => addItem(product)}
                                    >
                                        سلة
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </Box>
    );
};

export default ProductSlider;