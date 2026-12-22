import React, { useState } from 'react';
import {
  Camera,
  Pencil,
  MoreHorizontal,
  Plus,
  X,
  Heart,
  BadgeCheck,
  Search,
  ChevronRight,
} from 'lucide-react';
import { ASSETS, CHANNELS, CONTACTS, TabId } from '../../data/mockData';
import { Avatar } from '../Avatar';
import { HomeIndicator, IosKeyboard, StatusBar, TabBar } from '../IosChrome';

interface UpdatesProps {
  onSelectTab?: (tab: TabId) => void;
  onOpenStatus?: (contactId: 'jenny' | 'strickland') => void;
}

export const UpdatesScreen: React.FC<UpdatesProps> = ({ onSelectTab, onOpenStatus }) => {
  const [followed, setFollowed] = useState<Record<string, boolean>>({ ch3: true });

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      <StatusBar variant="light" />
      <div className="flex items-center justify-end px-4 h-[34px] shrink-0">
        <button
          type="button"
          className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
          aria-label="More options"
        >
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4">
        <h1 className="text-[32px] font-bold tracking-[-0.03em] text-[#111B21] leading-tight mb-2.5">
          Updates
        </h1>

        {/* Search */}
        <div className="bg-[#F0F2F5] rounded-[10px] h-[36px] px-3 flex items-center gap-2 text-[#667781] mb-5">
          <Search size={16} strokeWidth={2} />
          <span className="text-[15px]">Search</span>
        </div>

        {/* Status Section */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[18px] font-bold text-[#111B21] tracking-tight">Status</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
              aria-label="Add camera status"
            >
              <Camera size={16} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
              aria-label="Add text status"
            >
              <Pencil size={15} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* My Status Row */}
        <div className="flex items-center gap-3 py-2.5 border-b border-[#E5E5EA]/70">
          <div className="relative shrink-0">
            <Avatar contact={CONTACTS.marty} size={50} />
            <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#1DAA61] border-2 border-white flex items-center justify-center text-white">
              <Plus size={12} strokeWidth={3} />
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[16px] font-semibold text-[#111B21]">My status</div>
            <div className="text-[13.5px] text-[#667781]">Add to my status</div>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="text-[12px] font-semibold text-[#667781] uppercase tracking-wider mt-4 mb-1.5">
          Recent updates
        </div>

        <button
          type="button"
          onClick={() => onOpenStatus?.('strickland')}
          className="w-full flex items-center gap-3 py-2.5 border-b border-[#E5E5EA]/70 text-left cursor-pointer active:bg-black/[0.02]"
        >
          <Avatar contact={CONTACTS.strickland} size={46} ring="status" />
          <div className="flex-1 min-w-0">
            <div className="text-[16px] font-semibold text-[#111B21]">Mr. Strickland</div>
            <div className="text-[13.5px] text-[#667781] tabular-nums">12m ago</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenStatus?.('jenny')}
          className="w-full flex items-center gap-3 py-2.5 text-left cursor-pointer active:bg-black/[0.02]"
        >
          <Avatar contact={CONTACTS.jenny} size={46} ring="status" />
          <div className="flex-1 min-w-0">
            <div className="text-[16px] font-semibold text-[#111B21]">Jenny</div>
            <div className="text-[13.5px] text-[#667781] tabular-nums">Today, 4:18 PM</div>
          </div>
        </button>

        {/* Channels Discovery */}
        <div className="flex items-center justify-between mt-6 mb-1.5">
          <h2 className="text-[18px] font-bold text-[#111B21] tracking-tight">Channels</h2>
          <button
            type="button"
            className="text-[14px] font-medium text-[#1DAA61] flex items-center gap-0.5 cursor-pointer"
          >
            Explore
            <ChevronRight size={16} />
          </button>
        </div>
        <p className="text-[13.5px] text-[#667781] leading-[18px] mb-3">
          Stay updated on topics that matter to you. Find channels to follow below.
        </p>

        <div className="text-[12px] font-semibold text-[#667781] mb-2">Find channels</div>
        <div className="divide-y divide-[#E5E5EA]/70 pb-4">
          {CHANNELS.map((ch) => {
            const isFollowing = !!followed[ch.id];
            return (
              <div key={ch.id} className="flex items-center gap-3 py-2.5">
                <div
                  className="w-[46px] h-[46px] rounded-full flex items-center justify-center text-white font-bold text-[15px] shrink-0"
                  style={{ background: ch.bg }}
                >
                  {ch.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[15.5px] font-semibold text-[#111B21] truncate">
                      {ch.name}
                    </span>
                    {ch.verified ? (
                      <BadgeCheck size={15} className="text-[#1DAA61] shrink-0" fill="#1DAA61" color="white" />
                    ) : null}
                  </div>
                  <div className="text-[13px] text-[#667781] tabular-nums">{ch.followers}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setFollowed((p) => ({ ...p, [ch.id]: !p[ch.id] }))}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold cursor-pointer transition-colors shrink-0 ${
                    isFollowing
                      ? 'bg-[#F0F2F5] text-[#54656F]'
                      : 'bg-[#D8FDD2] text-[#0F6A3B]'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <TabBar active="updates" unreadChats={1} onSelectTab={onSelectTab} />
    </div>
  );
};

interface StatusDetailProps {
  contactId?: 'jenny' | 'strickland';
  onClose?: () => void;
  onOpenReaction?: () => void;
}

export const StatusDetailScreen: React.FC<StatusDetailProps> = ({
  contactId = 'jenny',
  onClose,
  onOpenReaction,
}) => {
  const [imgError, setImgError] = useState(false);
  const contact = CONTACTS[contactId];

  return (
    <div className="w-full h-full relative flex flex-col bg-[#16191D] overflow-hidden select-none">
      {/* Background Photo */}
      {!imgError ? (
        <img
          src={ASSETS.statusHillValley}
          alt="Hill Valley courthouse square at sunset"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B4C7E] via-[#D98E54] to-[#1F242B]" />
      )}

      {/* Subtle Top & Bottom Scrims */}
      <div className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-black/65 via-black/30 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[180px] bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />

      {/* Top Chrome */}
      <div className="relative z-10">
        <StatusBar variant="transparent" />
        {/* Segmented Progress Bars */}
        <div className="px-2.5 flex items-center gap-1.5 mt-1 mb-2.5">
          <div className="flex-1 h-[2.5px] rounded-full bg-white/95" />
          <div className="flex-1 h-[2.5px] rounded-full bg-white/40 overflow-hidden">
            <div className="w-[58%] h-full bg-white/95 rounded-full" />
          </div>
          <div className="flex-1 h-[2.5px] rounded-full bg-white/40" />
        </div>

        {/* Contact Header */}
        <div className="px-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <Avatar contact={contact} size={36} className="ring-1 ring-white/40" />
            <div className="min-w-0 leading-tight text-white">
              <div className="text-[15px] font-semibold truncate">{contact.name}</div>
              <div className="text-[12px] text-white/80 tabular-nums">
                {contactId === 'jenny' ? 'Today, 4:18 PM' : '12m ago'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-white">
            <button type="button" className="w-8 h-8 flex items-center justify-center cursor-pointer" aria-label="More">
              <MoreHorizontal size={20} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center cursor-pointer"
              aria-label="Close status"
            >
              <X size={23} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>

      {/* Caption centered near bottom */}
      <div className="flex-1" />
      <div className="relative z-10 px-6 pb-4 text-center">
        <p className="text-white text-[15.5px] font-medium drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
          Golden hour by the Hill Valley Clock Tower ✨
        </p>
      </div>

      {/* Bottom Reply Bar */}
      <div className="relative z-10 px-3 pb-1 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenReaction}
          className="flex-1 h-[42px] rounded-full bg-white/15 backdrop-blur-md border border-white/30 px-4 flex items-center text-white/90 text-[15px] text-left cursor-pointer active:bg-white/25 transition-colors"
        >
          Reply
        </button>
        <button
          type="button"
          onClick={onOpenReaction}
          className="w-[42px] h-[42px] rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white cursor-pointer active:scale-95 transition-transform"
          aria-label="React to status"
        >
          <Heart size={20} strokeWidth={2} />
        </button>
      </div>
      <div className="relative z-10">
        <HomeIndicator variant="dark" />
      </div>
    </div>
  );
};

interface StatusReactionProps {
  onDismiss?: () => void;
  onSendReaction?: (emoji: string) => void;
}

export const StatusReactionScreen: React.FC<StatusReactionProps> = ({
  onDismiss,
  onSendReaction,
}) => {
  const [reply, setReply] = useState('');
  const [sentEmoji, setSentEmoji] = useState<string | null>(null);
  const emojis = ['😂', '😮', '😍', '😢', '👏', '🙏', '🔥', '🎉'];

  const handleReact = (emoji: string) => {
    setSentEmoji(emoji);
    onSendReaction?.(emoji);
    setTimeout(() => {
      onDismiss?.();
    }, 350);
  };

  return (
    <div className="w-full h-full relative flex flex-col bg-black overflow-hidden">
      {/* Dimmed Status Background */}
      <div className="flex-1 relative flex flex-col overflow-hidden">
        <img
          src={ASSETS.statusHillValley}
          alt="Dimmed status"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-45 blur-[1.5px] scale-[1.03]"
        />
        <div className="absolute inset-0 bg-black/50" onClick={onDismiss} />

        {/* Top Bar */}
        <div className="relative z-10">
          <StatusBar variant="transparent" />
          <div className="px-3.5 flex items-center justify-between pt-1">
            <div className="flex items-center gap-2.5 text-white">
              <Avatar contact={CONTACTS.jenny} size={32} />
              <div className="leading-tight">
                <div className="text-[14px] font-semibold">Jenny</div>
                <div className="text-[11px] text-white/75">Today, 4:18 PM</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              className="w-8 h-8 flex items-center justify-center text-white cursor-pointer"
              aria-label="Close reaction picker"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Centered 8-Emoji Reaction Picker */}
        <div className="flex-1 relative z-10 flex flex-col items-center justify-center px-6">
          <span className="text-[13px] font-semibold text-white/90 tracking-wide mb-3.5">
            {sentEmoji ? `Sent ${sentEmoji}` : 'Tap to Send'}
          </span>
          <div className="grid grid-cols-4 gap-x-4 gap-y-3 bg-[#1C1C1E]/80 backdrop-blur-xl border border-white/15 rounded-[26px] px-5 py-4 shadow-2xl">
            {emojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => handleReact(emoji)}
                className="w-[46px] h-[46px] rounded-full flex items-center justify-center text-[30px] hover:bg-white/10 active:scale-125 transition-transform cursor-pointer"
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Reply Composer */}
        <div className="relative z-10 px-3 pb-2.5 flex items-center gap-2">
          <div className="flex-1 h-[38px] rounded-full bg-[#2C2C2E] border border-white/20 px-4 flex items-center">
            <input
              type="text"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Reply"
              className="w-full bg-transparent text-white placeholder:text-white/60 text-[15px] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onDismiss}
            className="px-3 h-[38px] rounded-full bg-[#1DAA61] text-white text-[13.5px] font-semibold cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>

      {/* iOS Keyboard */}
      <IosKeyboard
        onKeyPress={(k) => {
          if (k === 'BACKSPACE') setReply((r) => r.slice(0, -1));
          else setReply((r) => r + k);
        }}
        onDismiss={onDismiss}
        returnLabel="send"
      />
    </div>
  );
};
