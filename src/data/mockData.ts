export type ContactId =
  | 'marty'
  | 'doc'
  | 'jenny'
  | 'mom'
  | 'daddy'
  | 'strickland'
  | 'clocktower'
  | 'biff'
  | 'goldie'
  | 'group_time'
  | 'meta_ai';

export type TabId = 'updates' | 'calls' | 'communities' | 'chats' | 'settings';

export type FrameSection =
  | 'Updates'
  | 'Calls and Communities'
  | 'Chats'
  | 'One-to-one messages'
  | 'Group chat and Meta AI'
  | 'Contact Info'
  | 'Settings';

export interface FrameMeta {
  id: string;
  title: string;
  section: FrameSection;
  kind: 'default' | 'scrolled' | 'full' | 'state';
  heightLabel: string;
  navigable?: boolean;
}

export interface Contact {
  id: ContactId;
  name: string;
  shortName: string;
  phone: string;
  bio: string;
  lastSeen: string;
  avatarUrl?: string;
  initials: string;
  bgGradient: string;
  textColor?: string;
  senderColor?: string;
  isGroup?: boolean;
  isMetaAI?: boolean;
  participants?: string;
  mediaCount: number;
  starredCount: number;
  groupsInCommon: { id: ContactId; name: string; members: string }[];
}

export interface ChatPreview {
  contactId: ContactId;
  lastMessage: string;
  time: string;
  unreadCount: number;
  hasMention?: boolean;
  status?: 'read' | 'delivered' | 'sent' | 'incoming';
  prefixIcon?: 'voice' | 'photo' | 'video' | 'location' | 'poll' | 'missed' | 'deleted' | 'opened';
  isPinned?: boolean;
  isMuted?: boolean;
  isFavorite?: boolean;
  isGroup?: boolean;
  isArchived?: boolean;
}

export interface CallEntry {
  id: string;
  contactId: ContactId;
  type: 'outgoing' | 'incoming' | 'missed';
  medium: 'voice' | 'video';
  time: string;
  count?: number;
}

export interface ChannelItem {
  id: string;
  name: string;
  followers: string;
  verified: boolean;
  initials: string;
  bg: string;
}

export interface Reaction {
  emoji: string;
  count?: number;
}

export interface ChatMessage {
  id: string;
  from: 'me' | ContactId;
  senderName?: string;
  senderColor?: string;
  time: string;
  status?: 'read' | 'delivered' | 'sent';
  kind:
    | 'text'
    | 'voice'
    | 'location'
    | 'contact'
    | 'call_video'
    | 'call_voice'
    | 'call_missed'
    | 'spotify'
    | 'photo'
    | 'poll'
    | 'deleted_in'
    | 'deleted_out'
    | 'view_once_opened'
    | 'date'
    | 'system_encryption'
    | 'system_disappearing'
    | 'unread_divider';
  text?: string;
  mentionText?: string;
  replyTo?: { name: string; text: string; color?: string };
  reactions?: Reaction[];
  duration?: string;
  voiceHeights?: number[];
  voicePlayed?: boolean;
  locationTitle?: string;
  locationSub?: string;
  contactCardName?: string;
  contactCardPhone?: string;
  callSubtitle?: string;
  photoUrl?: string;
  photoCaption?: string;
  forwarded?: boolean;
  pollQuestion?: string;
  pollOptions?: { id: string; label: string; votes: number; selected?: boolean }[];
  spotifyTitle?: string;
  spotifyArtist?: string;
}

export const ASSETS = {
  marty: '/src/assets/images/avatar_marty_1797947235713.jpg',
  doc: '/src/assets/images/avatar_doc_1797947235656.jpg',
  jenny: '/src/assets/images/avatar_jenny_1797947236773.jpg',
  statusHillValley: '/src/assets/images/status_hill_valley_1797947238847.jpg',
  clocktowerMedia: '/src/assets/images/clocktower_media_1797947236316.jpg',
  hillValleyMap: '/src/assets/images/hill_valley_map_1797947237552.jpg',
};

export const CONTACTS: Record<ContactId, Contact> = {
  marty: {
    id: 'marty',
    name: 'Marty McFly',
    shortName: 'Marty',
    phone: '+1 (555) 9303-1985',
    bio: 'Wait a minute, Doc...',
    lastSeen: 'online',
    avatarUrl: ASSETS.marty,
    initials: 'MM',
    bgGradient: 'linear-gradient(135deg, #E5484D 0%, #B3261E 100%)',
    mediaCount: 0,
    starredCount: 0,
    groupsInCommon: [],
  },
  doc: {
    id: 'doc',
    name: 'Doc Brown',
    shortName: 'Doc',
    phone: '+1 (555) 1885-1955',
    bio: '1.21 gigawatts! Great Scott!',
    lastSeen: 'online',
    avatarUrl: ASSETS.doc,
    initials: 'DB',
    bgGradient: 'linear-gradient(135deg, #4B6CB7 0%, #182848 100%)',
    senderColor: '#0B8043',
    mediaCount: 12,
    starredCount: 4,
    groupsInCommon: [
      { id: 'group_time', name: 'The time travelers ⏰', members: 'Doc, Jenny, Mom, You' },
    ],
  },
  jenny: {
    id: 'jenny',
    name: 'Jenny',
    shortName: 'Jenny',
    phone: '+1 (555) 4421-1985',
    bio: 'Save the clock tower 🕰️',
    lastSeen: 'last seen today at 4:42 PM',
    avatarUrl: ASSETS.jenny,
    initials: 'J',
    bgGradient: 'linear-gradient(135deg, #F06292 0%, #C2185B 100%)',
    senderColor: '#C2185B',
    mediaCount: 28,
    starredCount: 6,
    groupsInCommon: [
      { id: 'group_time', name: 'The time travelers ⏰', members: 'Doc, Jenny, Mom, You' },
    ],
  },
  mom: {
    id: 'mom',
    name: 'Mom',
    shortName: 'Mom',
    phone: '+1 (555) 7822-1955',
    bio: 'At home with George & the kids',
    lastSeen: 'last seen today at 5:12 PM',
    initials: 'LM',
    bgGradient: 'linear-gradient(135deg, #EC4899 0%, #9D174D 100%)',
    senderColor: '#AD1457',
    mediaCount: 19,
    starredCount: 2,
    groupsInCommon: [
      { id: 'group_time', name: 'The time travelers ⏰', members: 'Doc, Jenny, Mom, You' },
    ],
  },
  daddy: {
    id: 'daddy',
    name: 'Daddy',
    shortName: 'Daddy',
    phone: '+1 (555) 3110-1985',
    bio: 'Writing sci-fi stories ✍️',
    lastSeen: 'last seen today at 2:05 PM',
    initials: 'GM',
    bgGradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    senderColor: '#1565C0',
    mediaCount: 7,
    starredCount: 1,
    groupsInCommon: [],
  },
  strickland: {
    id: 'strickland',
    name: 'Mr. Strickland',
    shortName: 'Strickland',
    phone: '+1 (555) 2040-1985',
    bio: 'No slackers allowed.',
    lastSeen: 'last seen yesterday at 3:45 PM',
    initials: 'MS',
    bgGradient: 'linear-gradient(135deg, #64748B 0%, #334155 100%)',
    senderColor: '#455A64',
    mediaCount: 2,
    starredCount: 0,
    groupsInCommon: [],
  },
  clocktower: {
    id: 'clocktower',
    name: 'Clocktower Lady',
    shortName: 'Clocktower Lady',
    phone: '+1 (555) 1004-1955',
    bio: 'Save the Clock Tower Committee',
    lastSeen: 'last seen yesterday at 6:18 PM',
    initials: 'CL',
    bgGradient: 'linear-gradient(135deg, #D97706 0%, #92400E 100%)',
    senderColor: '#B45309',
    mediaCount: 5,
    starredCount: 1,
    groupsInCommon: [],
  },
  biff: {
    id: 'biff',
    name: 'Biff Tannen',
    shortName: 'Biff',
    phone: '+1 (555) 1955-2015',
    bio: 'Say hi to your mom for me',
    lastSeen: 'last seen Monday',
    initials: 'BT',
    bgGradient: 'linear-gradient(135deg, #78716C 0%, #44403C 100%)',
    senderColor: '#57534E',
    mediaCount: 0,
    starredCount: 0,
    groupsInCommon: [],
  },
  goldie: {
    id: 'goldie',
    name: 'Goldie Wilson',
    shortName: 'Goldie',
    phone: '+1 (555) 1985-1955',
    bio: 'Re-elect Mayor Goldie Wilson!',
    lastSeen: 'last seen Oct 22',
    initials: 'GW',
    bgGradient: 'linear-gradient(135deg, #0D9488 0%, #115E59 100%)',
    senderColor: '#0F766E',
    mediaCount: 3,
    starredCount: 0,
    groupsInCommon: [],
  },
  group_time: {
    id: 'group_time',
    name: 'The time travelers ⏰',
    shortName: 'The time travelers',
    phone: 'Group · 4 participants',
    bio: 'Keep the timeline intact. No paradoxes!',
    lastSeen: 'Doc, Jenny, Mom, You',
    initials: 'TT',
    bgGradient: 'linear-gradient(135deg, #1DAA61 0%, #006B4E 100%)',
    isGroup: true,
    participants: 'Doc, Jenny, Mom, You',
    mediaCount: 34,
    starredCount: 9,
    groupsInCommon: [],
  },
  meta_ai: {
    id: 'meta_ai',
    name: 'Meta AI',
    shortName: 'Meta AI',
    phone: 'with Llama 3.2',
    bio: 'Ask Meta AI anything',
    lastSeen: 'with Llama 3.2',
    initials: 'AI',
    bgGradient: 'linear-gradient(135deg, #0082FB 0%, #642BFA 100%)',
    isMetaAI: true,
    mediaCount: 0,
    starredCount: 0,
    groupsInCommon: [],
  },
};

export const CHAT_PREVIEWS: ChatPreview[] = [
  {
    contactId: 'doc',
    lastMessage: 'Twin Pines Mall · 1:15 AM',
    time: '5:42 PM',
    unreadCount: 0,
    status: 'read',
    prefixIcon: 'location',
    isPinned: true,
    isFavorite: true,
  },
  {
    contactId: 'jenny',
    lastMessage: "Want to grab sodas at Lou's Cafe?",
    time: '5:18 PM',
    unreadCount: 0,
    status: 'incoming',
    isFavorite: true,
  },
  {
    contactId: 'mom',
    lastMessage: '@Marty are you coming home for dinner?',
    time: '4:56 PM',
    unreadCount: 3,
    hasMention: true,
    status: 'incoming',
    isFavorite: true,
  },
  {
    contactId: 'group_time',
    lastMessage: 'Doc: Bring the camcorder tonight!',
    time: '4:31 PM',
    unreadCount: 0,
    status: 'incoming',
    isGroup: true,
    isFavorite: true,
  },
  {
    contactId: 'strickland',
    lastMessage: 'This message was deleted',
    time: '3:14 PM',
    unreadCount: 0,
    status: 'incoming',
    prefixIcon: 'deleted',
  },
  {
    contactId: 'daddy',
    lastMessage: 'Missed voice call',
    time: '1:45 PM',
    unreadCount: 0,
    status: 'incoming',
    prefixIcon: 'missed',
  },
  {
    contactId: 'clocktower',
    lastMessage: 'Poll: Save the clock tower?',
    time: 'Yesterday',
    unreadCount: 0,
    status: 'incoming',
    prefixIcon: 'poll',
  },
  {
    contactId: 'biff',
    lastMessage: "Don't forget my wax job, McFly!",
    time: 'Monday',
    unreadCount: 0,
    status: 'incoming',
    isMuted: true,
  },
  {
    contactId: 'meta_ai',
    lastMessage: 'How much power does a lightning bolt...',
    time: 'Sunday',
    unreadCount: 0,
    status: 'incoming',
  },
];

export const ARCHIVED_CHAT: ChatPreview = {
  contactId: 'goldie',
  lastMessage: 'Progress is his middle name! Vote Wilson.',
  time: 'Oct 22',
  unreadCount: 0,
  status: 'incoming',
  isArchived: true,
};

export const CALL_ENTRIES: CallEntry[] = [
  { id: 'c1', contactId: 'doc', type: 'outgoing', medium: 'voice', time: '5:30 PM' },
  { id: 'c2', contactId: 'daddy', type: 'missed', medium: 'voice', time: '1:45 PM', count: 2 },
  { id: 'c3', contactId: 'jenny', type: 'outgoing', medium: 'video', time: 'Yesterday' },
  { id: 'c4', contactId: 'mom', type: 'incoming', medium: 'voice', time: 'Yesterday' },
  { id: 'c5', contactId: 'strickland', type: 'missed', medium: 'voice', time: 'Tuesday' },
  { id: 'c6', contactId: 'group_time', type: 'outgoing', medium: 'video', time: 'Monday' },
  { id: 'c7', contactId: 'clocktower', type: 'incoming', medium: 'voice', time: 'Oct 20' },
];

export const CHANNELS: ChannelItem[] = [
  {
    id: 'ch1',
    name: 'Hill Valley Telegraph',
    followers: '14.2K followers',
    verified: true,
    initials: 'HV',
    bg: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
  },
  {
    id: 'ch2',
    name: 'Save the Clock Tower',
    followers: '8.9K followers',
    verified: true,
    initials: 'CT',
    bg: 'linear-gradient(135deg, #B45309 0%, #78350F 100%)',
  },
  {
    id: 'ch3',
    name: '88 MPH Science Weekly',
    followers: '42.6K followers',
    verified: true,
    initials: '88',
    bg: 'linear-gradient(135deg, #1DAA61 0%, #006B4E 100%)',
  },
  {
    id: 'ch4',
    name: "Lou's Cafe Specials",
    followers: '3.1K followers',
    verified: false,
    initials: 'LC',
    bg: 'linear-gradient(135deg, #E11D48 0%, #9F1239 100%)',
  },
];

export const DOC_MESSAGES: ChatMessage[] = [
  {
    id: 'd-enc',
    from: 'doc',
    time: '',
    kind: 'system_encryption',
    text: 'Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.',
  },
  { id: 'd-date1', from: 'doc', time: '', kind: 'date', text: 'Yesterday' },
  {
    id: 'd1',
    from: 'doc',
    time: '9:12 PM',
    kind: 'text',
    text: 'Marty! Do you have any idea what time it is? Meet me at the lab ASAP.',
  },
  {
    id: 'd2',
    from: 'me',
    time: '9:14 PM',
    status: 'read',
    kind: 'text',
    text: "Wait a minute, Doc. Are you telling me it's actually working?!",
  },
  {
    id: 'd3',
    from: 'doc',
    time: '9:15 PM',
    kind: 'voice',
    duration: '0:24',
    voicePlayed: true,
    voiceHeights: [28, 52, 74, 46, 88, 60, 34, 70, 92, 58, 40, 82, 66, 48, 76, 38, 62, 84, 50, 32, 44, 68, 36, 24],
    reactions: [{ emoji: '🔥' }],
  },
  {
    id: 'd4',
    from: 'me',
    time: '9:18 PM',
    status: 'read',
    kind: 'text',
    replyTo: { name: 'Doc Brown', text: 'Voice message (0:24)' },
    text: '1.21 gigawatts?! Great Scott, that is heavy.',
    reactions: [{ emoji: '😱' }],
  },
  { id: 'd-date2', from: 'doc', time: '', kind: 'date', text: 'Today' },
  {
    id: 'd5',
    from: 'doc',
    time: '5:38 PM',
    kind: 'text',
    text: "Bring the video camera and plenty of tape. We're making history tonight at precisely 1:15 AM!",
    reactions: [{ emoji: '👍' }],
  },
  {
    id: 'd6',
    from: 'me',
    time: '5:40 PM',
    status: 'read',
    kind: 'text',
    text: "Got it charged and ready. Where exactly are we meeting?",
  },
  {
    id: 'd7',
    from: 'doc',
    time: '5:42 PM',
    kind: 'location',
    locationTitle: 'Twin Pines Mall',
    locationSub: 'East Lot · 1600 Valley Rd, Hill Valley',
    reactions: [{ emoji: '😱' }, { emoji: '👍' }],
  },
];

export const JENNY_MESSAGES: ChatMessage[] = [
  { id: 'j-date', from: 'jenny', time: '', kind: 'date', text: 'Today' },
  {
    id: 'j1',
    from: 'jenny',
    time: '4:58 PM',
    kind: 'text',
    text: 'Just finished my history quiz! Are you still rehearsing with the Pinheads?',
  },
  {
    id: 'j2',
    from: 'me',
    time: '5:04 PM',
    status: 'read',
    kind: 'text',
    text: 'Done early! Mr. Strickland finally let us pack up the amps.',
  },
  {
    id: 'j3',
    from: 'jenny',
    time: '5:18 PM',
    kind: 'text',
    text: "Want to grab sodas at Lou's Cafe after school?",
    reactions: [{ emoji: '❤️' }],
  },
];

export const MOM_MESSAGES: ChatMessage[] = [
  { id: 'm-date', from: 'mom', time: '', kind: 'date', text: 'Today' },
  {
    id: 'm1',
    from: 'mom',
    time: '2:12 PM',
    kind: 'voice',
    duration: '0:18',
    voicePlayed: true,
    voiceHeights: [22, 44, 62, 78, 50, 34, 64, 86, 52, 40, 70, 56, 36, 68, 80, 48, 30, 58, 42, 26],
  },
  {
    id: 'm2',
    from: 'me',
    time: '2:25 PM',
    status: 'read',
    kind: 'text',
    text: "Sounds great Mom, I'll pick up a cake from the bakery.",
  },
  {
    id: 'm3',
    from: 'mom',
    time: '3:04 PM',
    kind: 'contact',
    contactCardName: 'George McFly',
    contactCardPhone: '+1 (555) 3110-1985',
  },
  { id: 'm-div', from: 'mom', time: '', kind: 'unread_divider', text: '3 UNREAD MESSAGES' },
  {
    id: 'm4',
    from: 'mom',
    time: '4:50 PM',
    kind: 'voice',
    duration: '0:31',
    voicePlayed: false,
    voiceHeights: [30, 64, 48, 84, 72, 38, 60, 90, 54, 42, 76, 62, 34, 82, 50, 66, 44, 74, 38, 58, 46, 28],
  },
  {
    id: 'm5',
    from: 'mom',
    time: '4:54 PM',
    kind: 'text',
    text: 'Wait until you hear what Uncle Joey wrote from the clinic.',
  },
  {
    id: 'm6',
    from: 'mom',
    time: '4:56 PM',
    kind: 'text',
    mentionText: '@Marty',
    text: ' are you coming home for dinner? Your father is grilling steaks.',
  },
];

export const STRICKLAND_MESSAGES: ChatMessage[] = [
  { id: 's-date', from: 'strickland', time: '', kind: 'date', text: 'Today' },
  {
    id: 's-dis',
    from: 'strickland',
    time: '',
    kind: 'system_disappearing',
    text: "You turned on disappearing messages. New messages will disappear from this chat 24 hours after they're sent. Tap to change.",
  },
  {
    id: 's1',
    from: 'strickland',
    time: '2:40 PM',
    kind: 'text',
    text: 'McFly! That makes four tardies in a row. Do you want to be a slacker your whole life?',
  },
  {
    id: 's2',
    from: 'me',
    time: '2:48 PM',
    status: 'read',
    kind: 'view_once_opened',
    text: 'Opened',
  },
  {
    id: 's3',
    from: 'me',
    time: '2:51 PM',
    status: 'read',
    kind: 'deleted_out',
    text: 'You deleted this message',
  },
  {
    id: 's4',
    from: 'strickland',
    time: '3:02 PM',
    kind: 'text',
    text: 'Detention slip is on my desk. 3:30 sharp.',
  },
  {
    id: 's5',
    from: 'strickland',
    time: '3:14 PM',
    kind: 'deleted_in',
    text: 'This message was deleted',
  },
];

export const DADDY_MESSAGES: ChatMessage[] = [
  { id: 'da-date', from: 'daddy', time: '', kind: 'date', text: 'Today' },
  {
    id: 'da1',
    from: 'me',
    time: '10:15 AM',
    status: 'read',
    kind: 'call_video',
    text: 'Video call',
    callSubtitle: '12 min',
  },
  {
    id: 'da2',
    from: 'daddy',
    time: '11:20 AM',
    kind: 'call_voice',
    text: 'Voice call',
    callSubtitle: '4 min',
  },
  {
    id: 'da3',
    from: 'daddy',
    time: '12:08 PM',
    kind: 'text',
    text: "Marty, give this track a listen! You'd sound incredible playing this on stage at the dance.",
  },
  {
    id: 'da4',
    from: 'daddy',
    time: '12:09 PM',
    kind: 'spotify',
    spotifyTitle: 'Johnny B. Goode',
    spotifyArtist: 'Chuck Berry · Single',
    text: 'https://open.spotify.com/track/2QfiRTz5ic8dd',
    reactions: [{ emoji: '🎸' }],
  },
  {
    id: 'da5',
    from: 'daddy',
    time: '1:45 PM',
    kind: 'call_missed',
    text: 'Missed voice call',
    callSubtitle: 'Tap to call back',
  },
];

export const CLOCKTOWER_MESSAGES: ChatMessage[] = [
  { id: 'cl-date', from: 'clocktower', time: '', kind: 'date', text: 'Yesterday' },
  {
    id: 'cl1',
    from: 'clocktower',
    time: '5:58 PM',
    kind: 'photo',
    forwarded: true,
    photoUrl: ASSETS.clocktowerMedia,
    photoCaption: 'Thirty years ago lightning struck that clock tower. Please help us preserve a piece of Hill Valley history!',
  },
  {
    id: 'cl2',
    from: 'clocktower',
    time: '6:02 PM',
    kind: 'poll',
    pollQuestion: 'Save the clock tower?',
    pollOptions: [
      { id: 'opt1', label: 'Yes, count me in!', votes: 14, selected: true },
      { id: 'opt2', label: 'Maybe next weekend', votes: 3 },
      { id: 'opt3', label: "Can't make it", votes: 1 },
    ],
  },
];

export const GROUP_MESSAGES: ChatMessage[] = [
  { id: 'g-date1', from: 'doc', time: '', kind: 'date', text: 'Oct 25' },
  {
    id: 'g1',
    from: 'doc',
    senderName: 'Doc Brown',
    senderColor: '#0B8043',
    time: '8:15 PM',
    kind: 'text',
    text: 'Remember the golden rule: no one touches the plutonium case without lead gloves!',
  },
  {
    id: 'g2',
    from: 'jenny',
    senderName: 'Jenny',
    senderColor: '#C2185B',
    time: '8:18 PM',
    kind: 'text',
    text: 'Is the flux capacitor finally calibrated for 88 miles per hour?',
    reactions: [{ emoji: '⚡', count: 2 }],
  },
  {
    id: 'g3',
    from: 'me',
    time: '8:22 PM',
    status: 'read',
    kind: 'text',
    text: 'Confirmed! Just finished testing the dashboard readout with Doc.',
  },
  {
    id: 'g4',
    from: 'mom',
    senderName: 'Mom',
    senderColor: '#AD1457',
    time: '8:30 PM',
    kind: 'text',
    text: "Please dress warmly tonight, boys. And Marty, wear your life preserver!",
    reactions: [{ emoji: '😂', count: 3 }],
  },
  { id: 'g-date2', from: 'doc', time: '', kind: 'date', text: 'Today' },
  {
    id: 'g5',
    from: 'doc',
    senderName: 'Doc Brown',
    senderColor: '#0B8043',
    time: '4:18 PM',
    kind: 'voice',
    duration: '0:15',
    voicePlayed: true,
    voiceHeights: [36, 70, 52, 86, 62, 34, 78, 92, 48, 66, 40, 80, 58, 30, 68, 44, 24],
  },
  {
    id: 'g6',
    from: 'jenny',
    senderName: 'Jenny',
    senderColor: '#C2185B',
    time: '4:24 PM',
    kind: 'text',
    replyTo: { name: 'Doc Brown', text: 'Voice message (0:15)', color: '#0B8043' },
    text: "I'll bring extra batteries just in case!",
    reactions: [{ emoji: '🙏' }],
  },
  {
    id: 'g7',
    from: 'me',
    time: '4:28 PM',
    status: 'read',
    kind: 'text',
    text: "Packing the JVC camcorder and my skateboard right now.",
  },
  {
    id: 'g8',
    from: 'doc',
    senderName: 'Doc Brown',
    senderColor: '#0B8043',
    time: '4:31 PM',
    kind: 'text',
    text: 'Bring the camcorder tonight! See everyone at Twin Pines Mall.',
    reactions: [{ emoji: '👍', count: 3 }],
  },
];

export const ALL_FRAMES: FrameMeta[] = [
  // Updates
  { id: '01', title: 'Updates', section: 'Updates', kind: 'default', heightLabel: '393 × 852', navigable: true },
  { id: '02', title: 'Status detail', section: 'Updates', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '03', title: 'Status reaction', section: 'Updates', kind: 'state', heightLabel: '393 × 852', navigable: true },
  // Calls and Communities
  { id: '04', title: 'Calls', section: 'Calls and Communities', kind: 'default', heightLabel: '393 × 852', navigable: true },
  { id: '05', title: 'Communities', section: 'Calls and Communities', kind: 'default', heightLabel: '393 × 852', navigable: true },
  // Chats
  { id: '06', title: 'Chats — default', section: 'Chats', kind: 'default', heightLabel: '393 × 852', navigable: true },
  { id: '07', title: 'Chats — full content', section: 'Chats', kind: 'full', heightLabel: '393 × 1060', navigable: false },
  { id: '08', title: 'Chats — scrolled', section: 'Chats', kind: 'scrolled', heightLabel: '393 × 852', navigable: false },
  { id: '09', title: 'Chats — unread filter', section: 'Chats', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '10', title: 'Chats — swipe actions', section: 'Chats', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '11', title: 'Chats — multi-select', section: 'Chats', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '12', title: 'Archived', section: 'Chats', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '13', title: 'Chats — search', section: 'Chats', kind: 'state', heightLabel: '393 × 852', navigable: true },
  // One-to-one messages
  { id: '14', title: 'Conversation — default', section: 'One-to-one messages', kind: 'default', heightLabel: '393 × 852', navigable: true },
  { id: '15', title: 'Conversation — full content', section: 'One-to-one messages', kind: 'full', heightLabel: '393 × 1360', navigable: false },
  { id: '16', title: 'Conversation — reply', section: 'One-to-one messages', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '17', title: 'Conversation — unread', section: 'One-to-one messages', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '18', title: 'Conversation — disappearing and deleted', section: 'One-to-one messages', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '19', title: 'Conversation — add media', section: 'One-to-one messages', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '20', title: 'Conversation — calls and links', section: 'One-to-one messages', kind: 'state', heightLabel: '393 × 852', navigable: true },
  { id: '21', title: 'Conversation — media and poll', section: 'One-to-one messages', kind: 'state', heightLabel: '393 × 852', navigable: true },
  // Group chat and Meta AI
  { id: '22', title: 'Group chat — default', section: 'Group chat and Meta AI', kind: 'default', heightLabel: '393 × 852', navigable: true },
  { id: '23', title: 'Group chat — full content', section: 'Group chat and Meta AI', kind: 'full', heightLabel: '393 × 1300', navigable: false },
  { id: '24', title: 'Meta AI', section: 'Group chat and Meta AI', kind: 'default', heightLabel: '393 × 852', navigable: true },
  // Contact Info
  { id: '25', title: 'Contact Info — full content', section: 'Contact Info', kind: 'full', heightLabel: '393 × 1300', navigable: false },
  { id: '26', title: 'Contact Info — scrolled', section: 'Contact Info', kind: 'scrolled', heightLabel: '393 × 852', navigable: false },
  { id: '27', title: 'Contact Info — no groups in common', section: 'Contact Info', kind: 'state', heightLabel: '393 × 852', navigable: true },
  // Settings
  { id: '28', title: 'Settings — default', section: 'Settings', kind: 'default', heightLabel: '393 × 852', navigable: true },
  { id: '29', title: 'Settings — full content', section: 'Settings', kind: 'full', heightLabel: '393 × 1080', navigable: false },
  { id: '30', title: 'Settings — scrolled', section: 'Settings', kind: 'scrolled', heightLabel: '393 × 852', navigable: false },
];

export const FRAME_SECTIONS: FrameSection[] = [
  'Updates',
  'Calls and Communities',
  'Chats',
  'One-to-one messages',
  'Group chat and Meta AI',
  'Contact Info',
  'Settings',
];
