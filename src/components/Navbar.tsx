import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { useTheme } from '../hooks/useTheme';
import { Menu, X, Heart, Globe, Palette, LogOut, LayoutDashboard, ChevronDown, Zap, Radio, Theater, Shield, Gem, Layers, BookOpen, Clock } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { user, profile, signOut } = useAuth();
  const { t, lang, setLang, languages } = useI18n();
  const { theme, setTheme, allThemes } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showFeaturesMenu, setShowFeaturesMenu] = useState(false);

  const navItems = [
    { id: 'home', label: t('nav.home') },
    { id: 'celebrations', label: t('nav.celebrations') },
    { id: 'companions', label: t('nav.companions') },
    { id: 'memories', label: t('nav.memories') },
  ];

  const featureItems = [
    { id: 'emotion-ai', label: 'Emotion AI', icon: Zap },
    { id: 'ai-story-voice', label: 'AI Stories & Voice', icon: BookOpen },
    { id: 'memory-timeline', label: 'Memory Timeline', icon: Clock },
    { id: 'kindness', label: 'Kindness Network', icon: Shield },
    { id: 'live-stream', label: 'Live Streaming', icon: Radio },
    { id: 'theatre', label: 'Theatre & Emergency', icon: Theater },
    { id: 'nft-albums', label: 'NFT Albums', icon: Gem },
    { id: 'hologram', label: 'Hologram Messages', icon: Layers },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setMobileOpen(false);
    setShowFeaturesMenu(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-pink-200/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-lg flex items-center justify-center shadow-lg shadow-pink-200 group-hover:shadow-pink-300 transition-shadow">
              <Heart className="w-4 h-4 text-white" fill="white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
              SoulSync
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-pink-50 text-pink-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            {/* Features Dropdown */}
            <div className="relative">
              <button
                onClick={() => { setShowFeaturesMenu(!showFeaturesMenu); setShowLangMenu(false); setShowThemeMenu(false); }}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  featureItems.some(f => f.id === currentPage) ? 'bg-pink-50 text-pink-600' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Features <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFeaturesMenu ? 'rotate-180' : ''}`} />
              </button>
              {showFeaturesMenu && (
                <div className="absolute left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-pink-200/30 py-1 z-50">
                  {featureItems.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => handleNav(f.id)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center gap-3 ${
                        currentPage === f.id ? 'bg-pink-50 text-pink-600 font-medium' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <f.icon className="w-4 h-4 text-pink-400" />
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => { setShowLangMenu(!showLangMenu); setShowThemeMenu(false); setShowFeaturesMenu(false); }}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Globe className="w-4 h-4" />
              </button>
              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-pink-200/30 py-1 z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setShowLangMenu(false); }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        lang === l.code ? 'bg-pink-50 text-pink-600 font-medium' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => { setShowThemeMenu(!showThemeMenu); setShowLangMenu(false); setShowFeaturesMenu(false); }}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Palette className="w-4 h-4" />
              </button>
              {showThemeMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-pink-200/30 py-1 z-50">
                  {allThemes.map((th) => (
                    <button
                      key={th.id}
                      onClick={() => { setTheme(th.id); setShowThemeMenu(false); }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center gap-2 ${
                        theme === th.id ? 'bg-pink-50 text-pink-600 font-medium' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${th.gradient.split(' ').slice(0, 2).join(' ')}`} />
                      {th.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNav(profile?.role === 'vendor' ? 'vendor-dashboard' : profile?.role === 'admin' ? 'admin-dashboard' : 'dashboard')}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {t('nav.dashboard')}
                </button>
                <button
                  onClick={() => { signOut(); handleNav('home'); }}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNav('login')}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  {t('nav.login')}
                </button>
                <button
                  onClick={() => handleNav('signup')}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:from-pink-600 hover:to-fuchsia-600 shadow-lg shadow-pink-200 hover:shadow-pink-300 transition-all"
                >
                  {t('nav.signup')}
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-pink-200/30">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.id ? 'bg-pink-50 text-pink-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-gray-100 pt-2 mt-2">
              <p className="px-4 py-1 text-xs font-medium text-gray-400 uppercase">Features</p>
              {featureItems.map((f) => (
                <button
                  key={f.id}
                  onClick={() => handleNav(f.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center gap-3 ${
                    currentPage === f.id ? 'bg-pink-50 text-pink-600 font-medium' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <f.icon className="w-4 h-4 text-pink-400" />
                  {f.label}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-2">
              <p className="px-4 py-1 text-xs font-medium text-gray-400 uppercase">Language</p>
              <div className="flex flex-wrap gap-1 px-4 py-1">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      lang === l.code ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-2">
              <p className="px-4 py-1 text-xs font-medium text-gray-400 uppercase">Theme</p>
              <div className="flex flex-wrap gap-1 px-4 py-1">
                {allThemes.map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setTheme(th.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      theme === th.id ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {th.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-gray-100 pt-2 space-y-1">
              {user ? (
                <>
                  <button
                    onClick={() => handleNav(profile?.role === 'vendor' ? 'vendor-dashboard' : profile?.role === 'admin' ? 'admin-dashboard' : 'dashboard')}
                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" /> {t('nav.dashboard')}
                  </button>
                  <button
                    onClick={() => { signOut(); handleNav('home'); }}
                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> {t('nav.logout')}
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => handleNav('login')} className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                    {t('nav.login')}
                  </button>
                  <button onClick={() => handleNav('signup')} className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-pink-600 hover:bg-pink-50">
                    {t('nav.signup')}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
