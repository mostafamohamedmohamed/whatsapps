import React, { useState } from 'react';
import {
  Camera,
  Plus,
  MoreHorizontal,
  Search,
  Archive,
  ChevronLeft,
  Pin,
  VolumeX,
  Lock,
  MapPin,
  BarChart2,
  Ban,
  PhoneMissed,
  Check,
  Image as ImageIcon,
  FileText,
  Link2,
  Video,
  Smile,
  Headphones,
  Calendar,
  MailOpen,
  Trash2,
} from 'lucide-react';
import {
  ARCHIVED_CHAT,
  CHAT_PREVIEWS,
  ChatPreview,
  ContactId,
  CONTACTS,
  TabId,
} from '../../data/mockData';
import { Avatar } from '../Avatar';
import { HomeIndicator, IosKeyboard, ReadReceipt, StatusBar, TabBar } from '../IosChrome';

interface ChatsListRowProps {
  chat: ChatPreview;
  multiSelect?: boolean;
  selected?: boolean;
  swiped?: boolean;
  onClick?: () => void;
  onToggleSelect?: () => void;
  onSwipeToggle?: () => void;
  onArchive?: () => void;
}

const ChatRow: React.FC<ChatsListRowProps> = ({
  chat,
  multiSelect = false,
  selected = false,
  swiped = false,
  onClick,
  onToggleSelect,
  onArchive,
}) => {
  const contact = CONTACTS[chat.contactId];

  const renderPrefix = () => {
    if (chat.status === 'read' || chat.status === 'delivered' || chat.status === 'sent') {
      return <ReadReceipt status={chat.status} size={14} />;
    }
    if (chat.prefixIcon === 'location') return <MapPin size={13} className="text-[#667781] shrink-0" />;
    if (chat.prefixIcon === 'deleted') return <Ban size={13} className="text-[#8696A0] shrink-0" />;
    if (chat.prefixIcon === 'poll') return <BarChart2 size={13} className="text-[#667781] shrink-0" />;
    if (chat.prefixIcon === 'missed') return <PhoneMissed size={13} className="text-[#FF3B30] shrink-0" />;
    return null;
  };

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Swipe actions revealed behind row */}
      {swiped ? (
        <div className="absolute inset-y-0 right-0 flex z-0">
          <button
            type="button"
            className="w-[74px] bg-[#8E8E93] text-white flex flex-col items-center justify-center gap-1 text-[12px] font-medium cursor-pointer"
          >
            <MoreHorizontal size={20} />
            <span>More</span>
          </button>
          <button
            type="button"
            onClick={onArchive}
            className="w-[76px] bg-[#007AFF] text-white flex flex-col items-center justify-center gap-1 text-[12px] font-medium cursor-pointer"
          >
            <Archive size={19} />
            <span>Archive</span>
          </button>
        </div>
      ) : null}

      <button
        type="button"
        onClick={multiSelect ? onToggleSelect : onClick}
        className={`relative z-10 w-full flex items-center gap-3 px-4 py-[9px] bg-white text-left cursor-pointer transition-transform duration-200 active:bg-[#F5F5F7] ${
          swiped ? '-translate-x-[150px]' : 'translate-x-0'
        }`}
      >
        {multiSelect ? (
          <div
            className={`w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 border-[1.6px] transition-colors ${
              selected
                ? 'bg-[#1DAA61] border-[#1DAA61] text-white'
                : 'border-[#C7C7CC] bg-white'
            }`}
          >
            {selected ? <Check size={13} strokeWidth={3} /> : null}
          </div>
        ) : null}

        <Avatar contact={contact} size={52} />

        <div className="flex-1 min-w-0 border-b border-[#E5E5EA]/75 pb-[10px] -mb-[10px] self-stretch flex flex-col justify-center">
          <div className="flex items-baseline justify-between gap-2 mb-[2px]">
            <span className="text-[16px] font-semibold text-[#111B21] truncate leading-tight">
              {contact.name}
            </span>
            <span
              className={`text-[12.5px] shrink-0 tabular-nums ${
                chat.unreadCount > 0 ? 'text-[#1DAA61] font-semibold' : 'text-[#667781]'
              }`}
            >
              {chat.time}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 min-w-0 flex-1">
              {renderPrefix()}
              <span
                className={`text-[14px] truncate leading-[18px] ${
                  chat.prefixIcon === 'deleted' ? 'italic text-[#8696A0]' : 'text-[#667781]'
                }`}
              >
                {chat.hasMention ? (
                  <>
                    <span className="text-[#111B21] font-medium">@Marty</span>{' '}
                    {chat.lastMessage.replace('@Marty ', '')}
                  </>
                ) : (
                  chat.lastMessage
                )}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {chat.isPinned ? <Pin size={13} className="text-[#8696A0] rotate-45" /> : null}
              {chat.isMuted ? <VolumeX size={14} className="text-[#8696A0]" /> : null}
              {chat.hasMention ? (
                <span className="text-[14px] font-bold text-[#1DAA61] leading-none">@</span>
              ) : null}
              {chat.unreadCount > 0 ? (
                <span className="min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#1DAA61] text-white text-[11.5px] font-bold flex items-center justify-center tabular-nums leading-none">
                  {chat.unreadCount}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};

interface ChatsScreenProps {
  mode?: 'default' | 'full' | 'scrolled' | 'unread' | 'swipe' | 'multiselect';
  onSelectTab?: (tab: TabId) => void;
  onOpenChat?: (contactId: ContactId) => void;
  onOpenArchived?: () => void;
  onOpenSearch?: () => void;
  onSwitchFilter?: (filter: 'All' | 'Unread') => void;
  onExitMultiSelect?: () => void;
}

export const ChatsScreen: React.FC<ChatsScreenProps> = ({
  mode = 'default',
  onSelectTab,
  onOpenChat,
  onOpenArchived,
  onOpenSearch,
  onSwitchFilter,
  onExitMultiSelect,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['biff', 'clocktower']);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread' | 'Favourites' | 'Groups'>(
    mode === 'unread' ? 'Unread' : 'All'
  );
  const [swipedId, setSwipedId] = useState<string | null>(mode === 'swipe' ? 'strickland' : null);

  const isFull = mode === 'full';
  const isScrolled = mode === 'scrolled';
  const isUnread = mode === 'unread' || activeFilter === 'Unread';
  const isMulti = mode === 'multiselect';

  const filteredChats = CHAT_PREVIEWS.filter((c) => {
    if (isUnread) return c.unreadCount > 0;
    if (activeFilter === 'Favourites') return c.isFavorite;
    if (activeFilter === 'Groups') return c.isGroup;
    return true;
  });

  const visibleChats = isScrolled ? filteredChats.slice(2) : filteredChats;

  const toggleSelected = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden relative">
      <StatusBar variant="light" />

      {/* Header */}
      {isMulti ? (
        <div className="h-[46px] px-4 flex items-center justify-between border-b border-[#E5E5EA] bg-[#F6F6F6]/95 shrink-0">
          <button
            type="button"
            onClick={onExitMultiSelect}
            className="text-[16px] text-[#007AFF] font-medium cursor-pointer"
          >
            Edit
          </button>
          <span className="text-[16px] font-semibold text-[#111B21] tabular-nums">
            {selectedIds.length} Selected
          </span>
          <button
            type="button"
            onClick={onExitMultiSelect}
            className="text-[16px] text-[#007AFF] font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : isScrolled ? (
        <div className="h-[44px] px-4 flex items-center justify-between border-b border-[#E5E5EA] bg-white/95 backdrop-blur-md shrink-0 z-10">
          <button
            type="button"
            className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
            aria-label="More"
          >
            <MoreHorizontal size={18} />
          </button>
          <span className="text-[17px] font-semibold text-[#111B21]">Chats</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
              aria-label="Camera"
            >
              <Camera size={17} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-[#1DAA61] flex items-center justify-center text-white cursor-pointer"
              aria-label="New chat"
            >
              <Plus size={19} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between px-4 h-[34px] shrink-0">
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
              aria-label="More options"
            >
              <MoreHorizontal size={18} />
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
                aria-label="Camera"
              >
                <Camera size={17} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="w-8 h-8 rounded-full bg-[#1DAA61] flex items-center justify-center text-white cursor-pointer"
                aria-label="New chat"
              >
                <Plus size={19} strokeWidth={2.4} />
              </button>
            </div>
          </div>
          <div className="px-4 pb-2 shrink-0">
            <h1 className="text-[32px] font-bold tracking-[-0.03em] text-[#111B21] leading-tight">
              Chats
            </h1>
          </div>
        </>
      )}

      {/* Body */}
      <div className={`flex-1 ${isFull ? 'overflow-visible' : 'overflow-y-auto hide-scrollbar'}`}>
        {!isScrolled && !isMulti ? (
          <div className="px-4">
            {/* Search bar */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full bg-[#F0F2F5] rounded-[10px] h-[36px] px-3 flex items-center gap-2 text-[#667781] mb-3 cursor-pointer text-left"
            >
              <Search size={16} strokeWidth={2} />
              <span className="text-[15px]">
                {isUnread ? 'Search unread chats' : 'Ask Meta AI or Search'}
              </span>
            </button>

            {/* Filter chips */}
            <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-2">
              {(['All', 'Unread', 'Favourites', 'Groups'] as const).map((chip) => {
                const active = (isUnread && chip === 'Unread') || (!isUnread && activeFilter === chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setActiveFilter(chip);
                      if (chip === 'Unread') onSwitchFilter?.('Unread');
                      if (chip === 'All') onSwitchFilter?.('All');
                    }}
                    className={`px-3.5 h-[30px] rounded-full text-[13.5px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#D8FDD2] text-[#0F6A3B]'
                        : 'bg-[#F0F2F5] text-[#54656F] hover:bg-[#E4E7EB]'
                    }`}
                  >
                    {chip}
                    {chip === 'Unread' ? ' 1' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Archived Row */}
        {!isUnread && !isScrolled && !isMulti ? (
          <button
            type="button"
            onClick={onOpenArchived}
            className="w-full flex items-center gap-4 px-5 py-2.5 text-left cursor-pointer active:bg-[#F5F5F7] border-b border-[#E5E5EA]/60"
          >
            <div className="w-[34px] flex items-center justify-center text-[#54656F] shrink-0">
              <Archive size={19} strokeWidth={2} />
            </div>
            <span className="flex-1 text-[16px] font-semibold text-[#111B21]">Archived</span>
            <span className="text-[13.5px] font-medium text-[#667781] tabular-nums">1</span>
          </button>
        ) : null}

        {/* Chat rows */}
        <div>
          {visibleChats.map((chat) => (
            <ChatRow
              key={chat.contactId}
              chat={chat}
              multiSelect={isMulti}
              selected={selectedIds.includes(chat.contactId)}
              swiped={swipedId === chat.contactId}
              onClick={() => {
                if (swipedId === chat.contactId) {
                  setSwipedId(null);
                  return;
                }
                onOpenChat?.(chat.contactId);
              }}
              onToggleSelect={() => toggleSelected(chat.contactId)}
              onArchive={() => setSwipedId(null)}
            />
          ))}
        </div>

        {/* Unread filter note */}
        {isUnread ? (
          <div className="px-6 pt-8 pb-4 text-center text-[13px] text-[#667781]">
            Showing unread chats ·{' '}
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                onSwitchFilter?.('All');
              }}
              className="text-[#1DAA61] font-medium cursor-pointer"
            >
              Show all
            </button>
          </div>
        ) : (
          /* End-to-end Encryption Footer */
          <div className="px-6 py-5 text-center text-[12px] text-[#667781] flex items-center justify-center gap-1">
            <Lock size={11} />
            <span>
              Your personal messages are{' '}
              <span className="text-[#1DAA61] font-medium">end-to-end encrypted</span>
            </span>
          </div>
        )}
      </div>

      {/* Floating Meta AI Button */}
      {!isMulti && !isUnread ? (
        <button
          type="button"
          onClick={() => onOpenChat?.('meta_ai')}
          className="absolute right-4 bottom-[94px] w-[46px] h-[46px] rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.16)] border border-black/5 flex items-center justify-center cursor-pointer active:scale-95 transition-transform z-20"
          aria-label="Open Meta AI"
        >
          <div className="w-[30px] h-[30px] rounded-full meta-ai-ring p-[4.5px]">
            <div className="w-full h-full rounded-full bg-white" />
          </div>
        </button>
      ) : null}

      {/* Bottom Bar */}
      {isMulti ? (
        <div className="bg-[#F6F6F6] border-t border-[#E5E5EA] shrink-0">
          <div className="h-[48px] px-5 flex items-center justify-between text-[15px] font-medium">
            <button type="button" className="flex items-center gap-1.5 text-[#007AFF] cursor-pointer">
              <Archive size={16} />
              Archive
            </button>
            <button type="button" className="flex items-center gap-1.5 text-[#007AFF] cursor-pointer">
              <MailOpen size={16} />
              Read
            </button>
            <button type="button" className="flex items-center gap-1.5 text-[#FF3B30] cursor-pointer">
              <Trash2 size={16} />
              Delete
            </button>
          </div>
          <HomeIndicator variant="light" />
        </div>
      ) : (
        <TabBar active="chats" unreadChats={1} onSelectTab={onSelectTab} />
      )}
    </div>
  );
};

interface ArchivedProps {
  onBack?: () => void;
  onOpenChat?: (contactId: ContactId) => void;
}

export const ArchivedScreen: React.FC<ArchivedProps> = ({ onBack, onOpenChat }) => {
  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      <StatusBar variant="light" />
      <div className="h-[44px] px-2 flex items-center justify-between border-b border-[#E5E5EA] bg-[#F6F6F6]/95 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center text-[#007AFF] px-1 py-1 cursor-pointer"
        >
          <ChevronLeft size={25} strokeWidth={2.2} />
          <span className="text-[16px] -ml-1">Chats</span>
        </button>
        <span className="text-[17px] font-semibold text-[#111B21]">Archived</span>
        <button type="button" className="text-[16px] text-[#007AFF] font-medium px-2 cursor-pointer">
          Edit
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="px-6 py-4 text-center text-[13px] leading-[18px] text-[#667781] border-b border-[#E5E5EA]/70 bg-[#FAFAFB]">
          These chats stay archived when new messages are received.{' '}
          <span className="text-[#1DAA61] font-medium">Tap to change.</span>
        </div>

        <ChatRow
          chat={ARCHIVED_CHAT}
          onClick={() => onOpenChat?.(ARCHIVED_CHAT.contactId)}
        />

        <div className="px-6 py-6 text-center text-[12px] text-[#667781] flex items-center justify-center gap-1">
          <Lock size={11} />
          <span>
            Your personal messages are{' '}
            <span className="text-[#1DAA61] font-medium">end-to-end encrypted</span>
          </span>
        </div>
      </div>

      <HomeIndicator variant="light" />
    </div>
  );
};

interface ChatsSearchProps {
  onCancel?: () => void;
  onOpenMetaAI?: () => void;
}

export const ChatsSearchScreen: React.FC<ChatsSearchProps> = ({ onCancel, onOpenMetaAI }) => {
  const [query, setQuery] = useState('');

  const aiChips = [
    'Plan an 80s diner night',
    'How does a capacitor work?',
    'Summarize Hill Valley news',
  ];

  const filters = [
    { label: 'Photos', icon: ImageIcon },
    { label: 'Documents', icon: FileText },
    { label: 'Links', icon: Link2 },
    { label: 'Videos', icon: Video },
    { label: 'GIFs', icon: Smile },
    { label: 'Audio', icon: Headphones },
    { label: 'Polls', icon: BarChart2 },
    { label: 'Events', icon: Calendar },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      <StatusBar variant="light" />

      {/* Focused search header */}
      <div className="px-3.5 py-2 flex items-center gap-2.5 border-b border-[#E5E5EA]/70 shrink-0">
        <div className="flex-1 bg-[#F0F2F5] rounded-[10px] h-[36px] px-2.5 flex items-center gap-2">
          <div className="w-[18px] h-[18px] rounded-full meta-ai-ring p-[2.5px] shrink-0">
            <div className="w-full h-full rounded-full bg-[#F0F2F5]" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask Meta AI or Search"
            className="flex-1 min-w-0 bg-transparent text-[15px] text-[#111B21] placeholder:text-[#667781] outline-none"
          />
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="text-[16px] text-[#007AFF] font-medium shrink-0 cursor-pointer"
        >
          Cancel
        </button>
      </div>

      {/* Scrollable search content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 pt-3.5 pb-3">
        <div className="text-[12px] font-semibold text-[#667781] mb-2">Ask Meta AI</div>
        <div className="flex flex-wrap gap-2 mb-5">
          {aiChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={onOpenMetaAI}
              className="px-3 py-1.5 rounded-full bg-[#F2F3F7] hover:bg-[#E7EAF2] text-[13px] font-medium text-[#111B21] flex items-center gap-1.5 cursor-pointer"
            >
              <div className="w-[14px] h-[14px] rounded-full meta-ai-ring p-[2px] shrink-0">
                <div className="w-full h-full rounded-full bg-white" />
              </div>
              {chip}
            </button>
          ))}
        </div>

        <div className="text-[12px] font-semibold text-[#667781] mb-2">Filters</div>
        <div className="grid grid-cols-2 gap-2">
          {filters.map((f) => {
            const Icon = f.icon;
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => setQuery(f.label)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] bg-[#F7F8FA] hover:bg-[#EEF0F4] text-[14px] font-medium text-[#111B21] cursor-pointer text-left"
              >
                <Icon size={17} className="text-[#54656F] shrink-0" strokeWidth={1.85} />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <IosKeyboard
        onKeyPress={(k) => {
          if (k === 'BACKSPACE') setQuery((q) => q.slice(0, -1));
          else setQuery((q) => q + k);
        }}
        onDismiss={onCancel}
        returnLabel="search"
      />
    </div>
  );
};
