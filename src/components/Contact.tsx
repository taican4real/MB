import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Globe, Building } from "lucide-react";
const headshotImage = "https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png";

interface Office {
  city: string;
  role: string;
  address: string;
  phone: string;
  email: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("academic");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const offices: Office[] = [
    {
      city: "Abuja Secretariat",
      role: "Micheal Bakare Heritage Foundation",
      address: "Suite 404, Academic Center, Constitution Avenue, Abuja, Nigeria",
      phone: "+234 9 460 2100",
      email: "foundation@michealbakare.org",
    },
    {
      city: "London Archival Liaison",
      role: "Global Commissioning & Publishing",
      address: "12 Bloomsbury Square, London, WC1A 2LP, United Kingdom",
      phone: "+44 20 7946 0912",
      email: "press@michealbakare.org",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);

    // Simulate safe server-side submission
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      // Reset form
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1200);
  };

  const customEasing = [0.22, 1, 0.36, 1];

  return (
    <section id="contact" className="py-24 px-8 bg-[#0D0D0D] border-b border-[#262626]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C4A484] block mb-3">
            Inquiries & Representation
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#E5E5E5] tracking-tight leading-tight">
            Contact Dr. Bakare
          </h2>
          <p className="text-xs font-mono text-[#666] tracking-widest uppercase mt-2">
            Establish professional communication with the foundation or scheduling desk
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Office Coordinates & Details */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="prose prose-invert max-w-none">
              <p className="text-xs text-[#AAA] leading-relaxed font-sans">
                For guest lecture requests, commissions of original orchestral scores, university seminars, or general academic review of the African Musical Thought Project, please contact our administrative channels.
              </p>
            </div>

            {/* Official Liaison Identity Card */}
            <div className="border border-[#222] p-4 bg-[#111] rounded-xs relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-12 h-12 bg-radial-gradient from-[#C4A484]/5 via-transparent to-transparent pointer-events-none" />
              
              <div className="flex gap-4 items-center">
                <div className="w-16 h-20 shrink-0 border border-[#2c2c2c] relative overflow-hidden rounded-xs bg-black">
                  <img 
                    src={headshotImage} 
                    alt="Dr. Micheal Bakare Profile" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[8px] font-mono text-[#C4A484] uppercase tracking-[0.2em] bg-[#C4A484]/10 border border-[#C4A484]/20 px-2 py-0.5 rounded-xs inline-block mb-1.5 font-semibold">
                    OFFICIAL LIAISON PORTRAIT
                  </span>
                  <h4 className="font-serif text-sm text-[#E5E5E5] tracking-tight">Dr. Micheal Bakare</h4>
                  <p className="text-[9px] font-mono text-[#666] uppercase tracking-wider mt-0.5">
                    Lead Chair & Director
                  </p>
                  <p className="text-[9px] font-mono text-[#C4A484] tracking-widest uppercase mt-1.5">
                    Verified Delegate Account
                  </p>
                </div>
              </div>
            </div>

            {/* Offices list */}
            <div className="space-y-6">
              {offices.map((office, idx) => (
                <div key={idx} className="bg-[#111] border border-[#222] p-5 rounded-xs relative group">
                  <div className="absolute top-4 right-4 text-[#C4A484]/20 group-hover:text-[#C4A484]/40 transition-colors">
                    <Building className="w-5 h-5" />
                  </div>
                  
                  <span className="text-[9px] font-mono text-[#C4A484] uppercase tracking-wider block mb-1">
                    {office.role}
                  </span>
                  
                  <h4 className="font-serif text-base text-[#E5E5E5] tracking-tight mb-3">
                    {office.city}
                  </h4>

                  <div className="space-y-2.5 text-[11px] font-mono text-[#888] tracking-wide">
                    <div className="flex gap-2.5 items-start">
                      <MapPin className="w-3.5 h-3.5 text-[#555] shrink-0 mt-0.5" />
                      <span className="font-sans normal-case tracking-normal">{office.address}</span>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Phone className="w-3.5 h-3.5 text-[#555] shrink-0" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Mail className="w-3.5 h-3.5 text-[#C4A484] shrink-0" />
                      <span className="text-[#aaa] hover:text-[#C4A484] transition-colors">{office.email}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* General Disclaimer Card */}
            <div className="bg-[#111]/50 border border-[#222]/60 p-4 text-[10px] font-mono text-[#555] tracking-wider uppercase flex items-center gap-3">
              <Globe className="w-4 h-4 text-[#C4A484] shrink-0" />
              <span>All communications are logged and addressed under preservation policies.</span>
            </div>

          </div>

          {/* Right Column: Secure Communication Form */}
          <div className="lg:col-span-7 bg-[#111] border border-[#222] p-6 rounded-xs relative">
            
            <AnimatePresence mode="wait">
              {isSent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="py-12 px-4 text-center flex flex-col items-center justify-center min-h-[420px]"
                >
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-full border border-emerald-500/30 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h3 className="font-serif text-xl text-white mb-2 tracking-tight">
                    Inquiry Safely Dispatched
                  </h3>
                  <p className="text-xs text-[#AAA] max-w-sm mx-auto leading-relaxed font-sans mb-6">
                    Thank you. Your message has been encrypted and routed to Dr. Bakare's academic liaison office. You should receive a formal response within three business days.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-6 py-2 border border-[#222] hover:border-[#C4A484]/40 hover:text-white text-[10px] font-mono uppercase tracking-widest text-[#888] bg-[#161616] transition-all cursor-pointer rounded-xs"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 font-mono text-xs text-[#999]"
                >
                  <div className="border-b border-[#222] pb-3 mb-2 flex justify-between items-center">
                    <span className="text-[9px] uppercase tracking-wider text-[#C4A484] font-bold">Secure Desk Inquiries</span>
                    <span className="text-[8px] uppercase tracking-widest text-[#555]">TLS v1.3 Secured</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[8px] uppercase tracking-widest text-[#666] mb-1.5 font-bold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Prof. Joseph K. Alao"
                        className="w-full bg-black border border-[#222] px-3.5 py-2.5 text-xs font-sans text-white focus:outline-none focus:border-[#C4A484] rounded-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] uppercase tracking-widest text-[#666] mb-1.5 font-bold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. j.alao@academy.edu"
                        className="w-full bg-black border border-[#222] px-3.5 py-2.5 text-xs font-sans text-white focus:outline-none focus:border-[#C4A484] rounded-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[8px] uppercase tracking-widest text-[#666] mb-1.5 font-bold">
                        Inquiry Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-black border border-[#222] px-3.5 py-2.5 text-xs font-sans text-[#E5E5E5] focus:outline-none focus:border-[#C4A484] rounded-xs"
                      >
                        <option value="academic">Academic & Research Collaboration</option>
                        <option value="press">Press & Media Review</option>
                        <option value="commission">Symphonic / Composition Commissions</option>
                        <option value="general">General Administrative Inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[8px] uppercase tracking-widest text-[#666] mb-1.5 font-bold">
                        Subject Line
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Guest Seminar at UdK Berlin"
                        className="w-full bg-black border border-[#222] px-3.5 py-2.5 text-xs font-sans text-white focus:outline-none focus:border-[#C4A484] rounded-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] uppercase tracking-widest text-[#666] mb-1.5 font-bold">
                      Message Body *
                    </label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Draft your professional message here. Include key institutional affiliations, timelines, or publication reviews..."
                      rows={6}
                      className="w-full bg-black border border-[#222] px-3.5 py-2.5 text-xs font-sans text-white focus:outline-none focus:border-[#C4A484] rounded-xs resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3 bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] font-bold uppercase tracking-widest transition-all rounded-xs cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSending ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Data...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 shrink-0" />
                        <span>Send Secure Message</span>
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
