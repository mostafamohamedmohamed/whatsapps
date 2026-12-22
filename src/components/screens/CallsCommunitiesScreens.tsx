import React from 'react';
import {
  Plus,
  MoreHorizontal,
  Search,
  Phone,
  Video,
  Info,
  PhoneOutgoing,
  PhoneIncoming,
  PhoneMissed,
  ChevronRight,
} from 'lucide-react';
import { CALL_ENTRIES, CONTACTS, TabId } from '../../data/mockData';
import { Avatar } from '../Avatar';
import { StatusBar, TabBar } from '../IosChrome';

interface CallsProps {
  onSelectTab?: (tab: TabId) => void;
  onOpenChat?: (contactId: 'doc' | 'daddy' | 'jenny' | 'mom' | 'strickland' | 'group_time' | 'clocktower') => void;
}

export const CallsScreen: React.FC<CallsProps> = ({ onSelectTab, onOpenChat }) => {
  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      <StatusBar variant="light" />
      <div className="flex items-center justify-between px-4 h-[34px] shrink-0">
        <button
          type="button"
          className="w-8 h-8 rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] cursor-pointer"
          aria-label="More options"
        >
          <MoreHorizontal size={18} />
        </button>
        <button
          type="button"
          className="w-8 h-8 rounded-full bg-[#1DAA61] flex items-center justify-center text-white cursor-pointer"
          aria-label="New call"
        >
          <Plus size={19} strokeWidth={2.4} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4">
        <h1 className="text-[32px] font-bold tracking-[-0.03em] text-[#111B21] leading-tight mb-2.5">
          Calls
        </h1>

        <div className="bg-[#F0F2F5] rounded-[10px] h-[36px] px-3 flex items-center gap-2 text-[#667781] mb-5">
          <Search size={16} strokeWidth={2} />
          <span className="text-[15px]">Search</span>
        </div>

        {/* Favourites */}
        <h2 className="text-[17px] font-bold text-[#111B21] mb-2.5">Favourites</h2>
        <div className="divide-y divide-[#E5E5EA]/70 mb-5">
          <button
            type="button"
            className="w-full flex items-center gap-3 py-2 text-left cursor-pointer active:bg-black/[0.02]"
          >
            <div className="w-[40px] h-[40px] rounded-full bg-[#F0F2F5] flex items-center justify-center text-[#111B21] shrink-0">
              <Plus size={20} strokeWidth={2.2} />
            </div>
            <span className="text-[16px] font-medium text-[#111B21]">Add favourite</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenChat?.('doc')}
            className="w-full flex items-center gap-3 py-2.5 text-left cursor-pointer active:bg-black/[0.02]"
          >
            <Avatar contact={CONTACTS.doc} size={40} />
            <div className="flex-1 min-w-0">
              <div className="text-[16px] font-semibold text-[#111B21]">Doc Brown</div>
            </div>
            <div className="flex items-center gap-3.5 text-[#111B21]">
              <Phone size={18} strokeWidth={1.8} />
              <Video size={19} strokeWidth={1.8} />
            </div>
          </button>
        </div>

        {/* Recent */}
        <h2 className="text-[17px] font-bold text-[#111B21] mb-1.5">Recent</h2>
        <div className="divide-y divide-[#E5E5EA]/70 pb-4">
          {CALL_ENTRIES.map((entry) => {
            const contact = CONTACTS[entry.contactId];
            const isMissed = entry.type === 'missed';
            return (
              <div
                key={entry.id}
                onClick={() =>
                  onOpenChat?.(
                    entry.contactId as
                      | 'doc'
                      | 'daddy'
                      | 'jenny'
                      | 'mom'
                      | 'strickland'
                      | 'group_time'
                      | 'clocktower'
                  )
                }
                className="flex items-center gap-3 py-2.5 cursor-pointer active:bg-black/[0.02]"
              >
                <Avatar contact={contact} size={44} />
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-[16px] font-semibold truncate leading-snug ${
                      isMissed ? 'text-[#FF3B30]' : 'text-[#111B21]'
                    }`}
                  >
                    {contact.name}
                    {entry.count ? ` (${entry.count})` : ''}
                  </div>
                  <div className="flex items-center gap-1.5 text-[13px] text-[#667781]">
                    {entry.type === 'missed' ? (
                      <PhoneMissed size={13} className="text-[#FF3B30]" />
                    ) : entry.type === 'outgoing' ? (
                      entry.medium === 'video' ? (
                        <Video size={13} className="text-[#667781]" />
                      ) : (
                        <PhoneOutgoing size={13} className="text-[#667781]" />
                      )
                    ) : (
                      <PhoneIncoming size={13} className="text-[#667781]" />
                    )}
                    <span className="capitalize">{entry.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-[13.5px] text-[#667781] tabular-nums">{entry.time}</span>
                  <Info size={19} className="text-[#007AFF]" strokeWidth={1.75} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TabBar active="calls" unreadChats={1} onSelectTab={onSelectTab} />
    </div>
  );
};

interface CommunitiesProps {
  onSelectTab?: (tab: TabId) => void;
}

export const CommunitiesScreen: React.FC<CommunitiesProps> = ({ onSelectTab }) => {
  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden">
      <StatusBar variant="light" />
      <div className="h-[24px] shrink-0" />

      <div className="flex-1 flex flex-col px-6 overflow-y-auto hide-scrollbar">
        <h1 className="text-[32px] font-bold tracking-[-0.03em] text-[#111B21] leading-tight -mx-2 mb-8">
          Communities
        </h1>

        <div className="flex-1 flex flex-col items-center justify-center text-center -mt-8">
          {/* Custom Crisp Green Community Illustration */}
          <div className="mb-7" aria-hidden="true">
            <svg width="168" height="128" viewBox="0 0 168 128" fill="none">
              {/* Soft green circular halo */}
              <circle cx="84" cy="64" r="56" fill="#E8FAED" />
              {/* Back left person */}
              <circle cx="48" cy="52" r="14" fill="#A6E8BC" />
              <path d="M24 94c0-13.255 10.745-24 24-24s24 10.745 24 24v4H24v-4z" fill="#81DCA0" />
              {/* Back right person */}
              <circle cx="120" cy="52" r="14" fill="#A6E8BC" />
              <path d="M96 94c0-13.255 10.745-24 24-24s24 10.745 24 24v4H96v-4z" fill="#81DCA0" />
              {/* Center hero person */}
              <circle cx="84" cy="44" r="18" fill="#1DAA61" />
              <path d="M52 102c0-17.673 14.327-32 32-32s32 14.327 32 32v4H52v-4z" fill="#1DAA61" />
              {/* Floating speech bubble accent */}
              <rect x="108" y="20" width="32" height="22" rx="8" fill="#0F6A3B" />
              <path d="M116 42l-4 6v-6h4z" fill="#0F6A3B" />
              <circle cx="118" cy="31" r="2.2" fill="white" />
              <circle cx="124" cy="31" r="2.2" fill="white" />
              <circle cx="130" cy="31" r="2.2" fill="white" />
            </svg>
          </div>

          <h2 className="text-[22px] font-bold text-[#111B21] tracking-tight mb-2.5">
            Stay connected with a community
          </h2>
          <p className="text-[14.5px] leading-[21px] text-[#667781] max-w-[290px] mb-5">
            Communities bring members together in topic-based groups, and make it easy to get admin announcements.
          </p>

          <button
            type="button"
            className="text-[15px] font-medium text-[#1DAA61] inline-flex items-center gap-0.5 mb-8 cursor-pointer active:opacity-70"
          >
            See example communities
            <ChevronRight size={17} />
          </button>

          <button
            type="button"
            className="w-full h-[46px] rounded-[12px] bg-[#1DAA61] text-white text-[16px] font-semibold flex items-center justify-center active:bg-[#178E51] transition-colors cursor-pointer shadow-[0_4px_12px_rgba(29,170,97,0.22)]"
          >
            New Community
          </button>
        </div>
      </div>

      <TabBar active="communities" unreadChats={1} onSelectTab={onSelectTab} />
    </div>
  );
};
