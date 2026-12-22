import React from 'react';
import { ContactId, TabId } from '../data/mockData';
import {
  StatusDetailScreen,
  StatusReactionScreen,
  UpdatesScreen,
} from './screens/UpdatesScreens';
import { CallsScreen, CommunitiesScreen } from './screens/CallsCommunitiesScreens';
import { ArchivedScreen, ChatsScreen, ChatsSearchScreen } from './screens/ChatsScreens';
import {
  ClocktowerMediaPollScreen,
  DaddyCallsLinksScreen,
  DocDefaultScreen,
  DocFullScreen,
  GroupDefaultScreen,
  GroupFullScreen,
  JennyAddMediaScreen,
  JennyReplyScreen,
  MetaAIScreen,
  MomUnreadScreen,
  StricklandDisappearingScreen,
} from './screens/ConversationScreens';
import { ContactInfoScreen } from './screens/ContactInfoScreens';
import { SettingsScreen } from './screens/SettingsScreens';

export interface ScreenCallbacks {
  onSelectTab?: (tab: TabId) => void;
  onOpenChat?: (contactId: ContactId) => void;
  onOpenArchived?: () => void;
  onOpenSearch?: () => void;
  onSwitchFilter?: (filter: 'All' | 'Unread') => void;
  onExitMultiSelect?: () => void;
  onOpenStatus?: (contactId: 'jenny' | 'strickland') => void;
  onCloseStatus?: () => void;
  onOpenStatusReaction?: () => void;
  onDismissStatusReaction?: () => void;
  onBackToChats?: () => void;
  onOpenContactInfo?: (contactId: ContactId) => void;
  onBackFromInfo?: () => void;
}

interface ScreenRendererProps {
  frameId: string;
  activeContactInfoId?: ContactId;
  activeStatusContact?: 'jenny' | 'strickland';
  callbacks?: ScreenCallbacks;
}

export const ScreenRenderer: React.FC<ScreenRendererProps> = ({
  frameId,
  activeContactInfoId = 'doc',
  activeStatusContact = 'jenny',
  callbacks = {},
}) => {
  const {
    onSelectTab,
    onOpenChat,
    onOpenArchived,
    onOpenSearch,
    onSwitchFilter,
    onExitMultiSelect,
    onOpenStatus,
    onCloseStatus,
    onOpenStatusReaction,
    onDismissStatusReaction,
    onBackToChats,
    onOpenContactInfo,
    onBackFromInfo,
  } = callbacks;

  switch (frameId) {
    case '01':
      return <UpdatesScreen onSelectTab={onSelectTab} onOpenStatus={onOpenStatus} />;
    case '02':
      return (
        <StatusDetailScreen
          contactId={activeStatusContact}
          onClose={onCloseStatus}
          onOpenReaction={onOpenStatusReaction}
        />
      );
    case '03':
      return <StatusReactionScreen onDismiss={onDismissStatusReaction} />;
    case '04':
      return (
        <CallsScreen
          onSelectTab={onSelectTab}
          onOpenChat={(id) => onOpenChat?.(id)}
        />
      );
    case '05':
      return <CommunitiesScreen onSelectTab={onSelectTab} />;
    case '06':
      return (
        <ChatsScreen
          mode="default"
          onSelectTab={onSelectTab}
          onOpenChat={onOpenChat}
          onOpenArchived={onOpenArchived}
          onOpenSearch={onOpenSearch}
          onSwitchFilter={onSwitchFilter}
        />
      );
    case '07':
      return (
        <ChatsScreen
          mode="full"
          onSelectTab={onSelectTab}
          onOpenChat={onOpenChat}
          onOpenArchived={onOpenArchived}
          onOpenSearch={onOpenSearch}
        />
      );
    case '08':
      return (
        <ChatsScreen
          mode="scrolled"
          onSelectTab={onSelectTab}
          onOpenChat={onOpenChat}
        />
      );
    case '09':
      return (
        <ChatsScreen
          mode="unread"
          onSelectTab={onSelectTab}
          onOpenChat={onOpenChat}
          onOpenSearch={onOpenSearch}
          onSwitchFilter={onSwitchFilter}
        />
      );
    case '10':
      return (
        <ChatsScreen
          mode="swipe"
          onSelectTab={onSelectTab}
          onOpenChat={onOpenChat}
          onOpenArchived={onOpenArchived}
          onOpenSearch={onOpenSearch}
        />
      );
    case '11':
      return (
        <ChatsScreen
          mode="multiselect"
          onExitMultiSelect={onExitMultiSelect}
        />
      );
    case '12':
      return (
        <ArchivedScreen
          onBack={onBackToChats}
          onOpenChat={onOpenChat}
        />
      );
    case '13':
      return (
        <ChatsSearchScreen
          onCancel={onBackToChats}
          onOpenMetaAI={() => onOpenChat?.('meta_ai')}
        />
      );
    case '14':
      return (
        <DocDefaultScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '15':
      return (
        <DocFullScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '16':
      return (
        <JennyReplyScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '17':
      return (
        <MomUnreadScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '18':
      return (
        <StricklandDisappearingScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '19':
      return (
        <JennyAddMediaScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '20':
      return (
        <DaddyCallsLinksScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '21':
      return (
        <ClocktowerMediaPollScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '22':
      return (
        <GroupDefaultScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '23':
      return (
        <GroupFullScreen
          onBack={onBackToChats}
          onOpenInfo={onOpenContactInfo}
        />
      );
    case '24':
      return <MetaAIScreen onBack={onBackToChats} />;
    case '25':
      return (
        <ContactInfoScreen
          contactId="doc"
          mode="full"
          onBack={onBackFromInfo}
          onOpenGroup={(id) => onOpenChat?.(id)}
        />
      );
    case '26':
      return (
        <ContactInfoScreen
          contactId={activeContactInfoId}
          mode="scrolled"
          onBack={onBackFromInfo}
          onOpenGroup={(id) => onOpenChat?.(id)}
        />
      );
    case '27':
      return (
        <ContactInfoScreen
          contactId="biff"
          mode="nogroups"
          onBack={onBackFromInfo}
        />
      );
    case '28':
      return <SettingsScreen mode="default" onSelectTab={onSelectTab} />;
    case '29':
      return <SettingsScreen mode="full" onSelectTab={onSelectTab} />;
    case '30':
      return <SettingsScreen mode="scrolled" onSelectTab={onSelectTab} />;
    default:
      return <ChatsScreen mode="default" onSelectTab={onSelectTab} onOpenChat={onOpenChat} />;
  }
};
