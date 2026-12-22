/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { Smartphone, LayoutGrid, Play, ZoomIn, ZoomOut } from 'lucide-react';
import {
  ALL_FRAMES,
  ContactId,
  FRAME_SECTIONS,
  FrameMeta,
  TabId,
} from './data/mockData';
import { ScreenCallbacks, ScreenRenderer } from './components/ScreenRenderer';

const FULL_HEIGHT_MAP: Record<string, number> = {
  '07': 1060,
  '15': 1360,
  '23': 1300,
  '25': 1320,
  '29': 1110,
};

function getInteractiveTarget(frameId: string): string {
  // Full-content frames are scroll references, not extra navigation destinations
  const fallbackMap: Record<string, string> = {
    '07': '06',
    '08': '06',
    '15': '14',
    '23': '22',
    '25': '26',
    '29': '28',
    '30': '28',
  };
  return fallbackMap[frameId] ?? frameId;
}

function getContactFrame(contactId: ContactId): string {
  switch (contactId) {
    case 'doc':
      return '14';
    case 'jenny':
      return '16';
    case 'mom':
      return '17';
    case 'strickland':
      return '18';
    case 'daddy':
      return '20';
    case 'clocktower':
      return '21';
    case 'group_time':
      return '22';
    case 'meta_ai':
      return '24';
    case 'biff':
      return '27';
    case 'goldie':
      return '12';
    default:
      return '14';
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<'gallery' | 'prototype'>('gallery');
  const [zoom, setZoom] = useState<number>(0.72);
  const [activeSection, setActiveSection] = useState<string>('All');
  const [protoFrameId, setProtoFrameId] = useState<string>('06');
  const [prevFrameBeforeInfo, setPrevFrameBeforeInfo] = useState<string>('14');
  const [activeContactInfoId, setActiveContactInfoId] = useState<ContactId>('doc');
  const [activeStatusContact, setActiveStatusContact] = useState<'jenny' | 'strickland'>('jenny');

  const protoMeta = useMemo(
    () => ALL_FRAMES.find((f) => f.id === protoFrameId) ?? ALL_FRAMES[5],
    [protoFrameId]
  );

  const handleSelectTab = (tab: TabId) => {
    const map: Record<TabId, string> = {
      updates: '01',
      calls: '04',
      communities: '05',
      chats: '06',
      settings: '28',
    };
    setProtoFrameId(map[tab]);
  };

  const protoCallbacks: ScreenCallbacks = {
    onSelectTab: handleSelectTab,
    onOpenChat: (contactId) => {
      setProtoFrameId(getContactFrame(contactId));
    },
    onOpenArchived: () => setProtoFrameId('12'),
    onOpenSearch: () => setProtoFrameId('13'),
    onSwitchFilter: (filter) => setProtoFrameId(filter === 'Unread' ? '09' : '06'),
    onExitMultiSelect: () => setProtoFrameId('06'),
    onOpenStatus: (contactId) => {
      setActiveStatusContact(contactId);
      setProtoFrameId('02');
    },
    onCloseStatus: () => setProtoFrameId('01'),
    onOpenStatusReaction: () => setProtoFrameId('03'),
    onDismissStatusReaction: () => setProtoFrameId('02'),
    onBackToChats: () => setProtoFrameId('06'),
    onOpenContactInfo: (contactId) => {
      setPrevFrameBeforeInfo(protoFrameId);
      setActiveContactInfoId(contactId);
      setProtoFrameId(contactId === 'biff' ? '27' : '26');
    },
    onBackFromInfo: () => setProtoFrameId(prevFrameBeforeInfo),
  };

  const launchPrototypeAt = (frameId: string) => {
    setProtoFrameId(getInteractiveTarget(frameId));
    setViewMode('prototype');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const visibleSections =
    activeSection === 'All'
      ? FRAME_SECTIONS
      : FRAME_SECTIONS.filter((s) => s === activeSection);

  const navigableFrames = useMemo(
    () => ALL_FRAMES.filter((f) => f.navigable !== false),
    []
  );

  return (
    <div className="min-h-screen bg-[#ECEEF1] text-[#111B21] flex flex-col">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-[56px] bg-white/95 backdrop-blur-md border-b border-[#D8DCE3] px-5 lg:px-8 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => setViewMode('gallery')}
          className="text-[17px] font-bold tracking-[-0.02em] text-[#111B21] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Hill Valley Messages
        </button>

        <nav className="flex items-center gap-6 text-[14px] font-medium">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'gallery'
                ? 'border-[#1DAA61] text-[#111B21] font-semibold'
                : 'border-transparent text-[#667781] hover:text-[#111B21]'
            }`}
          >
            <LayoutGrid size={15} />
            All 30 Frames
          </button>
          <button
            type="button"
            onClick={() => setViewMode('prototype')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              viewMode === 'prototype'
                ? 'border-[#1DAA61] text-[#111B21] font-semibold'
                : 'border-transparent text-[#667781] hover:text-[#111B21]'
            }`}
          >
            <Smartphone size={15} />
            Prototype
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {viewMode === 'gallery' ? (
            <button
              type="button"
              onClick={() => launchPrototypeAt('06')}
              className="px-4 py-2 rounded-lg bg-[#1DAA61] hover:bg-[#178E51] text-white text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Play size={13} fill="currentColor" />
              Run Prototype
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className="px-4 py-2 rounded-lg bg-[#111B21] hover:bg-[#223039] text-white text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Back to Frames
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      {viewMode === 'gallery' ? (
        <main className="flex-1 w-full max-w-[1680px] mx-auto px-5 lg:px-8 py-6">
          {/* Sub-toolbar: Section Filters + Zoom */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D8DCE3] mb-8">
            <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar py-0.5">
              {['All', ...FRAME_SECTIONS].map((sec) => {
                const isSelected = activeSection === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setActiveSection(sec)}
                    className={`px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111B21] text-white'
                        : 'bg-white text-[#54656F] hover:text-[#111B21] border border-[#D8DCE3]'
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 bg-white border border-[#D8DCE3] rounded-lg px-2 py-1 shrink-0">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.1).toFixed(2))))}
                className="w-7 h-7 flex items-center justify-center rounded text-[#54656F] hover:bg-[#F2F2F7] cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut size={15} />
              </button>
              <span className="text-[12.5px] font-semibold text-[#111B21] w-[42px] text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1, Number((z + 0.1).toFixed(2))))}
                className="w-7 h-7 flex items-center justify-center rounded text-[#54656F] hover:bg-[#F2F2F7] cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn size={15} />
              </button>
            </div>
          </div>

          {/* Sections with Independent 393×852 and Tall Full-Content Artboards */}
          <div className="space-y-14 pb-16">
            {visibleSections.map((section) => {
              const frames = ALL_FRAMES.filter((f) => f.section === section);
              return (
                <section key={section}>
                  <div className="flex items-baseline justify-between mb-5">
                    <h2 className="text-[20px] font-bold tracking-tight text-[#111B21]">
                      {section}
                    </h2>
                    <span className="text-[13px] text-[#667781] tabular-nums">
                      {frames.length} {frames.length === 1 ? 'frame' : 'frames'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-start gap-8">
                    {frames.map((frame: FrameMeta) => {
                      const heightPx = FULL_HEIGHT_MAP[frame.id] ?? 852;
                      const scaledW = Math.round(393 * zoom);
                      const scaledH = Math.round(heightPx * zoom);
                      return (
                        <div key={frame.id} className="flex flex-col shrink-0">
                          {/* Artboard Caption */}
                          <div className="flex items-center justify-between gap-2 mb-2.5" style={{ width: scaledW }}>
                            <button
                              type="button"
                              onClick={() => launchPrototypeAt(frame.id)}
                              className="text-left min-w-0 group cursor-pointer"
                            >
                              <div className="text-[13px] font-semibold text-[#111B21] group-hover:text-[#1DAA61] truncate transition-colors">
                                {frame.id}. {frame.title}
                              </div>
                              <div className="text-[11.5px] text-[#667781] tabular-nums">
                                {frame.heightLabel}
                                {frame.kind === 'full' ? ' · Scroll reference' : ''}
                              </div>
                            </button>
                          </div>

                          {/* Scaled Crisp iPhone Frame */}
                          <div
                            className="relative rounded-[32px] overflow-hidden ios-frame-shadow bg-white"
                            style={{ width: scaledW, height: scaledH }}
                          >
                            <div
                              style={{
                                width: 393,
                                height: heightPx,
                                transform: `scale(${zoom})`,
                                transformOrigin: 'top left',
                              }}
                              className="rounded-[40px] overflow-hidden bg-white"
                            >
                              <ScreenRenderer frameId={frame.id} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </main>
      ) : (
        /* Interactive Prototype Workspace */
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-5 lg:px-8 py-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10">
          {/* Live Interactive 393×852 Device */}
          <div className="flex flex-col items-center shrink-0">
            <div className="mb-3 flex items-center justify-between w-[393px] text-[13px]">
              <span className="font-semibold text-[#111B21]">
                {protoMeta.id}. {protoMeta.title}
              </span>
              <span className="text-[#667781] tabular-nums">393 × 852</span>
            </div>

            <div className="w-[413px] p-[10px] rounded-[54px] bg-[#16191D] shadow-[0_32px_64px_-16px_rgba(17,27,33,0.38)] ring-1 ring-black/15">
              <div className="w-[393px] h-[852px] rounded-[44px] overflow-hidden bg-white relative">
                <ScreenRenderer
                  key={protoFrameId}
                  frameId={protoFrameId}
                  activeContactInfoId={activeContactInfoId}
                  activeStatusContact={activeStatusContact}
                  callbacks={protoCallbacks}
                />
              </div>
            </div>
          </div>

          {/* Interactive Flow & State Switcher Panel */}
          <aside className="w-full max-w-[360px] bg-white rounded-2xl border border-[#D8DCE3] p-5 self-stretch lg:self-start">
            <h2 className="text-[16px] font-bold text-[#111B21] mb-1">
              Interactive States
            </h2>
            <p className="text-[13px] text-[#667781] leading-[19px] mb-4">
              Tap directly inside the phone screen to navigate tabs, chats, statuses, search, and Contact Info — or jump straight to a state below.
            </p>

            {/* Quick State Triggers */}
            <div className="flex flex-wrap gap-1.5 mb-5 pb-4 border-b border-[#E5E5EA]">
              {[
                { label: 'Chats', id: '06' },
                { label: 'Unread', id: '09' },
                { label: 'Swipe', id: '10' },
                { label: 'Multi-select', id: '11' },
                { label: 'Archived', id: '12' },
                { label: 'Search', id: '13' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setProtoFrameId(s.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-colors ${
                    protoFrameId === s.id
                      ? 'bg-[#D8FDD2] text-[#0F6A3B]'
                      : 'bg-[#F2F2F7] text-[#54656F] hover:text-[#111B21]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* All Navigable Screens List */}
            <div className="space-y-1 max-h-[540px] overflow-y-auto pr-1">
              {navigableFrames.map((f) => {
                const active = protoFrameId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setProtoFrameId(f.id)}
                    className={`w-full px-3 py-2 rounded-lg text-left flex items-center gap-2.5 text-[13px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#E8FAED] text-[#0F6A3B] font-semibold'
                        : 'text-[#111B21] hover:bg-[#F5F6F8]'
                    }`}
                  >
                    <span className="text-[11.5px] text-[#667781] tabular-nums w-5 shrink-0">
                      {f.id}
                    </span>
                    <span className="truncate">{f.title}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        </main>
      )}
    </div>
  );
}
