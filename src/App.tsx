import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Compass,
  Globe2,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserRound,
  Users,
  X,
} from 'lucide-react';

type ImageAsset = { src: string; alt: string };
type Trip = { title: string; place: string; meta: string; price: number; rating: number; image: ImageAsset; tag: string };

const images = {
  hero: { src: 'https://images.pexels.com/photos/31346408/pexels-photo-31346408.jpeg?auto=compress&cs=tinysrgb&w=1920', alt: 'Turquoise lake and mountains in Patagonia' },
  heroAlt: { src: 'https://images.pexels.com/photos/38745614/pexels-photo-38745614.jpeg?auto=compress&cs=tinysrgb&w=1920', alt: 'Cyclists in the Swiss Alps' },
  japan: { src: 'https://images.pexels.com/photos/259772/pexels-photo-259772.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Traditional Japan with Mount Fuji' },
  italy: { src: 'https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Italian coastal architecture' },
  iceland: { src: 'https://images.pexels.com/photos/14288498/pexels-photo-14288498.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Waterfall in Iceland' },
  bali: { src: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Tropical Bali beach' },
  swiss: { src: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Swiss mountain valley' },
  dubai: { src: 'https://images.pexels.com/photos/2044434/pexels-photo-2044434.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Dubai skyline at dusk' },
  maldives: { src: 'https://images.pexels.com/photos/1724424/pexels-photo-1724424.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Overwater villas at sunset' },
  adventure: { src: 'https://images.pexels.com/photos/4782585/pexels-photo-4782585.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Hiker in an Icelandic landscape' },
  aurora: { src: 'https://images.pexels.com/photos/37843544/pexels-photo-37843544.jpeg?auto=compress&cs=tinysrgb&w=1600', alt: 'Northern lights over Iceland' },
  morocco: { src: 'https://images.pexels.com/photos/15260622/pexels-photo-15260622.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Marrakech palace architecture' },
  moroccoPortrait: { src: 'https://images.pexels.com/photos/13811658/pexels-photo-13811658.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Ait Ben Haddou desert fortress in Morocco' },
  icelandPortrait: { src: 'https://images.pexels.com/photos/29019580/pexels-photo-29019580.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Blue interior of an Icelandic ice cave' },
  paris: { src: 'https://images.pexels.com/photos/2939808/pexels-photo-2939808.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Eiffel Tower at twilight' },
  hotelDubai: { src: 'https://images.pexels.com/photos/7974839/pexels-photo-7974839.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Luxury hotel pool in Dubai at night' },
  hotelBali: { src: 'https://images.pexels.com/photos/2259226/pexels-photo-2259226.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Tropical resort pool in Bali' },
  hotelBodrum: { src: 'https://images.pexels.com/photos/2506990/pexels-photo-2506990.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Luxury suite with private pool in Bodrum' },
};

const destinations: Array<{ name: string; region: string; price: number; experiences: number; image: ImageAsset; size: 'featured' | 'medium' | 'small' }> = [
  { name: 'Japan', region: 'Asia', price: 1899, experiences: 42, image: images.japan, size: 'featured' },
  { name: 'Italy', region: 'Europe', price: 1599, experiences: 35, image: images.italy, size: 'medium' },
  { name: 'Iceland', region: 'Europe', price: 1299, experiences: 28, image: images.iceland, size: 'medium' },
  { name: 'Bali', region: 'Asia', price: 1399, experiences: 31, image: images.bali, size: 'small' },
  { name: 'Switzerland', region: 'Europe', price: 2499, experiences: 26, image: images.swiss, size: 'small' },
  { name: 'Dubai', region: 'Middle East', price: 1299, experiences: 33, image: images.dubai, size: 'small' },
];

const trips: Trip[] = [
  { title: '7 Days in Japan', place: 'Tokyo · Kyoto · Osaka', meta: '7 days', price: 2499, rating: 4.9, image: images.japan, tag: "Editor's choice" },
  { title: 'Italian Dream', place: 'Rome · Florence · Venice', meta: '8 days', price: 2299, rating: 4.8, image: images.italy, tag: 'Traveler favorite' },
  { title: 'Swiss Adventure', place: 'Zürich · Interlaken · Zermatt', meta: '6 days', price: 2899, rating: 4.9, image: images.swiss, tag: 'Best value' },
  { title: 'Bali Escape', place: 'Ubud · Seminyak · Nusa Penida', meta: '9 days', price: 1599, rating: 4.7, image: images.bali, tag: 'Popular right now' },
  { title: 'Maldives Luxury', place: 'Malé · Baa Atoll', meta: '6 days', price: 4499, rating: 4.9, image: images.maldives, tag: 'Limited availability' },
];

const hotels: Array<{ name: string; place: string; cat: string; price: number; rating: number; image: ImageAsset; size: 'large' | 'small' }> = [
  { name: 'The Royal Atlantis', place: 'Dubai, UAE', cat: '5 Star · Luxury', price: 689, rating: 4.9, image: images.hotelDubai, size: 'large' },
  { name: 'Bali Cliff Resort', place: 'Uluwatu, Bali', cat: '5 Star · Beachfront', price: 349, rating: 4.8, image: images.hotelBali, size: 'small' },
  { name: 'Bodrum Suites', place: 'Bodrum, Turkey', cat: 'Boutique · Private Pool', price: 459, rating: 4.9, image: images.hotelBodrum, size: 'small' },
];

const galleryItems: Array<{ image: ImageAsset; label: string }> = [
  { image: images.japan, label: 'Japan' },
  { image: images.italy, label: 'Italy' },
  { image: images.aurora, label: 'Iceland' },
  { image: images.maldives, label: 'Maldives' },
  { image: images.swiss, label: 'Swiss Alps' },
  { image: images.morocco, label: 'Morocco' },
  { image: images.paris, label: 'Paris' },
  { image: images.bali, label: 'Bali' },
];

const formatPrice = (price: number) => `CA$${price.toLocaleString('en-CA')}`;

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useScrollHeader() {
  useEffect(() => {
    const onScroll = () => {
      const header = document.querySelector('.site-header');
      if (header) header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

function useCustomCursor() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches || window.matchMedia('(max-width: 1023px)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dot = document.querySelector<HTMLElement>('.cursor-dot');
    const ring = document.querySelector<HTMLElement>('.cursor-ring');
    if (!dot || !ring) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    };
    const animate = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animate);
    };
    animate();
    window.addEventListener('mousemove', move);
    const hoverables = document.querySelectorAll('a, button, .dest-card, .trip-card, .hotel-card, .gallery-item, input, select');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
    return () => {
      window.removeEventListener('mousemove', move);
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', () => ring.classList.add('is-hover'));
        el.removeEventListener('mouseleave', () => ring.classList.remove('is-hover'));
      });
    };
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<string>('Adventure Seeker');
  const [selectedDestination, setSelectedDestination] = useState<string>('Japan');
  const [plannerCreated, setPlannerCreated] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSent, setNewsletterSent] = useState<boolean>(false);
  const [budget, setBudget] = useState<Record<string, number>>({ flights: 1200, hotels: 900, food: 400, activities: 300, transport: 200 });
  const [tripModal, setTripModal] = useState<Trip | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [heroSlide, setHeroSlide] = useState<number>(0);
  const [heroCard, setHeroCard] = useState<number>(0);
  const heroRef = useRef<HTMLElement>(null);
  const heroSlides: ImageAsset[] = [images.hero, images.heroAlt, images.adventure, images.aurora];
  const heroCards = [destinations[0], destinations[1], destinations[2], destinations[4]];

  useReveal();
  useScrollHeader();
  useCustomCursor();

  const budgetTotal = Object.values(budget).reduce((sum: number, value: number) => sum + value, 0);
  const filteredDestinations = useMemo(() => destinations.filter((destination) => `${destination.name} ${destination.region}`.toLowerCase().includes(searchTerm.toLowerCase())), [searchTerm]);

  const toggleSaved = (title: string): void => {
    setSaved((current: string[]) => current.includes(title) ? current.filter((item: string) => item !== title) : [...current, title]);
  };

  const updateBudget = (key: string, value: string): void => {
    setBudget((current: Record<string, number>) => ({ ...current, [key]: Number(value) || 0 }));
  };

  const scrollTo = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  useEffect(() => {
    const slideTimer = setInterval(() => setHeroSlide((prev: number) => (prev + 1) % heroSlides.length), 6000);
    return () => clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const scrolled = window.scrollY;
      const bg = heroRef.current.querySelector<HTMLElement>('.hero-bg');
      if (bg && scrolled < 800) bg.style.transform = `scale(1) translateY(${scrolled * 0.15}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const recImage = selectedStyle === 'Beach Escape' ? images.bali : selectedStyle === 'Luxury Lover' ? images.maldives : selectedStyle === 'Culture Explorer' ? images.japan : selectedStyle === 'Food Traveler' ? images.italy : selectedStyle === 'Romantic Getaway' ? images.paris : images.adventure;
  const recHeading = selectedStyle === 'Beach Escape' ? 'Slow mornings. Salt air. Endless blue.' : selectedStyle === 'Luxury Lover' ? 'The extraordinary, made effortless.' : selectedStyle === 'Culture Explorer' ? 'Stories etched in stone and light.' : selectedStyle === 'Food Traveler' ? 'Taste the soul of a place.' : selectedStyle === 'Romantic Getaway' ? 'Two people. One unforgettable horizon.' : 'For those who go further.';
  const recCopy = selectedStyle === 'Beach Escape' ? 'Trade the everyday for warm water, generous sunsets and a little more time for yourself.' : selectedStyle === 'Luxury Lover' ? 'From private villas to first-class flights, every detail handled so you can simply arrive.' : selectedStyle === 'Culture Explorer' ? 'Walk through centuries of art, architecture and living tradition with local guides who call these places home.' : selectedStyle === 'Food Traveler' ? 'Market mornings, long lunches, and the kind of meals that become memories.' : selectedStyle === 'Romantic Getaway' ? 'Secluded sunsets, private dinners, and moments designed for two.' : 'From wild landscapes to hidden local rituals, find the journeys that stay with you long after you return home.';

  return (
    <div className="site-shell">
      <div className="cursor-dot" />
      <div className="cursor-ring" />

      <header className={`site-header ${menuOpen ? 'is-open' : ''}`}>
        <button className="brand" onClick={() => scrollTo('home')} aria-label="VOYARA home"><Compass size={18} strokeWidth={1.6} /><span>VOYARA</span><small>SEE MORE</small></button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {['Explore', 'Destinations', 'Trips', 'Experiences', 'Hotels', 'Travel Journal'].map((item: string) => <button key={item} onClick={() => scrollTo(item === 'Travel Journal' ? 'journal' : item.toLowerCase())}>{item}</button>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search"><Search size={17} /></button>
          <button className="currency">CAD <ChevronDown size={13} /></button>
          <button className="login">Log in</button>
          <button className="button button-gold header-cta" onClick={() => scrollTo('planner')}>Plan a Trip <ArrowUpRight size={14} /></button>
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen((value: boolean) => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        {menuOpen && <div className="mobile-menu"><div className="mobile-menu-links">{['Explore', 'Destinations', 'Trips', 'Experiences', 'Hotels', 'Travel Journal', 'About', 'Contact'].map((item: string) => <button key={item} onClick={() => scrollTo(item === 'Travel Journal' ? 'journal' : item.toLowerCase())}>{item}</button>)}</div><button className="button button-gold" onClick={() => scrollTo('planner')}>Plan My Trip <ArrowRight size={16} /></button></div>}
      </header>

      <main>
        <section className="hero" id="home" ref={heroRef}>
          <div className="hero-bg" style={{ backgroundImage: `url(${heroSlides[heroSlide].src})` }} />
          <div className="hero-shade" />
          <div className="hero-grain" />
          <div className="hero-content container">
            <p className="eyebrow light"><span className="eyebrow-line" /> Travel beyond ordinary</p>
            <h1>The world<br /><em>is waiting.</em></h1>
            <p className="hero-copy">Discover extraordinary destinations, unforgettable experiences, and journeys designed around the way you want to travel.</p>
            <div className="hero-buttons"><button className="button button-gold" onClick={() => scrollTo('destinations')}>Explore destinations <ArrowRight size={15} /></button><button className="button button-outline-light" onClick={() => scrollTo('planner')}>Plan my journey</button></div>
          </div>
          <div className="hero-cards">
            {heroCards.map((card, i) => (
              <div key={card.name} className={`hero-card ${i === heroCard ? 'active' : ''}`} onClick={() => setHeroCard(i)}>
                <img src={card.image.src} alt={card.image.alt} />
                <div className="hero-card-shade" />
                <div className="hero-card-body">
                  <span>{card.region}</span>
                  <h3>{card.name}</h3>
                  <p>From {formatPrice(card.price)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="hero-bottom container"><span>Based in Canada <span className="status-dot" /> Built for the world</span><span>Scroll to explore <ArrowDownSmall /></span></div>
        </section>

        <section className="trust-strip"><div className="container trust-grid reveal"><TrustItem icon={<Globe2 />} title="100+ Destinations" detail="Worldwide" /><TrustItem icon={<UserRound />} title="50K+ Travelers" detail="From Canada" /><TrustItem icon={<Star />} title="4.9/5 Rating" detail="Verified reviews" /><TrustItem icon={<ShieldCheck />} title="24/7 Support" detail="We're here to help" /></div></section>

        <section className="section destinations-section" id="destinations"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">Curated destinations</p><h2>Where will you go <em>next?</em></h2><p>Explore breathtaking places handpicked for Canadian travelers.</p></div><button className="outline-link">View all destinations <ArrowRight size={14} /></button></div><div className="destination-editorial reveal">{filteredDestinations.map((destination) => <DestinationCard key={destination.name} destination={destination} />)}</div>{searchTerm && filteredDestinations.length === 0 && <div className="empty-state">No destinations match "{searchTerm}". Try Japan, Italy or Iceland.</div>}<div className="japan-feature reveal"><img src={images.japan.src} alt={images.japan.alt} loading="lazy" /><div className="japan-feature-content"><p className="eyebrow">Journey through Japan</p><h3>Seven days, <em>three cities</em></h3><p className="route">7 days · Tokyo → Kyoto → Osaka</p><div className="price"><small>From</small>CA$2,199</div><button className="button button-gold">Explore journey <ArrowRight size={15} /></button></div></div></div></section>

        <section className="section dark-section luxury-section" id="experiences"><div className="container luxury-grid"><div className="luxury-copy reveal"><p className="eyebrow light"><span className="eyebrow-line" /> The art of going further</p><h2>Travel<br />without<br /><em>compromise.</em></h2><p>Indulge in the world's most luxurious experiences and create memories that last a lifetime.</p><div className="gold-line" /><div className="luxury-features"><MiniFeature icon={<Sparkles />} text="Private villas" /><MiniFeature icon={<ShieldCheck />} text="Luxury resorts" /><MiniFeature icon={<Plane />} text="First-class flights" /><MiniFeature icon={<Users />} text="Private guides" /><MiniFeature icon={<Star />} text="Exclusive dining" /><MiniFeature icon={<Compass />} text="Private yachts" /></div><button className="button button-gold" onClick={() => scrollTo('trips')}>Explore luxury journeys <ArrowRight size={15} /></button></div><div className="luxury-image reveal"><img src={images.maldives.src} alt={images.maldives.alt} loading="lazy" /><div className="image-caption"><span>01</span><span>Maldives · Baa Atoll</span></div></div></div></section>

        <section className="adventure-section"><div className="adventure-bg" style={{ backgroundImage: `url(${images.aurora.src})` }} /><div className="adventure-content container"><div className="reveal"><h2>Go<br /><em>further.</em></h2><div className="adventure-labels"><span className="adventure-label">Northern Lights</span><span className="adventure-label">Patagonia</span><span className="adventure-label">Iceland</span><span className="adventure-label">Safari</span></div></div></div></section>

        <section className="section trips-section" id="trips"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">Featured trips</p><h2>Handpicked <em>journeys</em></h2><p>Curated trips with unforgettable experiences.</p></div><button className="outline-link">View all trips <ArrowRight size={14} /></button></div><div className="trip-editorial reveal"><article className="trip-featured"><img src={trips[0].image.src} alt={trips[0].image.alt} loading="lazy" /><div className="trip-featured-body"><span className="trip-tag">{trips[0].tag}</span><h3>{trips[0].title}</h3><p className="trip-place">{trips[0].place}</p><div className="trip-info"><span><CalendarDays size={13} /> {trips[0].meta}</span><span><Star size={13} fill="currentColor" /> {trips[0].rating}</span></div><div className="trip-price-feat"><small>From</small>{formatPrice(trips[0].price)}</div><button className="button button-gold" onClick={() => setTripModal(trips[0])}>View trip <ArrowRight size={15} /></button></div></article><div className="trip-side">{trips.slice(1, 4).map((trip: Trip) => <TripCard key={trip.title} trip={trip} saved={saved.includes(trip.title)} onSave={() => toggleSaved(trip.title)} onView={() => setTripModal(trip)} />)}</div></div></div></section>

        <section className="section traveler-section"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">Made for your way of seeing the world</p><h2>What kind of journey <em>are you looking for?</em></h2><p>Choose your style and get personalized inspiration.</p></div></div><div className="style-tabs reveal">{['Adventure Seeker', 'Luxury Lover', 'Beach Escape', 'Culture Explorer', 'Food Traveler', 'Romantic Getaway', 'Family Explorer', 'Solo Wanderer'].map((style: string, index: number) => <button key={style} className={selectedStyle === style ? 'active' : ''} onClick={() => setSelectedStyle(style)}><span>{['↗', '✧', '◌', '⌂', '◉', '♡', '♧', '◍'][index]}</span>{style}</button>)}</div><div className="recommendation-grid reveal"><div className="recommendation-image"><img src={recImage.src} alt="Personalized travel inspiration" /><div className="recommendation-label"><span>Recommended for you</span><strong>{selectedStyle}</strong></div></div><div className="recommendation-copy"><p className="eyebrow">Your next chapter</p><h3>{recHeading}</h3><p>{recCopy}</p><button className="text-link" onClick={() => scrollTo('destinations')}>Find your destination <ArrowRight size={15} /></button></div></div></div></section>

        <section className="section planner-section" id="planner"><div className="container planner-grid"><div className="planner-form reveal"><p className="eyebrow">Your journey, your way</p><h2>Let's plan your <em>perfect journey.</em></h2><p className="section-copy">Tell us a little about your dream trip and we'll create a starting point to inspire you.</p><div className="form-stack"><label>Where are you dreaming of going?<div className="input-wrap"><MapPin size={16} /><select value={selectedDestination} onChange={(event) => setSelectedDestination(event.target.value)}><option>Japan</option><option>Italy</option><option>Iceland</option><option>Bali</option><option>Switzerland</option></select><ChevronDown size={15} /></div></label><div className="form-row"><label>When are you traveling?<div className="input-wrap"><CalendarDays size={16} /><input type="text" defaultValue="Jun 10 – Jun 20, 2026" /></div></label><label>Travelers<div className="input-wrap"><Users size={16} /><select defaultValue="2 Travelers"><option>1 Traveler</option><option>2 Travelers</option><option>3 Travelers</option><option>4 Travelers</option></select><ChevronDown size={15} /></div></label></div><label>What kind of trip?<div className="style-pills">{['Cultural', 'Adventure', 'Relaxed', 'Romantic'].map((type: string) => <button className={selectedStyle.includes(type) ? 'active' : ''} key={type} onClick={() => setSelectedStyle(type)}>{type}</button>)}</div></label><button className="button button-navy full-button" onClick={() => setPlannerCreated(true)}>{plannerCreated ? <><Check size={16} /> Journey created</> : <>Create my journey <ArrowRight size={15} /></>}</button></div></div><div className="itinerary-card reveal">{plannerCreated ? <div className="created-state"><div className="created-icon"><Check size={22} /></div><p className="eyebrow">Your starting point</p><h3>A thoughtful beginning in <em>{selectedDestination}</em></h3><p>We've shaped a {selectedStyle.toLowerCase()} journey with room to wander, discover and make it yours.</p><div className="mini-itinerary"><div><span>DAY 01</span><strong>Arrival & first impressions</strong></div><div><span>DAY 02</span><strong>Local stories & hidden corners</strong></div><div><span>DAY 03</span><strong>A little further afield</strong></div></div><button className="text-link" onClick={() => setPlannerCreated(false)}>Start over <ArrowRight size={15} /></button></div> : <><div className="itinerary-header"><div><p className="eyebrow">A little inspiration</p><h3>Your journey awaits</h3></div><span className="plane-mark"><Plane size={18} /></span></div><div className="placeholder-map"><div className="map-line map-line-one" /><div className="map-line map-line-two" /><div className="map-pin pin-one" /><div className="map-pin pin-two" /><div className="map-pin pin-three" /><span>Start creating your itinerary</span></div><div className="estimated"><span>Estimated from</span><strong>CA$2,499</strong></div></>}</div></div></section>

        <section className="section budget-section"><div className="container budget-grid"><div className="reveal"><p className="eyebrow">Make it yours</p><h2>Plan your <em>perfect budget.</em></h2><p className="section-copy">A simple way to understand what your next journey could look like in Canadian dollars.</p><div className="budget-fields">{[['flights', 'Flights'], ['hotels', 'Stay'], ['food', 'Food'], ['activities', 'Experiences'], ['transport', 'Transport']].map(([key, label]: string[]) => <label key={key}><span>{label}</span><div className="budget-input"><span>CA$</span><input type="number" value={budget[key]} onChange={(event) => updateBudget(key, event.target.value)} /></div></label>)}</div></div><div className="budget-total reveal"><div className="total-top"><span>Estimated trip cost</span><CircleHelp size={16} /></div><strong>{formatPrice(budgetTotal)}</strong><div className="total-bar"><span style={{ width: `${Math.min((budgetTotal / 5000) * 100, 100)}%` }} /></div><div className="total-breakdown"><span>Flights & stays <b>{formatPrice(budget.flights + budget.hotels)}</b></span><span>Experiences & extras <b>{formatPrice(budget.food + budget.activities + budget.transport)}</b></span></div><button className="button button-navy full-button" onClick={() => scrollTo('planner')}>Use this for my journey <ArrowRight size={15} /></button></div></div></section>

        <section className="section hotels-section" id="hotels"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">Where you'll stay</p><h2>Editorial <em>stays</em></h2><p>Handpicked hotels and resorts for every kind of journey.</p></div><button className="outline-link">View all hotels <ArrowRight size={14} /></button></div><div className="hotel-grid reveal">{hotels.map((hotel) => <HotelCard key={hotel.name} hotel={hotel} />)}</div></div></section>

        <section className="section journal-section" id="journal"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">The travel journal</p><h2>Stories for the <em>road ahead</em></h2><p>A little inspiration for wherever you're going next.</p></div><button className="outline-link">Read all stories <ArrowRight size={14} /></button></div><div className="journal-grid reveal"><article className="journal-feature"><img src={images.iceland.src} alt="Iceland waterfall" loading="lazy" /><div className="journal-overlay"><span>Destinations · 8 min read</span><h3>Why Iceland belongs on your winter list</h3><button className="text-link light-link">Read story <ArrowRight size={15} /></button></div></article><div className="journal-list"><Article title="10 places you need to see in Japan" category="Culture · 6 min read" image={images.japan} /><Article title="The new rules of slow travel" category="Travel well · 5 min read" image={images.swiss} /><Article title="A first-timer's guide to island time" category="Escapes · 4 min read" image={images.bali} /></div></div></div></section>

        <section className="section review-section"><div className="container review-grid"><div className="review-quote reveal"><p className="eyebrow">Travelers who went further</p><div className="stars">★★★★★</div><blockquote>"Every detail felt considered. It wasn't just a trip. It became a <em>memory.</em>"</blockquote><div className="reviewer"><div className="avatar">ST</div><div><strong>Sarah Thompson</strong><span>Toronto, Canada · Japan</span></div></div><div className="review-controls"><button aria-label="Previous review"><ChevronLeft size={16} /></button><span>01 / 04</span><button aria-label="Next review"><ChevronRight size={16} /></button></div></div><div className="proof-panel reveal"><div className="proof-number">4.9<span>/5</span></div><p>Average traveler rating</p><div className="proof-stats"><span><b>50K+</b> travelers</span><span><b>100+</b> destinations</span><span><b>10K+</b> experiences</span></div><div className="proof-images"><img src={images.italy.src} alt="Italian travel" loading="lazy" /><img src={images.japan.src} alt="Japanese travel" loading="lazy" /><img src={images.bali.src} alt="Bali travel" loading="lazy" /></div></div></div></section>

        <section className="gallery-section"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">From around the world</p><h2>The <em>gallery</em></h2></div></div><div className="gallery-wall reveal">{galleryItems.map((item, i) => <div key={i} className={`gallery-item ${i === 0 || i === 5 ? 'gallery-tall' : ''} ${i === 3 ? 'gallery-wide' : ''}`}><img src={item.image.src} alt={item.image.alt} loading="lazy" /><div className="gallery-label"><MapPin size={12} /> {item.label}</div></div>)}</div></div></section>

        <section className="newsletter"><div className="newsletter-bg" style={{ backgroundImage: `url(${images.maldives.src})` }} /><div className="container newsletter-inner"><div className="reveal"><p className="eyebrow light">A little inspiration, delivered</p><h2>Your next adventure<br /><em>starts here.</em></h2></div><div className="newsletter-form reveal">{newsletterSent ? <div className="newsletter-success"><Check size={17} /> You're on the list. Watch your inbox.</div> : <><p>Get destination inspiration, exclusive deals, and handpicked journeys delivered to your inbox.</p><form onSubmit={(event) => { event.preventDefault(); if (newsletterEmail.includes('@')) setNewsletterSent(true); }}><input required type="email" placeholder="Enter your email" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} /><button className="button button-gold" type="submit">Join the journey <ArrowRight size={15} /></button></form></>}</div></div></section>
      </main>

      <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><div className="brand footer-logo"><Compass size={20} /><span>VOYARA</span><small>SEE MORE</small></div><p>See more. Feel more.<br />Travel further.</p><div className="socials"><button aria-label="Instagram"><Instagram size={16} /></button><button aria-label="Facebook">f</button><button aria-label="YouTube">▶</button></div></div><FooterColumn title="Explore" links={['Destinations', 'Trips', 'Experiences', 'Hotels']} /><FooterColumn title="Travel" links={['Travel Journal', 'Travel tips', 'Inspiration', 'Deals']} /><FooterColumn title="Company" links={['About us', 'Contact', 'Careers', 'Privacy']} /><FooterColumn title="Support" links={['Help center', 'Booking support', 'Terms & conditions', 'Accessibility']} /></div><div className="container footer-bottom"><span>© 2026 VOYARA Travel Co. All rights reserved.</span><span>CAD · English <ChevronDown size={13} /></span></div></footer>

      <div className="mobile-bottom-nav"><button onClick={() => scrollTo('home')}><Compass size={18} />Home</button><button onClick={() => scrollTo('destinations')}><Globe2 size={18} />Explore</button><button onClick={() => scrollTo('trips')}><Plane size={18} />Trips</button><button onClick={() => setSaved((current: string[]) => current)}><Heart size={18} />Saved <sup>{saved.length}</sup></button></div>
      {searchOpen && <div className="modal-backdrop" onClick={() => setSearchOpen(false)}><div className="search-modal" onClick={(event) => event.stopPropagation()}><div className="search-modal-top"><p className="eyebrow">Search VOYARA</p><button className="icon-button" onClick={() => setSearchOpen(false)}><X size={19} /></button></div><div className="big-search"><Search size={20} /><input autoFocus placeholder="Search destinations, cities or experiences" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} /></div><p className="search-label">Popular searches</p><div className="search-chips">{['Japan', 'Italy', 'Iceland', 'Maldives', 'Adventure'].map((term: string) => <button key={term} onClick={() => { setSearchTerm(term); setSearchOpen(false); scrollTo('destinations'); }}>{term}</button>)}</div></div></div>}
      {tripModal && <div className="modal-backdrop" onClick={() => setTripModal(null)}><div className="trip-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setTripModal(null)}><X size={18} /></button><img src={tripModal.image.src} alt={tripModal.image.alt} /><div className="trip-modal-content"><p className="eyebrow">{tripModal.place}</p><h2>{tripModal.title}</h2><p>Stay curious, go slowly, and let our local experts take care of the details. This sample journey includes handpicked stays, signature experiences, and room to make it yours.</p><div className="modal-meta"><span><Star size={15} fill="currentColor" /> {tripModal.rating} rating</span><strong>From {formatPrice(tripModal.price)}</strong></div><button className="button button-navy full-button" onClick={() => { setTripModal(null); scrollTo('planner'); }}>Start planning this trip <ArrowRight size={15} /></button></div></div></div>}
    </div>
  );
}

function TravelSearch() {
  return <div className="travel-search container"><label><MapPin size={17} /><span><small>Where to?</small><strong>Anywhere</strong></span><ChevronDown size={14} /></label><label><Plane size={17} /><span><small>Departure city</small><strong>Toronto (YYZ)</strong></span><ChevronDown size={14} /></label><label><CalendarDays size={17} /><span><small>Travel dates</small><strong>Jun 10 – Jun 20</strong></span><ChevronDown size={14} /></label><label><Users size={17} /><span><small>Travelers</small><strong>2 travelers</strong></span><ChevronDown size={14} /></label><label><Compass size={17} /><span><small>Trip type</small><strong>Any type</strong></span><ChevronDown size={14} /></label><button className="button button-navy">Search journeys <ArrowRight size={14} /></button></div>;
}

function ArrowDownSmall() { return <span className="arrow-down">↓</span>; }
function TrustItem({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) { return <div className="trust-item"><span>{icon}</span><div><strong>{title}</strong><small>{detail}</small></div></div>; }
function DestinationCard({ destination }: { destination: typeof destinations[number] }) {
  const sizeClass = destination.size === 'featured' ? 'dest-featured' : destination.size === 'medium' ? 'dest-medium' : 'dest-small';
  return <article className={`dest-card ${sizeClass}`}><img src={destination.image.src} alt={destination.image.alt} loading="lazy" /><div className="card-gradient" /><div className="dest-content"><div><span>{destination.region}</span><h3>{destination.name}</h3><p>From {formatPrice(destination.price)}</p><small>{destination.experiences} experiences</small></div><button aria-label={`Explore ${destination.name}`}><ArrowUpRight size={16} /></button></div></article>;
}
function MiniFeature({ icon, text }: { icon: React.ReactNode; text: string }) { return <div><span>{icon}</span><small>{text}</small></div>; }
function TripCard({ trip, saved, onSave, onView }: { trip: Trip; saved: boolean; onSave: () => void; onView: () => void }) { return <article className="trip-card"><div className="trip-image"><img src={trip.image.src} alt={trip.image.alt} loading="lazy" /><span className="trip-tag">{trip.tag}</span><button className={`save-button ${saved ? 'saved' : ''}`} onClick={onSave} aria-label={saved ? 'Remove saved trip' : 'Save trip'}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /></button></div><div className="trip-body"><p>{trip.place}</p><h3>{trip.title}</h3><div className="trip-meta"><span>{trip.meta}</span><span><Star size={13} fill="currentColor" /> {trip.rating}</span></div><div className="trip-price"><span>From <strong>{formatPrice(trip.price)}</strong></span><button onClick={onView}>View trip <ArrowRight size={13} /></button></div></div></article>; }
function HotelCard({ hotel }: { hotel: typeof hotels[number] }) {
  const sizeClass = hotel.size === 'large' ? 'hotel-large' : 'hotel-small';
  return <article className={`hotel-card ${sizeClass}`}><img src={hotel.image.src} alt={hotel.image.alt} loading="lazy" /><div className="hotel-content"><div className="hotel-cat">{hotel.cat}</div><h3>{hotel.name}</h3><div className="hotel-meta"><span><MapPin size={12} /> {hotel.place} · <Star size={12} fill="currentColor" /> {hotel.rating}</span><b>{formatPrice(hotel.price)}<small style={{ fontSize: 10, display: 'block', color: 'rgba(255,255,255,.5)' }}>/ night</small></b></div></div></article>;
}
function Article({ title, category, image }: { title: string; category: string; image: ImageAsset }) { return <article className="article-row"><img src={image.src} alt={image.alt} loading="lazy" /><div><span>{category}</span><h3>{title}</h3><button className="text-link">Read story <ArrowRight size={14} /></button></div></article>; }
function FooterColumn({ title, links }: { title: string; links: string[] }) { return <div className="footer-column"><h3>{title}</h3>{links.map((link: string) => <button key={link}>{link}</button>)}</div>; }

export default App;
