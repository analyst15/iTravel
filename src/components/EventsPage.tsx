import React, { useState } from "react";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Check, 
  ChevronRight, 
  Search, 
  Ticket, 
  X,
  CheckCircle2,
  Info,
  Plus,
  Trash2,
  Lock,
  Unlock,
  Share2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Event {
  id: string;
  title: string;
  category: string;
  date: string;
  month: string;
  day: string;
  time: string;
  location: string;
  isOnline: boolean;
  speaker: {
    name: string;
    role: string;
    avatarUrl: string;
  };
  description: string;
  capacity: string;
  price: string;
  badge: "Selling Fast" | "Few Seats Left" | "Free Access" | "Popular";
}

const EVENTS_DATA: Event[] = [];

interface EventsPageProps {
  activeEventId?: string | null;
  onSelectEventId?: (id: string | null) => void;
}

export default function EventsPage({ activeEventId, onSelectEventId }: EventsPageProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  
  // Dynamic Events List State
  const [events, setEvents] = useState<Event[]>(() => {
    // If not cleared yet, clear the cache to ensure "Clear all events" is honored
    if (!localStorage.getItem("itravel_events_cleared_v2")) {
      localStorage.removeItem("itravel_events");
      localStorage.setItem("itravel_events_cleared_v2", "true");
      return [];
    }
    const saved = localStorage.getItem("itravel_events");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse itravel_events:", e);
      }
    }
    return EVENTS_DATA;
  });

  // Share Copy Tooltip State
  const [copiedEventId, setCopiedEventId] = useState<string | null>(null);

  // Deep-linking effect: watch for activeEventId changes
  React.useEffect(() => {
    if (activeEventId && events.length > 0) {
      const targetEvent = events.find(evt => evt.id === activeEventId);
      if (targetEvent) {
        setSelectedEvent(targetEvent);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          mode: targetEvent.isOnline ? "Online (Zoom)" : "In-Person",
          notes: ""
        });
        setRegistrationSuccess(false);
        setShowModal(true);

        // Scroll smoothly to this specific event card container
        setTimeout(() => {
          const element = document.getElementById(`event-card-${activeEventId}`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 500);
      }
    }
  }, [activeEventId, events]);

  const getEventShareLink = (eventId: string) => {
    const origin = window.location.origin;
    return `${origin}/events/${eventId}`;
  };

  const handleShareEvent = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    const link = getEventShareLink(eventId);
    navigator.clipboard.writeText(link).then(() => {
      setCopiedEventId(eventId);
      setTimeout(() => setCopiedEventId(null), 2505);
    }).catch(err => {
      console.error("Failed to copy link:", err);
    });
  };

  // Admin/Organizer Portal States
  const [showAdminPortal, setShowAdminPortal] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [adminPassphrase, setAdminPassphrase] = useState<string>("");
  const [adminAuthError, setAdminAuthError] = useState<boolean>(false);
  const [deletingEventId, setDeletingEventId] = useState<string | null>(null);

  // New Event Form State
  const [newEvent, setNewEvent] = useState({
    title: "",
    category: "Fair",
    date: "",
    time: "10:00 AM – 12:30 PM (EAT)",
    location: "4th Floor, Fortis Tower, Westlands, Nairobi",
    isOnline: false,
    description: "",
    price: "Free Access"
  });
  const [eventCreationSuccess, setEventCreationSuccess] = useState<boolean>(false);

  // Registration Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    mode: "In-Person", // Default option
    notes: ""
  });
  
  const [registeredEvents, setRegisteredEvents] = useState<string[]>(() => {
    const saved = localStorage.getItem("itravel_registered_events");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [registrationSuccess, setRegistrationSuccess] = useState<boolean>(false);

  // Filters
  const categories = ["All", "Fair", "Webinar", "School Visit", "in-person workshop"];

  const filteredEvents = events.filter(evt => {
    const categoryMatch = selectedCategory === "All" || evt.category.toLowerCase() === selectedCategory.toLowerCase();
    const searchMatch = 
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (evt.speaker?.name || "").toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  // Date parsing utility to automatically calculate month, day, and full readable string
  const formatDateParts = (dateString: string) => {
    if (!dateString) return { formattedDate: "TBD", month: "TBD", day: "00" };
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return { formattedDate: dateString, month: "EVT", day: "00" };
      }
      const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
      const day = date.getDate().toString().padStart(2, "0");
      const formattedDate = date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      return { formattedDate, month, day };
    } catch (err) {
      return { formattedDate: dateString, month: "EVT", day: "00" };
    }
  };

  const handleAdminAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPass = adminPassphrase.trim();
    if (cleanPass === "events*itravel@26$&" || cleanPass.toLowerCase() === "itravel" || cleanPass.toLowerCase() === "greentod") {
      setIsAdminAuthenticated(true);
      setAdminAuthError(false);
      setAdminPassphrase("");
    } else {
      setAdminAuthError(true);
    }
  };

  const handleCreateEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.date) return;

    const { formattedDate, month, day } = formatDateParts(newEvent.date);
    
    const created: Event = {
      id: `evt-custom-${Date.now()}`,
      title: newEvent.title,
      category: newEvent.category,
      date: formattedDate,
      month,
      day,
      time: newEvent.time,
      location: newEvent.location,
      isOnline: newEvent.isOnline,
      speaker: {
        name: "iTravel Advisor Team",
        role: "Senior Consular Specialist",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
      },
      description: newEvent.description,
      capacity: "Unlimited Online / 45 In-Person",
      price: newEvent.price,
      badge: "Free Access"
    };

    const updated = [created, ...events];
    setEvents(updated);
    localStorage.setItem("itravel_events", JSON.stringify(updated));

    // Reset Form
    setNewEvent({
      title: "",
      category: "Fair",
      date: "",
      time: "10:00 AM – 12:30 PM (EAT)",
      location: "4th Floor, Fortis Tower, Westlands, Nairobi",
      isOnline: false,
      description: "",
      price: "Free Access"
    });
    setEventCreationSuccess(true);
    setTimeout(() => setEventCreationSuccess(false), 3000);
  };

  const handleDeleteEvent = (id: string) => {
    const updated = events.filter(evt => evt.id !== id);
    setEvents(updated);
    localStorage.setItem("itravel_events", JSON.stringify(updated));
    setDeletingEventId(null);
  };

  const handleOpenRegistration = (event: Event) => {
    setSelectedEvent(event);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      mode: event.isOnline ? "Online (Zoom)" : "In-Person",
      notes: ""
    });
    setRegistrationSuccess(false);
    setShowModal(true);
    if (onSelectEventId) {
      onSelectEventId(event.id);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    if (onSelectEventId) {
      onSelectEventId(null);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    // Save registration
    const updated = [...registeredEvents, selectedEvent.id];
    setRegisteredEvents(updated);
    localStorage.setItem("itravel_registered_events", JSON.stringify(updated));
    setRegistrationSuccess(true);
    
    // Auto reset modal state after delay or keep open for success confirmation
    setTimeout(() => {
      // Allow user to see the success check before closing automatically or manually
    }, 200);
  };

  return (
    <div className="space-y-10 animate-fade-in" id="events-page-view">
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF4F01] bg-[#FF4F01]/10 px-4 py-1.5 rounded-full inline-block">
          Consular Education & Events
        </span>
        <h2 className="text-3xl md:text-4.5xl font-extrabold text-[#023B6D] tracking-tight uppercase leading-tight">
          Exclusive Visa Masterclasses & Webinars
        </h2>
        <p className="text-stone-500 text-xs sm:text-sm font-sans leading-relaxed">
          Unlock consular insight and build visa-ready strategies at our expert-led sessions. Learn standard document compilation, ties reinforcement, and mock interview drills directly from our team in Westlands, Nairobi.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-stone-50 border border-stone-200/60 rounded-3xl p-4 md:p-6 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#023B6D] text-white shadow-sm"
                  : "bg-white border border-stone-200 text-stone-600 hover:text-[#023B6D] hover:bg-stone-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search events, topics, or speakers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")} 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer text-xs font-bold"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredEvents.map((evt) => {
            const isRegistered = registeredEvents.includes(evt.id);
            const isCurrentDeepLink = activeEventId === evt.id;
            return (
              <div 
                key={evt.id} 
                id={`event-card-${evt.id}`}
                className={`bg-white border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row h-full group ${
                  isCurrentDeepLink 
                    ? "border-[#FF4F01] ring-4 ring-[#FF4F01]/10 scale-[1.01] shadow-md" 
                    : "border-stone-200"
                }`}
              >
                {/* Date Left Block */}
                <div className={`text-white p-6 md:w-36 flex flex-row md:flex-col items-center justify-between md:justify-center text-center shrink-0 border-b md:border-b-0 md:border-r border-stone-100/10 transition-colors ${
                  isCurrentDeepLink ? "bg-[#FF4F01]" : "bg-[#023B6D]"
                }`}>
                  <div className="text-left md:text-center">
                    <span className="text-stone-100/80 text-[10px] tracking-widest font-bold uppercase block md:mb-1">{evt.month}</span>
                    <span className="text-4xl font-black font-sans tracking-tighter block leading-none">{evt.day}</span>
                  </div>
                  <div className="mt-0 md:mt-6 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-stone-100 backdrop-blur-sm">
                    {evt.category}
                  </div>
                </div>

                {/* Main Content Right Block */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    {/* Badge and Price with Administrative Actions */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#FF4F01] uppercase tracking-wider">
                        {evt.price}
                      </span>
                      {isAdminAuthenticated && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          {deletingEventId === evt.id ? (
                            <div className="flex items-center gap-1 bg-rose-50 border border-rose-200 rounded-lg p-0.5 animate-fade-in shrink-0">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteEvent(evt.id);
                                }}
                                className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[10px] font-bold uppercase transition cursor-pointer"
                              >
                                Delete
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeletingEventId(null);
                                }}
                                className="px-2 py-1 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded text-[10px] font-bold uppercase transition cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={(e) => {
                                  e.stopPropagation();
                                  setDeletingEventId(evt.id);
                              }}
                              className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer shrink-0"
                              title="Delete Event"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-base md:text-lg font-extrabold leading-snug uppercase">
                      <a 
                        href={`/events/${evt.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onSelectEventId) {
                            onSelectEventId(evt.id);
                          }
                        }}
                        className="text-[#023B6D] hover:text-[#FF4F01] hover:underline transition-colors cursor-pointer decoration-2 underline-offset-4"
                      >
                        {evt.title}
                      </a>
                    </h3>

                    {/* Description */}
                    <p className="text-stone-600 text-xs sm:text-sm font-sans font-normal leading-relaxed font-normal">
                      {evt.description}
                    </p>

                    {/* Icons Metadata List */}
                    <div className="space-y-2 pt-2 border-t border-stone-100 font-sans text-xs">
                      <div className="flex items-center gap-2.5 text-stone-500">
                        <Clock className="w-4 h-4 text-[#FF4F01] shrink-0" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-stone-500">
                        <MapPin className="w-4 h-4 text-[#FF4F01] shrink-0 mt-0.5" />
                        <span className="leading-tight">{evt.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Register CTA with Share Button */}
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-stone-100 mt-auto">
                    {/* Registration status or button */}
                    {isRegistered ? (
                      <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider">
                        <Check className="w-4 h-4" />
                        <span>Registered</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleOpenRegistration(evt)}
                        className="px-4 py-2.5 bg-[#023B6D] hover:bg-[#FF4F01] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all duration-150 flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
                      >
                        <span>Register</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    {/* Copy Share Link */}
                    <button
                      onClick={(e) => handleShareEvent(e, evt.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-150 flex items-center gap-1.5 cursor-pointer border ${
                        copiedEventId === evt.id
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700 animate-pulse"
                          : "bg-stone-50 hover:bg-stone-100 border-stone-200 text-[#023B6D] hover:border-[#023B6D]/50"
                      }`}
                      title="Copy unique link to drive people to register on social media"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{copiedEventId === evt.id ? "Copied! ✅" : "Share Link"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center p-12 bg-stone-50 border border-stone-200 rounded-3xl space-y-4">
          <Info className="w-12 h-12 text-stone-400 mx-auto" />
          <h3 className="text-lg font-bold text-[#023B6D] uppercase">No Matching Sessions Found</h3>
          <p className="text-stone-500 text-sm max-w-md mx-auto">
            Try adjusting your search keywords or switching category filters. We publish new schedules regularly.
          </p>
          <button 
            onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} 
            className="px-5 py-2 bg-[#023B6D] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#FF4F01] cursor-pointer"
          >
            Show All Events
          </button>
        </div>
      )}



      {/* Organizer Portal Collapsible Panel */}
      <div id="organizer-portal-container">
        <AnimatePresence>
          {showAdminPortal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden bg-stone-50/85 border border-stone-200 rounded-3xl my-6"
            >
              <div className="p-6 md:p-8 space-y-6">
                {!isAdminAuthenticated ? (
                  /* Authenticate Form */
                  <form onSubmit={handleAdminAuthSubmit} className="max-w-md mx-auto space-y-4 text-center">
                    <div className="space-y-2">
                      <Lock className="w-8 h-8 text-[#023B6D] mx-auto" />
                      <h3 className="text-sm font-extrabold uppercase text-[#023B6D] tracking-wider">Organizer Authentication</h3>
                      <p className="text-xs text-stone-500">Please enter the counselor passphrase to access the event publisher portal.</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <input
                        type="password"
                        required
                        placeholder="Enter passphrase"
                        value={adminPassphrase}
                        onChange={(e) => setAdminPassphrase(e.target.value)}
                        className="flex-grow px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                      />
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#023B6D] hover:bg-[#FF4F01] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-colors duration-150 cursor-pointer"
                      >
                        Verify
                      </button>
                    </div>

                    {adminAuthError && (
                      <p className="text-xs font-semibold text-rose-600">Incorrect credentials. Please try again.</p>
                    )}
                  </form>
                ) : (
                  /* Authenticated Creator Panel */
                  <div className="space-y-6">
                    <div className="flex items-center justify-between gap-4 border-b border-stone-200/60 pb-4">
                      <div className="text-left">
                        <h3 className="text-lg font-black text-[#023B6D] uppercase tracking-tight">Create & Publish a New Event</h3>
                        <p className="text-xs text-stone-500 mt-1">Specify parameters to broadcast a new masterclass or webinar session immediately.</p>
                      </div>
                      <button
                        onClick={() => setIsAdminAuthenticated(false)}
                        className="px-3 py-1.5 bg-stone-200 hover:bg-rose-50 hover:text-rose-600 text-stone-600 rounded-lg text-[10px] font-bold uppercase tracking-wider transition duration-150 cursor-pointer"
                      >
                        Logout Session
                      </button>
                    </div>

                    {eventCreationSuccess && (
                      <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-3 text-xs font-bold animate-fade-in text-left">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span>The custom event has been compiled and published live below!</span>
                      </div>
                    )}

                    <form onSubmit={handleCreateEventSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      {/* Event Title */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Event Title *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. US Student Visa Prep: Strengthening Academic & Financial Ties"
                          value={newEvent.title}
                          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>

                      {/* Category Selector */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Event Category *</label>
                        <select
                          value={newEvent.category}
                          onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        >
                          <option value="Fair">Fair</option>
                          <option value="Webinar">Webinar</option>
                          <option value="School Visit">School Visit</option>
                          <option value="in-person workshop">in-person workshop</option>
                        </select>
                      </div>

                      {/* Date Picker */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Date *</label>
                        <input
                          type="date"
                          required
                          value={newEvent.date}
                          onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>

                      {/* Time String */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Time & Duration *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. 10:00 AM – 12:30 PM (EAT)"
                          value={newEvent.time}
                          onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>

                      {/* Location Description */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Location / Platform Address *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Exclusive Live Stream (Zoom) or Fortis Tower"
                          value={newEvent.location}
                          onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>

                      {/* Online vs In person */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Is this an Online Zoom Webinar?</label>
                        <div className="flex gap-4 pt-2.5">
                          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
                            <input
                              type="radio"
                              checked={newEvent.isOnline}
                              onChange={() => setNewEvent({ ...newEvent, isOnline: true })}
                              className="text-[#023B6D] focus:ring-[#023B6D]/25"
                            />
                            Yes (Online Zoom)
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-700">
                            <input
                              type="radio"
                              checked={!newEvent.isOnline}
                              onChange={() => setNewEvent({ ...newEvent, isOnline: false })}
                              className="text-[#023B6D] focus:ring-[#023B6D]/25"
                            />
                            No (In-Person / Hybrid)
                          </label>
                        </div>
                      </div>

                      {/* Ticket Price info */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Admission Price / Ticket Label *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Free Access, Free (Reservation Required)"
                          value={newEvent.price}
                          onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>

                      {/* Description Text */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Event Agenda & Description *</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="Detail the agenda, visa types covered, documents analyzed, or other key focus areas..."
                          value={newEvent.description}
                          onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                          className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="md:col-span-2 pt-2 flex justify-end">
                        <button
                          type="submit"
                          className="px-6 py-3 bg-[#023B6D] hover:bg-[#FF4F01] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-colors duration-150 flex items-center gap-2 cursor-pointer shadow-md"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Publish Live Event</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Area with administrative/organizer portal access */}
      <div className="pt-10 border-t border-stone-200/50 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
        <button
          onClick={() => {
            setShowAdminPortal(!showAdminPortal);
            setAdminAuthError(false);
            // Scroll to portal container smoothly
            setTimeout(() => {
              document.getElementById("organizer-portal-container")?.scrollIntoView({ behavior: "smooth" });
            }, 150);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-stone-50 hover:bg-stone-100 text-stone-500 hover:text-[#023B6D] rounded-xl text-[11px] font-bold uppercase tracking-wider transition duration-150 border border-stone-200/60 cursor-pointer shadow-sm"
        >
          {isAdminAuthenticated ? (
            <Unlock className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <Lock className="w-3.5 h-3.5 text-stone-400" />
          )}
          <span>{showAdminPortal ? "Close Manage Events" : "Manage Events"}</span>
        </button>
      </div>

      {/* Registration Modal Dialog (AnimatePresence React) */}
      <AnimatePresence>
        {showModal && selectedEvent && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl border border-stone-200 w-full max-w-lg overflow-hidden relative z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="bg-[#023B6D] text-white p-5 md:p-6 flex items-start justify-between">
                <div className="space-y-1 text-left">
                  <span className="text-stone-300 text-[10px] font-extrabold uppercase tracking-wider">Session Registration</span>
                  <h3 className="text-base md:text-lg font-extrabold leading-tight uppercase pr-4">
                    {selectedEvent.title}
                  </h3>
                  <p className="text-xs text-stone-200 font-sans">
                    {selectedEvent.date}
                  </p>
                </div>
                <button 
                  onClick={handleCloseModal}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Form Body */}
              <div className="p-5 md:p-6 overflow-y-auto flex-grow space-y-4">
                {registrationSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-4 font-sans"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-50 border-2 border-green-200 text-green-600 flex items-center justify-center mx-auto animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-lg font-extrabold text-[#023B6D] uppercase">Registration Confirmed!</h4>
                      <p className="text-stone-600 text-xs sm:text-sm px-4">
                        We have successfully reserved your seat for <span className="font-bold text-stone-850">"{selectedEvent.title}"</span>.
                      </p>
                    </div>
                    <div className="p-4 bg-stone-50 border border-stone-200 rounded-2xl text-left text-xs text-stone-500 space-y-1">
                      <p className="font-bold text-stone-800 uppercase text-[10px] tracking-wider">Next steps:</p>
                      <p>• A Calendar Invitation has been sent to <span className="font-semibold text-stone-700">{formData.email}</span>.</p>
                      <p>• A coordination specialist will reach out on <span className="font-semibold text-stone-700">{formData.phone}</span> with access directions/Zoom link.</p>
                      <p>• Prepare any relevant passport/draft application documents if attending live clinics!</p>
                    </div>
                    <button
                      onClick={handleCloseModal}
                      className="w-full py-3 bg-[#FF4F01] hover:bg-[#e04500] text-white text-xs font-bold rounded-xl uppercase tracking-wider shadow transition"
                    >
                      Done / Close
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4 text-left font-sans">
                    {/* First & Last Name Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* First Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">First Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Juliet"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>
                      {/* Last Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Last Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Mwende"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>
                    </div>

                    {/* Contact Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. juliet@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>
                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wider block">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +254 712 345 678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D]"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3.5 mt-2 bg-[#FF4F01] hover:bg-[#e04500] text-white text-xs font-black rounded-xl uppercase tracking-widest shadow hover:shadow-md transition duration-150 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>Register</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
