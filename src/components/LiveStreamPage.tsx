import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Heart, MessageCircle, Send, Users, Clock, Sparkles } from 'lucide-react';
import { ScrollReveal, FloatingBlobs, GlowButton } from './Animations';

interface LiveStreamPageProps {
  onNavigate: (page: string) => void;
}

const REACTION_EMOJIS = ['❤️', '🎉', '🔥', '👏', '😍', '🥳', '✨', '💕'];

interface ChatMessage {
  id: number;
  user: string;
  text: string;
  timestamp: string;
}

interface FloatingReaction {
  id: number;
  emoji: string;
  x: number;
}

export default function LiveStreamPage({ onNavigate: _onNavigate }: LiveStreamPageProps) {
  const [isLive, setIsLive] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [viewerCount] = useState(247);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 1, user: 'Priya', text: 'So excited for this! 🎉', timestamp: '2:01 PM' },
    { id: 2, user: 'Amit', text: 'Happy Birthday! 🎂', timestamp: '2:02 PM' },
    { id: 3, user: 'Sneha', text: 'Can\'t wait for the celebration!', timestamp: '2:03 PM' },
    { id: 4, user: 'Rahul', text: 'This is going to be amazing! ✨', timestamp: '2:04 PM' },
    { id: 5, user: 'Meera', text: 'Sending love from Mumbai 💕', timestamp: '2:05 PM' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const startCountdown = () => {
    setCountdown(10);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          setIsLive(true);
          setCountdown(null);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const addReaction = (emoji: string) => {
    const id = Date.now() + Math.random();
    const x = 10 + Math.random() * 80;
    setFloatingReactions((prev) => [...prev, { id, emoji, x }]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
    }, 3000);
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: 'You',
        text: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setNewMessage('');
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const toggleMusic = () => {
    setMusicPlaying((prev) => !prev);
  };

  const endStream = () => {
    setIsLive(false);
    setCountdown(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 relative overflow-hidden">
      <FloatingBlobs />

      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
            {Array.from({ length: 40 }).map((_, i) => {
              const colors = ['bg-pink-400', 'bg-fuchsia-400', 'bg-amber-400', 'bg-sky-400', 'bg-emerald-400', 'bg-rose-400'];
              return (
                <motion.div
                  key={i}
                  className={`absolute w-2 h-2 rounded-full ${colors[i % colors.length]}`}
                  initial={{ x: '50%', y: '50%', scale: 0 }}
                  animate={{
                    x: `${Math.random() * 100}%`,
                    y: `${Math.random() * 100}%`,
                    scale: [0, 1.5, 0],
                    rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2 + Math.random() * 0.8, delay: Math.random() * 0.2 }}
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Floating Reactions */}
      <AnimatePresence>
        {floatingReactions.map((reaction) => (
          <motion.div
            key={reaction.id}
            className="absolute text-3xl pointer-events-none z-40"
            style={{ left: `${reaction.x}%`, bottom: '20%' }}
            initial={{ y: 0, opacity: 1, scale: 0.5 }}
            animate={{ y: -300, opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          >
            {reaction.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <ScrollReveal>
          <div className="text-center mb-8">
            <motion.div
              className="inline-flex items-center gap-2 mb-4"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-6 h-6 text-fuchsia-500" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                Live Private Celebration
              </h1>
              <Sparkles className="w-6 h-6 text-pink-500" />
            </motion.div>
            <p className="text-gray-500 text-lg">Share your special moment with loved ones in real time</p>
          </div>
        </ScrollReveal>

        {/* Main Content: 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stream Area - 2/3 width */}
          <div className="lg:col-span-2 space-y-4">
            <ScrollReveal delay={0.1}>
              {/* Stream Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-sm font-semibold">
                    <Radio className="w-4 h-4" />
                    {isLive ? 'LIVE' : countdown !== null ? 'STARTING' : 'OFFLINE'}
                    {isLive && (
                      <motion.span
                        className="w-2 h-2 bg-white rounded-full"
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-medium">{viewerCount.toLocaleString()} watching</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">
                    {isLive ? 'Streaming now' : countdown !== null ? 'Starting soon...' : 'Not started'}
                  </span>
                </div>
              </div>

              {/* Stream Window */}
              <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl overflow-hidden aspect-video flex items-center justify-center border border-gray-700/50">
                {/* Stream placeholder content */}
                {countdown !== null ? (
                  <div className="text-center">
                    <motion.div
                      className="text-8xl font-bold text-white"
                      key={countdown}
                      initial={{ scale: 2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                      {countdown}
                    </motion.div>
                    <p className="text-pink-300 mt-4 text-lg">Going live in...</p>
                  </div>
                ) : isLive ? (
                  <div className="text-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Radio className="w-16 h-16 text-pink-400 mx-auto" />
                    </motion.div>
                    <p className="text-white mt-4 text-xl font-semibold">Celebration is Live!</p>
                    <p className="text-gray-400 mt-1">Your private stream is active</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Radio className="w-16 h-16 text-gray-600 mx-auto" />
                    <p className="text-gray-400 mt-4 text-xl">Stream Preview</p>
                    <p className="text-gray-500 mt-1">Start the countdown to go live</p>
                  </div>
                )}

                {/* Live indicator overlay */}
                {isLive && (
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600/90 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    <motion.span
                      className="w-2 h-2 bg-white rounded-full"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <span className="text-white text-xs font-bold tracking-wide">LIVE</span>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* Reaction Bar */}
            <ScrollReveal delay={0.2}>
              <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-pink-100">
                <span className="text-sm text-gray-500 font-medium mr-2">React:</span>
                {REACTION_EMOJIS.map((emoji) => (
                  <motion.button
                    key={emoji}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.8 }}
                    onClick={() => addReaction(emoji)}
                    className="text-2xl hover:bg-pink-50 rounded-lg p-1 transition-colors"
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>
            </ScrollReveal>

            {/* Host Controls */}
            <ScrollReveal delay={0.3}>
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-pink-100">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-fuchsia-500" />
                  Host Controls
                </h3>
                <div className="flex flex-wrap gap-3">
                  {!isLive && countdown === null && (
                    <GlowButton
                      onClick={startCountdown}
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg"
                    >
                      Start Countdown
                    </GlowButton>
                  )}
                  <GlowButton
                    onClick={toggleMusic}
                    className={`${musicPlaying ? 'bg-gradient-to-r from-fuchsia-500 to-purple-500' : 'bg-gradient-to-r from-gray-600 to-gray-700'} text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg`}
                  >
                    {musicPlaying ? 'Music On' : 'Play Music'}
                  </GlowButton>
                  <GlowButton
                    onClick={triggerConfetti}
                    className="bg-gradient-to-r from-amber-400 to-orange-400 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg"
                  >
                    Confetti Burst
                  </GlowButton>
                  {isLive && (
                    <GlowButton
                      onClick={endStream}
                      className="bg-gradient-to-r from-red-500 to-rose-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg"
                    >
                      End Stream
                    </GlowButton>
                  )}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Chat Area - 1/3 width */}
          <div className="lg:col-span-1">
            <ScrollReveal delay={0.2}>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-pink-100 flex flex-col h-[calc(100vh-12rem)] max-h-[700px]">
                {/* Chat Header */}
                <div className="px-4 py-3 border-b border-pink-100 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-pink-500" />
                  <h3 className="font-semibold text-gray-800">Live Chat</h3>
                  <span className="ml-auto bg-pink-100 text-pink-600 text-xs font-medium px-2 py-0.5 rounded-full">
                    {chatMessages.length} messages
                  </span>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="group"
                    >
                      <div className="flex items-start gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {msg.user[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className={`text-sm font-semibold ${msg.user === 'You' ? 'text-fuchsia-600' : 'text-gray-800'}`}>
                              {msg.user}
                            </span>
                            <span className="text-xs text-gray-400">{msg.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-600 break-words">{msg.text}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-3 border-t border-pink-100">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Say something..."
                      className="flex-1 bg-pink-50/50 border border-pink-100 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={sendMessage}
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white p-2.5 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                    >
                      <Send className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addReaction('❤️')}
                      className="text-pink-500 hover:text-pink-600 p-2.5 rounded-xl hover:bg-pink-50 transition-colors"
                    >
                      <Heart className="w-4 h-4" fill="currentColor" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
