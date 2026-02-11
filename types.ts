
export interface BookProject {
  id: string;
  title: string;
  status: 'Drafting' | 'Editing' | 'Ready for Print' | 'Published';
  progress: number;
  coverUrl: string;
  lastUpdated: string;
  content?: string; // Content for reading mode
}

export interface Transaction {
  id: string;
  source: string;
  amount: number;
  date: string;
  status: 'Pending' | 'Cleared';
  type: 'Royalty' | 'Service' | 'Investment' | 'Donation' | 'Banking';
}

export interface Ally {
  id: string;
  name: string;
  role: string;
  status: 'Active' | 'Dormant' | 'Mission Critical';
  location: string;
  avatar: string;
  specialty: string;
}

export interface AllianceMessage {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isAlert?: boolean;
}

export interface IntelAgency {
  id: string;
  name: string;
  country: string;
  status: 'Linked' | 'Negotiating' | 'Monitoring' | 'Hostile';
  capabilities: string[];
  accessLevel: number; // 1-5
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'Song' | 'Video' | 'Documentary';
  url: string; // Placeholder for actual link
  thumbnail: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface LibraryDoc {
  id: string;
  title: string;
  type: 'Protocol' | 'Manifesto' | 'Plan' | 'Log';
  securityLevel: 'Public' | 'Classified' | 'Top Secret';
  content: string;
  date: string;
}

export interface Email {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  date: string;
  status: 'Unread' | 'Sorted' | 'Replied';
  priority: 'High' | 'Normal' | 'Low';
  folder?: 'Inbox' | 'Archive' | 'Spam' | '2-Year-History' | 'WhatsApp';
}

export interface MarketingCampaign {
  id: string;
  platform: 'Facebook' | 'YouTube' | 'LinkedIn' | 'Global' | 'Instagram';
  name: string;
  reach: number;
  engagement: string;
  status: 'Active' | 'Scheduled' | 'Ended';
}

export interface SmartDevice {
  id: string;
  name: string;
  type: 'Lighting' | 'Climate' | 'Entertainment' | 'Appliance' | 'Computing' | 'Security';
  status: 'Online' | 'Offline' | 'Active' | 'Standby';
  location: string;
  ip: string;
  dataUsage?: string;
}

export interface GlobalEntity {
  id: string;
  name: string;
  sector: string;
  status: 'Unified' | 'Pending Sync' | 'Negotiating';
  unificationScore: number;
  liquidityLink: string;
}

export interface WebEntity {
  id: string;
  domain: string;
  status: 'Online' | 'Syncing' | 'Secured';
  server: 'Cloud-A' | 'Private-HR' | 'UK-Node';
  traffic: string;
}

export interface DevKey {
  id: string;
  service: string;
  keyType: string;
  status: 'Active' | 'Expiring' | 'Revoked';
  lastUsed: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  NEXUS_AI = 'NEXUS_AI',
  ARCHIVES = 'ARCHIVES', 
  TREASURY = 'TREASURY', 
  ALLIANCE = 'ALLIANCE',
  LIBRARY = 'LIBRARY',
  COMMS = 'COMMS',
  MARKETING = 'MARKETING',
  HOME_NEXUS = 'HOME_NEXUS',
  GLOBAL_INTEL = 'GLOBAL_INTEL',
  LEGACY_CORE = 'LEGACY_CORE',
  GEN_AI_STUDIO = 'GEN_AI_STUDIO',
  WEB_GRID = 'WEB_GRID',
  DEV_NEXUS = 'DEV_NEXUS'
}
