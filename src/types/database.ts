export type Role = 'user' | 'vendor' | 'companion' | 'admin';
export type Language = 'en' | 'te' | 'hi' | 'kn' | 'ta';
export type Theme = 'light' | 'dark' | 'pink' | 'blue' | 'golden';
export type CelebrationType = 'birthday' | 'anniversary' | 'proposal' | 'festival' | 'achievement' | 'romantic' | 'other';
export type CelebrationStatus = 'planning' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type RelationshipType = 'family' | 'friend' | 'partner' | 'colleague' | 'other';
export type VendorType = 'cake_shop' | 'decorator' | 'event_organizer' | 'freelancer' | 'photographer' | 'musician' | 'florist' | 'other';
export type SessionType = 'text' | 'voice' | 'video';
export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type MessageType = 'text' | 'image' | 'system';
export type NotificationType = 'info' | 'celebration' | 'booking' | 'reward' | 'system';

export interface Profile {
  id: string;
  full_name: string;
  avatar_url: string;
  phone: string;
  role: Role;
  language: Language;
  theme: Theme;
  referral_code: string;
  referred_by: string;
  reward_points: number;
  created_at: string;
  updated_at: string;
}

export interface Celebration {
  id: string;
  user_id: string;
  title: string;
  celebration_type: CelebrationType;
  budget: number;
  receiver_name: string;
  receiver_phone: string;
  receiver_address: string;
  receiver_preferences: string;
  relationship_type: RelationshipType;
  event_date: string;
  status: CelebrationStatus;
  ai_plan: Record<string, unknown>;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Vendor {
  id: string;
  user_id: string;
  business_name: string;
  business_type: VendorType;
  description: string;
  services: string[];
  location: string;
  city: string;
  is_verified: boolean;
  rating: number;
  total_reviews: number;
  price_range: string;
  created_at: string;
  updated_at: string;
}

export interface Companion {
  id: string;
  user_id: string;
  display_name: string;
  specialties: string[];
  bio: string;
  is_verified: boolean;
  is_available: boolean;
  rating: number;
  total_reviews: number;
  hourly_rate: number;
  languages_spoken: string[];
  created_at: string;
  updated_at: string;
}

export interface CompanionBooking {
  id: string;
  user_id: string;
  companion_id: string;
  session_type: SessionType;
  scheduled_at: string;
  duration_minutes: number;
  status: BookingStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Memory {
  id: string;
  user_id: string;
  celebration_id: string | null;
  title: string;
  story: string;
  media_urls: string[];
  is_public: boolean;
  likes_count: number;
  comments_count: number;
  saves_count: number;
  is_trending: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  vendor_id: string | null;
  companion_id: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  message_type: MessageType;
  is_read: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: NotificationType;
  is_read: boolean;
  created_at: string;
}
