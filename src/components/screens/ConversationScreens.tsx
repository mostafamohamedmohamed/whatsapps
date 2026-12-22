import React, { useState } from 'react';
import {
  ChevronLeft,
  BadgeCheck,
  ShieldCheck,
  Sparkles,
  Send,
  Plus,
} from 'lucide-react';
import {
  ChatMessage,
  CLOCKTOWER_MESSAGES,
  ContactId,
  CONTACTS,
  DADDY_MESSAGES,
  DOC_MESSAGES,
  GROUP_MESSAGES,
  JENNY_MESSAGES,
  MOM_MESSAGES,
  STRICKLAND_MESSAGES,
} from '../../data/mockData';
import {
  AttachmentTray,
  ComposerBar,
  ConversationHeader,
  MessageBubbleView,
} from '../ChatPrimitives';
import { HomeIndicator, IosKeyboard, StatusBar } from '../IosChrome';

interface ConversationScreenProps {
  contactId: ContactId;
  initialMessages: ChatMessage[];
  variant?: 'default' | 'full' | 'reply' | 'add_media';
  onBack?: () => void;
  onOpenInfo?: (contactId: ContactId) => void;
}

export const ConversationScreen: React.FC<ConversationScreenProps> = ({
  contactId,
  initialMessages,
  variant = 'default',
  onBack,
  onOpenInfo,
}) => {
  const contact = CONTACTS[contactId];
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState(
    variant === 'reply' ? 'Definitely! Meet me by the clock tower at 4:30.' : ''
  );
  const [replyPreview, setReplyPreview] = useState<{
    name: string;
    text: string;
    color?: string;
  } | null>(
    variant === 'reply'
      ? { name: 'Jenny', text: "Want to grab sodas at Lou's Cafe after school?", color: '#C2185B' }
      : null
  );
  const [trayOpen, setTrayOpen] = useState(variant === 'add_media');

  const isFull = variant === 'full';
  const showKeyboard = variant === 'reply';

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    const newMsg: ChatMessage = {
      id: `sent-${Date.now()}`,
      from: 'me',
      time: '5:45 PM',
      status: 'sent',
      kind: 'text',
      text,
      replyTo: replyPreview ?? undefined,
    };
    setMessages((prev) => [...prev, newMsg]);
    setDraft('');
    setReplyPreview(null);
  };

  const handleVote = (messageId: string, optionId: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== messageId || !m.pollOptions) return m;
        return {
          ...m,
          pollOptions: m.pollOptions.map((opt) => {
            if (opt.id === optionId) {
              return opt.selected
                ? opt
                : { ...opt, selected: true, votes: opt.votes + 1 };
            }
            return opt.selected
              ? { ...opt, selected: false, votes: Math.max(0, opt.votes - 1) }
              : opt;
          }),
        };
      })
    );
  };

  const handleReplyTrigger = (msg: ChatMessage) => {
    const fromName = msg.from === 'me' ? 'You' : msg.senderName ?? CONTACTS[msg.from].name;
    setReplyPreview({
      name: fromName,
      text: msg.text ?? (msg.kind === 'voice' ? `Voice message (${msg.duration})` : 'Message'),
      color: msg.senderColor ?? (msg.from === 'me' ? '#008069' : CONTACTS[msg.from].senderColor),
    });
  };

  return (
    <div className="w-full h-full flex flex-col chat-wallpaper overflow-hidden relative">
      <ConversationHeader
        contact={contact}
        subtitle={contact.isGroup ? contact.participants : contact.lastSeen}
        unreadBadgeCount={contactId === 'mom' ? 1 : undefined}
        onBack={onBack}
        onOpenInfo={() => onOpenInfo?.(contactId)}
      />

      {/* Message Thread */}
      <div
        className={`flex-1 px-3 py-2.5 flex flex-col ${
          isFull ? 'overflow-visible' : 'overflow-y-auto hide-scrollbar justify-end'
        }`}
      >
        <div className="flex flex-col">
          {messages.map((msg) => (
            <MessageBubbleView
              key={msg.id}
              message={msg}
              onReply={handleReplyTrigger}
              onVote={handleVote}
            />
          ))}
        </div>
      </div>

      {/* Dim Scrim when Attachment Tray is open */}
      {trayOpen ? (
        <div
          className="absolute inset-0 bg-black/20 z-20"
          onClick={() => setTrayOpen(false)}
        />
      ) : null}

      {/* Composer */}
      <ComposerBar
        draft={draft}
        replyPreview={replyPreview}
        showSend={variant === 'reply'}
        trayOpen={trayOpen}
        includeHomeIndicator={!trayOpen && !showKeyboard}
        onDraftChange={setDraft}
        onSend={handleSend}
        onToggleTray={() => setTrayOpen((t) => !t)}
        onCancelReply={() => setReplyPreview(null)}
      />

      {trayOpen ? (
        <AttachmentTray
          onSelect={() => setTrayOpen(false)}
          onClose={() => setTrayOpen(false)}
        />
      ) : null}

      {showKeyboard ? (
        <IosKeyboard
          onKeyPress={(k) => {
            if (k === 'BACKSPACE') setDraft((d) => d.slice(0, -1));
            else setDraft((d) => d + k);
          }}
          onReturn={handleSend}
          returnLabel="send"
        />
      ) : null}
    </div>
  );
};

// Specific named screen exports for clarity and exact state matching
export const DocDefaultScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="doc"
    initialMessages={DOC_MESSAGES.slice(-4)}
    variant="default"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const DocFullScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="doc"
    initialMessages={DOC_MESSAGES}
    variant="full"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const JennyReplyScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="jenny"
    initialMessages={JENNY_MESSAGES}
    variant="reply"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const MomUnreadScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="mom"
    initialMessages={MOM_MESSAGES}
    variant="default"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const StricklandDisappearingScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="strickland"
    initialMessages={STRICKLAND_MESSAGES}
    variant="default"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const JennyAddMediaScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="jenny"
    initialMessages={JENNY_MESSAGES}
    variant="add_media"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const DaddyCallsLinksScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="daddy"
    initialMessages={DADDY_MESSAGES}
    variant="default"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const ClocktowerMediaPollScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="clocktower"
    initialMessages={CLOCKTOWER_MESSAGES}
    variant="default"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const GroupDefaultScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="group_time"
    initialMessages={GROUP_MESSAGES.slice(-5)}
    variant="default"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const GroupFullScreen: React.FC<{
  onBack?: () => void;
  onOpenInfo?: (id: ContactId) => void;
}> = ({ onBack, onOpenInfo }) => (
  <ConversationScreen
    contactId="group_time"
    initialMessages={GROUP_MESSAGES}
    variant="full"
    onBack={onBack}
    onOpenInfo={onOpenInfo}
  />
);

export const MetaAIScreen: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [exchanges, setExchanges] = useState<{ q: string; a: string }[]>([]);

  const suggestions = [
    'How much power is 1.21 gigawatts?',
    'Explain how a capacitor stores energy',
    'Classic 1955 diner menu ideas',
    'Tips for filming a science demo at night',
  ];

  const handleAsk = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setExchanges((prev) => [
      ...prev,
      {
        q: clean,
        a: "That's roughly the output of about 400 typical wind turbines turning at once—or one dramatic lightning strike! In practice, storing that surge safely is the tricky part.",
      },
    ]);
    setPrompt('');
  };

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-[#F4F8FF] via-white to-[#F7F9FC] overflow-hidden">
      {/* Meta AI Header */}
      <div className="shrink-0 bg-white/95 backdrop-blur-md border-b border-[#E6EAF2]">
        <StatusBar variant="light" />
        <div className="h-[48px] px-2 flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center text-[#007AFF] px-1 py-1 cursor-pointer shrink-0"
            aria-label="Back to chats"
          >
            <ChevronLeft size={25} strokeWidth={2.2} />
          </button>
          <div className="w-[34px] h-[34px] rounded-full meta-ai-ring p-[4.5px] shrink-0">
            <div className="w-full h-full rounded-full bg-white" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1">
              <span className="text-[16px] font-semibold text-[#111B21]">Meta AI</span>
              <BadgeCheck size={15} fill="#0082FB" color="white" />
            </div>
            <div className="text-[11.5px] text-[#5B6B82]">with Llama 3.2</div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto hide-scrollbar px-5 pt-7 pb-4 flex flex-col">
        {exchanges.length === 0 ? (
          <>
            <div className="flex flex-col items-center text-center mt-6 mb-7">
              <div className="w-[74px] h-[74px] rounded-full meta-ai-ring p-[11px] mb-5 shadow-[0_12px_28px_rgba(0,130,251,0.2)]">
                <div className="w-full h-full rounded-full bg-white" />
              </div>
              <h1 className="text-[24px] font-bold tracking-tight text-[#111B21] mb-1.5">
                Ask Meta AI anything
              </h1>
              <p className="text-[14px] text-[#5B6B82] leading-[20px] max-w-[270px]">
                Get quick answers, brainstorm ideas, and create messages right inside your chats.
              </p>
            </div>

            {/* Privacy & AI Disclosure Box */}
            <div className="rounded-2xl bg-white border border-[#E5EAF2] p-3.5 space-y-2.5 mb-6 shadow-[0_2px_8px_rgba(17,27,33,0.03)]">
              <div className="flex items-start gap-2.5">
                <ShieldCheck size={17} className="text-[#0082FB] shrink-0 mt-0.5" />
                <p className="text-[12.5px] leading-[17px] text-[#4C5C73]">
                  Personal messages stay private. Messages with Meta AI are used to improve AI quality and may not always be accurate.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Sparkles size={16} className="text-[#642BFA] shrink-0 mt-0.5" />
                <p className="text-[12.5px] leading-[17px] text-[#4C5C73]">
                  Responses are generated by <span className="font-semibold text-[#111B21]">Llama 3.2</span>.
                </p>
              </div>
            </div>

            <div className="text-[12px] font-semibold text-[#5B6B82] mb-2">Try asking</div>
            <div className="space-y-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAsk(s)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#E5EAF2] text-[14px] font-medium text-[#111B21] hover:border-[#0082FB]/40 cursor-pointer active:scale-[0.99] transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {exchanges.map((ex, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-end">
                  <div className="max-w-[82%] bg-[#0082FB] text-white text-[14px] leading-[19px] px-3.5 py-2 rounded-2xl rounded-tr-sm">
                    {ex.q}
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[88%] bg-white border border-[#E5EAF2] text-[#111B21] text-[14px] leading-[20px] px-3.5 py-2.5 rounded-2xl rounded-tl-sm shadow-sm">
                    {ex.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Meta AI Composer */}
      <div className="bg-white border-t border-[#E6EAF2] px-3 pt-2.5 shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <button
            type="button"
            className="w-[34px] h-[34px] rounded-full bg-[#F2F4F8] text-[#111B21] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Add attachment"
          >
            <Plus size={19} strokeWidth={2.2} />
          </button>
          <div className="flex-1 h-[38px] rounded-full bg-[#F2F4F8] px-4 flex items-center">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAsk(prompt);
              }}
              placeholder="Ask Meta AI anything"
              className="w-full bg-transparent text-[15px] text-[#111B21] placeholder:text-[#6B7A90] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => handleAsk(prompt)}
            className="w-[36px] h-[36px] rounded-full meta-ai-ring text-white flex items-center justify-center shrink-0 cursor-pointer active:scale-95 transition-transform"
            aria-label="Send to Meta AI"
          >
            <Send size={15} strokeWidth={2.3} className="-ml-0.5" />
          </button>
        </div>
        <HomeIndicator variant="light" />
      </div>
    </div>
  );
};
