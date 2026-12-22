import React from 'react';
import {
  Search,
  QrCode,
  ChevronRight,
  UserRound,
  List,
  Megaphone,
  Star,
  Laptop,
  KeyRound,
  Lock,
  MessageCircle,
  Bell,
  ArrowUpDown,
  HelpCircle,
  Users,
  ExternalLink,
} from 'lucide-react';
import { CONTACTS, TabId } from '../../data/mockData';
import { Avatar } from '../Avatar';
import { StatusBar, TabBar } from '../IosChrome';

interface SettingsScreenProps {
  mode?: 'default' | 'full' | 'scrolled';
  onSelectTab?: (tab: TabId) => void;
}

const SettingsRow: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  trailing?: React.ReactNode;
}> = ({ icon, iconBg, label, trailing }) => (
  <button
    type="button"
    className="w-full min-h-[46px] px-4 py-2 flex items-center gap-3 bg-white text-left cursor-pointer active:bg-[#F5F5F7]"
  >
    <div
      className="w-[29px] h-[29px] rounded-[7px] flex items-center justify-center text-white shrink-0"
      style={{ backgroundColor: iconBg }}
    >
      {icon}
    </div>
    <span className="flex-1 text-[16px] text-[#111B21]">{label}</span>
    {trailing ?? <ChevronRight size={17} className="text-[#C7C7CC] shrink-0" />}
  </button>
);

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  mode = 'default',
  onSelectTab,
}) => {
  const isFull = mode === 'full';
  const isScrolled = mode === 'scrolled';

  const group1 = [
    { label: 'Lists', icon: <List size={16} />, bg: '#0EA5E9' },
    { label: 'Broadcast messages', icon: <Megaphone size={16} />, bg: '#1DAA61' },
    { label: 'Starred messages', icon: <Star size={16} />, bg: '#F59E0B' },
    { label: 'Linked devices', icon: <Laptop size={16} />, bg: '#0D9488' },
  ];

  const group2 = [
    { label: 'Account', icon: <KeyRound size={16} />, bg: '#007AFF' },
    { label: 'Privacy', icon: <Lock size={16} />, bg: '#0EA5E9' },
    { label: 'Chats', icon: <MessageCircle size={16} />, bg: '#1DAA61' },
    { label: 'Notifications', icon: <Bell size={16} />, bg: '#FF3B30' },
    { label: 'Storage and data', icon: <ArrowUpDown size={16} />, bg: '#34C759' },
  ];

  const group3 = [
    { label: 'Help', icon: <HelpCircle size={16} />, bg: '#007AFF' },
    { label: 'Invite a friend', icon: <Users size={16} />, bg: '#1DAA61' },
  ];

  const metaApps = [
    { label: 'Open Instagram', color: '#E1306C' },
    { label: 'Open Facebook', color: '#1877F2' },
    { label: 'Open Threads', color: '#111B21' },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#F2F2F7] overflow-hidden">
      <StatusBar variant="light" />

      {isScrolled ? (
        <div className="h-[44px] flex items-center justify-center border-b border-[#E5E5EA] bg-[#F2F2F7]/95 backdrop-blur-md shrink-0">
          <span className="text-[17px] font-semibold text-[#111B21]">Settings</span>
        </div>
      ) : (
        <div className="px-4 pt-2 pb-1 shrink-0">
          <h1 className="text-[32px] font-bold tracking-[-0.03em] text-[#111B21] leading-tight">
            Settings
          </h1>
        </div>
      )}

      <div
        className={`flex-1 px-4 pb-6 space-y-4 ${
          isFull ? 'overflow-visible' : 'overflow-y-auto hide-scrollbar'
        }`}
      >
        {!isScrolled ? (
          <>
            {/* Search */}
            <div className="bg-[#E5E5EA]/75 rounded-[10px] h-[36px] px-3 flex items-center gap-2 text-[#667781] mt-1">
              <Search size={16} strokeWidth={2} />
              <span className="text-[15px]">Search</span>
            </div>

            {/* Marty McFly Profile Card */}
            <div className="bg-white rounded-[12px] overflow-hidden divide-y divide-[#E5E5EA]">
              <div className="px-4 py-3 flex items-center gap-3">
                <Avatar contact={CONTACTS.marty} size={58} />
                <div className="flex-1 min-w-0">
                  <div className="text-[19px] font-semibold text-[#111B21] leading-tight">
                    {CONTACTS.marty.name}
                  </div>
                  <div className="text-[14px] text-[#667781] truncate mt-0.5">
                    {CONTACTS.marty.bio}
                  </div>
                </div>
                <button
                  type="button"
                  className="w-[34px] h-[34px] rounded-full bg-[#F2F2F7] flex items-center justify-center text-[#111B21] shrink-0 cursor-pointer"
                  aria-label="QR Code"
                >
                  <QrCode size={18} strokeWidth={1.9} />
                </button>
              </div>
              <SettingsRow
                icon={<UserRound size={16} />}
                iconBg="#007AFF"
                label="Avatar"
              />
            </div>

            {/* Group 1 */}
            <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
              {group1.map((item) => (
                <SettingsRow
                  key={item.label}
                  icon={item.icon}
                  iconBg={item.bg}
                  label={item.label}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="pt-2" />
        )}

        {/* Group 2 */}
        <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
          {group2.map((item) => (
            <SettingsRow
              key={item.label}
              icon={item.icon}
              iconBg={item.bg}
              label={item.label}
            />
          ))}
        </div>

        {/* Group 3 */}
        <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
          {group3.map((item) => (
            <SettingsRow
              key={item.label}
              icon={item.icon}
              iconBg={item.bg}
              label={item.label}
            />
          ))}
        </div>

        {/* Also from Meta (shown in full & scrolled) */}
        {(isFull || isScrolled) ? (
          <div>
            <div className="text-[12.5px] font-semibold text-[#6E6E73] px-4 mb-1.5">
              Also from Meta
            </div>
            <div className="bg-white rounded-[12px] divide-y divide-[#E5E5EA] overflow-hidden">
              {metaApps.map((app) => (
                <button
                  key={app.label}
                  type="button"
                  className="w-full min-h-[46px] px-4 py-2 flex items-center justify-between bg-white text-left cursor-pointer active:bg-[#F5F5F7]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-[26px] h-[26px] rounded-[7px] flex items-center justify-center text-white text-[12px] font-bold"
                      style={{ backgroundColor: app.color }}
                    >
                      {app.label.replace('Open ', '').slice(0, 1)}
                    </span>
                    <span className="text-[16px] text-[#111B21]">{app.label}</span>
                  </div>
                  <ExternalLink size={16} className="text-[#C7C7CC]" />
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <TabBar active="settings" unreadChats={1} onSelectTab={onSelectTab} />
    </div>
  );
};
