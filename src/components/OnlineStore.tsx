import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  ArrowRight,
  Check,
  BookOpen,
  Sparkles,
  X,
  Lock,
  FileText,
  Info,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  DollarSign,
  Star,
  MessageSquare,
  User,
  ChevronDown,
  Heart
} from "lucide-react";

interface BookProduct {
  id: string;
  title: string;
  category: "Monograph" | "Orchestral Score" | "Theory Book" | "Folio";
  price: number;
  description: string;
  coverColor: string; // Tailwinds background class representing leather/cloth bind
  pages: number;
  publisher: string;
  isbn: string;
  year: string;
  authorBio: string;
  scholarlyContext: string;
}

const bookProducts: BookProduct[] = [
  {
    id: "book-1",
    title: "Structural Linguistics of African Art Music",
    category: "Theory Book",
    price: 45.00,
    description: "Dr. Bakare's seminal academic volume, establishing a rigorous linguistic mapping for Yoruba dundun drumming translated to symphonic strings. Features extensive score excerpts and mathematical modeling of metric modulation.",
    coverColor: "from-[#2C1F16] to-[#1C130D]", // deep mahogany brown
    pages: 342,
    publisher: "Oxford University Press",
    isbn: "978-0-19-887412-4",
    year: "2021",
    authorBio: "Dr. Micheal Bakare is a leading ethnomusicologist and composer. He holds a Ph.D. in Sound Studies and is dedicated to preserving and formalizing oral musical traditions. This monograph represents a decade of field recordings and structural translations in Southwest Nigeria.",
    scholarlyContext: "Published by Oxford University Press, this volume was awarded the Global Ethnomusicology Prize for its mathematical modeling of metric modulation, serving as a core textbook in contemporary conservatory curricula."
  },
  {
    id: "book-2",
    title: "Symphony of the Savannah (Full Orchestral Score)",
    category: "Orchestral Score",
    price: 85.00,
    description: "Deluxe, large-format study and conductor's score of Op. 12. Complete with Dr. Bakare's handwritten rehearsal notes, traditional notation integrated with custom linguistic drumming glyphs, and historical program essays.",
    coverColor: "from-[#1F2421] to-[#111412]", // deep forest spruce
    pages: 188,
    publisher: "Pan-African Art Music Press",
    isbn: "978-1-56663-822-9",
    year: "2023",
    authorBio: "As a world-renowned Conductor and Composer, Dr. Bakare has led prestigious ensembles globally, including the Royal Philharmonic. His work focuses on transforming the symphonic orchestra into an instrument of Pan-African expression.",
    scholarlyContext: "The original handwritten manuscript of this symphony is housed in the Micheal Bakare Heritage Foundation archive. This deluxe edition preserves his personal rehearsal notes and performance directions for conductors."
  },
  {
    id: "book-3",
    title: "The Polyrhythmic Paradigm: Volume I",
    category: "Monograph",
    price: 32.50,
    description: "A profound pedagogical and analytical handbook exploring cross-rhythms, syncopated metric structures, and the intellectual restitution of oral percussive traditions in West Africa.",
    coverColor: "from-[#2B1B17] to-[#150B08]", // deep brick maroon
    pages: 260,
    publisher: "Cambridge University Press",
    isbn: "978-0-521-81204-7",
    year: "2018",
    authorBio: "Dr. Bakare is a Professor of Critical Musicology and founder of the African Musical Thought Project. His pedagogical approach champions the integration of oral percussive traditions into formalized musical academic frameworks.",
    scholarlyContext: "This monograph is the first volume of a foundational series exploring West African rhythmic structures, written as a response to the systemic omission of indigenous notation frameworks in global textbooks."
  },
  {
    id: "book-4",
    title: "Yoruba Talking Drum Etudes, Op. 7 (Study Folio)",
    category: "Folio",
    price: 24.00,
    description: "Performance study materials featuring exercises in dual-metric control, pitch-shifting glides, and rhythmic syncopations designed for both percussion ensembles and advanced string chambers.",
    coverColor: "from-[#1C2333] to-[#0E131F]", // deep navy indigo
    pages: 94,
    publisher: "Lagos University Press",
    isbn: "978-978-040-391-2",
    year: "2015",
    authorBio: "A versatile multi-instrumentalist and educator, Dr. Bakare designed these etudes for advanced conservatories. He conducts active workshops worldwide, training orchestrators in dual-metric control.",
    scholarlyContext: "Derived from direct physical transcriptions of oral drum languages, these etudes serve as study guidelines for contemporary rhythm sections, bridging oral tradition with classical chamber scoring."
  },
  {
    id: "book-5",
    title: "Decolonizing the Sonic Archive",
    category: "Monograph",
    price: 19.99,
    description: "A critical ethnomusicology essay exploring the systemic marginalization of indigenous African structures within Western music schools, proposing a radical curriculum shift for global conservatories.",
    coverColor: "from-[#1B2A1E] to-[#0A120C]", // deep emerald ivy
    pages: 176,
    publisher: "Routledge Publications",
    isbn: "978-0-367-54812-7",
    year: "2024",
    authorBio: "Dr. Bakare is a leading voice in decolonial music education. Through his scholarly works and symposia keynote addresses, he advocates for structural curriculum reforms in music departments worldwide.",
    scholarlyContext: "This work acts as a manifesto for critical music theorists, challenging the historical Eurocentric hegemony of music theory departments and establishing a new, inclusive paradigm for global musicology."
  }
];

interface CartItem {
  product: BookProduct;
  quantity: number;
  format: "Hardcopy" | "Softcopy";
}

interface Review {
  id: string;
  bookId: string;
  reviewerName: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
}

const defaultReviews: Review[] = [
  {
    id: "rev-1",
    bookId: "book-1",
    reviewerName: "Prof. Akin Adesokan",
    rating: 5,
    comment: "An extraordinary intersection of mathematical rigor and deep cultural understanding. Truly revolutionary for African art music and its contemporary notation.",
    date: "14 May 2025"
  },
  {
    id: "rev-2",
    bookId: "book-1",
    reviewerName: "Dr. Clara Jenkins",
    rating: 5,
    comment: "The linguistic mapping of dundun drumming is meticulously detailed. This has transformed my orchestra's approach to tempo and rhythm.",
    date: "22 Feb 2026"
  },
  {
    id: "rev-3",
    bookId: "book-2",
    reviewerName: "Maestro David Adebayo",
    rating: 5,
    comment: "Breathtaking score design. The custom linguistic glyphs are extremely clear and intuitive on paper. High quality paper stock as well.",
    date: "10 Jan 2026"
  },
  {
    id: "rev-4",
    bookId: "book-3",
    reviewerName: "Elizabeth Thorne",
    rating: 4,
    comment: "Excellent structural breakdown of cross-rhythms. A vital addition to modern pedagogical studies in ethnomusicology.",
    date: "30 Nov 2025"
  },
  {
    id: "rev-5",
    bookId: "book-4",
    reviewerName: "Kofi Mensah",
    rating: 5,
    comment: "Phenomenal etudes! Ideal for percussion ensembles looking to bridge oral tradition with formal Western notation.",
    date: "14 Oct 2025"
  },
  {
    id: "rev-6",
    bookId: "book-5",
    reviewerName: "Siddharth Mehta",
    rating: 5,
    comment: "A brilliant, urgent critique of musical academia. Mandatory reading for all conservatory students and department chairs globally.",
    date: "05 Apr 2026"
  }
];

const CURRENCY_RATES = {
  GBP: 1.0,
  USD: 1.28,
  NGN: 1950.0
};

const CURRENCY_SYMBOLS = {
  GBP: "£",
  USD: "$",
  NGN: "₦"
};

export function OnlineStore() {
  const [currency, setCurrency] = useState<"GBP" | "USD" | "NGN">("GBP");

  const formatPriceWithCurrency = (priceInGBP: number, targetCurrency: "GBP" | "USD" | "NGN") => {
    const rate = CURRENCY_RATES[targetCurrency];
    const converted = priceInGBP * rate;
    const symbol = CURRENCY_SYMBOLS[targetCurrency];
    return symbol + converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const formatPrice = (priceInGBP: number) => {
    return formatPriceWithCurrency(priceInGBP, currency);
  };

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"browsing" | "billing" | "processing" | "success">("browsing");
  const [selectedFormats, setSelectedFormats] = useState<Record<string, "Hardcopy" | "Softcopy">>({});

  // Reviews and Feedback state
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem("bakare_store_reviews");
      return saved ? JSON.parse(saved) : defaultReviews;
    } catch (e) {
      return defaultReviews;
    }
  });

  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  // Author Biography expansion state
  const [expandedBios, setExpandedBios] = useState<Record<string, boolean>>({});

  // Wishlist state
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("bakare_store_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Review Form state
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  
  // Billing forms
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Simulated Processing message
  const [processingStatus, setProcessingStatus] = useState("Securing gateway connection...");
  const [placedOrder, setPlacedOrder] = useState<{ 
    id: string; 
    total: number; 
    currency: "GBP" | "USD" | "NGN";
    formattedTotal: string;
    date: string;
    email: string;
    items: CartItem[];
  } | null>(null);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("bakare_store_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Normalize pre-existing cart items to ensure format property exists
        const normalized = parsed.map((item: any) => ({
          ...item,
          format: item.format || "Hardcopy"
        }));
        setCart(normalized);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Save cart changes
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem("bakare_store_cart", JSON.stringify(newCart));
    } catch (e) {
      console.error(e);
    }
  };

  const toggleWishlist = (bookId: string) => {
    setWishlist((prev) => {
      const updated = prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [...prev, bookId];
      try {
        localStorage.setItem("bakare_store_wishlist", JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const isInWishlist = (bookId: string) => wishlist.includes(bookId);

  const addToCart = (product: BookProduct, format: "Hardcopy" | "Softcopy" = "Hardcopy") => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id && item.format === format);
    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...cart];
      updated[existingIndex].quantity += 1;
    } else {
      updated = [...cart, { product, quantity: 1, format }];
    }
    saveCart(updated);
    setIsCartOpen(true); // Auto-open cart to show added item
  };

  const updateQuantity = (productId: string, format: "Hardcopy" | "Softcopy", delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.product.id === productId && item.format === format) {
          return { ...item, quantity: Math.max(1, item.quantity + delta) };
        }
        return item;
      });
    saveCart(updated);
  };

  const removeFromCart = (productId: string, format: "Hardcopy" | "Softcopy") => {
    const updated = cart.filter((item) => !(item.product.id === productId && item.format === format));
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookId) return;
    if (!reviewName.trim() || !reviewComment.trim()) {
      return;
    }

    const newReview: Review = {
      id: "rev-" + Math.floor(100000 + Math.random() * 900000),
      bookId: selectedBookId,
      reviewerName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    try {
      localStorage.setItem("bakare_store_reviews", JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    // Reset form
    setReviewName("");
    setReviewRating(5);
    setReviewComment("");
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
    }, 4000);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const hasSoftcopy = cart.some(item => item.format === "Softcopy");
  const hasHardcopy = cart.some(item => item.format === "Hardcopy");

  // Handle billing payment simulation
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setCheckoutStep("processing");
    
    // Animate elegant progression of simulated banking steps
    const steps = [
      { t: 0, msg: "Connecting to secure banking network..." },
      { t: 1200, msg: "Verifying credit card credentials..." },
      { t: 2400, msg: "Exchanging cryptographic secure handshake..." },
      { t: 3600, msg: `Authorizing funds of ${formatPrice(cartTotal)}...` },
      { t: 4800, msg: "Finalizing ledger updates & dispatching order..." }
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        setProcessingStatus(step.msg);
      }, step.t);
    });

    setTimeout(() => {
      // Complete transaction
      const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
      const today = new Date();
      const dateString = today.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      
      setPlacedOrder({
        id: orderId,
        total: cartTotal,
        currency: currency,
        formattedTotal: formatPrice(cartTotal),
        date: dateString,
        email: email,
        items: [...cart]
      });
      setCheckoutStep("success");
      saveCart([]); // clear cart
    }, 6200);
  };

  // Card formatting helper
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 16);
    // Add spaces every 4 digits
    const formatted = value.match(/.{1,4}/g)?.join(" ") || value;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (value.length >= 2) {
      setCardExpiry(value.slice(0, 2) + "/" + value.slice(2));
    } else {
      setCardExpiry(value);
    }
  };

  return (
    <section id="store" className="py-24 px-8 border-b border-[#262626] bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4 border-b border-[#222] pb-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C4A484] mb-3">
              Official Literature & Manuscript Catalog
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-[#E5E5E5] tracking-tight">
              Dr. Bakare's Bookstore
            </h2>
            <p className="text-xs text-[#888] font-sans mt-3 max-w-xl">
              Acquire certified hardcover prints of seminal ethnomusicological treatises, luxury folio study scores, and official performance manuscripts.
            </p>
          </div>

          {/* Action Buttons: Wishlist and Cart */}
          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            {/* Currency Selector */}
            <div className="flex items-center bg-[#111] border border-[#222] p-1 h-[46px] shrink-0">
              <span className="text-[9px] font-mono text-[#555] uppercase tracking-wider px-2.5 select-none">Currency</span>
              {(["GBP", "USD", "NGN"] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`h-full px-3.5 text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    currency === curr
                      ? "bg-[#C4A484] text-[#0A0A0A] font-bold shadow-md"
                      : "text-[#888] hover:text-white hover:bg-white/5"
                  }`}
                >
                  {curr === "GBP" ? "£" : curr === "USD" ? "$" : "₦"} {curr}
                </button>
              ))}
            </div>

            {/* Wishlist Trigger Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="flex items-center gap-3 px-5 py-3 border border-pink-500/40 text-pink-500 hover:bg-pink-500 hover:text-[#0A0A0A] transition-all font-mono text-xs uppercase tracking-wider cursor-pointer shadow-md select-none group shrink-0"
            >
              <Heart className={`w-4 h-4 transition-transform group-hover:scale-110 ${wishlist.length > 0 ? "fill-current text-pink-500" : ""}`} />
              <span>Wishlist</span>
              <span className="bg-pink-500/10 group-hover:bg-black/10 text-xs px-2 py-0.5 font-bold transition-all">
                {wishlist.length}
              </span>
            </button>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-3 px-5 py-3 border border-[#C4A484] text-[#C4A484] hover:bg-[#C4A484] hover:text-[#0A0A0A] transition-all font-mono text-xs uppercase tracking-wider cursor-pointer shadow-md select-none group shrink-0"
            >
              <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
              <span>Basket</span>
              <span className="bg-[#C4A484]/20 group-hover:bg-[#0A0A0A]/20 text-xs px-2 py-0.5 font-bold transition-all">
                {cartItemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Featured Book Section */}
        {(() => {
          const featuredBook = bookProducts[0];
          const bookFormat = selectedFormats[featuredBook.id] || "Hardcopy";
          const bookReviews = reviews.filter((r) => r.bookId === featuredBook.id);
          const avgRating = bookReviews.length > 0
            ? bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length
            : 5.0;

          return (
            <div className="mb-16 bg-[#111111] border border-[#C4A484]/30 hover:border-[#C4A484]/50 transition-all p-6 md:p-8 relative overflow-hidden group">
              {/* Background ambient glow */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#C4A484]/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 group-hover:bg-[#C4A484]/8 transition-all duration-700" />
              
              {/* Featured Badge */}
              <div className="absolute top-0 left-0 bg-gradient-to-r from-[#C4A484] to-[#A38363] text-[#0A0A0A] text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 flex items-center gap-1.5">
                <Bookmark className="w-3 h-3 fill-current" />
                Highly Recommended • Seminal Publication
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mt-6">
                {/* Left Column: Large Book Spine and Cover Representation */}
                <div className="lg:col-span-5 xl:col-span-4 flex items-center justify-center bg-[#0E0E0E] p-8 border border-[#222] relative overflow-hidden">
                  <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/45 pointer-events-none" />
                  
                  {/* Heart button for Wishlist */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(featuredBook.id)}
                    className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 border border-[#222] text-pink-500 hover:text-pink-400 transition-all cursor-pointer group/heart shadow-md"
                    title={isInWishlist(featuredBook.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                  >
                    <Heart
                      className={`w-4 h-4 transition-transform group-hover/heart:scale-110 ${
                        isInWishlist(featuredBook.id) ? "fill-current text-pink-500" : "text-gray-400"
                      }`}
                    />
                  </button>
                  
                  {/* Styled Book Icon Representation (Larger) */}
                  <div className={`w-44 h-60 bg-gradient-to-br ${featuredBook.coverColor} shadow-[15px_15px_30px_rgba(0,0,0,0.8),-3px_0_0_#C4A484] relative flex flex-col justify-between p-5 border-l-2 border-[#C4A484]/40 rounded-r-sm transition-transform group-hover:scale-[1.04] duration-500`}>
                    
                    {/* Gold Foil Accent Lines */}
                    <div className="absolute left-2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#C4A484]/50 to-transparent" />
                    <div className="absolute right-3 top-3 bottom-3 w-[1px] bg-white/5" />
                    
                    {/* Cover Header */}
                    <div className="flex justify-between items-center text-[9px] font-mono tracking-widest text-[#C4A484] uppercase opacity-90">
                      <span>Scholarly Ed.</span>
                      <Bookmark className="w-3 h-3 fill-current" />
                    </div>

                    {/* Cover Title */}
                    <div className="my-auto py-4">
                      <h4 className="font-serif text-sm md:text-base font-bold leading-snug text-[#E5E5E5] text-center tracking-wide uppercase line-clamp-4">
                        {featuredBook.title}
                      </h4>
                      <p className="text-[8px] text-center font-mono tracking-widest text-[#C4A484] mt-2.5 uppercase opacity-80">
                        {featuredBook.category}
                      </p>
                    </div>

                    {/* Cover Footer */}
                    <div className="border-t border-[#C4A484]/20 pt-2 text-center text-[7px] font-mono text-[#888] tracking-widest uppercase">
                      DR. M. BAKARE
                    </div>
                  </div>
                </div>

                {/* Right Column: Book Details & Actions */}
                <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between">
                  <div>
                    {/* Category & Metadata */}
                    <div className="flex flex-wrap items-center gap-3 mb-4 mt-2 lg:mt-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#C4A484] bg-[#C4A484]/10 px-2.5 py-1">
                        {featuredBook.category}
                      </span>
                      <span className="text-xs font-mono text-[#666]">
                        {featuredBook.pages} Pages • {featuredBook.publisher} • Est. {featuredBook.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-2xl md:text-3xl text-[#E5E5E5] leading-tight tracking-tight mb-4 group-hover:text-[#C4A484] transition-colors">
                      {featuredBook.title}
                    </h3>

                    {/* Star Rating Summary */}
                    <div className="flex items-center gap-3 mb-6 select-none border-b border-[#1A1A1A] pb-4">
                      <div className="flex items-center text-amber-500">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.round(avgRating)
                                ? "fill-current text-amber-500"
                                : "text-[#222]"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-mono text-[#E5E5E5] font-semibold">
                        {avgRating.toFixed(1)} / 5.0
                      </span>
                      <span className="text-xs text-[#555] font-mono">|</span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBookId(featuredBook.id);
                          setIsReviewsOpen(true);
                        }}
                        className="text-xs font-mono text-[#C4A484] hover:text-[#e4c4a4] transition-colors uppercase tracking-widest cursor-pointer flex items-center gap-2 hover:underline"
                      >
                        <span>{bookReviews.length} Reader {bookReviews.length === 1 ? "Review" : "Reviews"}</span>
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-[#AAAAAA] font-sans leading-relaxed mb-6 max-w-3xl">
                      {featuredBook.description}
                    </p>

                    {/* Author Biography & Context */}
                    <div className="mb-6 border-t border-[#1F1F1F] pt-5 max-w-3xl">
                      <button
                        type="button"
                        onClick={() => setExpandedBios(prev => ({ ...prev, [featuredBook.id]: !prev[featuredBook.id] }))}
                        className="flex items-center gap-2 text-[10px] font-mono text-[#C4A484] hover:text-[#e4c4a4] uppercase tracking-widest cursor-pointer select-none transition-colors"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span>Author Biography & Scholarly Context</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expandedBios[featuredBook.id] ? "rotate-180" : ""}`} />
                      </button>
                      
                      <AnimatePresence>
                        {expandedBios[featuredBook.id] && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3.5 pl-4 border-l border-[#C4A484]/30 space-y-3">
                              <p className="text-xs text-[#888] font-sans leading-relaxed italic">
                                "{featuredBook.authorBio}"
                              </p>
                              <p className="text-[11px] text-[#666] font-mono leading-relaxed uppercase tracking-wider">
                                <span className="text-[#C4A484]/70 mr-1.5 font-bold">Research Impact:</span>
                                {featuredBook.scholarlyContext}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Specifications */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 bg-[#161616] border border-[#222] p-4 max-w-2xl text-[11px] font-mono">
                      <div>
                        <span className="text-[#555] uppercase block text-[9px] tracking-wider mb-0.5">ISBN-13</span>
                        <span className="text-[#CCC]">{featuredBook.isbn}</span>
                      </div>
                      <div>
                        <span className="text-[#555] uppercase block text-[9px] tracking-wider mb-0.5">Publisher</span>
                        <span className="text-[#CCC] truncate block" title={featuredBook.publisher}>{featuredBook.publisher}</span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-[#555] uppercase block text-[9px] tracking-wider mb-0.5">Year of Publication</span>
                        <span className="text-[#CCC]">{featuredBook.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Format Selector and Purchase CTAs */}
                  <div className="border-t border-[#1e1e1e] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    {/* Format Selector segmented control */}
                    <div className="min-w-[200px] max-w-xs">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#555] block mb-2">Select Edition Format</span>
                      <div className="grid grid-cols-2 gap-1 bg-[#161616] border border-[#222] p-1">
                        <button
                          onClick={() => setSelectedFormats(prev => ({ ...prev, [featuredBook.id]: "Hardcopy" }))}
                          className={`py-2 text-[10px] font-mono uppercase tracking-widest transition-all cursor-pointer text-center ${
                            bookFormat === "Hardcopy"
                              ? "bg-[#C4A484] text-[#0A0A0A] font-bold"
                              : "text-[#888] hover:text-white"
                          }`}
                        >
                          Hardcopy
                        </button>
                        <button
                          onClick={() => setSelectedFormats(prev => ({ ...prev, [featuredBook.id]: "Softcopy" }))}
                          className={`py-2 text-[10px] font-mono uppercase tracking-widest transition-all cursor-pointer text-center ${
                            bookFormat === "Softcopy"
                              ? "bg-cyan-600 text-white font-bold"
                              : "text-[#888] hover:text-white"
                          }`}
                        >
                          Softcopy
                        </button>
                      </div>
                    </div>

                    {/* Price and Add to Cart */}
                    <div className="flex items-center gap-6 sm:self-end">
                      <div className="text-right">
                        <span className="text-[11px] font-mono text-[#555] uppercase tracking-widest block mb-0.5">Price</span>
                        <span className="text-2xl font-mono text-[#E5E5E5] font-semibold">
                          {formatPrice(featuredBook.price)}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(featuredBook, bookFormat)}
                        className="px-6 py-3.5 bg-[#C4A484] border border-[#C4A484] hover:bg-transparent hover:text-[#C4A484] text-xs font-mono text-[#0A0A0A] uppercase tracking-widest font-semibold transition-all cursor-pointer shadow-lg hover:shadow-[#C4A484]/10"
                      >
                        Purchase Featured Work
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bookProducts.map((book) => {
            const bookFormat = selectedFormats[book.id] || "Hardcopy";
            return (
              <div
                key={book.id}
                className="bg-[#111] border border-[#222] hover:border-[#333] p-6 transition-all flex flex-col justify-between group h-full relative"
              >
                {/* Product Card Top */}
                <div>
                  {/* Book Aesthetic Spine Placeholder */}
                  <div className="relative w-full h-56 bg-[#0E0E0E] mb-6 flex items-center justify-center p-4 border border-[#222] overflow-hidden">
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 pointer-events-none" />
                    
                    {/* Wishlist Heart Icon */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(book.id)}
                      className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 border border-[#222] text-pink-500 hover:text-pink-400 transition-all cursor-pointer group/heart shadow-md"
                      title={isInWishlist(book.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-transform group-hover/heart:scale-110 ${
                          isInWishlist(book.id) ? "fill-current text-pink-500" : "text-gray-400"
                        }`}
                      />
                    </button>
                    
                    {/* Styled Book Icon Representation */}
                    <div className={`w-36 h-48 bg-gradient-to-br ${book.coverColor} shadow-[10px_10px_20px_rgba(0,0,0,0.6),-2px_0_0_#C4A484] relative flex flex-col justify-between p-3.5 border-l border-[#C4A484]/40 rounded-r-xs transition-transform group-hover:scale-[1.03] duration-500`}>
                      
                      {/* Gold Foil Accent Line */}
                      <div className="absolute left-1.5 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#C4A484]/40 to-transparent" />
                      
                      {/* Cover Header */}
                      <div className="flex justify-between items-center text-[8px] font-mono tracking-widest text-[#C4A484] uppercase opacity-80">
                        <span>Scholarly Ed.</span>
                        <Bookmark className="w-2.5 h-2.5 fill-current" />
                      </div>

                      {/* Cover Title */}
                      <div className="my-auto">
                        <h4 className="font-serif text-xs font-semibold leading-snug text-[#E5E5E5] line-clamp-3 text-center tracking-wide uppercase">
                          {book.title}
                        </h4>
                        <p className="text-[7px] text-center font-mono tracking-widest text-[#C4A484] mt-1.5 uppercase opacity-70">
                          {book.category}
                        </p>
                      </div>

                      {/* Cover Footer */}
                      <div className="border-t border-[#C4A484]/20 pt-1.5 text-center text-[6px] font-mono text-[#888] tracking-widest uppercase">
                        DR. M. BAKARE
                      </div>
                    </div>
                  </div>

                  {/* Info & Category Tag */}
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5">
                      {book.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#666]">
                      Est. {book.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg text-[#E5E5E5] leading-snug tracking-tight mb-2 group-hover:text-[#C4A484] transition-colors">
                    {book.title}
                  </h3>

                  {/* Star Rating Summary */}
                  {(() => {
                    const bookReviews = reviews.filter((r) => r.bookId === book.id);
                    const avgRating = bookReviews.length > 0
                      ? bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length
                      : 5.0;
                    return (
                      <div className="flex items-center gap-2 mb-3 select-none">
                        <div className="flex items-center text-amber-500">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= Math.round(avgRating)
                                  ? "fill-current text-amber-500"
                                  : "text-[#333]"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-mono text-[#E5E5E5] font-semibold mt-0.5">
                          {avgRating.toFixed(1)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBookId(book.id);
                            setIsReviewsOpen(true);
                          }}
                          className="text-[9px] font-mono text-[#C4A484] hover:text-[#e4c4a4] transition-colors uppercase tracking-widest ml-auto cursor-pointer flex items-center gap-1.5 hover:underline"
                        >
                          <span>{bookReviews.length} {bookReviews.length === 1 ? "Review" : "Reviews"}</span>
                          <MessageSquare className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })()}

                  {/* Description */}
                  <p className="text-xs text-[#888] font-sans leading-relaxed mb-4 line-clamp-3">
                    {book.description}
                  </p>

                  {/* Author Biography & Context */}
                  <div className="mb-4 border-t border-[#1F1F1F] pt-3">
                    <button
                      type="button"
                      onClick={() => setExpandedBios(prev => ({ ...prev, [book.id]: !prev[book.id] }))}
                      className="flex items-center gap-1.5 text-[9px] font-mono text-[#C4A484] hover:text-[#e4c4a4] uppercase tracking-widest cursor-pointer select-none transition-colors"
                    >
                      <User className="w-3 h-3" />
                      <span>Author Biography & Context</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${expandedBios[book.id] ? "rotate-180" : ""}`} />
                    </button>
                    
                    <AnimatePresence>
                      {expandedBios[book.id] && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2.5 pl-3 border-l border-[#C4A484]/30 space-y-2">
                            <p className="text-[11px] text-[#888] font-sans leading-relaxed italic">
                              "{book.authorBio}"
                            </p>
                            <p className="text-[10px] text-[#666] font-mono leading-relaxed uppercase tracking-wider">
                              <span className="text-[#C4A484]/70 mr-1.5 font-bold">Research Impact:</span>
                              {book.scholarlyContext}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Format Selector segmented control */}
                  <div className="mb-6">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#555] block mb-1.5">Select Edition Format</span>
                    <div className="grid grid-cols-2 gap-1 bg-[#161616] border border-[#222] p-1">
                      <button
                        onClick={() => setSelectedFormats(prev => ({ ...prev, [book.id]: "Hardcopy" }))}
                        className={`py-1.5 text-[9px] font-mono uppercase tracking-widest transition-all cursor-pointer text-center ${
                          bookFormat === "Hardcopy"
                            ? "bg-[#C4A484] text-[#0A0A0A] font-semibold"
                            : "text-[#888] hover:text-white"
                        }`}
                      >
                        Hardcopy
                      </button>
                      <button
                        onClick={() => setSelectedFormats(prev => ({ ...prev, [book.id]: "Softcopy" }))}
                        className={`py-1.5 text-[9px] font-mono uppercase tracking-widest transition-all cursor-pointer text-center ${
                          bookFormat === "Softcopy"
                            ? "bg-cyan-600 text-white font-semibold"
                            : "text-[#888] hover:text-white"
                        }`}
                      >
                        Softcopy
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Card Bottom */}
                <div className="border-t border-[#1e1e1e] pt-4 mt-auto flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#555] uppercase tracking-widest block">Price</span>
                    <span className="text-lg font-mono text-[#E5E5E5] font-semibold">
                      {formatPrice(book.price)}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart(book, bookFormat)}
                    className="px-4 py-2 bg-[#1A1A1A] border border-[#222] hover:border-[#C4A484] text-xs font-mono text-[#C4A484] hover:bg-[#C4A484] hover:text-[#0A0A0A] uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Purchase Edition
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide-out Cart Basket & Checkout Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (checkoutStep !== "processing") {
                  setIsCartOpen(false);
                  setCheckoutStep("browsing");
                }
              }}
              className="absolute inset-0 bg-black backdrop-blur-xs"
            />

            {/* Sidebar drawer panel */}
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.35 }}
                className="w-screen max-w-md bg-[#111] border-l border-[#262626] shadow-2xl flex flex-col justify-between"
              >
                
                {/* Drawer Header */}
                <div className="p-6 border-b border-[#222] flex items-center justify-between">
                  <h3 className="font-serif text-lg text-[#E5E5E5] flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[#C4A484]" />
                    <span>Your Selection Basket</span>
                  </h3>
                  
                  {checkoutStep !== "processing" && (
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setCheckoutStep("browsing");
                      }}
                      className="p-1 text-[#666] hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Drawer Main Body */}
                <div className="flex-1 overflow-y-auto p-6">
                  
                  {/* STEP 1: BROWSING / CART SUMMARY */}
                  {checkoutStep === "browsing" && (
                    <>
                      {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-20">
                          <ShoppingCart className="w-12 h-12 text-[#222] mb-4" />
                          <h4 className="text-sm font-mono text-[#555] uppercase tracking-wider">Your Basket is Empty</h4>
                          <p className="text-xs text-[#444] mt-2 max-w-xs leading-normal">
                            Browse the Literature & Manuscript catalog to acquire Dr. Bakare's historic works.
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4">
                          <p className="text-[10px] font-mono text-[#666] uppercase tracking-widest border-b border-[#222] pb-2">
                            Summary of items ({cartItemCount})
                          </p>
                          
                          {cart.map((item) => (
                            <div key={`${item.product.id}-${item.format}`} className="bg-[#161616] border border-[#222] p-4 flex gap-4 items-start relative">
                              {/* Thumbnail cover */}
                              <div className={`w-12 h-16 shrink-0 bg-gradient-to-br ${item.product.coverColor} border border-[#222] rounded-xs shadow-md`} />
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                  <span className="text-[8px] font-mono uppercase tracking-widest text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5">
                                    {item.product.category}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newFormat = item.format === "Hardcopy" ? "Softcopy" : "Hardcopy";
                                      // Check if there is already an item of the other format
                                      const otherIndex = cart.findIndex(c => c.product.id === item.product.id && c.format === newFormat);
                                      let updated = [...cart];
                                      const currentIdx = cart.findIndex(c => c.product.id === item.product.id && c.format === item.format);
                                      if (otherIndex > -1 && otherIndex !== currentIdx) {
                                        // Merge quantities
                                        updated[otherIndex].quantity += item.quantity;
                                        updated.splice(currentIdx, 1);
                                      } else {
                                        // Just toggle format
                                        updated[currentIdx].format = newFormat;
                                      }
                                      saveCart(updated);
                                    }}
                                    className={`text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 border cursor-pointer select-none transition-colors duration-150 ${
                                      item.format === "Softcopy"
                                        ? "border-cyan-500/30 text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20"
                                        : "border-amber-600/30 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20"
                                    }`}
                                    title="Click to switch edition format"
                                  >
                                    {item.format} ⇆
                                  </button>
                                </div>
                                <h4 className="font-serif text-sm text-[#E5E5E5] leading-snug truncate">
                                  {item.product.title}
                                </h4>
                                <p className="text-xs font-mono text-[#888] mt-1">
                                  {formatPrice(item.product.price)} each
                                </p>

                                {/* Quantity controls */}
                                <div className="flex items-center gap-3 mt-3">
                                  <div className="flex items-center border border-[#222] bg-[#111]">
                                    <button
                                      onClick={() => updateQuantity(item.product.id, item.format, -1)}
                                      className="p-1 text-[#888] hover:text-[#C4A484] hover:bg-[#161616] transition-colors cursor-pointer"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="px-2.5 text-xs font-mono text-[#E5E5E5]">
                                      {item.quantity}
                                    </span>
                                    <button
                                      onClick={() => updateQuantity(item.product.id, item.format, 1)}
                                      className="p-1 text-[#888] hover:text-[#C4A484] hover:bg-[#161616] transition-colors cursor-pointer"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>

                                  <button
                                    onClick={() => removeFromCart(item.product.id, item.format)}
                                    className="text-[10px] text-red-400/70 hover:text-red-400 font-mono flex items-center gap-1 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" /> Remove
                                  </button>
                                </div>
                              </div>

                              {/* Total per item */}
                              <div className="text-right shrink-0 font-mono text-xs text-[#E5E5E5] font-semibold">
                                {formatPrice(item.product.price * item.quantity)}
                              </div>
                            </div>
                          ))}

                          {/* Quick clear button */}
                          <div className="text-right mt-2">
                            <button
                              onClick={clearCart}
                              className="text-[10px] font-mono text-[#555] hover:text-[#888] underline uppercase tracking-widest transition-colors cursor-pointer"
                            >
                              Clear Basket
                            </button>
                          </div>

                          {/* Softcopy Notice in Cart Summary */}
                          {hasSoftcopy && (
                            <div className="mt-4 p-3.5 bg-cyan-950/20 border border-cyan-500/30 text-cyan-200 text-xs font-sans rounded-xs flex items-start gap-2.5">
                              <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
                              <div>
                                <p className="font-semibold font-mono text-[10px] uppercase tracking-wider text-cyan-400 mb-0.5">Softcopy Notice</p>
                                <p className="leading-relaxed text-[11px] text-cyan-100/95">
                                  You have selected one or more <span className="text-white font-medium">Softcopy</span> formats. Please make sure to provide a functional, active email address during checkout where your instant download link(s) will be sent.
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {/* STEP 2: BILLING FORM */}
                  {checkoutStep === "billing" && (
                    <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-5">
                      <div className="border-b border-[#222] pb-3">
                        <span className="text-[10px] font-mono text-[#C4A484] uppercase tracking-widest block mb-1">Secure Checkout</span>
                        <h4 className="font-serif text-base text-[#E5E5E5]">Billing & Dispatch Credentials</h4>
                      </div>

                      {/* Delivery credentials */}
                      <div className="flex flex-col gap-3">
                        <div>
                          <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. musicologist@university.edu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                          />
                          {hasSoftcopy && (
                            <div className="mt-2 p-2.5 bg-cyan-950/20 border border-cyan-500/30 text-cyan-200 text-[11px] font-sans flex items-start gap-2 leading-relaxed">
                              <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
                              <span>
                                <strong>Active Email Required:</strong> Since you have selected <span className="text-white font-medium">Softcopy</span>, please double check that this is a fully functional email address. The download link for the digital materials will be sent here automatically after confirmation of payment.
                              </span>
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Professor Beatrice"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">
                            {hasHardcopy ? "Delivery & Billing Address" : "Billing Address (No Physical Shipping Required)"}
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. High Street, House No. 12"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] mb-2"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              required
                              placeholder="City (e.g. London)"
                              value={city}
                              onChange={(e) => setCity(e.target.value)}
                              className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                            />
                            <input
                              type="text"
                              required
                              placeholder="Post Code (e.g. SW1A 1AA)"
                              value={postalCode}
                              onChange={(e) => setPostalCode(e.target.value)}
                              className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Card Details credentials */}
                      <div className="flex flex-col gap-3 border-t border-[#222] pt-4">
                        <span className="text-[10px] font-mono text-[#666] uppercase tracking-widest block">Credit Card Authorization</span>
                        
                        <div>
                          <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">Card Number</label>
                          <input
                            type="text"
                            required
                            placeholder="4000 1234 5678 9010"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">Expiry Date</label>
                            <input
                              type="text"
                              required
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={handleExpiryChange}
                              className="text-center w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">Security Code (CVV)</label>
                            <input
                              type="password"
                              maxLength={3}
                              required
                              placeholder="•••"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                              className="text-center w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#161616] border border-[#222] p-3 text-[10px] text-[#666] font-mono flex items-start gap-2 leading-relaxed">
                        <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>This is a secure peer-to-peer sandbox node. Payment authorizations utilize standard simulated cryptographic ledgers. Your actual private information remains un-logged.</span>
                      </div>

                      {/* Hidden submit trigger */}
                      <button id="hidden-pay-btn" type="submit" className="hidden" />
                    </form>
                  )}

                  {/* STEP 3: PROCESSING STATE */}
                  {checkoutStep === "processing" && (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                      <div className="relative mb-6">
                        {/* Dynamic rotating indicator */}
                        <div className="w-16 h-16 rounded-full border-t border-r border-[#C4A484] animate-spin" />
                        <CreditCard className="w-6 h-6 text-[#C4A484] absolute inset-0 m-auto animate-pulse" />
                      </div>
                      
                      <h4 className="text-sm font-mono text-[#E5E5E5] uppercase tracking-widest">Processing Order</h4>
                      <p className="text-xs text-emerald-400 font-mono mt-3 animate-pulse">
                        {processingStatus}
                      </p>
                      <p className="text-[11px] text-[#555] font-sans mt-2 max-w-xs">
                        Authorizing connection, do not close or navigate away from this ledger window.
                      </p>
                    </div>
                  )}

                  {/* STEP 4: SUCCESS RECEIPT */}
                  {checkoutStep === "success" && placedOrder && (
                    <div className="flex flex-col gap-6 font-sans">
                      
                      {/* Success Badge */}
                      <div className="text-center py-6 bg-[#C4A484]/5 border border-[#C4A484]/20 p-4">
                        <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                        <h4 className="font-serif text-lg text-white">Transaction Succeeded</h4>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 mt-1">Receipt Authenticated</p>
                      </div>

                      {/* Receipt Sheet */}
                      <div className="bg-[#161616] border border-[#222] p-5 font-mono text-xs text-[#aaa] flex flex-col gap-4 relative">
                        {/* Decortive serrated edges */}
                        <div className="absolute top-0 inset-x-0 h-1 bg-[radial-gradient(#222_1px,transparent_0)] bg-[size:8px_8px] -translate-y-0.5" />
                        
                        <div className="border-b border-[#222] pb-3 text-center">
                          <h5 className="text-[#E5E5E5] font-serif font-bold text-sm tracking-wide">DR. M. BAKARE BOOKSTORE</h5>
                          <p className="text-[10px] text-[#555] mt-0.5">London, United Kingdom</p>
                        </div>

                        <div className="flex flex-col gap-1.5 border-b border-[#222] pb-3 text-[11px]">
                          <div className="flex justify-between">
                            <span>Order Reference:</span>
                            <span className="text-white">{placedOrder.id}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Auth Date:</span>
                            <span className="text-white">{placedOrder.date}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Card Holder:</span>
                            <span className="text-white">{fullName}</span>
                          </div>
                          {placedOrder.items.some(item => item.format === "Hardcopy") ? (
                            <div className="flex justify-between">
                              <span>Delivery to:</span>
                              <span className="text-white text-right truncate max-w-[200px]">{address}, {city}</span>
                            </div>
                          ) : (
                            <div className="flex justify-between">
                              <span>Delivery:</span>
                              <span className="text-cyan-400 font-semibold text-right">Digital Instant Download</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span>Verified Email:</span>
                            <span className="text-white text-right truncate max-w-[200px]">{placedOrder.email}</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 border-b border-[#222] pb-3 text-[11px]">
                          <span className="text-[#555] text-[10px] uppercase tracking-widest block mb-1.5">Purchased Literature</span>
                          <div className="flex flex-col gap-2.5">
                            {placedOrder.items.map((item, index) => (
                              <div key={index} className="flex justify-between text-[#888] gap-4">
                                <div className="min-w-0 flex-1">
                                  <span className="text-white truncate block">{item.product.title}</span>
                                  <span className="text-[9px] text-[#666] block">
                                    Format: <span className={item.format === "Softcopy" ? "text-cyan-400 font-semibold" : "text-amber-400 font-semibold"}>{item.format}</span> • Qty: {item.quantity}
                                  </span>
                                </div>
                                <span className="text-white shrink-0 font-semibold">{formatPriceWithCurrency(item.product.price * item.quantity, placedOrder.currency)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between text-sm font-semibold text-white pt-1">
                          <span>Total Paid:</span>
                          <span className="text-[#C4A484]">{placedOrder.formattedTotal}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4 p-4 bg-[#161616] border border-[#222]">
                        {placedOrder.items.some(item => item.format === "Softcopy") && (
                          <div className="flex items-start gap-2.5 text-xs text-[#888] leading-normal">
                            <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold font-mono text-[10px] uppercase tracking-wider text-cyan-400 mb-0.5">Digital Link Transmitted</p>
                              <p className="text-[#ccc] text-[11px]">
                                Your requested <span className="text-white font-medium">Softcopy digital editions</span> have been confirmed. An instant secured access link with credentials has been sent to your verified email address: <span className="text-white underline font-mono font-medium">{placedOrder.email}</span>.
                              </p>
                            </div>
                          </div>
                        )}

                        {placedOrder.items.some(item => item.format === "Hardcopy") && (
                          <div className="flex items-start gap-2.5 text-xs text-[#888] leading-normal">
                            <Info className="w-4 h-4 text-[#C4A484] shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold font-mono text-[10px] uppercase tracking-wider text-[#C4A484] mb-0.5">Physical Dispatched</p>
                              <p className="text-[#ccc] text-[11px]">
                                Your curated <span className="text-white font-medium">Hardcopy printed volumes</span> will be delivered to <span className="text-white">{address}, {city}</span> within <span className="text-white">5-7 working days</span>. Shipping updates and tracking links will be delivered to <span className="text-white font-mono">{placedOrder.email}</span>.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          setCheckoutStep("browsing");
                        }}
                        className="w-full text-center py-3 text-[10px] font-mono uppercase tracking-widest bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-semibold cursor-pointer transition-colors"
                      >
                        Return to Gallery
                      </button>
                    </div>
                  )}

                </div>

                {/* Drawer Footer controls */}
                {cart.length > 0 && checkoutStep !== "processing" && checkoutStep !== "success" && (
                  <div className="p-6 border-t border-[#222] bg-[#161616]">
                    
                    {/* Total Summary Row */}
                    <div className="flex justify-between items-baseline mb-4 font-mono">
                      <span className="text-xs text-[#888] uppercase tracking-widest">Total Price</span>
                      <span className="text-xl font-bold text-[#E5E5E5]">
                        {formatPrice(cartTotal)}
                      </span>
                    </div>

                    {/* Step conditional Buttons */}
                    {checkoutStep === "browsing" ? (
                      <button
                        onClick={() => setCheckoutStep("billing")}
                        className="w-full py-3 bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] text-xs font-mono uppercase tracking-widest font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-[0.98] transition-all"
                      >
                        <span>Proceed to Dispatch</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setCheckoutStep("browsing")}
                          className="flex-1 py-3 border border-[#222] text-[#888] hover:text-white hover:bg-[#1A1A1A] text-xs font-mono uppercase tracking-widest transition-all cursor-pointer text-center"
                        >
                          Go Back
                        </button>
                        <button
                          onClick={() => document.getElementById("hidden-pay-btn")?.click()}
                          className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-[#0A0A0A] text-xs font-mono uppercase tracking-widest font-semibold text-center cursor-pointer shadow-lg transition-all"
                        >
                          Complete Payment
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </motion.div>
            </div>

          </div>
        )}
      </AnimatePresence>

      {/* Slide-out Reviews & Feedback Drawer */}
      <AnimatePresence>
        {isReviewsOpen && selectedBookId && (
          (() => {
            const selectedBook = bookProducts.find((b) => b.id === selectedBookId);
            if (!selectedBook) return null;

            const bookReviews = reviews.filter((r) => r.bookId === selectedBookId);
            const avgRating = bookReviews.length > 0
              ? bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length
              : 5.0;

            // Calculate star breakdown percentages
            const starBreakdown = [5, 4, 3, 2, 1].map((stars) => {
              const count = bookReviews.filter((r) => r.rating === stars).length;
              const percentage = bookReviews.length > 0 ? (count / bookReviews.length) * 100 : 0;
              return { stars, count, percentage };
            });

            return (
              <div className="fixed inset-0 z-50 overflow-hidden">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsReviewsOpen(false)}
                  className="absolute inset-0 bg-black backdrop-blur-xs"
                />

                {/* Drawer Panel */}
                <div className="absolute inset-y-0 right-0 max-w-full flex">
                  <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "tween", duration: 0.35 }}
                    className="w-screen max-w-md bg-[#111] border-l border-[#262626] shadow-2xl flex flex-col justify-between"
                  >
                    {/* Header */}
                    <div className="p-6 border-b border-[#222] flex items-center justify-between">
                      <div className="min-w-0">
                        <p className="text-[9px] font-mono uppercase tracking-widest text-[#C4A484] mb-0.5">Literature Feedback</p>
                        <h3 className="font-serif text-base text-[#E5E5E5] truncate" title={selectedBook.title}>
                          {selectedBook.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => setIsReviewsOpen(false)}
                        className="p-1 text-[#666] hover:text-white transition-colors cursor-pointer shrink-0 ml-4"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Scrollable Body */}
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
                      {/* Rating Stats Summary Section */}
                      <div className="bg-[#161616] border border-[#222] p-5">
                        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-[#222]">
                          <div className="text-center shrink-0 pr-4 border-r border-[#222]">
                            <span className="text-3xl font-serif font-semibold text-[#E5E5E5] block">
                              {avgRating.toFixed(1)}
                            </span>
                            <span className="text-[10px] font-mono text-[#555] uppercase tracking-widest">out of 5</span>
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center text-amber-500 mb-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= Math.round(avgRating)
                                      ? "fill-current text-amber-500"
                                      : "text-[#222]"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-xs font-sans text-[#888]">
                              Based on {bookReviews.length} scholarly {bookReviews.length === 1 ? "review" : "reviews"}
                            </span>
                          </div>
                        </div>

                        {/* Star Breakdown Progress bars */}
                        <div className="flex flex-col gap-2">
                          {starBreakdown.map((row) => (
                            <div key={row.stars} className="flex items-center gap-3 text-xs font-mono">
                              <span className="text-[#666] w-3 text-right">{row.stars}</span>
                              <Star className="w-3 h-3 fill-current text-amber-500/40 shrink-0" />
                              <div className="flex-1 h-1.5 bg-[#1e1e1e] rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-amber-500/80 transition-all duration-500"
                                  style={{ width: `${row.percentage}%` }}
                                />
                              </div>
                              <span className="text-[#555] w-8 text-right text-[10px]">
                                {Math.round(row.percentage)}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Reviews List */}
                      <div className="flex flex-col gap-4">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#555] border-b border-[#222] pb-1.5">
                          Reader Reviews
                        </h4>

                        {bookReviews.length === 0 ? (
                          <div className="text-center py-6 border border-dashed border-[#222] text-xs text-[#555] font-sans">
                            Be the first to submit a rating or comment for this work.
                          </div>
                        ) : (
                          <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-1">
                            {bookReviews.map((rev) => (
                              <div key={rev.id} className="bg-[#161616] border border-[#222] p-4 flex flex-col gap-2">
                                <div className="flex justify-between items-start gap-2">
                                  <div className="min-w-0">
                                    <span className="font-serif text-sm text-[#E5E5E5] block leading-tight font-medium truncate">
                                      {rev.reviewerName}
                                    </span>
                                    <span className="text-[9px] font-mono text-[#555] block mt-0.5">
                                      {rev.date}
                                    </span>
                                  </div>
                                  <div className="flex text-amber-500 shrink-0">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star
                                        key={star}
                                        className={`w-3 h-3 ${
                                          star <= rev.rating ? "fill-current" : "text-[#222]"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <p className="text-xs text-[#888] font-sans leading-relaxed italic">
                                  "{rev.comment}"
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Add Feedback Form */}
                      <div className="border-t border-[#222] pt-6 flex flex-col gap-4">
                        <div>
                          <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#C4A484] mb-1">
                            Write a Review
                          </h4>
                          <p className="text-[11px] text-[#666] font-sans leading-normal">
                            Share your academic feedback and notation experiences with this manuscript.
                          </p>
                        </div>

                        {reviewSuccess ? (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-emerald-950/20 border border-emerald-500/30 p-4 text-emerald-300 text-xs font-sans rounded-xs flex items-start gap-2.5"
                          >
                            <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
                            <div>
                              <p className="font-semibold font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-0.5">Feedback Saved</p>
                              <p className="leading-relaxed text-[11px] text-emerald-100/90">
                                Your review has been logged and compiled successfully. The average score has been recalculated. Thank you!
                              </p>
                            </div>
                          </motion.div>
                        ) : (
                          <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
                            {/* Star Selection */}
                            <div>
                              <label className="block text-[9px] font-mono uppercase tracking-widest text-[#555] mb-1.5">
                                Your Rating
                              </label>
                              <div className="flex items-center gap-1.5">
                                {[1, 2, 3, 4, 5].map((star) => {
                                  const active = hoverRating !== null ? star <= hoverRating : star <= reviewRating;
                                  return (
                                    <button
                                      key={star}
                                      type="button"
                                      onClick={() => setReviewRating(star)}
                                      onMouseEnter={() => setHoverRating(star)}
                                      onMouseLeave={() => setHoverRating(null)}
                                      className="p-1 -m-1 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                                    >
                                      <Star
                                        className={`w-6 h-6 transition-colors ${
                                          active ? "fill-current text-amber-500" : "text-[#222]"
                                        }`}
                                      />
                                    </button>
                                  );
                                })}
                                <span className="text-xs font-mono text-[#888] ml-2">
                                  {reviewRating} Star{reviewRating !== 1 && "s"}
                                </span>
                              </div>
                            </div>

                            {/* Reviewer Name */}
                            <div>
                              <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">
                                Full Name / Academic Title
                              </label>
                              <input
                                type="text"
                                required
                                value={reviewName}
                                onChange={(e) => setReviewName(e.target.value)}
                                placeholder="e.g. Dr. Jane Smith"
                                className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                              />
                            </div>

                            {/* Reviewer Comment */}
                            <div>
                              <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">
                                Written Feedback
                              </label>
                              <textarea
                                required
                                rows={3}
                                value={reviewComment}
                                onChange={(e) => setReviewComment(e.target.value)}
                                placeholder="Write your scholarly review, performance feedback, or notation notes..."
                                className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] resize-none leading-relaxed"
                              />
                            </div>

                            {/* Submit Button */}
                            <button
                              type="submit"
                              className="w-full py-2.5 bg-[#1A1A1A] border border-[#222] hover:border-[#C4A484] text-xs font-mono text-[#C4A484] hover:bg-[#C4A484] hover:text-[#0A0A0A] uppercase tracking-wider transition-all cursor-pointer text-center font-semibold"
                            >
                              Submit Review
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })()
        )}
      </AnimatePresence>

      {/* Slide-out Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="absolute inset-0 bg-black backdrop-blur-xs"
            />

            {/* Drawer Panel */}
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.35 }}
                className="w-screen max-w-md bg-[#111] border-l border-[#262626] shadow-2xl flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-6 border-b border-[#222] flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-[9px] font-mono uppercase tracking-widest text-[#C4A484] mb-0.5">Academic Library</p>
                    <h3 className="font-serif text-base text-[#E5E5E5] font-semibold">
                      Your Wishlist
                    </h3>
                  </div>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="p-1 text-[#666] hover:text-white transition-colors cursor-pointer shrink-0 ml-4"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                  {wishlist.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16 px-4 border border-dashed border-[#222] rounded-sm my-auto">
                      <Heart className="w-10 h-10 text-[#333] mb-4" />
                      <h4 className="font-serif text-sm text-[#E5E5E5] mb-1.5">Your Wishlist is Empty</h4>
                      <p className="text-xs text-[#666] font-sans leading-relaxed max-w-xs mb-6">
                        Explore Dr. Bakare's publications and click the heart icon on any work to save it here for future study.
                      </p>
                      <button
                        onClick={() => setIsWishlistOpen(false)}
                        className="px-4 py-2 bg-[#1A1A1A] border border-[#222] hover:border-[#C4A484] text-xs font-mono text-[#C4A484] uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Browse Catalog
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-4">
                      <p className="text-[10px] font-mono text-[#555] uppercase tracking-widest border-b border-[#222] pb-1.5">
                        Saved Publications ({wishlist.length})
                      </p>

                      <div className="flex flex-col gap-4">
                        {wishlist.map((id) => {
                          const book = bookProducts.find((b) => b.id === id);
                          if (!book) return null;
                          const bookFormat = selectedFormats[book.id] || "Hardcopy";

                          return (
                            <div key={book.id} className="bg-[#161616] border border-[#222] p-4 flex gap-4 items-start relative group/item">
                              {/* Thumbnail representing book spine/cover */}
                              <div className={`w-14 h-20 shrink-0 bg-gradient-to-br ${book.coverColor} shadow-md relative flex flex-col justify-between p-1.5 border-l border-[#C4A484]/30 rounded-r-xs`}>
                                <div className="absolute left-0.5 top-0 bottom-0 w-[0.5px] bg-gradient-to-b from-transparent via-[#C4A484]/30 to-transparent" />
                                <div className="text-[5px] font-mono text-[#C4A484] uppercase tracking-widest">
                                  Ed.
                                </div>
                                <h5 className="font-serif text-[6px] font-bold text-white leading-tight text-center line-clamp-3">
                                  {book.title}
                                </h5>
                                <div className="text-[4px] font-mono text-center text-[#888]">
                                  BAKARE
                                </div>
                              </div>

                              {/* Book metadata & inline actions */}
                              <div className="flex-1 min-w-0 flex flex-col justify-between h-20">
                                <div>
                                  <h4 className="font-serif text-xs text-[#E5E5E5] leading-snug font-medium line-clamp-2 hover:text-[#C4A484] transition-colors cursor-pointer" onClick={() => {
                                    setIsWishlistOpen(false);
                                    document.getElementById(book.id)?.scrollIntoView({ behavior: 'smooth' });
                                  }}>
                                    {book.title}
                                  </h4>
                                  <p className="text-[9px] font-mono text-[#555] mt-1 uppercase tracking-wider">
                                    {book.category} • {formatPrice(book.price)}
                                  </p>
                                </div>

                                {/* Actions row */}
                                <div className="flex items-center justify-between gap-2 mt-auto">
                                  {/* Format badge/select and direct purchase */}
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => {
                                        addToCart(book, bookFormat);
                                        setIsWishlistOpen(false);
                                      }}
                                      className="text-[9px] font-mono text-[#C4A484] hover:text-[#0A0A0A] border border-[#C4A484]/30 hover:bg-[#C4A484] px-2.5 py-1 uppercase tracking-widest transition-all cursor-pointer font-semibold"
                                    >
                                      Add {bookFormat} to Basket
                                    </button>
                                  </div>

                                  {/* Delete button */}
                                  <button
                                    onClick={() => toggleWishlist(book.id)}
                                    className="p-1.5 text-pink-500/60 hover:text-pink-500 hover:bg-pink-950/20 rounded-full transition-all cursor-pointer"
                                    title="Remove from wishlist"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                {wishlist.length > 0 && (
                  <div className="p-6 border-t border-[#222] bg-[#161616] flex flex-col gap-3">
                    <button
                      onClick={() => {
                        wishlist.forEach((id) => {
                          const book = bookProducts.find((b) => b.id === id);
                          if (book) {
                            const format = selectedFormats[book.id] || "Hardcopy";
                            addToCart(book, format);
                          }
                        });
                        setIsWishlistOpen(false);
                      }}
                      className="w-full py-3 bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] text-xs font-mono uppercase tracking-widest font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-[0.98] transition-all"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add All to Basket</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setWishlist([]);
                        try {
                          localStorage.removeItem("bakare_store_wishlist");
                        } catch (e) {
                          console.error(e);
                        }
                      }}
                      className="text-[10px] text-center font-mono text-[#555] hover:text-pink-500 transition-colors uppercase tracking-widest cursor-pointer mt-1"
                    >
                      Clear Wishlist
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
