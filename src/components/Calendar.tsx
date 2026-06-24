import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar as CalendarIcon,
  MapPin,
  Clock,
  User,
  Check,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Info,
  Users,
  X
} from "lucide-react";

interface ScheduleEvent {
  id: string;
  date: string; // YYYY-MM-DD
  time: string;
  title: string;
  location: string;
  category: "Performance" | "Lecture" | "Symposium" | "Masterclass";
  description: string;
  seatsTotal: number;
  seatsReserved: number;
}

interface Booking {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  organization: string;
  email: string;
  role: "Pianist" | "Conductor" | "Composer" | "Director of Music";
  description: string;
  status: "Pending Approval" | "Confirmed";
}

const initialEvents: ScheduleEvent[] = [
  {
    id: "evt-oxford-2026",
    date: "2026-06-25",
    time: "14:00",
    title: "Lecture: Decolonizing Sonic Paradigms",
    location: "Oxford University Auditorium, UK",
    category: "Lecture",
    description: "Dr. Bakare outlines the linguistic structures of Yoruba drum patterns and how they dismantle Western academic assumptions about rhythm. RSVP to gain access to the live-stream and digital reading packet.",
    seatsTotal: 150,
    seatsReserved: 124,
  },
  {
    id: "evt-albert-2026",
    date: "2026-06-29",
    time: "19:30",
    title: "Symphony of the Savannah Premiere",
    location: "Royal Albert Hall, London, UK",
    category: "Performance",
    description: "A historic performance of Dr. Bakare's masterpiece by the Royal Philharmonic Orchestra, with Dr. Bakare himself conducting the first three movements.",
    seatsTotal: 300,
    seatsReserved: 282,
  },
  {
    id: "evt-berlin-master-2026",
    date: "2026-07-12",
    time: "10:00",
    title: "Conducting Masterclass: Orchestrating Polyrhythms",
    location: "Berlin Philharmonie, Germany",
    category: "Masterclass",
    description: "An intensive masterclass designed for young conductors seeking to master syncopation, complex tuplets, and cross-rhythm execution in modern orchestral repertoire.",
    seatsTotal: 50,
    seatsReserved: 48,
  },
  {
    id: "evt-berlin-congress-2026",
    date: "2026-07-18",
    time: "11:30",
    title: "Keynote Address: Ethnomusicology Congress",
    location: "University of Berlin, Germany",
    category: "Symposium",
    description: "Dr. Bakare delivers the opening keynote address on the structural linguistics of pan-African art music at the biennial Ethnomusicology Congress.",
    seatsTotal: 200,
    seatsReserved: 173,
  },
  {
    id: "evt-ny-lincoln-2026",
    date: "2026-08-05",
    time: "20:00",
    title: "Symphonic Suite No. 3 Showcase",
    location: "Lincoln Center, New York, USA",
    category: "Performance",
    description: "An open-air orchestral recital presenting selections from Dr. Bakare's early suite and new chamber commissions under the New York night sky.",
    seatsTotal: 400,
    seatsReserved: 391,
  },
  {
    id: "evt-abuja-gala-2026",
    date: "2026-08-20",
    time: "18:00",
    title: "Abuja Art Music Gala Concert",
    location: "National Theatre, Abuja, Nigeria",
    category: "Performance",
    description: "A major gala event co-organized with the Abuja Symphony Orchestra, blending high-classical orchestration with traditional Nigerian choral arrangements.",
    seatsTotal: 500,
    seatsReserved: 432,
  }
];

export function Calendar() {
  // Calendar Year is anchored at 2026 to align with the mock schedule and current time
  const [currentYear] = useState(2026);
  const [currentMonthIdx, setCurrentMonthIdx] = useState(5); // June is index 5
  const [selectedDate, setSelectedDate] = useState<string>("2026-06-25");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [rsvps, setRsvps] = useState<Record<string, { name: string; email: string; guests: number }>>({});
  
  // RSVP Form Modal State
  const [activeFormEvent, setActiveFormEvent] = useState<ScheduleEvent | null>(null);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formGuests, setFormGuests] = useState(1);

  // Detail Modal State
  const [detailEvent, setDetailEvent] = useState<ScheduleEvent | null>(null);
  const [isReservingInline, setIsReservingInline] = useState(false);

  // Booking State and Form
  const [bookings, setBookings] = useState<Record<string, Booking>>({});
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingOrganization, setBookingOrganization] = useState("");
  const [bookingRole, setBookingRole] = useState<"Pianist" | "Conductor" | "Composer" | "Director of Music">("Pianist");
  const [bookingDescription, setBookingDescription] = useState("");

  // Sync details modal with reservation details and reset form toggle on event shift
  useEffect(() => {
    if (detailEvent) {
      setIsReservingInline(false);
      const existingRsvp = rsvps[detailEvent.id];
      if (existingRsvp) {
        setFormName(existingRsvp.name);
        setFormEmail(existingRsvp.email);
        setFormGuests(existingRsvp.guests);
      } else {
        setFormName("");
        setFormEmail("");
        setFormGuests(1);
      }
    }
  }, [detailEvent, rsvps]);

  const handleInlineRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailEvent || !formName || !formEmail) return;

    const newRsvps = {
      ...rsvps,
      [detailEvent.id]: {
        name: formName,
        email: formEmail,
        guests: formGuests,
      }
    };

    saveRsvps(newRsvps);
    setIsReservingInline(false);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Load RSVP records from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("bakare_events_rsvps");
      if (stored) {
        setRsvps(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse RSVPs", e);
    }
  }, []);

  // Save RSVPs to localStorage
  const saveRsvps = (newRsvps: Record<string, any>) => {
    setRsvps(newRsvps);
    try {
      localStorage.setItem("bakare_events_rsvps", JSON.stringify(newRsvps));
    } catch (e) {
      console.error("Failed to save RSVPs", e);
    }
  };

  // Load bookings from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("bakare_bookings");
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse bookings", e);
    }
  }, []);

  const saveBookings = (newBookings: Record<string, Booking>) => {
    setBookings(newBookings);
    try {
      localStorage.setItem("bakare_bookings", JSON.stringify(newBookings));
    } catch (e) {
      console.error("Failed to save bookings", e);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !bookingName || !bookingEmail) return;

    const newBooking: Booking = {
      id: `booking-${selectedDate}`,
      date: selectedDate,
      name: bookingName,
      organization: bookingOrganization,
      email: bookingEmail,
      role: bookingRole,
      description: bookingDescription,
      status: "Confirmed",
    };

    const updatedBookings = {
      ...bookings,
      [selectedDate]: newBooking,
    };

    saveBookings(updatedBookings);

    // reset form
    setBookingName("");
    setBookingEmail("");
    setBookingOrganization("");
    setBookingDescription("");
    setIsBookingFormOpen(false);
  };

  const handleCancelBooking = (dateStr: string) => {
    const updated = { ...bookings };
    delete updated[dateStr];
    saveBookings(updated);
  };

  // Days in month calculator
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get the starting day of the month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonthIdx, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonthIdx, currentYear);

  // Month navigation
  const handlePrevMonth = () => {
    if (currentMonthIdx > 0) {
      setCurrentMonthIdx(currentMonthIdx - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIdx < 11) {
      setCurrentMonthIdx(currentMonthIdx + 1);
    }
  };

  // Date formatting helpers
  const getFormattedDateString = (day: number) => {
    const mm = String(currentMonthIdx + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    return `${currentYear}-${mm}-${dd}`;
  };

  // Check if a date string has events
  const getEventsForDate = (dateStr: string) => {
    return initialEvents.filter(e => e.date === dateStr);
  };

  // Handle RSVP registration
  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeFormEvent || !formName || !formEmail) return;

    const newRsvps = {
      ...rsvps,
      [activeFormEvent.id]: {
        name: formName,
        email: formEmail,
        guests: formGuests,
      }
    };

    saveRsvps(newRsvps);

    // Clear form and close modal
    setFormName("");
    setFormEmail("");
    setFormGuests(1);
    setActiveFormEvent(null);
  };

  const handleCancelRsvp = (eventId: string) => {
    const updated = { ...rsvps };
    delete updated[eventId];
    saveRsvps(updated);
  };

  // Render month grid days
  const calendarCells = [];
  // Empty slots for leading offset
  for (let i = 0; i < firstDay; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="h-10 md:h-12 bg-transparent border border-transparent" />);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = getFormattedDateString(day);
    const dayEvents = getEventsForDate(dateStr);
    const hasEvents = dayEvents.length > 0;
    const isSelected = dateStr === selectedDate;
    const hasBooking = !!bookings[dateStr];

    calendarCells.push(
      <button
        key={`day-${day}`}
        onClick={() => {
          setSelectedDate(dateStr);
          setIsBookingFormOpen(false);
          if (hasEvents) {
            setDetailEvent(dayEvents[0]);
          }
        }}
        className={`h-10 md:h-12 border border-[#1A1A1A] relative flex flex-col items-center justify-center font-mono text-xs cursor-pointer transition-all ${
          isSelected 
            ? "bg-[#C4A484] text-[#0A0A0A] font-bold" 
            : hasEvents
              ? "bg-[#161616] text-[#E5E5E5] hover:bg-[#222] border-[#C4A484]/30"
              : hasBooking
                ? "bg-[#1f1a14] text-[#C4A484] border-[#C4A484]/40 hover:bg-[#2c241c]"
                : "text-[#666] hover:bg-[#111] hover:text-[#aaa]"
        }`}
      >
        <span>{day}</span>
        {hasEvents && (
          <span 
            className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
              isSelected ? "bg-[#0A0A0A]" : "bg-[#C4A484]"
            }`} 
          />
        )}
        {hasBooking && !hasEvents && (
          <span 
            className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
              isSelected ? "bg-[#0A0A0A]" : "bg-amber-400"
            }`} 
          />
        )}
      </button>
    );
  }

  // Filter events list
  const filteredEvents = initialEvents.filter(event => {
    // Month filter
    const eventDate = new Date(event.date);
    const matchesMonth = eventDate.getMonth() === currentMonthIdx && eventDate.getFullYear() === currentYear;
    
    // Search filter
    const matchesSearch = searchQuery === "" || 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory = categoryFilter === "all" || 
      (categoryFilter === "performance" && event.category === "Performance") ||
      (categoryFilter === "lecture" && (event.category === "Lecture" || event.category === "Symposium" || event.category === "Masterclass"));

    return matchesMonth && matchesSearch && matchesCategory;
  });

  const selectedDateEvents = getEventsForDate(selectedDate);
  const selectedDateBooking = bookings[selectedDate];

  return (
    <section id="schedule" className="py-24 px-8 border-b border-[#262626] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#C4A484] mb-3">
            Academic & Performance Schedule
          </p>
          <h2 className="text-3xl md:text-4xl font-serif text-[#E5E5E5] tracking-tight">
            Performances & Academic Lectures
          </h2>
          <p className="text-xs text-[#888] font-sans mt-3 max-w-lg mx-auto">
            Explore and secure reservations for Dr. Bakare's global speaking engagements, symposia lectures, and symphonic concert debuts.
          </p>
        </div>

        {/* Searching & Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 bg-[#111] border border-[#222] p-4">
          
          {/* Keyword Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#555]" />
            <input
              type="text"
              placeholder="Search symposium, city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161616] border border-[#222] pl-9 pr-4 py-2 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] transition-colors placeholder:text-[#555]"
            />
          </div>

          {/* Category Dropdowns */}
          <div className="flex gap-2">
            <button
              onClick={() => setCategoryFilter("all")}
              className={`flex-1 text-[10px] uppercase tracking-widest font-mono py-2 border transition-all cursor-pointer ${
                categoryFilter === "all"
                  ? "border-[#C4A484] text-[#C4A484] bg-[#C4A484]/5"
                  : "border-[#222] text-[#888] hover:text-[#fff]"
              }`}
            >
              All Engagements
            </button>
            <button
              onClick={() => setCategoryFilter("performance")}
              className={`flex-1 text-[10px] uppercase tracking-widest font-mono py-2 border transition-all cursor-pointer ${
                categoryFilter === "performance"
                  ? "border-[#C4A484] text-[#C4A484] bg-[#C4A484]/5"
                  : "border-[#222] text-[#888] hover:text-[#fff]"
              }`}
            >
              Concerts
            </button>
            <button
              onClick={() => setCategoryFilter("lecture")}
              className={`flex-1 text-[10px] uppercase tracking-widest font-mono py-2 border transition-all cursor-pointer ${
                categoryFilter === "lecture"
                  ? "border-[#C4A484] text-[#C4A484] bg-[#C4A484]/5"
                  : "border-[#222] text-[#888] hover:text-[#fff]"
              }`}
            >
              Lectures
            </button>
          </div>

          {/* Display Info Summary */}
          <div className="flex items-center justify-end text-[11px] font-mono text-[#666] pr-2">
            Showing {filteredEvents.length} upcoming events in {monthNames[currentMonthIdx]}
          </div>
        </div>

        {/* Main Grid: Calendar left, Event details right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Calendar Grid (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-[#111111] border border-[#262626] p-6 relative">
            
            {/* Calendar header control */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif text-lg text-[#E5E5E5] flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-[#C4A484]" />
                <span>{monthNames[currentMonthIdx]} {currentYear}</span>
              </h3>
              <div className="flex gap-1">
                <button
                  onClick={handlePrevMonth}
                  disabled={currentMonthIdx === 0}
                  className="p-1.5 border border-[#222] text-[#888] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextMonth}
                  disabled={currentMonthIdx === 11}
                  className="p-1.5 border border-[#222] text-[#888] hover:text-[#E5E5E5] hover:bg-[#1A1A1A] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-[9px] text-[#555] uppercase tracking-wider mb-2 border-b border-[#222] pb-2">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Dates Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarCells}
            </div>

            {/* Floating instructional footer */}
            <div className="mt-4 flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-2.5 text-[10px] text-[#666] font-mono border-t border-[#1a1a1a] pt-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C4A484]" />
                <span>Scheduled Engagements</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Your Bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 border border-[#222] bg-black inline-block rounded-xs" />
                <span>Available Dates (Click to Book)</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Filtered / Selected Events List (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Interactive Day Selection Status & Booking Desk */}
            <div className="bg-[#111] border border-[#262626] p-5">
              <div className="flex justify-between items-center border-b border-[#222]/80 pb-3 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#666] font-semibold">Selected Day Status</span>
                <span className="text-[11px] font-mono text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5 rounded-xs font-bold">
                  {selectedDate}
                </span>
              </div>

              {selectedDateEvents.length > 0 ? (
                // Day is officially scheduled
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 font-serif text-xs mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Official Scheduled Engagement</span>
                  </div>
                  {selectedDateEvents.map(evt => (
                    <div key={evt.id} className="bg-[#161616] border border-[#222] p-3 rounded-xs">
                      <span className="text-[9px] font-mono uppercase text-[#C4A484] bg-[#C4A484]/10 px-1.5 py-0.5 inline-block mb-1.5 rounded-xs">
                        {evt.category}
                      </span>
                      <p className="font-serif text-sm text-[#E5E5E5] font-medium leading-tight">{evt.title}</p>
                      <p className="text-[10px] text-[#888] font-mono mt-2 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#555] shrink-0" /> {evt.location}
                      </p>
                      <p className="text-[10px] text-[#888] font-mono mt-1 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#555] shrink-0" /> {evt.time}
                      </p>
                      <button
                        onClick={() => setDetailEvent(evt)}
                        className="w-full mt-3 py-1.5 text-[9px] font-mono uppercase tracking-widest bg-[#222] text-[#aaa] hover:text-white hover:bg-[#333] transition-colors rounded-xs"
                      >
                        View Full Program details / RSVP
                      </button>
                    </div>
                  ))}
                </div>
              ) : selectedDateBooking ? (
                // Day is booked by user
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 font-serif text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span>✓ Reserved Custom Engagement</span>
                  </div>
                  <div className="bg-[#161616] border border-[#222] p-4 text-[11px] font-mono text-[#aaa] flex flex-col gap-2.5 rounded-xs">
                    <div>
                      <span className="text-[#666] block text-[8px] uppercase tracking-wider mb-0.5">Role Requested</span>
                      <span className="text-[#C4A484] font-sans font-medium text-xs font-bold">{selectedDateBooking.role}</span>
                    </div>
                    <div>
                      <span className="text-[#666] block text-[8px] uppercase tracking-wider mb-0.5">Representative / Booker</span>
                      <span className="text-[#E5E5E5] font-sans font-medium">{selectedDateBooking.name}</span>
                      {selectedDateBooking.organization && <span className="text-[#888]"> • {selectedDateBooking.organization}</span>}
                    </div>
                    <div>
                      <span className="text-[#666] block text-[8px] uppercase tracking-wider mb-0.5">Contact Email</span>
                      <span className="text-[#E5E5E5]">{selectedDateBooking.email}</span>
                    </div>
                    {selectedDateBooking.description && (
                      <div className="border-t border-[#222] pt-2 mt-1">
                        <span className="text-[#666] block text-[8px] uppercase tracking-wider mb-1">Brief Proposal Notes</span>
                        <p className="text-[#888] font-sans leading-relaxed text-xs italic">"{selectedDateBooking.description}"</p>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleCancelBooking(selectedDate)}
                    className="w-full py-2 text-[9px] font-mono uppercase tracking-widest text-red-400 hover:text-red-300 border border-red-500/25 hover:bg-red-500/5 transition-colors rounded-xs cursor-pointer text-center"
                  >
                    Cancel Custom Booking
                  </button>
                </div>
              ) : (
                // Day is free and available
                <div>
                  {!isBookingFormOpen ? (
                    <div>
                      <div className="flex items-center gap-2 text-[#C4A484] font-serif text-xs mb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C4A484]" />
                        <span>● Available for Commission / Booking</span>
                      </div>
                      <p className="text-xs text-[#888] font-sans leading-relaxed mb-4">
                        Dr. Bakare is fully open for guest artist appearances on this day. You can request his service as a concert pianist, conductor, composer, or music director.
                      </p>
                      <button
                        onClick={() => setIsBookingFormOpen(true)}
                        className="w-full py-2.5 text-[10px] font-mono uppercase tracking-widest bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-bold transition-all rounded-xs cursor-pointer text-center"
                      >
                        Request Professional Booking
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="flex flex-col gap-3">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#C4A484] font-bold">Booking Request Form</h4>
                        <button 
                          type="button" 
                          onClick={() => setIsBookingFormOpen(false)}
                          className="text-[9px] font-mono text-[#666] hover:text-[#fff] underline"
                        >
                          Cancel
                        </button>
                      </div>

                      <div>
                        <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          placeholder="e.g. Maestro Sarah Jenkins"
                          className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">Email *</label>
                          <input
                            type="email"
                            required
                            value={bookingEmail}
                            onChange={(e) => setBookingEmail(e.target.value)}
                            placeholder="e.g. sarah@philharmonic.org"
                            className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">Organization</label>
                          <input
                            type="text"
                            value={bookingOrganization}
                            onChange={(e) => setBookingOrganization(e.target.value)}
                            placeholder="e.g. Oxford Philharmonic"
                            className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">Capacity Requested *</label>
                        <select
                          value={bookingRole}
                          onChange={(e) => setBookingRole(e.target.value as any)}
                          className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs"
                        >
                          <option value="Pianist">Guest Concert Pianist</option>
                          <option value="Conductor">Symphonic Conductor</option>
                          <option value="Composer">Commissioned Composer</option>
                          <option value="Director of Music">Artistic Director of Music</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">Proposal / Project Notes</label>
                        <textarea
                          value={bookingDescription}
                          onChange={(e) => setBookingDescription(e.target.value)}
                          placeholder="Provide details of the musical repertoire, concert hall, dates, or commission scope..."
                          rows={3}
                          className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-1 py-2 text-[10px] font-mono uppercase tracking-widest bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-bold transition-all rounded-xs cursor-pointer text-center"
                      >
                        Submit Secure Booking Request
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            <div className="border-b border-[#222] pb-2 mt-2">
              <h4 className="text-[10px] uppercase font-mono text-[#666] tracking-widest font-bold">
                Monthly Engagements Digest ({monthNames[currentMonthIdx]})
              </h4>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="border border-dashed border-[#222] py-16 px-4 text-center">
                <CalendarIcon className="w-8 h-8 text-[#333] mx-auto mb-3" />
                <p className="text-xs font-mono text-[#555] uppercase tracking-wider">No scheduled entries</p>
                <p className="text-[11px] text-[#444] mt-1 font-sans">Try searching another month or resetting criteria.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4 max-h-[480px] overflow-y-auto pr-2">
                {filteredEvents.map((event) => {
                  const hasRsvpd = !!rsvps[event.id];
                  const seatsRemaining = event.seatsTotal - event.seatsReserved - (hasRsvpd ? rsvps[event.id].guests : 0);
                  
                  return (
                    <motion.div
                      layout
                      key={event.id}
                      className={`border p-5 relative transition-all ${
                        selectedDate === event.date 
                          ? "bg-[#161616] border-[#C4A484]" 
                          : "bg-[#111] border-[#222] hover:border-[#333]"
                      }`}
                    >
                      {/* Category Pill Tag */}
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5">
                          {event.category}
                        </span>
                        
                        {hasRsvpd && (
                          <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 flex items-center gap-1">
                            <Check className="w-2.5 h-2.5" /> RSVP'd
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="font-serif text-base text-[#E5E5E5] tracking-tight hover:text-[#C4A484] transition-colors leading-snug">
                        {event.title}
                      </h3>

                      {/* Meta Info row */}
                      <div className="flex flex-col gap-1.5 my-3 font-mono text-[10px] text-[#888]">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#555] shrink-0" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#555] shrink-0" />
                          <span>{event.date} • {event.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#555] shrink-0" />
                          <span>
                            {seatsRemaining <= 0 ? (
                              <span className="text-red-400 uppercase font-semibold">Fully Booked</span>
                            ) : (
                              <span>{seatsRemaining} of {event.seatsTotal} seats open</span>
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Action Triggers */}
                      <div className="mt-4 flex gap-2 pt-3 border-t border-[#1e1e1e]">
                        <button
                          onClick={() => setDetailEvent(event)}
                          className="flex-1 text-center py-2 text-[10px] font-mono uppercase tracking-widest border border-[#222] text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all cursor-pointer"
                        >
                          View Program
                        </button>

                        {hasRsvpd ? (
                          <button
                            onClick={() => handleCancelRsvp(event.id)}
                            className="flex-1 text-center py-2 text-[10px] font-mono uppercase tracking-widest border border-red-500/30 text-red-400 hover:bg-red-500/5 transition-all cursor-pointer"
                          >
                            Cancel RSVP
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              if (seatsRemaining > 0) {
                                setActiveFormEvent(event);
                              }
                            }}
                            disabled={seatsRemaining <= 0}
                            className={`flex-1 text-center py-2 text-[10px] font-mono uppercase tracking-widest transition-all ${
                              seatsRemaining <= 0
                                ? "bg-[#1a1a1a] border border-[#222] text-[#444] cursor-not-allowed"
                                : "bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-medium cursor-pointer"
                            }`}
                          >
                            Reserve Seat
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RSVP Modal Popup */}
      <AnimatePresence>
        {activeFormEvent && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#111] border border-[#262626] p-6 max-w-md w-full relative"
            >
              <button 
                onClick={() => setActiveFormEvent(null)}
                className="absolute top-4 right-4 text-[#666] hover:text-[#fff] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-[10px] font-mono uppercase text-[#C4A484] tracking-widest mb-1">
                Seat Reservation Flow
              </p>
              <h3 className="font-serif text-lg text-[#E5E5E5] tracking-tight mb-2 leading-tight">
                {activeFormEvent.title}
              </h3>
              <p className="text-xs text-[#666] font-sans mb-4">
                Provide credentials below to register your guest pass. Passes will be dispatched to the address specified.
              </p>

              <form onSubmit={handleRsvpSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Professor James"
                    className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="e.g. scholar@academy.edu"
                    className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-[#888] mb-1">
                    Guest Allocation Count
                  </label>
                  <select
                    value={formGuests}
                    onChange={(e) => setFormGuests(Number(e.target.value))}
                    className="w-full bg-[#161616] border border-[#222] px-3 py-2 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                  >
                    <option value={1}>1 Seat (Just me)</option>
                    <option value={2}>2 Seats (+1 Guest)</option>
                    <option value={3}>3 Seats (+2 Guests)</option>
                    <option value={4}>4 Seats (+3 Guests)</option>
                  </select>
                </div>

                <div className="flex gap-2.5 mt-2">
                  <button
                    type="button"
                    onClick={() => setActiveFormEvent(null)}
                    className="flex-1 text-center py-2 text-[10px] font-mono uppercase tracking-widest border border-[#222] text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-all cursor-pointer"
                  >
                    Go Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 text-center py-2 text-[10px] font-mono uppercase tracking-widest bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-medium cursor-pointer"
                  >
                    Confirm RSVP
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Program Details Modal */}
      <AnimatePresence>
        {detailEvent && (() => {
          const hasRsvpd = !!rsvps[detailEvent.id];
          const rsvpInfo = rsvps[detailEvent.id];
          const seatsRemaining = detailEvent.seatsTotal - detailEvent.seatsReserved - (hasRsvpd ? rsvpInfo.guests : 0);

          return (
            <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#111] border border-[#262626] p-6 max-w-lg w-full relative shadow-2xl"
              >
                <button 
                  onClick={() => setDetailEvent(null)}
                  className="absolute top-4 right-4 text-[#666] hover:text-[#fff] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <span className="text-[9px] font-mono uppercase tracking-widest text-[#C4A484] bg-[#C4A484]/10 px-2.5 py-1 inline-block mb-3">
                  {detailEvent.category} Overview
                </span>
                
                <h3 className="font-serif text-2xl text-[#E5E5E5] tracking-tight mb-2 leading-tight">
                  {detailEvent.title}
                </h3>

                {/* Detail meta card */}
                <div className="bg-[#161616] border border-[#222] p-4 my-4 font-mono text-xs text-[#aaa] flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C4A484]" />
                    <span>{detailEvent.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C4A484]" />
                    <span>{detailEvent.date} at {detailEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#C4A484]" />
                    <span>
                      {seatsRemaining <= 0 ? (
                        <span className="text-red-400 font-semibold uppercase">Fully Booked</span>
                      ) : (
                        <span>{seatsRemaining} of {detailEvent.seatsTotal} seats open</span>
                      )}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#666] mb-1.5">Program Notes</h4>
                  <p className="text-xs text-[#AAA] font-sans leading-relaxed">
                    {detailEvent.description}
                  </p>
                </div>

                {/* SOCIAL / RSVP INTEGRATION */}
                <div className="border-t border-[#222]/60 pt-4 mt-4">
                  {hasRsvpd ? (
                    <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xs">
                      <p className="text-xs font-serif text-emerald-400 font-medium mb-1">
                        ✓ Active Ticket Reservation Confirmed
                      </p>
                      <p className="text-[11px] text-[#888] font-mono">
                        Passes held for <span className="text-white font-sans">{rsvpInfo?.name}</span> ({rsvpInfo?.email}) — {rsvpInfo?.guests} Seat(s) allocated.
                      </p>
                      <button
                        onClick={() => handleCancelRsvp(detailEvent.id)}
                        className="mt-3 text-[9px] font-mono uppercase tracking-widest text-red-400 hover:text-red-300 underline cursor-pointer bg-transparent border-none p-0"
                      >
                        Cancel Reservation
                      </button>
                    </div>
                  ) : (
                    <div>
                      {seatsRemaining <= 0 ? (
                        <div className="bg-red-500/5 border border-red-500/25 p-4 text-center rounded-xs">
                          <p className="text-xs font-mono uppercase tracking-widest text-red-400 font-bold">
                            Registration Closed
                          </p>
                          <p className="text-[11px] text-[#666] font-sans mt-1">
                            This performance is fully booked. You may contact academic relations for waitlist openings.
                          </p>
                        </div>
                      ) : (
                        <div>
                          {!isReservingInline ? (
                            <div className="flex justify-between items-center gap-4 bg-[#161616] p-3 border border-[#222]">
                              <span className="text-[10px] font-mono text-[#888] uppercase tracking-wider">
                                Reserve complimentary seats
                              </span>
                              <button
                                onClick={() => setIsReservingInline(true)}
                                className="px-4 py-2 text-[10px] font-mono uppercase tracking-widest bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-bold cursor-pointer transition-all"
                              >
                                Reserve Tickets
                              </button>
                            </div>
                          ) : (
                            <form onSubmit={handleInlineRsvpSubmit} className="bg-[#161616] border border-[#222] p-4 flex flex-col gap-3.5">
                              <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#C4A484] font-bold">
                                Ticket Reservation Form
                              </h4>
                              <div>
                                <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">
                                  Full Name
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={formName}
                                  onChange={(e) => setFormName(e.target.value)}
                                  placeholder="e.g. Dr. Ada Lovelace"
                                  className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                                />
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">
                                    Email Address
                                  </label>
                                  <input
                                    type="email"
                                    required
                                    value={formEmail}
                                    onChange={(e) => setFormEmail(e.target.value)}
                                    placeholder="e.g. ada@academy.edu"
                                    className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[8px] font-mono uppercase tracking-widest text-[#666] mb-1">
                                    Seat Allocation
                                  </label>
                                  <select
                                    value={formGuests}
                                    onChange={(e) => setFormGuests(Number(e.target.value))}
                                    className="w-full bg-black border border-[#222] px-3 py-1.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484]"
                                  >
                                    <option value={1}>1 Seat (Just me)</option>
                                    <option value={2}>2 Seats (+1 Guest)</option>
                                    <option value={3}>3 Seats (+2 Guests)</option>
                                    <option value={4}>4 Seats (+3 Guests)</option>
                                  </select>
                                </div>
                              </div>

                              <div className="flex gap-2 mt-1">
                                <button
                                  type="button"
                                  onClick={() => setIsReservingInline(false)}
                                  className="flex-1 py-2 text-[9px] font-mono uppercase tracking-widest border border-[#222] text-[#888] hover:text-white hover:bg-[#222] transition-colors cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  className="flex-1 py-2 text-[9px] font-mono uppercase tracking-widest bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-bold transition-colors cursor-pointer"
                                >
                                  Confirm Seat
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-4 mt-4 border-t border-[#222]">
                  <div className="text-[10px] font-mono text-[#666]">
                    ID: {detailEvent.id}
                  </div>
                  <button
                    onClick={() => setDetailEvent(null)}
                    className="px-6 py-2 text-[10px] font-mono uppercase tracking-widest bg-[#222] text-[#aaa] hover:text-white hover:bg-[#333] transition-all cursor-pointer"
                  >
                    Close Program
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
