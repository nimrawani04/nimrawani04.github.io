import { useState, useMemo, useRef, useEffect, useLayoutEffect, memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { 
  Calendar, 
  FolderHeart, 
  Heart, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Layers, 
  Image as ImageIcon,
  Info
} from "lucide-react";

// Shared IntersectionObserver singleton — avoids creating 28+ separate observers
const observerCallbacks = new WeakMap<Element, () => void>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        });
      },
      { rootMargin: "300px" }
    );
  }
  return sharedObserver;
}

// Optimized lazy-loading image — uses shared observer + native loading="lazy"
const LazyImage = memo(({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const imgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const observer = getSharedObserver();
    observerCallbacks.set(el, () => setIsVisible(true));
    observer.observe(el);
    return () => {
      observerCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, []);

  return (
    <div ref={imgRef} className={`${className ?? ''} bg-pink-100/60`}>
      {isVisible && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={400}
          height={400}
          onLoad={() => setIsLoaded(true)}
          style={{ opacity: isLoaded ? 1 : 0, transition: reducedMotion ? 'none' : 'opacity 140ms ease-out' }}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
});

LazyImage.displayName = "LazyImage";

interface Photo {
  id: string;
  src: string;
  albumId: string;
  albumName: string;
  date: string;
  title: string;
  description?: string;
}

const PHOTOS: Photo[] = [
  { 
    id: "iot1", 
    src: "/gallery/IOT1.jpg", 
    albumId: "iot-workshop", 
    albumName: "IoT Workshop", 
    date: "18th October 2026", 
    title: "IoT Workshop", 
    description: "Hands-on workshop on IoT, Automation and Industry 5.0 at NIT Srinagar." 
  },
  { 
    id: "iot2", 
    src: "/gallery/IOT2.jpg", 
    albumId: "iot-workshop", 
    albumName: "IoT Workshop", 
    date: "18th October 2026", 
    title: "IoT Workshop", 
    description: "Practical session covering microcontrollers, sensors, and industrial automation." 
  },
  { 
    id: "iot3", 
    src: "/gallery/IOT3.jpg", 
    albumId: "iot-workshop", 
    albumName: "IoT Workshop", 
    date: "18th October 2026", 
    title: "IoT Workshop", 
    description: "Hardware interfacing, sensor calibration, and simulation exercises." 
  },
  { 
    id: "kcet1", 
    src: "/gallery/kcet1.jpeg", 
    albumId: "synertech", 
    albumName: "Synertech", 
    date: "9th-10th May 2026", 
    title: "Synertech", 
    description: "Pitching our AI solution at the Synertech Hackathon." 
  },
  { 
    id: "kcet2", 
    src: "/gallery/kcet2.jpeg", 
    albumId: "synertech", 
    albumName: "Synertech", 
    date: "9th-10th May 2026", 
    title: "Synertech", 
    description: "Giving live demonstrations of the product prototype to the judging panel." 
  },
  { 
    id: "kcet3", 
    src: "/gallery/kcet3.jpeg", 
    albumId: "synertech", 
    albumName: "Synertech", 
    date: "9th-10th May 2026", 
    title: "Synertech", 
    description: "A memorable moment celebrating our team's effort at the hackathon." 
  },
  { 
    id: "cursor1", 
    src: "/gallery/cursor.jpg", 
    albumId: "cursor-hackathon", 
    albumName: "Cursor Hackathon", 
    date: "28-29th March 2026", 
    title: "Cursor Hackathon", 
    description: "Pair programming and writing clean React components during the 24-hour sprint." 
  },
  { 
    id: "cursor2", 
    src: "/gallery/cursor2.jpg", 
    albumId: "cursor-hackathon", 
    albumName: "Cursor Hackathon", 
    date: "28-29th March 2026", 
    title: "Cursor Hackathon", 
    description: "Finishing the final user interface dashboard right before the submission deadline." 
  },
  { 
    id: "bis1", 
    src: "/gallery/bis1.jpeg", 
    albumId: "standard-a-thon", 
    albumName: "Standard-a-Thon Hackathon", 
    date: "14th March 2026", 
    title: "Standard-a-Thon Hackathon", 
    description: "Receiving recognition and showcasing our solution at Standard-a-Thon." 
  },
  { 
    id: "foss1", 
    src: "/gallery/foss1.jpeg", 
    albumId: "foss-united", 
    albumName: "FOSS United", 
    date: "1st November 2025", 
    title: "FOSS United", 
    description: "Introducing our open-source AI project to the developer community." 
  },
  { 
    id: "foss2", 
    src: "/gallery/foss2.jpeg", 
    albumId: "foss-united", 
    albumName: "FOSS United", 
    date: "1st November 2025", 
    title: "FOSS United", 
    description: "Answering engaging technical questions from attendees at the meetup." 
  },
  { 
    id: "frappe1", 
    src: "/gallery/frappe1.jpeg", 
    albumId: "frappe-workshop", 
    albumName: "Frappe Workshop", 
    date: "1st August 2026", 
    title: "Frappe Workshop", 
    description: "Deep dive into Frappe framework architecture and development." 
  },
  { 
    id: "frappe2", 
    src: "/gallery/frappe2.jpeg", 
    albumId: "frappe-workshop", 
    albumName: "Frappe Workshop", 
    date: "1st August 2026", 
    title: "Frappe Workshop", 
    description: "Hands-on application building and Frappe site setup." 
  },
  { 
    id: "frappe3", 
    src: "/gallery/frappe3.jpeg", 
    albumId: "frappe-workshop", 
    albumName: "Frappe Workshop", 
    date: "1st August 2026", 
    title: "Frappe Workshop", 
    description: "Collaborative problem solving and setup verification session." 
  },
  { 
    id: "pc1", 
    src: "/gallery/pc1.jpg", 
    albumId: "pre-conference", 
    albumName: "Pre-Conference", 
    date: "17th June 2026", 
    title: "Pre-Conference", 
    description: "Setting up tools and aligning with presenters before the main sessions." 
  },
  { 
    id: "pc2", 
    src: "/gallery/pc2.JPG", 
    albumId: "pre-conference", 
    albumName: "Pre-Conference", 
    date: "17th June 2026", 
    title: "Pre-Conference", 
    description: "Interactive session with industry leaders and academic researchers." 
  },
  { 
    id: "pc3", 
    src: "/gallery/pc3.JPG", 
    albumId: "pre-conference", 
    albumName: "Pre-Conference", 
    date: "17th June 2026", 
    title: "Pre-Conference", 
    description: "Hands-on setup workshop for applied artificial intelligence tools." 
  },
  { 
    id: "pc4", 
    src: "/gallery/pc4.JPG", 
    albumId: "pre-conference", 
    albumName: "Pre-Conference", 
    date: "17th June 2026", 
    title: "Pre-Conference", 
    description: "Collaborative knowledge sharing between delegates." 
  },
  { 
    id: "preconf", 
    src: "/gallery/preconf.jpeg", 
    albumId: "pre-conference", 
    albumName: "Pre-Conference", 
    date: "17th June 2026", 
    title: "Pre-Conference", 
    description: "Opening keynote introducing the topics for pre-conference workshops." 
  },
  { 
    id: "2c", 
    src: "/gallery/2c.jpg", 
    albumId: "pre-conference", 
    albumName: "Pre-Conference", 
    date: "17th June 2026", 
    title: "Pre-Conference", 
    description: "Connecting with attendees and organizers." 
  },
  { 
    id: "conf1_2", 
    src: "/gallery/conf1,2.jpg", 
    albumId: "conference-day-1", 
    albumName: "Conference Day 1", 
    date: "18th June 2026", 
    title: "Conference Day 1", 
    description: "Official inaugural ceremony of the applied AI international conference." 
  },
  { 
    id: "conf1_1", 
    src: "/gallery/conf1.1.jpg", 
    albumId: "conference-day-1", 
    albumName: "Conference Day 1", 
    date: "18th June 2026", 
    title: "Conference Day 1", 
    description: "Keynote presentation detailing upcoming advancements in deep learning models." 
  },
  { 
    id: "conf2_3", 
    src: "/gallery/conf2.3.JPG", 
    albumId: "conference-day-1", 
    albumName: "Conference Day 1", 
    date: "18th June 2026", 
    title: "Conference Day 1", 
    description: "Technical track showcasing research findings in natural language models." 
  },
  { 
    id: "conf2_4", 
    src: "/gallery/conf2.4.JPG", 
    albumId: "conference-day-1", 
    albumName: "Conference Day 1", 
    date: "18th June 2026", 
    title: "Conference Day 1", 
    description: "Exhibition stalls highlighting prototype solutions and poster presentations." 
  },
  { 
    id: "2_2c", 
    src: "/gallery/2.2c.jpg", 
    albumId: "conference-day-1", 
    albumName: "Conference Day 1", 
    date: "18th June 2026", 
    title: "Conference Day 1", 
    description: "Panel discussion with experts on AI safety and ethics." 
  },
  { 
    id: "conf2", 
    src: "/gallery/conf2.jpeg", 
    albumId: "conference-day-2", 
    albumName: "Conference Day 2", 
    date: "19th June 2026", 
    title: "Conference Day 2", 
    description: "Main track presentations on computer vision applications." 
  },
  { 
    id: "c2_4", 
    src: "/gallery/c2.4.jpg", 
    albumId: "conference-day-2", 
    albumName: "Conference Day 2", 
    date: "19th June 2026", 
    title: "Conference Day 2", 
    description: "Breakout sessions discussing AI integration workflows." 
  },
  { 
    id: "conf2_2", 
    src: "/gallery/conf2.2.jpg", 
    albumId: "conference-day-2", 
    albumName: "Conference Day 2", 
    date: "19th June 2026", 
    title: "Conference Day 2", 
    description: "Interactive session demonstrating edge AI hardware nodes." 
  },
  { 
    id: "3c", 
    src: "/gallery/3c.JPG", 
    albumId: "conference-day-2", 
    albumName: "Conference Day 2", 
    date: "19th June 2026", 
    title: "Conference Day 2", 
    description: "Valedictory function and certificate distribution ceremony." 
  },
  { 
    id: "3_2c", 
    src: "/gallery/3.2c.JPG", 
    albumId: "conference-day-2", 
    albumName: "Conference Day 2", 
    date: "19th June 2026", 
    title: "Conference Day 2", 
    description: "Group photo with conference organizers and attendees." 
  }
];

interface Album {
  id: string;
  name: string;
  coverImage: string;
  photoCount: number;
}

function PhotoTile({ desktop, photo, favorite, open, toggle }: {
  desktop: boolean; photo: Photo; favorite: boolean; open: (trigger: HTMLButtonElement) => void; toggle: () => void;
}) {
  return (
    <div className="photo-tile">
      <button className="photo-thumb" aria-label={`Open ${photo.title}`} onClick={event => {
          if (!desktop || event.detail === 0 || (event.nativeEvent as PointerEvent).pointerType === "touch") open(event.currentTarget);
          else event.currentTarget.focus();
        }}
        onDoubleClick={event => { if (desktop) open(event.currentTarget); }}>
        <LazyImage src={photo.src} alt={photo.title} className="w-full h-full" />
        <span>{photo.title}</span>
      </button>
      <button className="photo-heart" aria-label={`Favorite ${photo.title}`} aria-pressed={favorite} onClick={toggle}>
        <Heart size={14} fill={favorite ? "currentColor" : "none"} />
      </button>
    </div>
  );
}

export type PhotoCollection = "library" | "albums" | "favorites" | "search";
export const GalleryView = ({ desktop = false, collection, onCollectionChange }: {
  desktop?: boolean; collection?: PhotoCollection; onCollectionChange?: (tab: PhotoCollection) => void;
}) => {
  const [localTab, setLocalTab] = useState<PhotoCollection>("library");
  const galleryTab = collection ?? localTab;
  const setGalleryTab = onCollectionChange ?? setLocalTab;
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("portfolio-photo-favorites") ?? "null");
      if (Array.isArray(stored)) return stored.filter(id => PHOTOS.some(photo => photo.id === id));
    } catch { /* Storage may be unavailable in private browsing. */ }
    return ["kcet3", "cursor1"];
  });
  const [thumbnailColumns, setThumbnailColumns] = useState(3);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxList, setLightboxList] = useState<Photo[]>([]);

  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const nav = useRef<HTMLElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const fade = useRef<Animation | null>(null);
  const reducedMotion = useReducedMotion();
  const collectionPage = galleryTab === "albums" && selectedAlbumId ? selectedAlbumId : galleryTab;
  useLayoutEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0;
  }, [collectionPage]);

  const [showInfo, setShowInfo] = useState(false);
  const filmstrip = useRef<HTMLDivElement>(null);
  const desktopViewer = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const strip = filmstrip.current;
    const thumb = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (strip && thumb) strip.scrollLeft = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
  }, [lightboxIndex]);
  useEffect(() => { setLightboxIndex(null); }, [collectionPage]);
  const viewerOpen = lightboxIndex !== null;
  useLayoutEffect(() => {
    if (desktop && viewerOpen) {
      desktopViewer.current?.focus({ preventScroll: true });
      return () => { opener.current?.focus({ preventScroll: true }); };
    }
    const dialog = viewer.current;
    if (!viewerOpen || !dialog) return;
    dialog.showModal();
    if (!reducedMotion) {
      fade.current = dialog.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 150, easing: "ease-out", fill: "both",
      });
    }
    return () => {
      if (fade.current) {
        fade.current.onfinish = null;
        fade.current.cancel();
        fade.current = null;
      }
      dialog.close();
      const target = opener.current?.isConnected ? opener.current :
        nav.current?.querySelector<HTMLButtonElement>('button[aria-current="page"]');
      target?.focus({ preventScroll: true });
    };
  }, [viewerOpen, reducedMotion, desktop]);

  function closeViewer() {
    const animation = fade.current;
    if (!animation || reducedMotion || Number(animation.currentTime) <= 0) {
      setLightboxIndex(null);
      return;
    }
    if (animation.playbackRate < 0) return;
    animation.onfinish = () => setLightboxIndex(null);
    animation.reverse();
  }
  useEffect(() => {
    try { localStorage.setItem("portfolio-photo-favorites", JSON.stringify(favorites)); } catch { /* Keep session favorites in memory. */ }
  }, [favorites]);
  // 1. Group Photos by Date
  const dateGroups = useMemo(() => {
    const groups: { [key: string]: Photo[] } = {};
    PHOTOS.forEach((photo) => {
      if (!groups[photo.date]) {
        groups[photo.date] = [];
      }
      groups[photo.date].push(photo);
    });
    const orderedDates = [
      "18th October 2026",
      "1st August 2026",
      "19th June 2026",
      "18th June 2026",
      "17th June 2026",
      "9th-10th May 2026",
      "28-29th March 2026",
      "14th March 2026",
      "1st November 2025"
    ];
    
    return orderedDates.map(date => ({
      date,
      photos: groups[date] || []
    })).filter(g => g.photos.length > 0);
  }, []);

  // 2. Generate Albums list
  const albums = useMemo((): Album[] => {
    const albumsMap: { [key: string]: { name: string; images: string[] } } = {
      "iot-workshop": { name: "IoT Workshop", images: ["/gallery/IOT1.jpg", "/gallery/IOT2.jpg", "/gallery/IOT3.jpg"] },
      "frappe-workshop": { name: "Frappe Workshop", images: ["/gallery/frappe1.jpeg", "/gallery/frappe2.jpeg", "/gallery/frappe3.jpeg"] },
      "pre-conference": { name: "Pre-Conference", images: ["/gallery/pc1.jpg", "/gallery/pc2.JPG", "/gallery/pc3.JPG", "/gallery/pc4.JPG", "/gallery/preconf.jpeg", "/gallery/2c.jpg"] },
      "conference-day-1": { name: "Conference Day 1", images: ["/gallery/conf1,2.jpg", "/gallery/conf1.1.jpg", "/gallery/conf2.3.JPG", "/gallery/conf2.4.JPG", "/gallery/2.2c.jpg"] },
      "conference-day-2": { name: "Conference Day 2", images: ["/gallery/conf2.jpeg", "/gallery/c2.4.jpg", "/gallery/conf2.2.jpg", "/gallery/3c.JPG", "/gallery/3.2c.JPG"] },
      "foss-united": { name: "FOSS United", images: ["/gallery/foss1.jpeg", "/gallery/foss2.jpeg"] },
      "cursor-hackathon": { name: "Cursor Hackathon", images: ["/gallery/cursor.jpg", "/gallery/cursor2.jpg"] },
      "standard-a-thon": { name: "Standard-a-Thon Hackathon", images: ["/gallery/bis1.jpeg"] },
      "synertech": { name: "Synertech", images: ["/gallery/kcet1.jpeg", "/gallery/kcet2.jpeg", "/gallery/kcet3.jpeg"] },
    };

    return Object.entries(albumsMap).map(([id, data]) => ({
      id,
      name: data.name,
      coverImage: data.images[0],
      photoCount: data.images.length
    }));
  }, []);

  // Filtered photos for Favorites tab
  const favoritePhotos = useMemo(() => {
    return PHOTOS.filter(p => favorites.includes(p.id));
  }, [favorites]);

  // Filtered photos for Search tab
  const searchedPhotos = useMemo(() => {
    if (!searchQuery.trim()) return PHOTOS;
    const q = searchQuery.toLowerCase();
    return PHOTOS.filter(
      p => 
        p.title.toLowerCase().includes(q) || 
        p.albumName.toLowerCase().includes(q) || 
        p.date.toLowerCase().includes(q) || 
        (p.description && p.description.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Toggle favorite status
  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  // Open Lightbox
  const openLightbox = (photoList: Photo[], index: number, trigger: HTMLButtonElement) => {
    setShowInfo(false);
    opener.current = trigger;
    setLightboxList(photoList);
    setLightboxIndex(index);
  };

  const currentLightboxPhoto = lightboxIndex !== null ? lightboxList[lightboxIndex] : null;

  const navigateLightbox = (direction: "next" | "prev", e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    let nextIndex = direction === "next" ? lightboxIndex + 1 : lightboxIndex - 1;
    if (nextIndex >= lightboxList.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = lightboxList.length - 1;
    setLightboxIndex(nextIndex);
  };

  const selectedAlbum = useMemo(() => {
    return albums.find(a => a.id === selectedAlbumId);
  }, [selectedAlbumId, albums]);

  const albumPhotos = useMemo(() => {
    if (!selectedAlbumId) return [];
    return PHOTOS.filter(p => p.albumId === selectedAlbumId);
  }, [selectedAlbumId]);

  return (
    <div className={`photos-app ${desktop ? "photos-desktop" : "photos-compact"}`}>
      
      {/* Top Bar Navigation */}
      <div className="photos-heading flex items-center justify-between px-5 py-3.5 bg-white/85 border-b border-pink-200/70 backdrop-blur-md sticky top-0 z-30">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
            <span>
              {galleryTab === "library" && "Photos Library"}
              {galleryTab === "albums" && (selectedAlbumId ? selectedAlbum?.name : "Albums")}
              {galleryTab === "favorites" && "Favorites"}
              {galleryTab === "search" && "Search Gallery"}
            </span>
          </h2>
          <p className="text-[10px] text-pink-600/70 uppercase tracking-widest font-semibold mt-0.5">
            {galleryTab === "library" && `${PHOTOS.length} photos`}
            {galleryTab === "albums" && (selectedAlbumId ? `${albumPhotos.length} photos` : `${albums.length} albums`)}
            {galleryTab === "favorites" && `${favoritePhotos.length} photos`}
            {galleryTab === "search" && `${searchedPhotos.length} photos`}
          </p>
        </div>

        {desktop && (galleryTab !== "albums" || selectedAlbumId) && (
          <label className="mac-photo-zoom">Size
            <input type="range" min="2" max="5" value={7 - thumbnailColumns} aria-label="Thumbnail size"
              onChange={event => setThumbnailColumns(7 - Number(event.target.value))} />
          </label>
        )}
        {/* Back Button if in album detail view */}
        {galleryTab === "albums" && selectedAlbumId && (
          <button
            onClick={() => setSelectedAlbumId(null)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-pink-100 hover:bg-pink-200 border border-pink-200 text-pink-700 rounded-xl transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Back to Albums
          </button>
        )}
      </div>

      {/* Main Content Area */}
      <div className="photos-scroll" ref={scroll}>
        <motion.div key={collectionPage}
          initial={reducedMotion ? false : { opacity: 0.68, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.15, ease: "easeOut" }}>
          
          {/* TAB 1: LIBRARY (DATE-WISE) */}
          {galleryTab === "library" && (
            <div className="space-y-6">
              {dateGroups.map((group) => (
                <div key={group.date} className="space-y-3">
                  {/* Sticky Date Title */}
                  <div className="photo-date-heading">
                    <span className="text-[13px] font-semibold text-slate-800 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {group.date}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {group.photos.length} Photo{group.photos.length > 1 ? "s" : ""}
                    </span>
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3" style={desktop ? { gridTemplateColumns: `repeat(${thumbnailColumns}, minmax(0, 1fr))` } : undefined}>
                    {group.photos.map((photo, index) => (
                      <PhotoTile desktop={desktop} key={photo.id} photo={photo} favorite={favorites.includes(photo.id)}
                        open={trigger => openLightbox(group.photos, index, trigger)} toggle={() => toggleFavorite(photo.id)} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: ALBUMS */}
          {galleryTab === "albums" && (
            <div>
              {!selectedAlbumId ? (
                /* Album Grid */
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-pink-200/70 pb-1.5">
                    <span className="text-xs font-black text-pink-900 uppercase tracking-widest">My Albums</span>
                    <span className="text-[10px] text-pink-600 font-bold bg-pink-100 px-2 py-0.5 rounded-full border border-pink-200">{albums.length} Albums</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {albums.map((album) => (
                      <button
                        key={album.id}
                        onClick={() => setSelectedAlbumId(album.id)}
                        className="group flex flex-col cursor-pointer text-left hover:-translate-y-1 transition-transform duration-200"
                      >
                        <div className="relative aspect-square bg-white rounded-2xl border border-pink-200/90 overflow-hidden shadow-sm group-hover:shadow-md group-hover:shadow-pink-200/50 group-hover:border-pink-300 transition-all duration-300">
                          <div className="absolute inset-0 bg-gradient-to-t from-pink-950/40 via-transparent to-transparent z-10" />

                          <LazyImage
                            src={album.coverImage}
                            alt={album.name}
                            className="w-full h-full"
                          />

                          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-white/90 rounded-full text-[9px] font-bold text-pink-700 border border-pink-200 backdrop-blur-xs flex items-center gap-1 z-20 shadow-xs">
                            <Layers className="w-2.5 h-2.5" />
                            {album.photoCount}
                          </div>
                        </div>

                        <div className="mt-2.5 px-1">
                          <h4 className="text-xs font-bold text-slate-800 group-hover:text-pink-600 transition-colors line-clamp-1">{album.name}</h4>
                          <p className="text-[10px] text-pink-600/70 font-semibold mt-0.5">{album.photoCount} Photos</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Album Details View */
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-pink-700 pb-2 border-b border-pink-200/70">
                    <button onClick={() => setSelectedAlbumId(null)}>Albums</button>
                    <span>/</span>
                    <span className="text-slate-800">{selectedAlbum?.name}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5" style={desktop ? { gridTemplateColumns: `repeat(${thumbnailColumns}, minmax(0, 1fr))` } : undefined}>
                    {albumPhotos.map((photo, index) => (
                      <PhotoTile desktop={desktop} key={photo.id} photo={photo} favorite={favorites.includes(photo.id)}
                        open={trigger => openLightbox(albumPhotos, index, trigger)} toggle={() => toggleFavorite(photo.id)} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: FAVORITES */}
          {galleryTab === "favorites" && (
            <div className="space-y-4">
              {favoritePhotos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-pink-400 space-y-3">
                  <div className="p-4 rounded-full bg-pink-100 border border-pink-200 text-pink-500">
                    <FolderHeart className="w-8 h-8 opacity-80" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-slate-800">No Favorites Yet</p>
                    <p className="text-xs text-pink-600/70 mt-1 max-w-[260px]">Tap the heart icon on any photo in the library to save your favorite project moments here.</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5" style={desktop ? { gridTemplateColumns: `repeat(${thumbnailColumns}, minmax(0, 1fr))` } : undefined}>
                  {favoritePhotos.map((photo, index) => (
                      <PhotoTile desktop={desktop} key={photo.id} photo={photo} favorite={favorites.includes(photo.id)}
                        open={trigger => openLightbox(favoritePhotos, index, trigger)} toggle={() => toggleFavorite(photo.id)} />
                    ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SEARCH */}
          {galleryTab === "search" && (
            <div className="space-y-4">
              {/* Search input container */}
              <div className="relative">
                <Search className="w-4 h-4 text-pink-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by title, event, technology or date..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-white border border-pink-200 rounded-xl text-xs font-medium placeholder-pink-400 text-slate-800 outline-none focus:border-pink-400 transition-colors focus:ring-2 focus:ring-pink-100"
                />
                {searchQuery && (
                  <button
                    aria-label="Clear search" onClick={() => setSearchQuery("")}
                    className="p-1 text-pink-400 hover:text-pink-600 absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {searchedPhotos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-pink-400 space-y-2">
                  <p className="text-sm font-bold text-slate-800">No Matches Found</p>
                  <p className="text-xs text-pink-600/70">Try searching for keywords like &quot;synertech&quot;, &quot;cursor&quot;, &quot;IoT&quot;, or &quot;FOSS&quot;</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[10px] text-pink-600 uppercase tracking-wider font-bold">
                    Found {searchedPhotos.length} Match{searchedPhotos.length > 1 ? "es" : ""}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5" style={desktop ? { gridTemplateColumns: `repeat(${thumbnailColumns}, minmax(0, 1fr))` } : undefined}>
                    {searchedPhotos.map((photo, index) => (
                      <PhotoTile desktop={desktop} key={photo.id} photo={photo} favorite={favorites.includes(photo.id)}
                        open={trigger => openLightbox(searchedPhotos, index, trigger)} toggle={() => toggleFavorite(photo.id)} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        </motion.div>
      </div>

      {/* Bottom Tab Bar Navigation */}
      <nav ref={nav} className="photos-nav" aria-label="Photo collections">
        {([{ id: "library", name: "Library", Icon: ImageIcon }, { id: "albums", name: "Albums", Icon: Layers },
          { id: "favorites", name: "Favorites", Icon: Heart }, { id: "search", name: "Search", Icon: Search }] as const)
          .map(({ id, name, Icon }) => <button key={id} aria-current={galleryTab === id ? "page" : undefined}
            onClick={() => { setGalleryTab(id); setSelectedAlbumId(null); }}>
            <Icon size={17} />{name}
          </button>)}
      </nav>

      {desktop && currentLightboxPhoto && (
        <section ref={desktopViewer} role="region" aria-label="Photo viewer" tabIndex={-1} className="mac-photo-detail"
          onKeyDown={event => {
            if (event.key === "Escape" || (event.key === " " && event.target === event.currentTarget)) {
              event.preventDefault(); closeViewer();
            } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault(); navigateLightbox(event.key === "ArrowLeft" ? "prev" : "next");
            }
          }}>
          <header className="mac-photo-tools">
            <button title="Back to collection" onClick={closeViewer}><ChevronLeft size={17} />Back</button>
            <div aria-live="polite"><strong>{currentLightboxPhoto.date}</strong><small>{currentLightboxPhoto.albumName}</small></div>
            <button aria-label="Favorite this photo" aria-pressed={favorites.includes(currentLightboxPhoto.id)} onClick={() => toggleFavorite(currentLightboxPhoto.id)}><Heart size={17} fill={favorites.includes(currentLightboxPhoto.id) ? "currentColor" : "none"} /></button>
            <button aria-label="Photo information" aria-expanded={showInfo} onClick={() => setShowInfo(!showInfo)}><Info size={17} /></button>
          </header>
          <div className="mac-photo-stage">
            <motion.img key={currentLightboxPhoto.id} initial={reducedMotion ? false : {opacity:.7}} animate={{opacity:1}} transition={{duration:.13}}
              src={currentLightboxPhoto.src} alt={currentLightboxPhoto.title} onDoubleClick={closeViewer} />
            {showInfo && <aside><strong>{currentLightboxPhoto.title}</strong><p>{currentLightboxPhoto.description}</p><small>{currentLightboxPhoto.date}</small></aside>}
          </div>
          <footer className="mac-photo-film">
            <button aria-label="Previous photo" onClick={() => navigateLightbox("prev")}><ChevronLeft size={17}/></button>
            <div ref={filmstrip}>{lightboxList.map((photo,index) => <button key={photo.id} aria-label={`View photo ${index+1}: ${photo.title}`} aria-current={index === lightboxIndex} onClick={() => setLightboxIndex(index)}>
              <img src={photo.src} alt="" loading="lazy" /></button>)}</div>
            <button aria-label="Next photo" onClick={() => navigateLightbox("next")}><ChevronRight size={17}/></button>
          </footer>
        </section>
      )}
      {!desktop && currentLightboxPhoto && (
          <dialog ref={viewer} aria-label="Photo viewer" className="photos-viewer"
            onCancel={event => { event.preventDefault(); closeViewer(); }}
            onKeyDown={event => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                navigateLightbox(event.key === "ArrowLeft" ? "prev" : "next");
              }
            }}>
            {/* Top Toolbar */}
            <div className="flex items-center justify-between py-3 px-4 text-pink-100">
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold tracking-widest text-pink-400 uppercase">{currentLightboxPhoto.albumName}</span>
                <span className="text-xs font-bold text-white">{currentLightboxPhoto.date}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  aria-label="Favorite this photo" aria-pressed={favorites.includes(currentLightboxPhoto.id)} onClick={() => toggleFavorite(currentLightboxPhoto.id)}
                  className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 text-pink-300 transition-colors"
                >
                  <Heart 
                    className={`w-4 h-4 ${favorites.includes(currentLightboxPhoto.id) ? "fill-pink-500 text-pink-500" : "text-pink-200"}`} 
                  />
                </button>

                <button
                  autoFocus onClick={closeViewer}
                  className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-pink-500/30 text-white transition-colors"
                  title="Close Lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Immersive Photo Viewer */}
            <div className="flex-grow flex items-center justify-between relative overflow-hidden px-4 md:px-12 my-auto">
              {lightboxList.length > 1 && (
                <button
                  aria-label="Previous photo" onClick={(e) => navigateLightbox("prev", e)}
                  className="absolute left-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all shadow-md group active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
                </button>
              )}

              <div className="w-full h-full max-h-[60vh] flex items-center justify-center">
                <motion.img
                  onDoubleClick={desktop ? closeViewer : undefined}
                  key={currentLightboxPhoto.id}
                  initial={reducedMotion ? false : { opacity: 0.65 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.12, ease: "easeOut" }}
                  src={currentLightboxPhoto.src}
                  alt={currentLightboxPhoto.title}
                  className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_50px_rgba(244,114,182,0.25)] border border-pink-400/20 select-none"
                />
              </div>

              {lightboxList.length > 1 && (
                <button
                  aria-label="Next photo" onClick={(e) => navigateLightbox("next", e)}
                  className="absolute right-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all shadow-md group active:scale-95"
                >
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              )}
            </div>

            {/* Bottom Metadata */}
            <div className="py-4 px-6 bg-pink-950/80 border border-pink-500/20 max-w-2xl mx-auto w-full rounded-2xl mb-2 backdrop-blur-md text-pink-100">
              <div className="flex gap-3 text-left items-start">
                <div className="p-2.5 rounded-xl bg-pink-500/20 border border-pink-400/30 text-pink-300 mt-1">
                  <Info className="w-4 h-4" />
                </div>
                <div>
                  <h3 aria-live="polite" className="text-sm font-bold text-white">{currentLightboxPhoto.title}</h3>
                  {currentLightboxPhoto.description && (
                    <p className="text-[11px] text-pink-200 mt-1 leading-relaxed">{currentLightboxPhoto.description}</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] font-bold text-pink-300">
                <span>{lightboxIndex + 1}</span>
                <span>/</span>
                <span>{lightboxList.length}</span>
              </div>
            </div>

          </dialog>
      )}

    </div>
  );
};
