'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, BedDouble, BookOpen, Check, ChevronLeft, ChevronRight, Clock3, Facebook, Globe, Heart, Instagram, Lamp, Layers3, Mail, MapPin, Menu, MessageCircle, Moon, MoveRight, Phone, Play, Plus, Search, Send, ShieldCheck, ShoppingBag, Sofa, Sparkles, Star, Sun, Truck, X } from 'lucide-react';

const photo = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const formatNpr = (amount: number) => `NPR ${amount.toLocaleString('en-IN')}`;
const playOfferSound = () => {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const start = () => {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      master.connect(ctx.destination);
      [880, 1320].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);
        gain.gain.setValueAtTime(0.0001, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.7, now + i * 0.12 + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.28);
        osc.connect(gain).connect(master);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.3);
      });
      window.setTimeout(() => { void ctx.close(); }, 900);
    };
    if (ctx.state === 'suspended') { void ctx.resume().then(start).catch(() => { void ctx.close(); }); } else { start(); }
  } catch {}
};
const products = [
  { name: 'The Sunday Sofa', category: 'Living', price: 88900, old: 118500, rating: '4.9', reviews: 128, image: 'photo-1555041469-a586c61ea9bc', badge: 'Bestseller' },
  { name: 'Oak & Gather Table', category: 'Dining', price: 62200, old: 88900, rating: '4.8', reviews: 96, image: 'photo-1449247709967-d4461a6a6103', badge: '−30%' },
  { name: 'Sunday Linen Bed', category: 'Bedroom', price: 103700, old: 133400, rating: '4.9', reviews: 84, image: 'photo-1505693416388-ac5ce068fe85', badge: '−20%' },
  { name: 'Arc Floor Light', category: 'Decor', price: 13200, old: 17700, rating: '4.8', reviews: 42, image: 'photo-1507473885765-e6ed057f782c', badge: '−25%' },
  { name: 'The Open Shelf', category: 'Storage', price: 48800, old: 59200, rating: '4.8', reviews: 75, image: 'photo-1594620302200-9a762244a156', badge: '' },
  { name: 'Cloud Nine Bed', category: 'Bedroom', price: 118500, old: 148200, rating: '4.9', reviews: 142, image: 'photo-1505693416388-ac5ce068fe85', badge: 'New' },
  { name: 'Little Green Friend', category: 'Decor', price: 11700, old: 14700, rating: '4.8', reviews: 102, image: 'photo-1485955900006-10f4d324d411', badge: '' },
];
const categories = [
  { name: 'Living', sub: 'Make room to unwind', image: 'photo-1555041469-a586c61ea9bc', icon: Sofa },
  { name: 'Dining', sub: 'Gather a little closer', image: 'photo-1449247709967-d4461a6a6103', icon: Layers3 },
  { name: 'Bedroom', sub: 'Your softer landing', image: 'photo-1505693416388-ac5ce068fe85', icon: BedDouble },
  { name: 'Storage', sub: 'A place for everything', image: 'photo-1594620302200-9a762244a156', icon: BookOpen },
  { name: 'Lighting', sub: 'Set the right mood', image: 'photo-1507473885765-e6ed057f782c', icon: Lamp },
  { name: 'Decor', sub: 'The finishing touches', image: 'photo-1485955900006-10f4d324d411', icon: Sparkles },
];
const benefits = [
  { icon: Truck, title: 'Free delivery', body: 'On orders over NPR 15,000' },
  { icon: BadgeCheck, title: 'Easy returns', body: 'Love it or send it back' },
  { icon: ShieldCheck, title: 'Safe & secure', body: 'Checkout with confidence' },
  { icon: MessageCircle, title: 'Here to help', body: 'Real people, always' },
];
const articles = [
  { tag: 'THE LITTLE DETAILS', title: 'A living room that feels like you', image: 'photo-1600210492486-724fe5c67fb0', date: 'March 18, 2025', body: ['A room feels like home when it reflects the people who live in it. Start with the pieces you use every day, then layer in details that carry a story: a favorite book, a well-loved throw, or something brought back from a trip.', 'Give each seat a small table or a nearby surface, and keep the paths through the room open. A mix of soft textures and warm light makes the space feel settled without making it feel overdone.'], tips: ['Choose one anchor piece and build around it.', 'Mix two or three textures for warmth.', 'Leave a little breathing room between furniture.'] },
  { tag: 'SLOWER MORNINGS', title: 'Make your bedroom a softer place', image: 'photo-1616486338812-3dadae4b4ace', date: 'March 12, 2025', body: ['A restful bedroom is less about having more and more about making the essentials feel right. Keep the bed comfortable, the lighting gentle, and the surfaces around it calm enough to let your mind slow down.', 'Natural fabrics, a warm bedside lamp, and a place to put away the day’s clutter can change how a room feels. Make small adjustments first and keep the things that help you rest.'], tips: ['Use warm bulbs by the bed.', 'Keep everyday essentials within easy reach.', 'Choose breathable bedding in a calm palette.'] },
  { tag: 'A GOOD GATHERING', title: 'A table made for one more guest', image: 'photo-1600607687939-ce8a6c25118c', date: 'March 04, 2025', body: ['The best dining spaces make it easy to stay at the table a little longer. Begin with a table that fits the room and leaves enough space to pull chairs out comfortably. Flexible seating helps when friends or family drop by.', 'Keep the everyday setup simple, then add a few personal touches when people come over. A low vase, soft candlelight, and serving pieces you can reach without fuss make hosting feel natural.'], tips: ['Leave about an arm’s length around the table for chairs.', 'Add a bench or spare chair for flexible seating.', 'Keep the centerpiece low so conversation can flow.'] },
];
const reviews = [
  { quote: 'Every piece feels considered. Our living room finally feels like the place we always wanted to come back to.', quoteNp: 'हरेक सामग्री सोचेर बनाइएको जस्तो लाग्छ। हाम्रो बैठक कोठा फर्केर आउन मन लाग्ने ठाउँ बनेको छ।', name: 'Maya Sharma', nameNp: 'माया शर्मा', location: 'Kathmandu, Nepal', locationNp: 'काठमाडौं, नेपाल' },
  { quote: 'The dining table is even more beautiful in person. It has become the heart of every family gathering.', quoteNp: 'भोजन गर्ने टेबल फोटोभन्दा पनि सुन्दर छ। हरेक पारिवारिक जमघटको केन्द्र यही बनेको छ।', name: 'Aarav Thapa', nameNp: 'आरव थापा', location: 'Pokhara, Nepal', locationNp: 'पोखरा, नेपाल' },
  { quote: 'Wonderful quality, kind service, and delivery right on time. The whole experience felt easy.', quoteNp: 'उत्कृष्ट गुणस्तर, आत्मीय सेवा र समयमै डेलिभरी। सबै प्रक्रिया निकै सजिलो भयो।', name: 'Nisha Gurung', nameNp: 'निशा गुरुङ', location: 'Butwal, Nepal', locationNp: 'बुटवल, नेपाल' },
  { quote: 'Our new lounge chair is the coziest corner in the house. I love the thoughtful details.', quoteNp: 'हाम्रो नयाँ आराम कुर्सी घरको सबैभन्दा आरामदायी कुना बनेको छ। साना विवरणहरू मन परे।', name: 'Suman Karki', nameNp: 'सुमन कार्की', location: 'Lalitpur, Nepal', locationNp: 'ललितपुर, नेपाल' },
  { quote: 'Beautiful design, sturdy materials, and a team that really listened. We will be back for more.', quoteNp: 'सुन्दर डिजाइन, बलियो सामग्री र कुरा ध्यान दिएर सुन्ने टोली। हामी फेरि आउनेछौँ।', name: 'Ritika Joshi', nameNp: 'रितिका जोशी', location: 'Chitwan, Nepal', locationNp: 'चितवन, नेपाल' },
];

const copy = {
  en: { nav: ['Home', 'Shop', 'Collections', 'Our story', 'Journal'], search: 'Find your kind of home…', eyebrow: 'A little more room to be you', hero1: 'Come home', hero2: 'to the good', hero3: 'kind of living.', intro: 'Furniture made for slow Sundays, full houses, and everything in between.', shop: 'Find your favorite', story: 'Get to know us', overline: 'THE SAJILO WAY', categories: 'Rooms with a little more feeling', categorySub: 'Pieces for every corner of your everyday.', view: 'See everything', featured: 'Good things, well made', featuredSub: 'Thoughtful pieces for the place you call yours.', all: 'Everything', living: 'Living', bedroom: 'Bedroom', dining: 'Dining', decor: 'Decor', storage: 'Storage', lighting: 'Lighting', offerTag: 'A LITTLE SOMETHING FOR YOUR HOME', offerHeadline: 'Make room for', offerHighlight: 'better days.', offerText: 'Take 20% off a few of our most-loved pieces. A good place to start.', offerButton: 'Shop the edit', choose: 'Why it feels like home', chooseSub: 'Good furniture is just the beginning.', qualities: ['Made to last', 'Thoughtful design', 'Fair by nature', 'Here for you'], qualityText: ['Solid materials, honest craft.', 'Useful things with a little soul.', 'Well made should be for everyone.', 'Kind humans, whenever you need us.'], promoTitle: 'A home with room to dream.', promoText: 'Pieces that make the everyday feel a little more beautiful.', explore: 'Explore the collection', deals: 'A few good finds', ends: 'A little while longer', testimonialTitle: 'A note from home', testimonialSub: 'Kind words from people who made room for us.', quote: 'Every piece feels considered. Our living room finally feels like the place we always wanted to come back to.', reviewer: 'Maya Sharma', location: 'Kathmandu, Nepal', journal: 'Ideas for a home that feels like you', journalSub: 'Notes on making space for the everyday.', subscribeTitle: 'Good things, occasionally.', subscribeText: 'A little inspiration and a first look at what’s new.', email: 'Your email address', subscribe: 'Count me in', links: 'A little help', care: 'We are here', contact: 'Come say hello', footerText: 'Furniture for the life you live. Made with a little more care.', rights: '© 2025 Sajilo Construction. Made with care in Nepal.', locationText: 'Horizon Chowk, Butwal, Nepal', phone: '9815442325', searchBtn: 'Search', cart: 'Bag', lang: 'नेपाली' },
  np: { nav: ['गृहपृष्ठ', 'पसल', 'सङ्ग्रह', 'हाम्रो कथा', 'जर्नल'], search: 'आफ्नो घर खोज्नुहोस्…', eyebrow: 'आफू जस्तै हुन अझै ठाउँ', hero1: 'घर आउनुहोस्', hero2: 'राम्रो जीवनको', hero3: 'न्यानो संसारमा।', intro: 'आरामिला आइतबार, भरिभराउ घर र बीचका हरेक पलका लागि फर्निचर।', shop: 'आफ्नो मनपर्ने हेर्नुहोस्', story: 'हामीलाई चिन्नुहोस्', overline: 'सजिलोको तरिका', categories: 'मन छुने कोठाहरू', categorySub: 'तपाईंको हरेक दिनका हरेक कुनाका लागि।', view: 'सबै हेर्नुहोस्', featured: 'राम्रोसँग बनेका राम्रा वस्तु', featuredSub: 'तपाईंको आफ्नै घरका लागि सोचेर बनाइएका सामग्री।', all: 'सबै', living: 'बैठक कोठा', bedroom: 'सुत्ने कोठा', dining: 'भोजन कक्ष', decor: 'सजावट', storage: 'भण्डारण', lighting: 'बत्ती', offerTag: 'तपाईंको घरका लागि सानो उपहार', offerHeadline: 'अझ राम्रो दिनका लागि', offerHighlight: 'ठाउँ बनाउनुहोस्।', offerText: 'हाम्रा मनपर्ने केही सामग्रीमा २०% छुट।', offerButton: 'सङ्ग्रह हेर्नुहोस्', choose: 'घर जस्तै लाग्ने कारण', chooseSub: 'राम्रो फर्निचर त सुरुवात मात्र हो।', qualities: ['टिकाउ निर्माण', 'विचारपूर्ण डिजाइन', 'सबैका लागि उचित', 'सधैँ साथमा'], qualityText: ['भरपर्दा सामग्री, इमानदार सीप।', 'उपयोगी सामान, अलिकति आत्मासहित।', 'राम्रो निर्माण सबैका लागि।', 'तपाईंलाई चाहिँदा हामी सधैँ यहाँ छौँ।'], promoTitle: 'सपना देख्न मिल्ने घर।', promoText: 'दैनिक जीवनलाई अझ सुन्दर बनाउने सामग्री।', explore: 'सङ्ग्रह हेर्नुहोस्', deals: 'केही राम्रा खोजहरू', ends: 'सीमित समयका लागि', testimonialTitle: 'घरबाट एउटा सन्देश', testimonialSub: 'हामीलाई ठाउँ दिनुहुने मानिसका मीठा शब्द।', quote: 'हरेक सामग्री सोचेर बनाइएको जस्तो लाग्छ। हाम्रो बैठक कोठा अन्ततः फर्केर आउन मन लाग्ने ठाउँ बनेको छ।', reviewer: 'माया शर्मा', location: 'काठमाडौं, नेपाल', journal: 'आफू जस्तै लाग्ने घरका विचार', journalSub: 'दैनिक जीवनमा ठाउँ बनाउने साना उपाय।', subscribeTitle: 'कहिलेकाहीँ राम्रा कुरा।', subscribeText: 'थोरै प्रेरणा र नयाँ कुराको पहिलो झलक।', email: 'तपाईंको इमेल ठेगाना', subscribe: 'मलाई पठाउनुहोस्', links: 'सहयोग', care: 'हामी साथमा छौँ', contact: 'भेट्न आउनुहोस्', footerText: 'तपाईंको जीवनका लागि फर्निचर। नेपालमा मायासहित बनाइएको।', rights: '© २०२५ सजिलो कन्स्ट्रक्सन। नेपालमा मायासहित निर्मित।', locationText: 'होराइजन चोक, बुटवल, नेपाल', phone: '9815442325', searchBtn: 'खोज्नुहोस्', cart: 'झोला', lang: 'English' },
};

const fadeUp = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0 } };
const reveal = { hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } } };

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'np'>('en');
  const [category, setCategory] = useState('Everything');
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<(typeof articles)[number] | null>(null);
  const [activeReview, setActiveReview] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [theme, setTheme] = useState<'day' | 'night'>('day');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [offerOpen, setOfferOpen] = useState(false);
  const [currency, setCurrency] = useState<'NPR' | 'USD'>('NPR');
  const offerSoundPlayed = useRef(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<{name:string; price:number; image:string; qty:number}[]>([]);
  const [contactName, setContactName] = useState('');
  const [contactAddress, setContactAddress] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactNote, setContactNote] = useState('');
  const [contactSent, setContactSent] = useState(false);
  useEffect(() => {
    const savedTheme = window.localStorage.getItem('sajilo-theme');
    if (savedTheme === 'night' || savedTheme === 'day') setTheme(savedTheme);
  }, []);
  useEffect(() => {
    const timer = window.setInterval(() => setActiveReview(current => (current + 1) % reviews.length), 4500);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const seen = window.sessionStorage.getItem('sajilo-offer-seen');
    if (seen) return;
    const timer = window.setTimeout(() => {
      setOfferOpen(true);
      if (!offerSoundPlayed.current) {
        playOfferSound();
        offerSoundPlayed.current = true;
      }
      window.sessionStorage.setItem('sajilo-offer-seen', '1');
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!offerOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOfferOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [offerOpen]);
  const toggleTheme = () => setTheme(current => {
    const next = current === 'day' ? 'night' : 'day';
    window.localStorage.setItem('sajilo-theme', next);
    return next;
  });
  const t = copy[language];
  const visibleProducts = category === 'Everything' ? products.slice(0, 6) : products.filter(p => p.category === category);
  const query = searchQuery.trim().toLowerCase();
  const filtered = query ? products.filter(p => [p.name, p.category, p.badge].join(' ').toLowerCase().includes(query)) : visibleProducts;
  const searchResults = query ? products.filter(p => [p.name, p.category, p.badge].join(' ').toLowerCase().includes(query)).slice(0, 5) : [];
  const openSearchResult = (product: (typeof products)[number]) => { setCategory(product.category); setSearchQuery(product.name); setSearchOpen(false); setTimeout(() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
  const addToCart = (p: {name:string; price:number; image:string}) => {
    setCart(prev => {
      const found = prev.find(i => i.name === p.name);
      if (found) return prev.map(i => i.name === p.name ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { name: p.name, price: p.price, image: p.image, qty: 1 }];
    });
    setCartOpen(true);
  };
  const changeQty = (name: string, delta: number) => setCart(prev => prev.map(i => i.name === name ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartWaLink = `https://wa.me/9779815442325?text=${encodeURIComponent(`Namaste Sajilo Construction, I want to order:\n${cart.map(i => `- ${i.name} x${i.qty} (${formatNpr(i.price * i.qty)})`).join('\n')}\n\nTotal: ${formatNpr(cartTotal)}`)}`;

  const offerPrice = currency === 'NPR' ? 'NPR 149,999' : '$1,149';
  const offerOldPrice = currency === 'NPR' ? 'NPR 249,999' : '$1,899';
  const offerText = language === 'np' ? {
    kicker: 'घर सजावट र फर्निशिङ अफर',
    title: 'तपाईंको घरलाई सुन्दर, पूर्ण र आफ्नो जस्तै बनाउनुहोस्',
    sub: 'सजिलो कन्स्ट्रक्सन — नेपालमा सोचपूर्ण फर्निचर, सजावट र पूर्ण होम स्टाइलिङ।',
    note: 'सीमित समयको होम मेकओभर अफर',
    pack: 'पूर्ण होम मेकओभर प्याकेज',
    name: 'पूर्ण घर फर्निशिङ र सजावट',
    small: 'फर्निचर छनोटदेखि अन्तिम सजावटसम्म। तपाईंको ठाउँ, स्वाद र बजेटअनुसार।',
    cta: 'निःशुल्क परामर्श बुक गर्नुहोस्',
    call: 'कल गर्नुहोस् 9815442325',
    includes: 'समावेश सुविधा',
    items: ['बैठक, सुत्ने कोठा र भोजन कक्षका लागि कस्टम फर्निचर','लाइट, पर्दा, कार्पेट र फिनिसिङ टचसहित होम डेकोर','तपाईंको घरअनुसार स्पेस प्लानिङ र लेआउट','टिकाउ र सजिलो हेरचाह हुने गुणस्तरीय सामग्री','नेपालमै बनिएको विचारपूर्ण हस्तकला','जीवनशैली मिल्ने रङ, टेक्सचर र थिम चयन','डेलिभरी, प्लेसमेन्ट र अन-साइट सेटअप','निःशुल्क परामर्श र बिक्रीपछिको सेवा']
  } : {
    kicker: 'Home Decoration & Furnishing Offer',
    title: 'Make Your Home Feel Beautiful, Complete, and Yours',
    sub: 'Sajilo Construction — thoughtful furniture, decor, and full home styling in Nepal.',
    note: 'Limited-time home makeover offer',
    pack: 'Complete Home Makeover Package',
    name: 'Full Home Furnishing & Decoration',
    small: 'From furniture selection to final styling. Designed around your space, taste, and budget.',
    cta: 'Book Free Consultation',
    call: 'Call 9815442325',
    includes: 'What’s Included',
    items: ['Custom furniture for living room, bedroom, and dining space','Home decor styling: lights, curtains, rugs, and finishing touches','Space planning and layout tailored to your home','Quality materials with durable, easy-care finishes','Made-in-Nepal craftsmanship with thoughtful details','Color, texture, and theme selection to match your lifestyle','Delivery, placement, and on-site setup support','Free consultation and after-service support']
  };

  return (
    <main className={`storefront ${theme === 'night' ? 'night-theme' : ''}`}>
      <div className="announcement"><span>Thoughtfully made, happily delivered</span><span className="announcement-dot">✳</span><span>A little more home, every day</span></div>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Sajilo Construction home"><span className="brand-mark"><span></span><span></span><span></span></span><span className="brand-name">sajilo<span>.</span><small>CONSTRUCTION</small></span></a>
        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          {t.nav.map((item, i) => <a key={item} href={['#home', '#shop', '#categories', '#story', '#journal'][i]} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="header-actions"><button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} mode`} title={`${theme === 'day' ? 'Night' : 'Day'} mode`}>{theme === 'day' ? <Moon size={17}/> : <Sun size={17}/>}<span>{theme === 'day' ? 'Night' : 'Day'}</span></button><button className="language" onClick={() => setLanguage(language === 'en' ? 'np' : 'en')}><span>◉</span>{t.lang}</button><button className="icon-button search-toggle" aria-label={t.searchBtn} onClick={() => { setSearchOpen(v => !v); setMenuOpen(false); }} aria-expanded={searchOpen}><Search size={18}/></button><button className="icon-button bag-button" aria-label={t.cart} onClick={() => { setCartOpen(v => !v); setMenuOpen(false); setSearchOpen(false); }} aria-expanded={cartOpen}><ShoppingBag size={18}/><span className="bag-count">{cartCount}</span></button><button className="mobile-menu" onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>
      <div className={`search-panel ${searchOpen ? 'open' : ''}`}>
        <div className="search-panel-inner">
          <div className="search-bar">
            <Search size={17} />
            <input type="search" value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setSearchOpen(true); }} onKeyDown={e => { if (e.key === 'Escape') { setSearchOpen(false); setSearchQuery(''); } if (e.key === 'Enter' && searchResults[0]) openSearchResult(searchResults[0]); }} placeholder={t.search} aria-label={t.search} />
            {searchQuery && <button className="search-clear" onClick={() => setSearchQuery('')} aria-label="Clear search"><X size={15}/></button>}
            <button className="search-close" onClick={() => { setSearchOpen(false); }} aria-label="Close search">Close</button>
          </div>
          {searchQuery && <div className="search-meta"><span>{filtered.length} {filtered.length === 1 ? 'result' : 'results'}</span>{filtered.length > 0 && <a href="#shop" onClick={() => { setSearchOpen(false); document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }); }}>View in shop <ArrowUpRight size={14}/></a>}</div>}
          {searchQuery && searchResults.length > 0 && <div className="search-results">{searchResults.map(p => <button key={p.name} className="search-result" onClick={() => openSearchResult(p)}><span className="search-result-thumb" style={{ backgroundImage: `url(${photo(p.image, 200)})` }}></span><span className="search-result-copy"><strong>{p.name}</strong><small>{p.category}</small></span><span className="search-result-price">{formatNpr(p.price)}</span></button>)}</div>}
          {searchQuery && searchResults.length === 0 && <div className="search-empty">No pieces found for “{searchQuery}”. Try “sofa”, “bed”, or “lamp”.</div>}
        </div>
      </div>

      <section id="home" className="hero">
        <div className="hero-image" style={{ backgroundImage: `url(${photo('photo-1600210492486-724fe5c67fb0', 2200)})` }}></div><div className="hero-wash"></div>
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .12 } } }}>
          <motion.div variants={fadeUp} className="eyebrow"><span className="tiny-sparkle">✳</span>{t.eyebrow}</motion.div>
          <motion.h1 variants={fadeUp}>{t.hero1}<br/><span>{t.hero2}</span><br/>{t.hero3}</motion.h1>
          <motion.p variants={fadeUp}>{t.intro}</motion.p>
          <motion.div variants={fadeUp} className="hero-cta"><a href="#shop" className="button button-dark">{t.shop}<ArrowRight size={16}/></a><a href="#story" className="story-link"><span className="play-icon"><Play size={13} fill="currentColor"/></span>{t.story}</a></motion.div>
          <motion.div variants={fadeUp} className="hero-proof"><div><strong>4.9<span>★</span></strong><small>LOVED BY OUR CUSTOMERS</small></div><i></i><div><strong>Made in Nepal</strong><small>THOUGHTFULLY, LOCALLY</small></div><i></i><div><strong>7 day</strong><small>EASY RETURNS</small></div></motion.div>
          <motion.div variants={fadeUp} className="hero-note"><span className="note-line"></span><span>MADE FOR THE WAY YOU LIVE</span></motion.div>
        </motion.div>
        <div className="hero-caption"><span>01 / 03</span><span className="caption-line"></span><span>THE SUNDAY LIVING ROOM</span></div>
        <div className="hero-made"><span>✳</span><div><strong>Made for living</strong><small>Made with care in Nepal</small></div></div>
        <div className="hero-scroll">SCROLL A LITTLE <span></span></div>
      </section>

      <section className="benefit-strip"><div className="benefits-inner">{benefits.map(({icon:Icon,title,body},i)=><motion.div className="benefit" key={title} initial="hidden" whileInView="visible" viewport={{once:true,amount:.4}} variants={reveal} transition={{delay:i*.08}}><span className="benefit-icon"><Icon size={19}/></span><span><strong>{title}</strong><small>{body}</small></span></motion.div>)}</div></section>

      <section id="categories" className="section categories-section"><motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}><div><span className="eyebrow">{t.overline}</span><h2>{t.categories}</h2><p>{t.categorySub}</p></div><a href="#shop" className="text-link">{t.view}<ArrowUpRight size={16}/></a></motion.div>
        <div className="category-grid">{categories.map(({name,sub,image,icon:Icon},i)=><a href="#shop" onClick={()=>setCategory(name)} className="category-card" key={name}><div className="category-photo" style={{backgroundImage:`url(${photo(image, 700)})`}}><span className="category-round"><Icon size={18}/></span><span className="category-arrow"><ArrowUpRight size={17}/></span></div><div className="category-meta"><div><h3>{language === 'np' ? ['बैठक कोठा','भोजन कक्ष','सुत्ने कोठा','भण्डारण','बत्ती','सजावट'][i] : name}</h3><p>{language === 'np' ? ['आराम गर्ने ठाउँ','सँगै रमाउने ठाउँ','आरामदायी रात','सबै कुरा मिलाएर','माहोल बनाउनुहोस्','साना सुन्दरता'][i] : sub}</p></div><MoveRight size={17}/></div></a>)}</div>
      </section>

      <section id="shop" className="section products-section"><motion.div className="section-heading featured-heading" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}><div><span className="eyebrow">FURNITURE WITH A LITTLE SOUL</span><h2>{t.featured}</h2><p>{t.featuredSub}</p></div><a href="#categories" className="text-link">{t.view}<ArrowUpRight size={16}/></a></motion.div>
        <div className="filter-row">{[t.all,t.living,t.bedroom,t.dining,t.decor,t.storage,t.lighting].map((name,i)=>{const vals=['Everything','Living','Bedroom','Dining','Decor','Storage','Lighting'];return <button key={name} className={`filter-chip ${category===vals[i] && !query ?'active':''}`} onClick={()=>{setCategory(vals[i]); setSearchQuery('');}}>{name}</button>})}</div>
        {query && <div className="search-status"><span>Showing results for “{searchQuery}”</span><button onClick={()=>setSearchQuery('')}>Clear</button></div>}
        <motion.div layout className="product-grid">{filtered.map((p,i)=><motion.article layout initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.5,delay:i*.06}} className="product-card" key={p.name}><div className="product-image" style={{backgroundImage:`url(${photo(p.image, 800)})`}}>{p.badge&&<span className={`product-badge ${p.badge==='Bestseller'||p.badge==='New'?'sage-badge':''}`}>{p.badge}</span>}<button className="heart-button" aria-label="Save to favorites"><Heart size={17}/></button><button className="quick-add" aria-label="Add to cart" onClick={() => addToCart(p)}><Plus size={17}/></button></div><div className="product-info"><div className="product-type">{p.category} / SAJILO STUDIO</div><button className="product-details-link" onClick={()=>setSelectedProduct(p)}>{p.name}<ArrowUpRight size={14}/></button><div className="rating"><Star size={13} fill="currentColor"/><span>{p.rating}</span><span className="review-count">({p.reviews})</span></div><div className="price"><strong>{formatNpr(p.price)}</strong><del>{formatNpr(p.old)}</del></div><button className="add-cart-btn" onClick={() => addToCart(p)}><ShoppingBag size={14}/> {language==='np'?'कार्टमा थप्नुहोस्':'Add to cart'}</button></div></motion.article>)}</motion.div>
        {query && filtered.length === 0 && <div className="search-empty-state"><p>No pieces matched “{searchQuery}”.</p><button className="text-link" onClick={()=>setSearchQuery('')}>Clear search <ArrowUpRight size={16}/></button></div>}
      </section>

      {selectedArticle && <div className="detail-backdrop" onClick={()=>setSelectedArticle(null)}><article className="article-detail-modal" role="dialog" aria-modal="true" aria-labelledby="article-title" onClick={event=>event.stopPropagation()}><button className="detail-close" onClick={()=>setSelectedArticle(null)} aria-label="Close article"><X size={20}/></button><div className="article-detail-photo" style={{backgroundImage:`url(${photo(selectedArticle.image, 1500)})`}}></div><div className="article-detail-content"><span className="eyebrow">{selectedArticle.tag} <i>·</i> {selectedArticle.date}</span><h2 id="article-title">{selectedArticle.title}</h2>{selectedArticle.body.map(paragraph=><p key={paragraph}>{paragraph}</p>)}<h3>{language==='np'?'सानो सुरुवातका लागि विचार':'A few ideas to try'}</h3><ul>{selectedArticle.tips.map(tip=><li key={tip}>{tip}</li>)}</ul></div></article></div>}
      {selectedProduct && <div className="detail-backdrop" onClick={()=>setSelectedProduct(null)}><section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={event=>event.stopPropagation()}><button className="detail-close" onClick={()=>setSelectedProduct(null)} aria-label="Close details"><X size={20}/></button><div className="detail-photo" style={{backgroundImage:`url(${photo(selectedProduct.image, 1000)})`}}></div><div className="detail-content"><span className="eyebrow">{selectedProduct.category} / SAJILO STUDIO</span><h2 id="detail-title">{selectedProduct.name}</h2><div className="detail-price"><strong>{formatNpr(selectedProduct.price)}</strong><del>{formatNpr(selectedProduct.old)}</del><span><Star size={14} fill="currentColor"/> {selectedProduct.rating} ({selectedProduct.reviews})</span></div><p className="detail-description">{language === 'np' ? 'आराम र टिकाउपनलाई ध्यानमा राखेर सोचपूर्वक तयार गरिएको सामग्री।' : `Thoughtfully made for everyday comfort, this ${selectedProduct.category.toLowerCase()} piece brings lasting quality and a relaxed feel to your home.`}</p><h3>{language === 'np' ? 'विवरण' : 'Product details'}</h3><dl className="detail-list">{[[language==='np'?'सामग्री':'Materials',selectedProduct.category==='Bedroom'?'Solid wood, linen upholstery':selectedProduct.category==='Living'?'Kiln-dried hardwood, woven fabric':selectedProduct.category==='Dining'?'Solid oak, natural finish':'Powder-coated steel, responsibly sourced materials'],[language==='np'?'आकार':'Dimensions','Designed for comfortable everyday use'],[language==='np'?'रङ र फिनिस':'Finish','Natural oak / warm neutral'],[language==='np'?'हेरचाह':'Care','Wipe gently with a soft, dry cloth'],[language==='np'?'डेलिभरी':'Delivery','Free delivery in Nepal · 7–14 business days']].map(([label,value])=><div key={String(label)}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="detail-actions"><button className="button button-dark detail-contact" onClick={() => addToCart(selectedProduct)}><ShoppingBag size={15}/> {language==='np'?'कार्टमा थप्नुहोस्':'Add to cart'}</button><a className="text-link" href={`https://wa.me/9779815442325?text=${encodeURIComponent(`Namaste, I am interested in ${selectedProduct.name}`)}`} target="_blank" rel="noreferrer">{language==='np'?'WhatsApp मा सोध्नुहोस्':'Ask us on WhatsApp'}<ArrowRight size={15}/></a></div></div></section></div>}

      <section className="offer-wrap"><motion.div className="offer-banner" initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} variants={reveal}><div className="offer-content"><span className="eyebrow light-eyebrow">{t.offerTag}</span><h2>{t.offerHeadline}<br/><em>{t.offerHighlight}</em></h2><p>{t.offerText}</p><a href="#shop" className="button button-gold">{t.offerButton}<ArrowRight size={15}/></a></div><div className="offer-photo" style={{backgroundImage:`url(${photo('photo-1567538096630-e0c55bd6374c', 1000)})`}}></div><span className="offer-deco">20<span>%</span></span><span className="offer-star">✳</span></motion.div></section>

      <section className="why-section" id="story"><motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}><div><span className="eyebrow">A FEELING THAT LASTS</span><h2>{t.choose}</h2><p>{t.chooseSub}</p></div></motion.div><div className="qualities">{t.qualities.map((q,i)=>{const Icons=[ShieldCheck,Sparkles,Heart,MessageCircle];const Icon=Icons[i];return <motion.div key={q} className="quality" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal} transition={{delay:i*.08}}><span className="quality-icon"><Icon size={23}/></span><h3>{q}</h3><p>{t.qualityText[i]}</p></motion.div>})}</div></section>

      <section className="promo-wrap"><motion.div className="promo-banner" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}><div className="promo-image" style={{backgroundImage:`url(${photo('photo-1600607687920-4e2a09cf159d', 1800)})`}}></div><div className="promo-shade"></div><div className="promo-content"><span className="eyebrow light-eyebrow">THE SPACE YOU’VE BEEN SAVING</span><h2>{t.promoTitle}</h2><p>{t.promoText}</p><a href="#shop" className="button button-gold">{t.explore}<ArrowRight size={15}/></a></div><span className="promo-index">STORIES FOR SLOWER LIVING · NO. 01</span></motion.div></section>

      <section className="section deals-section"><div className="deals-heading"><div className="section-heading"><div><span className="eyebrow">A LITTLE BIT SPECIAL</span><h2>{t.deals}</h2></div><div className="deal-timer"><Clock3 size={16}/><span>{t.ends}</span><strong>02 <small>days</small></strong><i></i><strong>14 <small>hrs</small></strong><i></i><strong>38 <small>min</small></strong></div></div></div><div className="deal-grid">{products.slice(0,4).map((p,i)=><motion.article className="deal-card" key={p.name} initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal} transition={{delay:i*.07}}><div className="deal-image" style={{backgroundImage:`url(${photo(p.image, 800)})`}}><span>{['−25%','−30%','−20%','−25%'][i]}</span></div><div className="deal-info"><p>{p.category} / SAJILO STUDIO</p><h3>{p.name}</h3><div><strong>{formatNpr(p.price)}</strong><del>{formatNpr(p.old)}</del><span className="deal-rating"><Star size={12} fill="currentColor"/> {p.rating}</span></div></div></motion.article>)}</div></section>

      <section className="testimonial-wrap"><motion.div className="testimonial" initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} variants={reveal}><div className="testimonial-top"><div><span className="eyebrow">A NOTE FROM HOME</span><h2>{t.testimonialTitle}</h2><p>{t.testimonialSub}</p></div><div className="slider-arrows"><button aria-label="Previous review" onClick={()=>setActiveReview(current=>(current-1+reviews.length)%reviews.length)}><ChevronLeft/></button><button aria-label="Next review" onClick={()=>setActiveReview(current=>(current+1)%reviews.length)}><ChevronRight/></button></div></div><div className="quote-card"><span className="quote-mark">“</span><div className="quote-stars">★★★★★</div><motion.div key={activeReview} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.35}}><blockquote>“{language==='np'?reviews[activeReview].quoteNp:reviews[activeReview].quote}”</blockquote><span className="quote-divider"></span><strong>{language==='np'?reviews[activeReview].nameNp:reviews[activeReview].name}</strong><small>{language==='np'?reviews[activeReview].locationNp:reviews[activeReview].location}</small></motion.div><span className="quote-flower">✳</span></div><div className="testimonial-dots">{reviews.map((review,index)=><button key={review.name} className={index===activeReview?'selected':''} onClick={()=>setActiveReview(index)} aria-label={`Show review ${index+1}`}/>)}</div></motion.div></section>

      <section id="journal" className="section journal-section"><motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}><div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>{t.journal}</h2><p>{t.journalSub}</p></div><a href="#journal" className="text-link">{t.view}<ArrowUpRight size={16}/></a></motion.div><div className="journal-grid">{articles.map((a,i)=><motion.button type="button" onClick={()=>setSelectedArticle(a)} key={a.title} className="journal-card" initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={reveal} transition={{delay:i*.09}}><div className="journal-image" style={{backgroundImage:`url(${photo(a.image, 1000)})`}}><span>{a.tag}</span></div><div className="journal-copy"><h3>{a.title}</h3><div><span>{a.date}</span><ArrowUpRight size={15}/></div></div></motion.button>)}</div></section>

      <section id="contact" className="section contact-section">
        <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}>
          <div><span className="eyebrow">{language==='np'?'सम्पर्क गर्नुहोस्':'GET IN TOUCH'}</span><h2>{language==='np'?'सँगै तपाईंको ठाउँ बनाऔं':'Let’s make your space feel like home'}</h2><p>{language==='np'?'तपाईंको विवरण छोड्नुहोस्, हामी छिट्टै सम्पर्क गर्छौं।':'Leave your details and we’ll get back to you soon.'}</p></div>
        </motion.div>
        <motion.div className="contact-grid" initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={reveal}>
          <form className="contact-form" onSubmit={e=>{e.preventDefault();const msg=`Namaste Sajilo Construction,%0AName: ${encodeURIComponent(contactName)}%0AAddress: ${encodeURIComponent(contactAddress)}%0AEmail: ${encodeURIComponent(contactEmail)}%0ANote: ${encodeURIComponent(contactNote)}`;window.open(`https://wa.me/9779815442325?text=${msg}`,'_blank');setContactSent(true);}}>
            <label className="contact-field"><span>{language==='np'?'नाम':'Name'}</span><input type="text" value={contactName} onChange={e=>setContactName(e.target.value)} placeholder={language==='np'?'तपाईंको नाम':'Your name'} required /></label>
            <label className="contact-field"><span>{language==='np'?'ठेगाना':'Address'}</span><input type="text" value={contactAddress} onChange={e=>setContactAddress(e.target.value)} placeholder={language==='np'?'तपाईंको ठेगाना':'Your address'} /></label>
            <label className="contact-field"><span>{language==='np'?'इमेल':'Email'}</span><input type="email" value={contactEmail} onChange={e=>setContactEmail(e.target.value)} placeholder="you@example.com" required /></label>
            <label className="contact-field"><span>{language==='np'?'सन्देश / नोट':'Note'}</span><textarea value={contactNote} onChange={e=>setContactNote(e.target.value)} placeholder={language==='np'?'तपाईंलाई के चाहिएको छ?':'Tell us what you need...'} rows={5} /></label>
            <button type="submit" className="button button-dark contact-submit">{contactSent ? <><Check size={16}/> {language==='np'?'WhatsApp मा पठाइयो':'Sent to WhatsApp'}</> : <>{language==='np'?'सन्देश पठाउनुहोस्':'Send message'} <Send size={15}/></>}</button>
          </form>
          <div className="contact-card">
            <span className="eyebrow">{language==='np'?'हाम्रो सम्पर्क':'OUR DETAILS'}</span>
            <h3>Sajilo Digital Pvt. Ltd.</h3>
            <p className="contact-company-note">Sajilo Construction</p>
            <div className="contact-info-list">
              <div className="contact-info-row"><span className="contact-info-icon"><MapPin size={17}/></span><div><strong>{language==='np'?'ठेगाना':'Address'}</strong><p>Butwal-11, Devinagar, Rupandehi, Nepal</p></div></div>
              <a className="contact-info-row" href="tel:9815442325"><span className="contact-info-icon"><Phone size={17}/></span><div><strong>{language==='np'?'फोन':'Phone'}</strong><p>+977 9815442325</p></div></a>
              <a className="contact-info-row" href="mailto:hello@sajiloconstruction.com"><span className="contact-info-icon"><Mail size={17}/></span><div><strong>{language==='np'?'इमेल':'Email'}</strong><p>hello@sajiloconstruction.com</p></div></a>
              <a className="contact-info-row" href="https://sajilodigitalpvtltd.com" target="_blank" rel="noreferrer"><span className="contact-info-icon"><Globe size={17}/></span><div><strong>{language==='np'?'वेबसाइट':'Website'}</strong><p>sajilodigitalpvtltd.com</p></div></a>
            </div>
            <div className="contact-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="contact-social"><Instagram size={18}/></a>
              <a href="viber://chat?number=%2B9779815442325" aria-label="Viber" className="contact-social"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M11.4 2C6.77 2 3 5.32 3 9.42c0 2.2.98 4.16 2.58 5.54V18.5l3.18-1.75c.84.23 1.72.35 2.64.35 4.63 0 8.4-3.32 8.4-7.42S16.03 2 11.4 2Zm.44 10.93c-2.1-.58-3.53-1.96-4.1-4.1-.1-.37.1-.76.46-.9l.84-.34c.34-.14.73.02.9.35l.56 1.1c.13.26.1.58-.1.8l-.26.3c.5.9 1.2 1.6 2.1 2.1l.3-.26c.22-.2.54-.23.8-.1l1.1.56c.33.17.49.56.35.9l-.34.84c-.14.36-.53.56-.9.46l-.71.29Zm3.1-2.35h-1.02c0-1.45-1.17-2.62-2.62-2.62V6.94c2.01 0 3.64 1.63 3.64 3.64Zm1.86 0h-1.02c0-2.47-2.01-4.48-4.48-4.48V5.08c3.04 0 5.5 2.46 5.5 5.5Z"/></svg></a>
              <a href="https://wa.me/9779815442325" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="contact-social"><MessageCircle size={18}/></a>
            </div>
            <p className="contact-card-foot">{language==='np'?'हामी तपाईंको घरलाई सहज र सुन्दर बनाउन यहाँ छौं।':'We’re here to make your home simple and beautiful.'}</p>
          </div>
        </motion.div>
      </section>

      <section className="newsletter-wrap"><motion.div className="newsletter" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}><div className="newsletter-icon"><span>✳</span></div><div className="newsletter-copy"><span className="eyebrow light-eyebrow">A GOOD THING IN YOUR INBOX</span><h2>{t.subscribeTitle}</h2><p>{t.subscribeText}</p></div><form className="subscribe-form" onSubmit={e=>{e.preventDefault();if(email.includes('@'))setSubscribed(true)}}><label className="sr-only" htmlFor="email">{t.email}</label><input id="email" type="email" placeholder={t.email} value={email} onChange={e=>setEmail(e.target.value)} required/><button type="submit">{subscribed?<><Check size={16}/> Sent!</>:<>{t.subscribe}<ArrowRight size={15}/></>}</button></form></motion.div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand-col"><a href="#home" className="brand footer-brand"><span className="brand-mark"><span></span><span></span><span></span></span><span className="brand-name">sajilo<span>.</span><small>CONSTRUCTION</small></span></a><p>{t.footerText}</p><div className="socials"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17}/></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={17}/></a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest">p</a></div></div><div className="footer-col"><h3>{t.links}</h3><a href="#shop">{t.nav[1]}</a><a href="#categories">{t.nav[2]}</a><a href="#story">{t.nav[3]}</a><a href="#journal">{t.nav[4]}</a></div><div className="footer-col"><h3>{t.care}</h3><a href="#story">Delivery & returns</a><a href="#story">Care guide</a><a href="#journal">Frequently asked</a><a href="#contact">Get in touch</a></div><div className="footer-col contact-col"><h3>{t.contact}</h3><p><span>⌖</span>{t.locationText}</p><a href="tel:9815442325"><span>↗</span>{t.phone}</a><a href="https://wa.me/9779815442325" target="_blank" rel="noreferrer"><MessageCircle size={14}/> WhatsApp us</a><a href="mailto:hello@sajiloconstruction.com"><span>✉</span>hello@sajiloconstruction.com</a></div></div><div className="footer-bottom"><span>{t.rights}</span><div><a href="#home">Privacy</a><a href="#home">Terms</a><span>MADE WITH CARE IN NEPAL <span className="nepal-heart">♥</span></span></div></div></footer>

      <motion.a className="whatsapp-float" href="https://wa.me/9779815442325?text=Namaste%20Sajilo%20Construction" target="_blank" rel="noreferrer" aria-label="Chat with Sajilo Construction on WhatsApp" initial={{scale:0}} animate={{scale:1}} transition={{delay:1.2,type:'spring',stiffness:240,damping:18}}><span className="wa-tooltip">Need a hand? Say namaste</span><MessageCircle size={25} fill="currentColor"/><span className="wa-spark">✳</span></motion.a>

      {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Cart" onClick={e => e.stopPropagation()}>
          <div className="cart-head"><div><span className="eyebrow">{language==='np'?'तपाईंको कार्ट':'Your cart'}</span><h2>{language==='np'?'छानिएका सामानहरू':'Selected pieces'}</h2></div><button className="detail-close" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={20}/></button></div>
          {cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={28}/><p>{language==='np'?'तपाईंको कार्ट खाली छ।':'Your cart is empty.'}</p><a href="#shop" className="text-link" onClick={() => setCartOpen(false)}>{language==='np'?'किनमेल सुरु गर्नुहोस्':'Start shopping'} <ArrowUpRight size={15}/></a></div>
          : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.name}><span className="cart-item-thumb" style={{backgroundImage:`url(${photo(item.image, 200)})`}}></span><div className="cart-item-copy"><strong>{item.name}</strong><span>{formatNpr(item.price)}</span><div className="cart-qty"><button onClick={() => changeQty(item.name,-1)} aria-label="Decrease">−</button><span>{item.qty}</span><button onClick={() => changeQty(item.name,1)} aria-label="Increase">+</button></div></div><div className="cart-item-right"><strong>{formatNpr(item.price*item.qty)}</strong><button className="cart-remove" onClick={() => changeQty(item.name,-item.qty)}>Remove</button></div></div>)}</div>
          <div className="cart-foot"><div className="cart-total"><span>{language==='np'?'जम्मा':'Total'}</span><strong>{formatNpr(cartTotal)}</strong></div><p className="cart-note">{language==='np'?'अर्डर पुष्टि गर्न WhatsApp मा पठाउनुहोस्।':'Send your cart to WhatsApp to confirm your order.'}</p><a className="button button-dark cart-wa" href={cartWaLink} target="_blank" rel="noreferrer"><MessageCircle size={16}/> {language==='np'?'WhatsApp मा अर्डर गर्नुहोस्':'Order on WhatsApp'} <ArrowRight size={15}/></a></div></>}</aside>
      </div>}

      {offerOpen && <div className="offer-popup-backdrop" onClick={() => setOfferOpen(false)}>
        <section className="offer-popup" role="dialog" aria-modal="true" aria-labelledby="offer-popup-title" onClick={e => e.stopPropagation()}>
          <button className="offer-popup-close" onClick={() => setOfferOpen(false)} aria-label="Close offer"><X size={18} /></button>
          <div className="offer-popup-top">
            <span className="offer-popup-kicker">{offerText.kicker}</span>
            <h2 id="offer-popup-title">{offerText.title}</h2>
            <p className="offer-popup-sub">{offerText.sub}</p>
          </div>
          <div className="offer-popup-grid">
            <div className="offer-popup-pricecard">
              <div className="offer-popup-label">{language === 'np' ? 'मुद्रा छान्नुहोस्' : 'Select Currency'}</div>
              <div className="offer-currency">
                <button type="button" className={currency === 'NPR' ? 'active' : ''} onClick={() => setCurrency('NPR')}>NPR - Nepali Rupee</button>
                <button type="button" className={currency === 'USD' ? 'active' : ''} onClick={() => setCurrency('USD')}>USD - US Dollar</button>
              </div>
              <div className="offer-popup-note">{offerText.note}</div>
              <div className="offer-popup-package">{offerText.pack}</div>
              <div className="offer-popup-name">{offerText.name} <span className="offer-save">40% OFF</span></div>
              <div className="offer-popup-price"><strong>{offerPrice}</strong><del>{offerOldPrice}</del><span>{language === 'np' ? '/ प्याकेज' : '/ package'}</span></div>
              <p className="offer-popup-small">{offerText.small}</p>
              <div className="offer-popup-actions">
                <a className="button button-dark" href={`https://wa.me/9779815442325?text=${encodeURIComponent('Namaste, I want the Full Home Furnishing & Decoration package.')}`} target="_blank" rel="noreferrer">{offerText.cta} <ArrowRight size={15}/></a>
                <a className="offer-call" href="tel:9815442325">{offerText.call}</a>
              </div>
            </div>
            <div className="offer-popup-features">
              <div className="offer-popup-label">{offerText.includes}</div>
              <ul>
                {offerText.items.map(item => <li key={item}><span className="offer-check"><Check size={13}/></span>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </div>}
    </main>
  );
}
