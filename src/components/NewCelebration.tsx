import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useI18n } from '../hooks/useI18n';
import { supabase } from '../lib/supabase';
import type { CelebrationType, RelationshipType } from '../types/database';
import { Gift, ArrowRight, Sparkles, Calendar, User, Phone, MapPin, DollarSign } from 'lucide-react';

interface NewCelebrationProps {
  onNavigate: (page: string) => void;
}

const celebrationTypes: { value: CelebrationType; label: string; emoji: string }[] = [
  { value: 'birthday', label: 'Birthday', emoji: '🎂' },
  { value: 'anniversary', label: 'Anniversary', emoji: '💕' },
  { value: 'proposal', label: 'Proposal', emoji: '💍' },
  { value: 'festival', label: 'Festival', emoji: '🎉' },
  { value: 'achievement', label: 'Achievement', emoji: '🏆' },
  { value: 'romantic', label: 'Romantic', emoji: '🌹' },
  { value: 'other', label: 'Other', emoji: '✨' },
];

const relationshipTypes: { value: RelationshipType; label: string }[] = [
  { value: 'family', label: 'Family' },
  { value: 'friend', label: 'Friend' },
  { value: 'partner', label: 'Partner' },
  { value: 'colleague', label: 'Colleague' },
  { value: 'other', label: 'Other' },
];

export default function NewCelebration({ onNavigate }: NewCelebrationProps) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [aiPlan, setAiPlan] = useState<Record<string, unknown> | null>(null);

  const [form, setForm] = useState({
    title: '', celebration_type: 'birthday' as CelebrationType, budget: 5000,
    receiver_name: '', receiver_phone: '', receiver_address: '',
    receiver_preferences: '', relationship_type: 'family' as RelationshipType,
    event_date: '', notes: '',
  });

  const updateForm = (key: string, value: string | number) => setForm((prev) => ({ ...prev, [key]: value }));

  const generateAIPlan = () => {
    const plans: Record<CelebrationType, Record<string, unknown>> = {
      birthday: { theme: 'Golden Hour Birthday', decorations: ['Balloon arch', 'LED fairy lights', 'Photo wall', 'Custom banner'], gifts: ['Personalized cake', 'Memory scrapbook', 'Flower bouquet', 'Custom playlist'], music: ['Happy Birthday remix', 'Their favorite songs'], timeline: ['10:00 AM - Decorator arrives', '12:00 PM - Cake delivery', '5:00 PM - Guest arrival', '6:00 PM - Surprise moment', '7:00 PM - Cake cutting', '8:00 PM - Dance & celebration'], budgetBreakdown: { decorations: Math.round(form.budget * 0.25), cake: Math.round(form.budget * 0.2), gifts: Math.round(form.budget * 0.3), music: Math.round(form.budget * 0.1), misc: Math.round(form.budget * 0.15) } },
      anniversary: { theme: 'Eternal Love', decorations: ['Rose petals path', 'Candle arrangement', 'Photo timeline', 'Heart balloons'], gifts: ['Custom photo frame', 'Engraved jewelry', 'Love letter box', 'Anniversary cake'], music: ['Your song', 'Romantic playlist'], timeline: ['4:00 PM - Setup begins', '6:00 PM - Partner arrives', '6:30 PM - Gift exchange', '7:00 PM - Dinner', '8:00 PM - Cake & memories'], budgetBreakdown: { decorations: Math.round(form.budget * 0.3), dinner: Math.round(form.budget * 0.25), gifts: Math.round(form.budget * 0.3), cake: Math.round(form.budget * 0.15) } },
      proposal: { theme: 'Forever Begins', decorations: ['Marry me sign', 'Flower arch', 'Ring of roses', 'Fairy light canopy'], gifts: ['Engagement ring', 'Proposal card', 'Champagne', 'Memory box'], music: ['Their favorite love song', 'Proposal playlist'], timeline: ['5:00 PM - Venue setup', '6:30 PM - Arrive at location', '7:00 PM - Walk to surprise spot', '7:15 PM - The moment', '7:30 PM - Celebration & photos'], budgetBreakdown: { ring: Math.round(form.budget * 0.4), decorations: Math.round(form.budget * 0.2), dinner: Math.round(form.budget * 0.25), photos: Math.round(form.budget * 0.15) } },
      festival: { theme: 'Festive Joy', decorations: ['Festival lights', 'Rangoli', 'Flower garlands', 'Themed props'], gifts: ['Sweet box', 'New clothes', 'Festival hamper', 'Decorative items'], music: ['Festival songs', 'Traditional music'], timeline: ['Morning - Pooja/setup', 'Afternoon - Family gathering', 'Evening - Celebration', 'Night - Fireworks/dinner'], budgetBreakdown: { decorations: Math.round(form.budget * 0.3), gifts: Math.round(form.budget * 0.3), food: Math.round(form.budget * 0.25), misc: Math.round(form.budget * 0.15) } },
      achievement: { theme: 'Champions Moment', decorations: ['Achievement banner', 'Star balloons', 'Photo wall', 'Trophy display'], gifts: ['Custom trophy', 'Achievement frame', 'Gift card', 'Celebration cake'], music: ['Victory songs', 'Inspiring playlist'], timeline: ['5:00 PM - Setup', '6:00 PM - Guest arrival', '6:30 PM - Speech & toast', '7:00 PM - Cake cutting'], budgetBreakdown: { decorations: Math.round(form.budget * 0.25), cake: Math.round(form.budget * 0.2), gifts: Math.round(form.budget * 0.35), food: Math.round(form.budget * 0.2) } },
      romantic: { theme: 'Love in the Air', decorations: ['Candle path', 'Rose petals', 'Heart balloons', 'Love letters'], gifts: ['Flower bouquet', 'Love coupons', 'Custom jewelry', 'Photo album'], music: ['Love songs', 'Acoustic covers'], timeline: ['6:00 PM - Setup', '7:00 PM - Surprise reveal', '7:30 PM - Gift exchange', '8:00 PM - Dinner'], budgetBreakdown: { decorations: Math.round(form.budget * 0.3), dinner: Math.round(form.budget * 0.25), gifts: Math.round(form.budget * 0.3), misc: Math.round(form.budget * 0.15) } },
      other: { theme: 'Special Celebration', decorations: ['Themed decorations', 'Balloons', 'Banner', 'Fairy lights'], gifts: ['Custom gift', 'Celebration cake', 'Card', 'Surprise element'], music: ['Celebration playlist'], timeline: ['Setup - 2 hours before', 'Guest arrival', 'Main event', 'Celebration'], budgetBreakdown: { decorations: Math.round(form.budget * 0.3), gifts: Math.round(form.budget * 0.3), food: Math.round(form.budget * 0.25), misc: Math.round(form.budget * 0.15) } },
    };
    setAiPlan(plans[form.celebration_type]);
    setStep(3);
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    await supabase.from('celebrations').insert({
      user_id: user.id, title: form.title || form.celebration_type, celebration_type: form.celebration_type,
      budget: form.budget, receiver_name: form.receiver_name, receiver_phone: form.receiver_phone,
      receiver_address: form.receiver_address, receiver_preferences: form.receiver_preferences,
      relationship_type: form.relationship_type, event_date: form.event_date, notes: form.notes, ai_plan: aiPlan,
    });
    onNavigate('dashboard');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 pt-20 pb-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${step >= s ? 'bg-rose-500 text-white' : 'bg-gray-100 text-gray-400'}`}>{step > s ? <Sparkles className="w-4 h-4" /> : s}</div>
              {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-rose-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white/70 backdrop-blur-2xl rounded-3xl shadow-xl shadow-rose-100/50 border border-white/50 p-8">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">What are you celebrating?</h2>
              <p className="text-gray-500 mb-6">Choose the type of celebration and basic details.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {celebrationTypes.map((ct) => (
                  <button key={ct.value} onClick={() => updateForm('celebration_type', ct.value)} className={`p-4 rounded-xl border-2 text-center transition-all ${form.celebration_type === ct.value ? 'border-rose-400 bg-rose-50 shadow-lg shadow-rose-100' : 'border-gray-100 bg-white hover:border-rose-200'}`}>
                    <span className="text-2xl block mb-1">{ct.emoji}</span>
                    <span className="text-sm font-medium text-gray-700">{ct.label}</span>
                  </button>
                ))}
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Celebration Title</label>
                  <input type="text" value={form.title} onChange={(e) => updateForm('title', e.target.value)} placeholder="e.g., Mom's 60th Birthday" className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><DollarSign className="w-4 h-4 inline mr-1" />{t('celebration.budget')} (INR)</label>
                  <input type="number" value={form.budget} onChange={(e) => updateForm('budget', parseInt(e.target.value) || 0)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('celebration.relationship')}</label>
                  <div className="flex flex-wrap gap-2">
                    {relationshipTypes.map((rt) => (
                      <button key={rt.value} onClick={() => updateForm('relationship_type', rt.value)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${form.relationship_type === rt.value ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>{rt.label}</button>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-rose-200 hover:from-rose-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2">Next <ArrowRight className="w-4 h-4" /></button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Who is this for?</h2>
              <p className="text-gray-500 mb-6">Tell us about the receiver and when the event is.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><User className="w-4 h-4 inline mr-1" />{t('celebration.receiver')}</label>
                  <input type="text" value={form.receiver_name} onChange={(e) => updateForm('receiver_name', e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300" placeholder="Receiver's name" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><Phone className="w-4 h-4 inline mr-1" />{t('celebration.phone')}</label>
                  <input type="tel" value={form.receiver_phone} onChange={(e) => updateForm('receiver_phone', e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><MapPin className="w-4 h-4 inline mr-1" />{t('celebration.address')}</label>
                  <textarea value={form.receiver_address} onChange={(e) => updateForm('receiver_address', e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none" rows={2} placeholder="Delivery address" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><Calendar className="w-4 h-4 inline mr-1" />{t('celebration.date')}</label>
                  <input type="date" value={form.event_date} onChange={(e) => updateForm('event_date', e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-300" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('celebration.preferences')}</label>
                  <textarea value={form.receiver_preferences} onChange={(e) => updateForm('receiver_preferences', e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-50/80 border border-gray-200/50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none" rows={2} placeholder="Favorite colors, themes, allergies, etc." />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-all">Back</button>
                <button onClick={generateAIPlan} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-rose-200 hover:from-rose-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"><Sparkles className="w-4 h-4" />Generate AI Plan</button>
              </div>
            </div>
          )}

          {step === 3 && aiPlan && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Your AI Celebration Plan</h2>
              <p className="text-gray-500 mb-6">Here's a personalized plan based on your preferences.</p>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-100">
                  <h3 className="font-semibold text-rose-700 mb-1 flex items-center gap-2"><Sparkles className="w-4 h-4" />Theme: {aiPlan.theme as string}</h3>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-2">Decorations</h4>
                  <div className="flex flex-wrap gap-2">{(aiPlan.decorations as string[])?.map((d, i) => (<span key={i} className="px-3 py-1 rounded-full bg-white border border-gray-200 text-sm text-gray-600">{d}</span>))}</div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-2">Gift Ideas</h4>
                  <div className="flex flex-wrap gap-2">{(aiPlan.gifts as string[])?.map((g, i) => (<span key={i} className="px-3 py-1 rounded-full bg-white border border-gray-200 text-sm text-gray-600">{g}</span>))}</div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-2">Timeline</h4>
                  <div className="space-y-2">{(aiPlan.timeline as string[])?.map((item, i) => (<div key={i} className="flex items-center gap-2 text-sm text-gray-600"><div className="w-2 h-2 rounded-full bg-rose-400" />{item}</div>))}</div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-2">Budget Breakdown</h4>
                  <div className="space-y-2">{Object.entries(aiPlan.budgetBreakdown as Record<string, number>).map(([key, val]) => (<div key={key} className="flex items-center justify-between text-sm"><span className="text-gray-600 capitalize">{key}</span><span className="font-medium text-gray-900">INR {val}</span></div>))}</div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-all">Back</button>
                <button onClick={handleSubmit} disabled={loading} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-rose-200 hover:from-rose-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                  {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Gift className="w-4 h-4" />Create Celebration</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
