import React, { useState } from 'react';
import {
  ChevronLeft,
  Video,
  Phone,
  PhoneMissed,
  PhoneIncoming,
  PhoneOutgoing,
  Plus,
  Camera,
  Mic,
  Sticker,
  Send,
  Play,
  Pause,
  Lock,
  Timer,
  Ban,
  CornerUpRight,
  Image as ImageIcon,
  MapPin,
  UserRound,
  FileText,
  BarChart2,
  Calendar,
  X,
  Check,
  Music,
} from 'lucide-react';
import { ASSETS, ChatMessage, Contact, CONTACTS } from '../data/mockData';
import { Avatar } from './Avatar';
import { HomeIndicator, ReadReceipt, StatusBar } from './IosChrome';

interface ConversationHeaderProps {
  contact: Contact;
  subtitle?: string;
  unreadBadgeCount?: number;
  onBack?: () => void;
  onOpenInfo?: () => void;
  onCall?: (medium: 'voice' | 'video') => void;
}

export const ConversationHeader: React.FC<ConversationHeaderProps> = ({
  contact,
  subtitle,
  unreadBadgeCount,
  onBack,
  onOpenInfo,
  onCall,
}) => {
  return (
    <div className="shrink-0 z-20 bg-[#F6F6F6]/95 backdrop-blur-md border-b border-[#E5E5EA]">
      <StatusBar variant="light" />
      <div className="h-[46px] px-2 flex items-center justify-between gap-1">
        <div className="flex items-center min-w-0 flex-1">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center text-[#007AFF] px-1 py-1.5 rounded-lg active:opacity-60 cursor-pointer shrink-0"
            aria-label="Back to chats"
          >
            <ChevronLeft size={25} strokeWidth={2.2} />
            {unreadBadgeCount ? (
              <span className="text-[16px] font-medium -ml-1 tabular-nums">{unreadBadgeCount}</span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={onOpenInfo}
            className="flex items-center gap-2.5 min-w-0 flex-1 text-left py-1 pr-2 rounded-lg active:opacity-70 cursor-pointer"
          >
            <Avatar contact={contact} size={34} />
            <div className="min-w-0 leading-tight">
              <div className="text-[15.5px] font-semibold text-[#111B21] truncate">
                {contact.name}
              </div>
              <div className="text-[11.5px] text-[#667781] truncate">
                {subtitle ?? contact.lastSeen}
              </div>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-0.5 pr-1 shrink-0">
          <button
            type="button"
            onClick={() => onCall?.('video')}
            className="w-[38px] h-[38px] flex items-center justify-center rounded-full text-[#111B21] active:bg-black/5 cursor-pointer"
            aria-label="Video call"
          >
            <Video size={21} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => onCall?.('voice')}
            className="w-[36px] h-[36px] flex items-center justify-center rounded-full text-[#111B21] active:bg-black/5 cursor-pointer"
            aria-label="Voice call"
          >
            <Phone size={19} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  );
};

interface MessageBubbleViewProps {
  message: ChatMessage;
  onReply?: (message: ChatMessage) => void;
  onVote?: (messageId: string, optionId: string) => void;
  onCallback?: () => void;
}

export const MessageBubbleView: React.FC<MessageBubbleViewProps> = ({
  message,
  onReply,
  onVote,
  onCallback,
}) => {
  const [playing, setPlaying] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  if (message.kind === 'date') {
    return (
      <div className="flex justify-center my-2.5">
        <span className="px-3 py-[3px] rounded-lg bg-[#E4E1DA]/90 text-[#54656F] text-[11.5px] font-semibold tracking-tight shadow-[0_1px_0.5px_rgba(17,27,33,0.08)]">
          {message.text}
        </span>
      </div>
    );
  }

  if (message.kind === 'system_encryption') {
    return (
      <div className="flex justify-center my-2 px-5">
        <div className="bg-[#FDF3D1]/95 text-[#5D5333] text-[11.5px] leading-[15px] text-center px-3.5 py-2 rounded-xl shadow-[0_1px_0.5px_rgba(17,27,33,0.06)] max-w-[320px]">
          <Lock size={11} className="inline-block mr-1 -mt-0.5 text-[#5D5333]" />
          {message.text}
        </div>
      </div>
    );
  }

  if (message.kind === 'system_disappearing') {
    return (
      <div className="flex justify-center my-2 px-5">
        <div className="bg-[#E7F3FF]/95 text-[#1E4A7A] text-[11.5px] leading-[15px] text-center px-3.5 py-2 rounded-xl shadow-[0_1px_0.5px_rgba(17,27,33,0.06)] max-w-[320px]">
          <Timer size={11} className="inline-block mr-1 -mt-0.5 text-[#1E4A7A]" />
          {message.text}
        </div>
      </div>
    );
  }

  if (message.kind === 'unread_divider') {
    return (
      <div className="my-3 py-1.5 bg-white/80 backdrop-blur-sm flex items-center justify-center border-y border-black/5 -mx-3">
        <span className="px-3 py-[3px] rounded-full bg-white text-[#54656F] text-[11px] font-semibold shadow-sm tracking-wide">
          {message.text}
        </span>
      </div>
    );
  }

  const isMe = message.from === 'me';
  const bubbleBg = isMe ? 'bg-[#D9FDD3]' : 'bg-white';
  const align = isMe ? 'justify-end' : 'justify-start';
  const senderContact = message.from !== 'me' ? CONTACTS[message.from] : null;
  const hasReactions = message.reactions && message.reactions.length > 0;

  const renderTimestamp = (overlay = false) => (
    <span
      className={`inline-flex items-center gap-0.5 text-[10.5px] leading-none tabular-nums shrink-0 ${
        overlay ? 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]' : 'text-[#667781]'
      }`}
    >
      {message.time}
      {isMe ? <ReadReceipt status={message.status ?? 'read'} size={13} /> : null}
    </span>
  );

  const renderBubbleContent = () => {
    if (message.kind === 'deleted_in' || message.kind === 'deleted_out') {
      return (
        <div className="flex items-end gap-2">
          <div className="flex items-center gap-1.5 text-[13.5px] italic text-[#667781]">
            <Ban size={13} className="shrink-0 opacity-70" />
            <span>{message.text}</span>
          </div>
          {renderTimestamp()}
        </div>
      );
    }

    if (message.kind === 'view_once_opened') {
      return (
        <div className="flex items-end gap-3">
          <div className="flex items-center gap-2 text-[14px] text-[#667781] italic">
            <span className="w-[18px] h-[18px] rounded-full border-[1.5px] border-dashed border-[#8696A0] flex items-center justify-center text-[10px] font-bold not-italic">
              1
            </span>
            <span>{message.text ?? 'Opened'}</span>
          </div>
          {renderTimestamp()}
        </div>
      );
    }

    if (message.kind === 'voice') {
      const heights = message.voiceHeights ?? [30, 60, 45, 80, 55, 40, 70, 50, 35, 65, 45, 75, 40, 30, 55, 35];
      return (
        <div className="flex items-center gap-2.5 min-w-[218px] py-0.5">
          <div className="relative shrink-0">
            {senderContact ? (
              <Avatar contact={senderContact} size={36} />
            ) : (
              <Avatar contact={CONTACTS.marty} size={36} />
            )}
            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-white flex items-center justify-center shadow-sm">
              <Mic size={10} className={message.voicePlayed ? 'text-[#53BDEB]' : 'text-[#1DAA61]'} />
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="w-7 h-7 flex items-center justify-center text-[#54656F] active:scale-95 cursor-pointer shrink-0"
            aria-label={playing ? 'Pause voice message' : 'Play voice message'}
          >
            {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" className="ml-0.5" />}
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-[2px] h-[24px]">
              {heights.map((h, i) => {
                const active = playing ? i < 10 : message.voicePlayed ? i < 7 : i < 2;
                return (
                  <span
                    key={i}
                    className={`w-[2.5px] rounded-full transition-colors ${
                      active
                        ? message.voicePlayed
                          ? 'bg-[#53BDEB]'
                          : 'bg-[#1DAA61]'
                        : 'bg-[#BFC7CE]'
                    }`}
                    style={{ height: `${Math.max(22, h)}%` }}
                  />
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-[10.5px] text-[#667781] tabular-nums">{message.duration}</span>
              {renderTimestamp()}
            </div>
          </div>
        </div>
      );
    }

    if (message.kind === 'location') {
      return (
        <div className="w-[244px] -m-[3px] overflow-hidden rounded-[9px]">
          <div className="relative h-[136px] bg-[#E8EEE5] overflow-hidden">
            {!mapError ? (
              <img
                src={ASSETS.hillValleyMap}
                alt={message.locationTitle ?? 'Location preview'}
                referrerPolicy="no-referrer"
                onError={() => setMapError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#DCE8D8] text-[#2F5E39]">
                <MapPin size={28} />
              </div>
            )}
          </div>
          <div className="px-2.5 pt-2 pb-1.5 bg-transparent">
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold text-[#111B21] leading-tight truncate">
                  {message.locationTitle}
                </div>
                <div className="text-[11.5px] text-[#667781] leading-tight mt-0.5 truncate">
                  {message.locationSub}
                </div>
              </div>
              {renderTimestamp()}
            </div>
          </div>
        </div>
      );
    }

    if (message.kind === 'contact') {
      return (
        <div className="w-[234px] -mx-1">
          <div className="flex items-center gap-2.5 px-1 pb-2.5 border-b border-black/8">
            <Avatar contact={CONTACTS.daddy} size={40} />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-semibold text-[#111B21] truncate">
                {message.contactCardName}
              </div>
              <div className="text-[11.5px] text-[#667781] tabular-nums">
                {message.contactCardPhone}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 divide-x divide-black/8 pt-1.5 -mb-0.5 text-[13px] font-medium text-[#007AFF]">
            <button type="button" className="py-1 cursor-pointer active:opacity-60">
              Message
            </button>
            <button type="button" className="py-1 cursor-pointer active:opacity-60">
              Save
            </button>
          </div>
          <div className="flex justify-end pr-1 pt-0.5">{renderTimestamp()}</div>
        </div>
      );
    }

    if (message.kind === 'call_video' || message.kind === 'call_voice' || message.kind === 'call_missed') {
      const isMissed = message.kind === 'call_missed';
      const iconBg = isMissed ? 'bg-[#FFE5E5] text-[#FF3B30]' : 'bg-[#F0F2F5] text-[#111B21]';
      return (
        <button
          type="button"
          onClick={isMissed ? onCallback : undefined}
          className={`flex items-center gap-2.5 min-w-[214px] text-left ${
            isMissed ? 'cursor-pointer active:opacity-75' : ''
          }`}
        >
          <div className={`w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
            {message.kind === 'call_video' ? (
              <Video size={18} strokeWidth={2} />
            ) : message.kind === 'call_missed' ? (
              <PhoneMissed size={18} strokeWidth={2} />
            ) : isMe ? (
              <PhoneOutgoing size={17} strokeWidth={2} />
            ) : (
              <PhoneIncoming size={17} strokeWidth={2} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className={`text-[14px] font-semibold leading-tight ${isMissed ? 'text-[#FF3B30]' : 'text-[#111B21]'}`}>
              {message.text}
            </div>
            <div className={`text-[12px] leading-tight mt-0.5 ${isMissed ? 'text-[#007AFF] font-medium' : 'text-[#667781]'}`}>
              {message.callSubtitle}
            </div>
          </div>
          <div className="self-end pt-3">{renderTimestamp()}</div>
        </button>
      );
    }

    if (message.kind === 'spotify') {
      return (
        <div className="w-[248px] -m-[3px] overflow-hidden rounded-[9px]">
          <div className="bg-[#191414] text-white p-3 flex items-center gap-3">
            <div className="w-[52px] h-[52px] rounded-lg bg-[#1DB954] flex items-center justify-center shrink-0">
              <Music size={26} className="text-[#191414]" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold truncate leading-tight">
                {message.spotifyTitle}
              </div>
              <div className="text-[12px] text-white/75 truncate mt-0.5">
                {message.spotifyArtist}
              </div>
              <div className="text-[10.5px] text-[#1DB954] font-semibold mt-1">
                open.spotify.com
              </div>
            </div>
          </div>
          <div className="px-2.5 pt-2 pb-1.5">
            <div className="text-[13px] text-[#007AFF] underline decoration-[#007AFF]/40 truncate">
              {message.text}
            </div>
            <div className="flex justify-end mt-1">{renderTimestamp()}</div>
          </div>
        </div>
      );
    }

    if (message.kind === 'photo') {
      return (
        <div className="w-[252px] -m-[3px] overflow-hidden rounded-[9px]">
          {message.forwarded ? (
            <div className="flex items-center gap-1 px-2.5 pt-1.5 pb-1 text-[11.5px] italic text-[#667781]">
              <CornerUpRight size={13} />
              <span>Forwarded</span>
            </div>
          ) : null}
          <div className="relative mx-1 rounded-[7px] overflow-hidden bg-[#E5E5EA] h-[182px]">
            {message.photoUrl && !photoError ? (
              <img
                src={message.photoUrl}
                alt="Forwarded clock tower"
                referrerPolicy="no-referrer"
                onError={() => setPhotoError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#334155] text-white/70">
                <ImageIcon size={32} />
              </div>
            )}
          </div>
          {message.photoCaption ? (
            <div className="px-2.5 pt-2 pb-1.5 text-[13.5px] leading-[18px] text-[#111B21]">
              {message.photoCaption}
              <span className="float-right ml-2 mt-1.5">{renderTimestamp()}</span>
            </div>
          ) : null}
        </div>
      );
    }

    if (message.kind === 'poll') {
      const options = message.pollOptions ?? [];
      const maxVotes = Math.max(1, ...options.map((o) => o.votes));
      return (
        <div className="w-[248px]">
          <div className="text-[14.5px] font-semibold text-[#111B21] leading-snug mb-0.5">
            {message.pollQuestion}
          </div>
          <div className="text-[11.5px] text-[#667781] mb-3">Select one</div>
          <div className="space-y-3">
            {options.map((opt) => {
              const pct = Math.round((opt.votes / maxVotes) * 100);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onVote?.(message.id, opt.id)}
                  className="w-full text-left cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 border-[1.7px] transition-colors ${
                          opt.selected
                            ? 'bg-[#1DAA61] border-[#1DAA61] text-white'
                            : 'border-[#8696A0] bg-white group-hover:border-[#1DAA61]'
                        }`}
                      >
                        {opt.selected ? <Check size={11} strokeWidth={3} /> : null}
                      </span>
                      <span className="text-[13.5px] text-[#111B21] truncate">{opt.label}</span>
                    </div>
                    <span className="text-[12px] text-[#667781] font-medium tabular-nums shrink-0">
                      {opt.votes}
                    </span>
                  </div>
                  <div className="h-[5px] rounded-full bg-[#ECEFF1] overflow-hidden ml-[26px]">
                    <div
                      className="h-full rounded-full bg-[#1DAA61] transition-all duration-200"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
          <div className="flex justify-end mt-1.5 mb-2">{renderTimestamp()}</div>
          <div className="border-t border-black/8 pt-2 -mb-0.5 text-center">
            <button
              type="button"
              className="text-[13.5px] font-semibold text-[#1DAA61] cursor-pointer active:opacity-60"
            >
              View votes
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="text-[14px] leading-[19px] text-[#111B21] break-words">
        {message.mentionText ? (
          <span className="text-[#007AFF] font-medium">{message.mentionText}</span>
        ) : null}
        {message.text}
        <span className="inline-block w-[56px]" aria-hidden="true" />
        <span className="float-right -mt-[14px] ml-2">{renderTimestamp()}</span>
      </div>
    );
  };

  return (
    <div className={`flex ${align} ${hasReactions ? 'mb-3.5' : 'mb-[5px]'}`}>
      <div
        onDoubleClick={() => onReply?.(message)}
        className={`relative max-w-[82%] rounded-[12px] px-[9px] py-[6px] shadow-[0_1px_0.5px_rgba(17,27,33,0.12)] ${bubbleBg} ${
          isMe ? 'rounded-tr-[3px]' : 'rounded-tl-[3px]'
        }`}
      >
        {message.senderName ? (
          <div
            className="text-[12px] font-semibold leading-tight mb-0.5"
            style={{ color: message.senderColor ?? '#0B8043' }}
          >
            {message.senderName}
          </div>
        ) : null}

        {message.replyTo ? (
          <div className="mb-1.5 rounded-[7px] bg-black/[0.045] px-2.5 py-1.5 border border-black/[0.04]">
            <div
              className="text-[11.5px] font-semibold leading-tight"
              style={{ color: message.replyTo.color ?? '#008069' }}
            >
              {message.replyTo.name}
            </div>
            <div className="text-[12px] text-[#54656F] truncate mt-0.5">
              {message.replyTo.text}
            </div>
          </div>
        ) : null}

        {renderBubbleContent()}

        {hasReactions ? (
          <div
            className={`absolute -bottom-[15px] flex items-center gap-0.5 px-1.5 py-[2px] rounded-full bg-white shadow-[0_1px_3px_rgba(17,27,33,0.18)] border border-black/5 text-[12px] leading-none z-10 ${
              isMe ? 'right-2' : 'left-2'
            }`}
          >
            {message.reactions!.map((r, idx) => (
              <span key={idx} className="inline-flex items-center gap-0.5">
                <span>{r.emoji}</span>
                {r.count && r.count > 1 ? (
                  <span className="text-[10.5px] font-medium text-[#667781] tabular-nums pr-0.5">
                    {r.count}
                  </span>
                ) : null}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

interface ComposerBarProps {
  draft?: string;
  placeholder?: string;
  replyPreview?: { name: string; text: string; color?: string } | null;
  showSend?: boolean;
  includeHomeIndicator?: boolean;
  trayOpen?: boolean;
  onDraftChange?: (val: string) => void;
  onSend?: () => void;
  onToggleTray?: () => void;
  onCancelReply?: () => void;
  onFocusInput?: () => void;
}

export const ComposerBar: React.FC<ComposerBarProps> = ({
  draft = '',
  placeholder = '',
  replyPreview,
  showSend,
  includeHomeIndicator = true,
  trayOpen = false,
  onDraftChange,
  onSend,
  onToggleTray,
  onCancelReply,
  onFocusInput,
}) => {
  const hasDraft = showSend || draft.trim().length > 0;

  return (
    <div className="bg-[#F6F6F6] border-t border-[#E5E5EA] shrink-0 z-20">
      {replyPreview ? (
        <div className="px-3 pt-2 pb-1 flex items-center gap-2 border-b border-[#E5E5EA]/70 bg-white/80">
          <div className="flex-1 min-w-0 rounded-lg bg-[#F2F2F7] px-3 py-1.5">
            <div
              className="text-[12px] font-semibold leading-tight"
              style={{ color: replyPreview.color ?? '#C2185B' }}
            >
              {replyPreview.name}
            </div>
            <div className="text-[12.5px] text-[#54656F] truncate mt-0.5">
              {replyPreview.text}
            </div>
          </div>
          <button
            type="button"
            onClick={onCancelReply}
            className="w-7 h-7 rounded-full bg-[#E5E5EA] text-[#54656F] flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Cancel reply"
          >
            <X size={14} strokeWidth={2.5} />
          </button>
        </div>
      ) : null}

      <div className="px-2 py-[7px] flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleTray}
          className={`w-[34px] h-[34px] rounded-full flex items-center justify-center shrink-0 transition-transform cursor-pointer ${
            trayOpen ? 'text-[#1DAA61] rotate-45' : 'text-[#111B21]'
          }`}
          aria-label="Add media"
        >
          <Plus size={25} strokeWidth={2} />
        </button>

        <div className="flex-1 min-w-0 bg-white border border-[#D9D9DE] rounded-full pl-3.5 pr-1.5 h-[34px] flex items-center gap-1.5">
          <input
            type="text"
            value={draft}
            onFocus={onFocusInput}
            onChange={(e) => onDraftChange?.(e.target.value)}
            placeholder={placeholder}
            className="flex-1 min-w-0 text-[15px] text-[#111B21] placeholder:text-[#8E8E93] bg-transparent outline-none"
          />
          <button
            type="button"
            className="w-[26px] h-[26px] flex items-center justify-center text-[#54656F] cursor-pointer shrink-0"
            aria-label="Stickers"
          >
            <Sticker size={19} strokeWidth={1.7} />
          </button>
        </div>

        {hasDraft ? (
          <button
            type="button"
            onClick={onSend}
            className="w-[34px] h-[34px] rounded-full bg-[#1DAA61] text-white flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
            aria-label="Send message"
          >
            <Send size={16} strokeWidth={2.2} className="-ml-0.5" />
          </button>
        ) : (
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTray}
              className="w-[32px] h-[32px] flex items-center justify-center text-[#111B21] cursor-pointer"
              aria-label="Camera"
            >
              <Camera size={22} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="w-[32px] h-[32px] flex items-center justify-center text-[#111B21] cursor-pointer"
              aria-label="Voice message"
            >
              <Mic size={22} strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      {includeHomeIndicator ? <HomeIndicator variant="light" /> : null}
    </div>
  );
};

export const AttachmentTray: React.FC<{
  onSelect?: (item: string) => void;
  onClose?: () => void;
}> = ({ onSelect, onClose }) => {
  const items = [
    { id: 'Photo', label: 'Photo', icon: ImageIcon, bg: 'bg-[#007AFF]/12 text-[#007AFF]' },
    { id: 'Camera', label: 'Camera', icon: Camera, bg: 'bg-[#1DAA61]/12 text-[#1DAA61]' },
    { id: 'Location', label: 'Location', icon: MapPin, bg: 'bg-[#34C759]/12 text-[#15803D]' },
    { id: 'Contact', label: 'Contact', icon: UserRound, bg: 'bg-[#0EA5E9]/12 text-[#0369A1]' },
    { id: 'Document', label: 'Document', icon: FileText, bg: 'bg-[#6366F1]/12 text-[#4338CA]' },
    { id: 'Poll', label: 'Poll', icon: BarChart2, bg: 'bg-[#F59E0B]/15 text-[#B45309]' },
    { id: 'Event', label: 'Event', icon: Calendar, bg: 'bg-[#EC4899]/12 text-[#BE185D]' },
  ];

  return (
    <div className="bg-[#F2F2F7] border-t border-[#E5E5EA] pt-2.5 px-4 pb-1 shrink-0 z-30 rounded-t-[20px] shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
      <div className="w-9 h-1 rounded-full bg-[#C7C7CC] mx-auto mb-3" />
      <div className="grid grid-cols-4 gap-y-4 gap-x-2 pb-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect?.(item.id)}
              className="flex flex-col items-center gap-1.5 cursor-pointer active:scale-95 transition-transform"
            >
              <div className={`w-[54px] h-[54px] rounded-[16px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] flex items-center justify-center`}>
                <div className={`w-[38px] h-[38px] rounded-[11px] flex items-center justify-center ${item.bg}`}>
                  <Icon size={21} strokeWidth={1.9} />
                </div>
              </div>
              <span className="text-[11.5px] font-medium text-[#111B21]">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-end pb-1">
        <button
          type="button"
          onClick={onClose}
          className="text-[13px] font-semibold text-[#007AFF] px-2 py-1 cursor-pointer"
        >
          Cancel
        </button>
      </div>
      <HomeIndicator variant="light" />
    </div>
  );
};
