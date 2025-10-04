import React, { useEffect, useState, useMemo } from "react";
// 👈 تم إضافة استيراد Link
import { useLocation, Link } from "react-router-dom"; 
import { motion } from "framer-motion";
import {
    Box,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Grid,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
    Slider,
    CircularProgress,
    Paper,
} from "@mui/material";

// Framer Motion Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.07,
        },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
};

const AnimatedCard = motion(Card);

const Products = () => {
    const location = useLocation();
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [filters, setFilters] = useState({
        category: "all",
        priceRange: [0, 1000],
    });

    // 1. جلب البيانات والتعامل مع حالة البحث (لا تغيير هنا)
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                let data;
                if (location.state?.results) {
                    data = location.state.results;
                } else {
                    const res = await fetch("https://fakestoreapi.com/products");
                    data = await res.json();
                }
                
                setAllProducts(data);
                const uniqueCategories = ["all", ...new Set(data.map(p => p.category))];
                setCategories(uniqueCategories);
                const maxPrice = Math.max(...data.map(p => p.price)) + 50;
                setFilters(prev => ({ ...prev, priceRange: [0, maxPrice] }));

            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [location.state]);

    // 2. منطق تطبيق الفلاتر (لا تغيير هنا)
    const filteredProducts = useMemo(() => {
        return allProducts.filter((p) => {
            const isCategoryMatch =
                filters.category === "all" || p.category === filters.category;
            const isPriceMatch =
                p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];
            return isCategoryMatch && isPriceMatch;
        });
    }, [allProducts, filters]);

    // 3. معالجات تغيير الفلاتر (لا تغيير هنا)
    const handleCategoryChange = (event) => {
        setFilters((prev) => ({ ...prev, category: event.target.value }));
    };

    const handlePriceChange = (event, newValue) => {
        setFilters((prev) => ({ ...prev, priceRange: newValue }));
    };
    
    // شاشة التحميل
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
                <CircularProgress size={60} />
            </Box>
        );
    }

    return (
        <Box sx={{ p: { xs: 2, md: 4 } }}>
            <Typography variant="h3" gutterBottom sx={{ textAlign: 'center', fontWeight: 700 }}>
                Our Latest Products
            </Typography>

            {/* قسم الفلاتر */}
            {/* ... لا تغيير هنا ... */}
            <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
                <Grid container spacing={4} alignItems="center">
                    
                    {/* فلتر التصنيف */}
                    <Grid item xs={12} sm={6} md={3}>
                        <FormControl fullWidth>
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={filters.category}
                                label="Category"
                                onChange={handleCategoryChange}
                            >
                                {categories.map((cat) => (
                                    <MenuItem key={cat} value={cat}>
                                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    {/* فلتر السعر */}
                    <Grid item xs={12} sm={6} md={9}>
                        <Typography gutterBottom>
                            Price Range: ${filters.priceRange[0].toFixed(2)} - $
                            {filters.priceRange[1].toFixed(2)}
                        </Typography>
                        <Slider
                            getAriaLabel={() => "Price range"}
                            value={filters.priceRange}
                            onChange={handlePriceChange}
                            valueLabelDisplay="auto"
                            min={0}
                            max={filters.priceRange[1]}
                        />
                    </Grid>
                </Grid>
            </Paper>
            
            {/* عرض المنتجات - مع الانيميشن */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <Grid container spacing={4}>
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((p) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                                <motion.div
                                    variants={itemVariants}
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)",
                                    }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    {/* 👈 التعديل الرئيسي: تغليف البطاقة بالرابط */}
                                    <Link 
                                        to={`/products/${p.id}`} 
                                        style={{ textDecoration: 'none', color: 'inherit' }}
                                    >
                                        <AnimatedCard
                                            sx={{
                                                height: "100%",
                                                display: "flex",
                                                flexDirection: "column",
                                                borderRadius: 3,
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                            }}
                                        >
                                            {/* الصورة */}
                                            <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
                                                <CardMedia 
                                                    component="img" 
                                                    image={p.image} 
                                                    alt={p.title} 
                                                    sx={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                                                />
                                            </Box>

                                            {/* المحتوى */}
                                            <CardContent sx={{ flexGrow: 1 }}>
                                                <Typography variant="subtitle1" fontWeight="bold" noWrap>
                                                    {p.title}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                                    {p.category.charAt(0).toUpperCase() + p.category.slice(1)}
                                                </Typography>
                                                <Typography variant="h5" color="primary.main" sx={{ mt: 1 }}>
                                                    ${p.price.toFixed(2)}
                                                </Typography>
                                            </CardContent>
                                        </AnimatedCard>
                                    </Link>
                                    {/* 👈 نهاية الرابط */}
                                </motion.div>
                            </Grid>
                        ))
                    ) : (
                        // ... حالة عدم وجود نتائج ...
                        <Grid item xs={12}>
                            <Box sx={{ textAlign: 'center', p: 5 }}>
                                <Typography variant="h5" color="text.secondary">
                                    No products found matching your filters. 😟
                                </Typography>
                            </Box>
                        </Grid>
                    )}
                </Grid>
            </motion.div>
        </Box>
    );
};

export default Products;