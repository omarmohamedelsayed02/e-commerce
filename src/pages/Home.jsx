import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
    Box, 
    Typography, 
    Button, 
    Container, 
    Grid, 
    Card, 
    CardContent, 
    CardMedia, 
    CircularProgress,
    Alert,
    useTheme
} from "@mui/material";
import { styled } from "@mui/material/styles";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StarIcon from "@mui/icons-material/Star";
import FlashOnIcon from "@mui/icons-material/FlashOn";

// ---------------------------------------------------
// 1. البيانات والثوابت
// ---------------------------------------------------
const carouselItems = [
  { id: 1, title: "Explore New Arrivals", description: "The freshest designs are here.", videoUrl: "https://images.pexels.com/photos/5872364/pexels-photo-5872364.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  { id: 2, title: "Unbeatable Deals", description: "Limited time offers you can't miss.", videoUrl: "https://images.pexels.com/photos/8939267/pexels-photo-8939267.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  { id: 3, title: "Quality & Comfort", description: "Shop the best quality wear now.", videoUrl: "https://images.pexels.com/photos/6721907/pexels-photo-6721907.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
];

// ---------------------------------------------------
// 2. Framer Motion Variants
// ---------------------------------------------------
const sectionInView = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// انيميشن بطاقات العروض (3D Rotate Effect)
const offerCardVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } },
    hover: { 
        y: -10, 
        rotateY: 5, // دوران 3D خفيف
        boxShadow: "0px 15px 45px rgba(255, 69, 0, 0.6)", 
        transition: { type: 'spring', stiffness: 300 }
    } 
}

// ---------------------------------------------------
// 3. Styled Component - Video/Image Container
// ---------------------------------------------------
const VideoOverlay = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    color: 'white',
    padding: theme.spacing(4),
}));


const Home = () => {
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const theme = useTheme(); 

  // جلب المنتجات من الـ API 
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products. Please try again later.");
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  
  // الكاروسيل التلقائي
  useEffect(() => {
    const interval = setInterval(() => {
      setPage((prevPage) => (prevPage + 1) % carouselItems.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, []);


  const currentItem = carouselItems[page];
  
  // تقسيم المنتجات - الآن نحتاج فقط لأول 6 للعروض
  const offers = products.slice(0, 6); 
  // تم إلغاء: const bestsellers = products.slice(6, 12); 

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
            <Alert severity="error">{error}</Alert>
        </Container>
    );
  }

  return (
    <Box>
      {/* ------------------------------------------- */}
      {/* #1: الهيدر الدوار (Carousel) */}
      {/* ------------------------------------------- */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <Box sx={{ position: 'relative', height: { xs: 350, sm: 450, md: 600 }, overflow: 'hidden' }}>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={currentItem.id}
              initial={{ x: 1000, opacity: 0 }}
              animate={{ zIndex: 1, x: 0, opacity: 1 }}
              exit={{ zIndex: 0, x: -1000, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{ 
                  position: 'absolute', 
                  width: '100%', 
                  height: '100%',
                  backgroundImage: `url(${currentItem.videoUrl})`, 
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
              }}
            >
              <VideoOverlay>
                  <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 900, mb: 2, color: 'white' }}>
                    Welcome to Koshk Store
                  </Typography>
                  <Typography variant="h5" sx={{ mb: 3, color: 'white' }}>
                    {currentItem.title} - {currentItem.description}
                  </Typography>
                  <Button variant="contained" color="secondary" size="large">Shop Now</Button>
              </VideoOverlay>
            </motion.div>
          </AnimatePresence>
        </Box>
      </motion.div>


      <Container maxWidth="lg" sx={{ mt: 8 }}>
        
        {/* ------------------------------------------- */}
        {/* #2: سكشن العروض المميزة (Offers Section) - 3D Carousel الأفقي */}
        {/* ------------------------------------------- */}
        <motion.div 
            variants={sectionInView}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
          {/* الحاوية الرئيسية للعروض - يجب أن تحمل Perspective */}
          <Box sx={{ 
              py: 6, 
              textAlign: 'center', 
              bgcolor: theme.palette.error.dark, 
              borderRadius: 3, 
              mb: 8,
              boxShadow: '0 10px 30px rgba(255, 0, 0, 0.5)',
              perspective: 1000 
          }}>
            <Typography variant="h4" component="h2" gutterBottom fontWeight={700} color="white" sx={{ mb: 4 }}>
              <FlashOnIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Limited Time Offers
            </Typography>
            
            <Box 
                sx={{ 
                    display: 'flex', 
                    overflowX: 'auto', 
                    py: 2, 
                    px: 3,
                    gap: 4, 
                    justifyContent: 'flex-start',
                    '&::-webkit-scrollbar': { display: 'none' } 
                }}
            >
              {offers.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={offerCardVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                  transition={{ delay: index * 0.1 }}
                  style={{ 
                      flexShrink: 0, 
                      width: '300px', 
                      transformStyle: 'preserve-3d', 
                      cursor: 'pointer'
                  }} 
                >
                  <Card sx={{ 
                      height: '100%', 
                      borderRadius: 4, 
                      transition: 'transform 0.3s, box-shadow 0.3s'
                  }}>
                    
                    <Box sx={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 1, bgcolor: 'white' }}>
                        <CardMedia component="img" image={item.image} alt={item.title} sx={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}/>
                    </Box>

                    <CardContent sx={{ flexGrow: 1, bgcolor: theme.palette.error.main, color: 'white' }}>
                      <Typography variant="subtitle1" fontWeight="bold" noWrap>{item.title}</Typography>
                      <Typography variant="body2" sx={{ textDecoration: 'line-through', opacity: 0.8, mt: 0.5 }}>
                        Was: ${(item.price * 1.3).toFixed(2)}
                      </Typography>
                      <Typography variant="h4" fontWeight={900} sx={{ mt: 1 }}>
                        ${item.price.toFixed(2)}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </Box>
        </motion.div>
        
        {/* ------------------------------------------- */}
        {/* #3: سكشن "من نحن" (About Us) */}
        {/* ------------------------------------------- */}
        <motion.div 
            variants={sectionInView}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
        >
          <Box sx={{ textAlign: 'center', py: 6, bgcolor: 'background.paper', borderRadius: 3, boxShadow: 6, mb: 8 }}>
            <Typography variant="h4" component="h2" gutterBottom fontWeight={700} color="primary">
              Discover Koshk
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', px: 2 }}>
              We are dedicated to providing the highest quality products with an unparalleled shopping experience. Our mission is to connect you with the best trends and essentials globally.
            </Typography>
          </Box>
        </motion.div>

        {/* ------------------------------------------- */}
        {/* تم إلغاء سكشن "الأكثر مبيعًا" (#4) بالكامل بناءً على طلبك. */}
        {/* ------------------------------------------- */}

      </Container>
    </Box>
  );
};

export default Home;