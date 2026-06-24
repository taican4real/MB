import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageCircle, 
  X, 
  Send, 
  CheckCheck, 
  Phone, 
  Video, 
  MoreVertical, 
  ExternalLink,
  ChevronRight,
  Sparkles
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

const PRESET_PROMPTS = [
  { label: "📅 Book Dr. Bakare", text: "How can I book Dr. Micheal Bakare for a piano performance, conducting engagement, or guest academic lecture?" },
  { label: "🏛️ DunDun Archive", text: "Tell me about the Yoruba DunDun Digital Archive and the decolonial research being done." },
  { label: "🎵 View Compositions", text: "What are some of Dr. Bakare's notable musical compositions and where can I hear them?" },
  { label: "✉️ Representative Contact", text: "How do I get in touch with his administrative office or management?" }
];

export function WhatsAppChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to the portal of *Dr. Micheal Bakare*! 🎹\n\nI am his automated WhatsApp assistant. How can I assist you today? Feel free to ask about his compositions, ethnomusicological research, digital museum archive, schedule, or store.\n\nYou can also click the buttons below for quick information!",
      time: getFormattedTime()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  function getFormattedTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // Handle toggling window
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (hasUnread) setHasUnread(false);
  };

  // Process sending a message
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsgId = Date.now().toString();
    const userMsg: Message = {
      id: userMsgId,
      role: "user",
      content: textToSend,
      time: getFormattedTime()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Prepare full message history for the backend
      const historyPayload = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: historyPayload })
      });

      if (!response.ok) {
        throw new Error("Failed to contact server");
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content,
        time: getFormattedTime()
      }]);

    } catch (err) {
      console.error("Chat error:", err);
      // Friendly automated offline fallback
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Thank you for your message! Dr. Bakare's desk is currently offline or the API key is being synchronized.\n\nFor official inquiries, scheduling, or urgent booking requests, please visit our *Contact Page* or send an direct inquiry directly to our official liaison at *office@drbakare.com*.",
        time: getFormattedTime()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Prefilled WhatsApp redirection link
  const getWhatsAppRedirectionUrl = () => {
    const baseText = "Hello Dr. Bakare, I am visiting your digital portfolio and would like to inquire about your research, performances, or archives.";
    const encodedText = encodeURIComponent(baseText);
    // Standard WhatsApp API URL with placeholder business number
    return `https://wa.me/2348030000000?text=${encodedText}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-[360px] sm:w-[380px] h-[550px] bg-[#0E0E0E] border border-[#222] rounded-2xl flex flex-col overflow-hidden shadow-2xl mb-4"
          >
            {/* Header: WhatsApp Green Theme, Styled specifically for Dr. Bakare */}
            <div className="bg-[#075E54] p-4 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                {/* Official Headshot in Header */}
                <div className="relative">
                  <img
                    src="https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png"
                    alt="Dr. Bakare"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-white/20 bg-neutral-900"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] border-2 border-[#075E54] rounded-full" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-serif text-sm font-semibold tracking-wide">Dr. Micheal Bakare</h3>
                    <span className="bg-blue-500 text-white rounded-full p-[2px] flex items-center justify-center" title="Verified Professional Account">
                      <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </span>
                  </div>
                  <p className="text-[10px] text-white/80 font-mono tracking-wide">Official Archive Desk • Active</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <button 
                  onClick={toggleChat}
                  className="p-1.5 hover:bg-black/10 rounded-full transition-colors cursor-pointer"
                  title="Minimize Panel"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Chat Body Area */}
            <div 
              className="flex-grow p-4 overflow-y-auto space-y-4 bg-[#0A0A0A] relative"
              style={{
                backgroundImage: `radial-gradient(circle at 10% 20%, rgba(37, 211, 102, 0.03) 0%, transparent 40%)`,
              }}
            >
              <div className="text-center mb-2">
                <span className="text-[9px] bg-[#1F1F1F] text-[#888] font-mono px-2 py-1 rounded-sm uppercase tracking-wider">
                  Today • Encrypted Chatbot
                </span>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 shadow-sm ${
                      msg.role === "user"
                        ? "bg-[#056162] text-white rounded-tr-none"
                        : "bg-[#1f2c34] text-[#E5E5E5] rounded-tl-none"
                    }`}
                  >
                    {/* Render message body, styling markdown-like bold tags */}
                    <p className="text-xs leading-relaxed whitespace-pre-wrap font-sans">
                      {msg.content.split("*").map((part, index) => 
                        index % 2 === 1 ? <strong key={index} className="text-[#C4A484] font-semibold">{part}</strong> : part
                      )}
                    </p>
                    <div className="flex justify-end items-center gap-1 mt-1">
                      <span className="text-[8px] text-[#888] font-mono">
                        {msg.time}
                      </span>
                      {msg.role === "user" && (
                        <CheckCheck className="w-3 h-3 text-[#34B7F1]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#1f2c34] text-[#888] rounded-2xl rounded-tl-none p-3 max-w-[80%] flex items-center gap-2">
                    <span className="text-xs font-sans">Curator desk typing</span>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-[#C4A484] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-[#C4A484] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-[#C4A484] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Presets Area */}
            <div className="bg-[#111] px-4 py-2 border-t border-[#222]">
              <span className="text-[8px] font-mono uppercase tracking-wider text-[#666] block mb-1.5">
                Suggested Actions
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {PRESET_PROMPTS.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(preset.text)}
                    disabled={isLoading}
                    className="shrink-0 bg-[#1E1E1E] hover:bg-[#2A2A2A] active:bg-[#C4A484]/15 border border-[#2D2D2D] text-[10px] text-[#AAA] hover:text-[#C4A484] px-2.5 py-1 rounded-full cursor-pointer transition-all duration-200"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-[#111] border-t border-[#222] flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isLoading) {
                    handleSendMessage(inputMessage);
                  }
                }}
                disabled={isLoading}
                className="flex-grow bg-[#1E1E1E] border border-[#2D2D2D] rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:border-[#075E54] placeholder-[#555] disabled:opacity-50"
              />
              <button
                onClick={() => handleSendMessage(inputMessage)}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-[#075E54] hover:bg-[#097D70] disabled:bg-[#1E1E1E] disabled:text-[#555] text-white p-2.5 rounded-full cursor-pointer transition-colors shrink-0 flex items-center justify-center shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Continue on WhatsApp Direct Link (Pro-tier footer integration) */}
            <a
              href={getWhatsAppRedirectionUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba59] text-black font-semibold text-[10px] uppercase tracking-widest text-center py-2.5 flex items-center justify-center gap-1.5 transition-colors cursor-pointer border-t border-[#222]"
            >
              <span>Continue directly on WhatsApp</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="bg-[#25D366] hover:bg-[#20ba59] text-white p-4 rounded-full shadow-2xl cursor-pointer flex items-center justify-center relative group"
        title="Chat with Dr. Bakare's Assistant"
      >
        <MessageCircle className="w-6.5 h-6.5 text-black" />
        
        {/* Pulsing notification badge */}
        {hasUnread && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[8px] text-white font-mono font-bold justify-center items-center">
              1
            </span>
          </span>
        )}

        {/* Hover label */}
        <span className="absolute right-16 bg-[#111] border border-[#222] text-[#C4A484] text-[9px] font-mono uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-md hidden sm:block">
          WhatsApp Chatbot
        </span>
      </motion.button>
    </div>
  );
}
