import React from 'react';
import {
  Check,
  CheckCheck,
  CircleDashed,
  Phone,
  Users,
  MessageCircle,
  Settings,
  Delete,
  Smile,
  Mic,
  CornerDownLeft,
  ArrowBigUp,
} from 'lucide-react';
import { TabId } from '../data/mockData';

export const StatusBar: React.FC<{ variant?: 'light' | 'dark' | 'transparent' }> = ({
  variant = 'light',
}) => {
  const isDark = variant === 'dark' || variant === 'transparent';
  const textColor = isDark ? 'text-white' : 'text-[#111B21]';
  const bg =
    variant === 'transparent'
      ? 'bg-transparent'
      : variant === 'dark'
      ? 'bg-black'
      : 'bg-white/95 backdrop-blur-md';

  return (
    <div
      className={`h-[50px] px-6 flex items-center justify-between shrink-0 select-none z-20 ${bg} ${textColor}`}
    >
      <span className="text-[15px] font-semibold tracking-tight tabular-nums w-[54px]">
        9:41
      </span>
      <div className="w-[104px] h-[30px] rounded-full bg-black shrink-0" aria-hidden="true" />
      <div className="flex items-center gap-[5px] w-[62px] justify-end">
        {/* Signal bars */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden="true">
          <rect x="0" y="7" width="2.8" height="4" rx="0.8" />
          <rect x="4.2" y="5" width="2.8" height="6" rx="0.8" />
          <rect x="8.4" y="2.5" width="2.8" height="8.5" rx="0.8" />
          <rect x="12.6" y="0" width="2.8" height="11" rx="0.8" />
        </svg>
        {/* WiFi */}
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor" aria-hidden="true">
          <path d="M7.5 8.8c-.9 0-1.6.7-1.6 1.5s.7 1.2 1.6 1.2 1.6-.4 1.6-1.2-.7-1.5-1.6-1.5zM7.5 5c-1.8 0-3.4.7-4.5 1.9l1.2 1.2C5 7.2 6.2 6.7 7.5 6.7s2.5.5 3.3 1.4l1.2-1.2C10.9 5.7 9.3 5 7.5 5zM7.5 1.4c-2.8 0-5.3 1.1-7.1 2.9L1.6 5.5C3.1 4 5.2 3.1 7.5 3.1s4.4.9 5.9 2.4l1.2-1.2C12.8 2.5 10.3 1.4 7.5 1.4z" />
        </svg>
        {/* Battery */}
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none" aria-hidden="true">
          <rect x="0.6" y="0.6" width="20.2" height="9.8" rx="2.6" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2.2" y="2.2" width="17" height="6.6" rx="1.4" fill="currentColor" />
          <path d="M22.2 3.6v3.8c.8-.3 1.3-1 1.3-1.9s-.5-1.6-1.3-1.9z" fill="currentColor" fillOpacity="0.45" />
        </svg>
      </div>
    </div>
  );
};

export const HomeIndicator: React.FC<{ variant?: 'light' | 'dark' | 'gray' }> = ({
  variant = 'light',
}) => {
  const bar = variant === 'dark' ? 'bg-white/90' : 'bg-[#111B21]/90';
  const bg =
    variant === 'dark'
      ? 'bg-transparent'
      : variant === 'gray'
      ? 'bg-[#CED2D9]'
      : 'bg-transparent';
  return (
    <div className={`h-[22px] w-full flex items-end justify-center pb-[7px] shrink-0 select-none ${bg}`}>
      <div className={`w-[134px] h-[5px] rounded-full ${bar}`} />
    </div>
  );
};

export const ReadReceipt: React.FC<{
  status?: 'read' | 'delivered' | 'sent' | 'incoming';
  size?: number;
}> = ({ status = 'read', size = 14 }) => {
  if (!status || status === 'incoming') return null;
  if (status === 'sent') return <Check size={size} className="text-[#8696A0] shrink-0" strokeWidth={2.2} />;
  return (
    <CheckCheck
      size={size}
      strokeWidth={2.3}
      className={`shrink-0 ${status === 'read' ? 'text-[#53BDEB]' : 'text-[#8696A0]'}`}
    />
  );
};

interface TabBarProps {
  active: TabId;
  unreadChats?: number;
  onSelectTab?: (tab: TabId) => void;
}

export const TabBar: React.FC<TabBarProps> = ({
  active,
  unreadChats = 1,
  onSelectTab,
}) => {
  const items: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'updates',
      label: 'Updates',
      icon: <CircleDashed size={22} strokeWidth={active === 'updates' ? 2.4 : 1.75} />,
    },
    {
      id: 'calls',
      label: 'Calls',
      icon: (
        <Phone
          size={21}
          strokeWidth={active === 'calls' ? 2.3 : 1.75}
          fill={active === 'calls' ? 'currentColor' : 'none'}
        />
      ),
    },
    {
      id: 'communities',
      label: 'Communities',
      icon: (
        <Users
          size={22}
          strokeWidth={active === 'communities' ? 2.3 : 1.75}
          fill={active === 'communities' ? 'currentColor' : 'none'}
        />
      ),
    },
    {
      id: 'chats',
      label: 'Chats',
      badge: unreadChats,
      icon: (
        <MessageCircle
          size={22}
          strokeWidth={active === 'chats' ? 2.3 : 1.75}
          fill={active === 'chats' ? 'currentColor' : 'none'}
        />
      ),
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings size={22} strokeWidth={active === 'settings' ? 2.3 : 1.75} />,
    },
  ];

  return (
    <div className="bg-[#F6F6F6]/95 backdrop-blur-lg border-t border-[#E5E5EA] shrink-0 select-none z-20">
      <div className="grid grid-cols-5 h-[56px] items-center px-1">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab?.(item.id)}
              className={`flex flex-col items-center justify-center h-full gap-[3px] relative transition-colors cursor-pointer ${
                isActive ? 'text-[#111B21]' : 'text-[#667781] hover:text-[#111B21]'
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#1DAA61] text-white text-[10px] font-bold flex items-center justify-center tabular-nums leading-none">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className={`text-[10px] leading-none tracking-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
      <HomeIndicator variant="light" />
    </div>
  );
};

interface IosKeyboardProps {
  onKeyPress?: (key: string) => void;
  onDismiss?: () => void;
  onReturn?: () => void;
  returnLabel?: string;
}

export const IosKeyboard: React.FC<IosKeyboardProps> = ({
  onKeyPress,
  onDismiss,
  onReturn,
  returnLabel = 'return',
}) => {
  const row1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
  const row2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
  const row3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

  const keyBase =
    'bg-white text-[#111B21] rounded-[5px] h-[40px] flex items-center justify-center text-[20px] font-normal shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#E5E5EA] transition-colors cursor-pointer select-none';
  const modBase =
    'bg-[#AEB3BE] text-[#111B21] rounded-[5px] h-[40px] flex items-center justify-center text-[14px] font-medium shadow-[0_1px_0_rgba(0,0,0,0.3)] active:bg-[#9CA3AF] cursor-pointer select-none';

  return (
    <div className="bg-[#CED2D9] pt-[7px] px-[4px] pb-0 shrink-0 select-none z-20">
      {/* Row 1 */}
      <div className="grid grid-cols-10 gap-[5px] mb-[9px]">
        {row1.map((k) => (
          <button key={k} type="button" onClick={() => onKeyPress?.(k)} className={keyBase}>
            {k}
          </button>
        ))}
      </div>
      {/* Row 2 */}
      <div className="grid grid-cols-9 gap-[5px] px-[16px] mb-[9px]">
        {row2.map((k) => (
          <button key={k} type="button" onClick={() => onKeyPress?.(k)} className={keyBase}>
            {k}
          </button>
        ))}
      </div>
      {/* Row 3 */}
      <div className="flex items-center gap-[5px] mb-[9px]">
        <button type="button" className={`${modBase} w-[42px] shrink-0 mr-[6px]`} aria-label="Shift">
          <ArrowBigUp size={19} strokeWidth={1.8} />
        </button>
        <div className="grid grid-cols-7 gap-[5px] flex-1">
          {row3.map((k) => (
            <button key={k} type="button" onClick={() => onKeyPress?.(k)} className={keyBase}>
              {k}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onKeyPress?.('BACKSPACE')}
          className={`${modBase} w-[42px] shrink-0 ml-[6px]`}
          aria-label="Backspace"
        >
          <Delete size={18} strokeWidth={1.8} />
        </button>
      </div>
      {/* Row 4 */}
      <div className="flex items-center gap-[5px] mb-[6px]">
        <button type="button" className={`${modBase} w-[46px] shrink-0`}>
          123
        </button>
        <button type="button" className={`${modBase} w-[40px] shrink-0`} aria-label="Emoji">
          <Smile size={18} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          onClick={() => onKeyPress?.(' ')}
          className={`${keyBase} flex-1 text-[14px] font-normal text-[#111B21]`}
        >
          space
        </button>
        <button
          type="button"
          onClick={onReturn ?? onDismiss}
          className={`${modBase} w-[84px] shrink-0`}
        >
          {returnLabel}
        </button>
      </div>
      {/* Bottom emoji & mic strip */}
      <div className="flex items-center justify-between px-5 h-[28px] text-[#4A505A]">
        <button type="button" onClick={onDismiss} className="cursor-pointer" aria-label="Emoji picker">
          <Smile size={21} strokeWidth={1.6} />
        </button>
        <button type="button" onClick={onDismiss} className="cursor-pointer" aria-label="Dictate">
          <Mic size={20} strokeWidth={1.6} />
        </button>
      </div>
      <HomeIndicator variant="gray" />
    </div>
  );
};

export { CornerDownLeft };
