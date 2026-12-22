import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  Video,
  Search,
  Image as ImageIcon,
  Star,
  Bell,
  Wallpaper,
  Download,
  Timer,
  Lock,
  ShieldCheck,
  UserRound,
  Plus,
} from 'lucide-react';
import { ContactId, CONTACTS } from '../../data/mockData';
import { Avatar } from '../Avatar';
import { HomeIndicator, StatusBar } from '../IosChrome';

interface ContactInfoProps {
  contactId: ContactId;
  mode?: 'full' | 'scrolled' | 'nogroups';
  onBack?: () => void;
  onOpenGroup?: (id: ContactId) => void;
}

const Row: React.FC<{
  icon?: React.ReactNode;
  iconBg?: string;
  label: string;
  value?: string;
  destructive?: boolean;
  actionBlue?: boolean;
  toggle?: boolean;
  toggleOn?: boolean;
  onToggle?: () => void;
  chevron?: boolean;
  onClick?: () => void;
}> = ({
  icon,
  iconBg,
  label,
  value,
  destructive,
  actionBlue,
  toggle,
  toggleOn,
  onToggle,
  chevron = true,
  onClick,
}) => (
  <button
    type="button"
    onClick={toggle ? onToggle : onClick}
    className="w-full min-h-[46px] px-4 py-2 flex items-center gap-3 text-left bg-white active:bg-[#F5F5F7] cursor-pointer"
  >
    {icon ? (
      <div
        className={`w-[28px] h-[28px] rounded-[7px] flex items-center justify-center shrink-0 text-white ${
          iconBg ?? 'bg-[#1DAA61]'
        }`}
      >
        {icon}
      </div>
    ) : null}
    <span
      className={`flex-1 text-[16px] leading-tight ${
        destructive
          ? 'text-[#FF3B30] font-normal'
          : actionBlue
          ? 'text-[#007AFF] font-normal'
          : 'text-[#111B21]'
      }`}
    >
      {label}
    </span>
    {value ? (
      <span className="text-[15px] text-[#8E8E93] tabular-nums">{value}</span>
    ) : null}
    {toggle ? (
      <div
        className={`w-[46px] h-[28px] rounded-full p-[2px] transition-colors shrink-0 ${
          toggleOn ? 'bg-[#1DAA61]' : 'bg-[#E5E5EA]'
        }`}
      >
        <div
          className={`w-[24px] h-[24px] rounded-full bg-white shadow transition-transform ${
            toggleOn ? 'translate-x-[18px]' : 'translate-x-0'
          }`}
        />
      </div>
    ) : chevron && !destructive && !actionBlue ? (
      <ChevronRight size={17} className="text-[#C7C7CC] shrink-0" />
    ) : null}
  </button>
);

export const ContactInfoScreen: React.FC<ContactInfoProps> = ({
  contactId,
  mode = 'full',
  onBack,
  onOpenGroup,
}) => {
  const contact = CONTACTS[contactId];
  const [lockOn, setLockOn] = useState(false);

  const isScrolled = mode === 'scrolled';
  const isFull = mode === 'full';
  const isNoGroups = mode === 'nogroups' || contact.groupsInCommon.length === 0;

  return (
    <div className="w-full h-full flex flex-col bg-[#F2F2F7] overflow-hidden">
      {/* Header */}
      <div className="bg-[#F2F2F7]/95 backdrop-blur-md shrink-0 z-10 border-b border-[#E5E5EA]/80">
        <StatusBar variant="light" />
        <div className="h-[44px] px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center text-[#007AFF] px-1 cursor-pointer"
          >
            <ChevronLeft size={25} strokeWidth={2.2} />
            {!isScrolled ? <span className="text-[16px] -ml-1">Back</span> : null}
          </button>

          {isScrolled ? (
            <div className="flex items-center gap-2">
              <Avatar contact={contact} size={26} />
              <span className="text-[16px] font-semibold text-[#111B21]">{contact.name}</span>
            </div>
          ) : (
            <span className="text-[17px] font-semibold text-[#111B21]">Contact Info</span>
          )}

          <button type="button" className="text-[16px] text-[#007AFF] font-medium px-2 cursor-pointer">
            Edit
          </button>
        </div>
      </div>

      {/* Body */}
      <div
        className={`flex-1 px-4 pt-4 pb-6 space-y-4 ${
          isFull ? 'overflow-visible' : 'overflow-y-auto hide-scrollbar'
        }`}
      >
        {!isScrolled ? (
          <>
            {/* Profile Hero */}
            <div className="flex flex-col items-center text-center pt-1 pb-2">
              <Avatar contact={contact} size={94} className="shadow-sm mb-3" />
              <h1 className="text-[24px] font-bold text-[#111B21] tracking-tight leading-tight">
                {contact.name}
              </h1>
              <div className="text-[15px] text-[#667781] mt-1 tabular-nums">{contact.phone}</div>
            </div>

            {/* Audio / Video / Search Action Tiles */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Audio', icon: Phone },
                { label: 'Video', icon: Video },
                { label: 'Search', icon: Search },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    type="button"
                    className="bg-white rounded-[12px] py-3 flex flex-col items-center gap-1.5 text-[#1DAA61] shadow-[0_1px_2px_rgba(0,0,0,0.03)] active:bg-[#F5F5F7] cursor-pointer"
                  >
                    <Icon size={21} strokeWidth={1.9} />
                    <span className="text-[13px] font-medium text-[#111B21]">{action.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Bio */}
            <div className="bg-white rounded-[12px] px-4 py-3">
              <div className="text-[15px] text-[#111B21]">{contact.bio}</div>
            </div>

            {/* Media & Starred */}
            <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
              <Row
                icon={<ImageIcon size={16} />}
                iconBg="bg-[#007AFF]"
                label="Media, Links and Docs"
                value={contact.mediaCount > 0 ? String(contact.mediaCount) : 'None'}
              />
              <Row
                icon={<Star size={16} />}
                iconBg="bg-[#F59E0B]"
                label="Starred Messages"
                value={contact.starredCount > 0 ? String(contact.starredCount) : 'None'}
              />
            </div>

            {/* Chat Preferences */}
            {!isNoGroups ? (
              <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
                <Row icon={<Bell size={16} />} iconBg="bg-[#34C759]" label="Notifications" />
                <Row icon={<Wallpaper size={16} />} iconBg="bg-[#EC4899]" label="Wallpaper" />
                <Row
                  icon={<Download size={16} />}
                  iconBg="bg-[#0EA5E9]"
                  label="Save to Photos"
                  value="Default"
                />
              </div>
            ) : null}
          </>
        ) : null}

        {/* Disappearing, Lock, Encryption, Contact Details */}
        <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
          <Row
            icon={<Timer size={16} />}
            iconBg="bg-[#007AFF]"
            label="Disappearing Messages"
            value="Off"
          />
          <Row
            icon={<Lock size={16} />}
            iconBg="bg-[#1DAA61]"
            label="Lock Chat"
            toggle
            toggleOn={lockOn}
            onToggle={() => setLockOn((v) => !v)}
          />
          <Row
            icon={<ShieldCheck size={16} />}
            iconBg="bg-[#1DAA61]"
            label="Encryption"
            value="Verified"
          />
          <Row
            icon={<UserRound size={16} />}
            iconBg="bg-[#8E8E93]"
            label="Contact Details"
          />
        </div>

        {/* Groups in Common */}
        <div>
          <div className="text-[12.5px] font-semibold text-[#6E6E73] uppercase tracking-wider px-4 mb-1.5">
            {isNoGroups
              ? 'No groups in common'
              : `${contact.groupsInCommon.length} Group in Common`}
          </div>
          <div className="bg-white rounded-[12px] overflow-hidden divide-y divide-[#E5E5EA]">
            {isNoGroups ? (
              <button
                type="button"
                className="w-full px-4 py-3 flex items-center gap-3 text-left cursor-pointer active:bg-[#F5F5F7]"
              >
                <div className="w-[34px] h-[34px] rounded-full bg-[#E8FAED] text-[#1DAA61] flex items-center justify-center shrink-0">
                  <Plus size={19} strokeWidth={2.4} />
                </div>
                <span className="text-[16px] font-medium text-[#1DAA61]">
                  Create Group with {contact.shortName}
                </span>
              </button>
            ) : (
              contact.groupsInCommon.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onOpenGroup?.(g.id)}
                  className="w-full px-4 py-2.5 flex items-center gap-3 text-left cursor-pointer active:bg-[#F5F5F7]"
                >
                  <Avatar contact={CONTACTS[g.id]} size={38} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[16px] font-semibold text-[#111B21] truncate">{g.name}</div>
                    <div className="text-[12.5px] text-[#667781] truncate">{g.members}</div>
                  </div>
                  <ChevronRight size={17} className="text-[#C7C7CC]" />
                </button>
              ))
            )}
          </div>
        </div>

        {/* Share / Export / Clear / Block / Report */}
        <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
          <Row label="Share Contact" actionBlue />
          <Row label="Export Chat" actionBlue />
          <Row label="Clear Chat" destructive />
        </div>

        <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
          <Row label={`Block ${contact.name}`} destructive />
          <Row label={`Report ${contact.name}`} destructive />
        </div>
      </div>

      <HomeIndicator variant="light" />
    </div>
  );
};
