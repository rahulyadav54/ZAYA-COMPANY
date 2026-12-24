'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Calculator,
  Calendar,
  Code2,
  FileSearch,
  GraduationCap,
  HelpCircle,
  Home,
  Image as ImageIcon,
  LayoutGrid,
  Menu,
  MessageSquare,
  Mic,
  PenTool,
  Play,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';

interface AiZayaMobileMockupProps {
  compact?: boolean;
  className?: string;
}

const aiTools = [
  { name: 'AI Chat', icon: MessageSquare, bg: 'bg-orange-50 text-orange-500' },
  { name: 'Image Gen', icon: ImageIcon, bg: 'bg-purple-50 text-purple-600' },
  { name: 'Code Gen', icon: Code2, bg: 'bg-emerald-50 text-emerald-600' },
  { name: 'Text Writer', icon: PenTool, bg: 'bg-blue-50 text-blue-600' },
  { name: 'Quiz Gen', icon: HelpCircle, bg: 'bg-amber-50 text-amber-600' },
  { name: 'Doc Analyzer', icon: FileSearch, bg: 'bg-indigo-50 text-indigo-600' },
  { name: 'Handwriting', icon: Sparkles, bg: 'bg-rose-50 text-rose-600' },
  { name: 'Calculator', icon: Calculator, bg: 'bg-cyan-50 text-cyan-600' },
];

export default function AiZayaMobileMockup({
  compact = false,
  className = '',
}: AiZayaMobileMockupProps) {
  const [screen, setScreen] = useState<'home' | 'voice'>('home');

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Interactive Screen Switcher */}
      <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-slate-900/90 p-1 border border-white/15 shadow-md">
        <button
          type="button"
          onClick={() => setScreen('home')}
          className={`px-3 py-1 rounded-full text-[11px] font-semibold font-heading transition-all ${
            screen === 'home'
              ? 'bg-orange-500 text-white shadow'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Home Screen
        </button>
        <button
          type="button"
          onClick={() => setScreen('voice')}
          className={`px-3 py-1 rounded-full text-[11px] font-semibold font-heading transition-all ${
            screen === 'voice'
              ? 'bg-orange-500 text-white shadow'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Voice Assistant
        </button>
      </div>

      {/* Realistic Mobile Phone Frame */}
      <div
        className={`relative mx-auto w-full ${
          compact ? 'max-w-[260px]' : 'max-w-[300px]'
        } rounded-[2.2rem] bg-slate-950 p-2.5 shadow-2xl border-[3px] border-slate-800`}
      >
        {/* Top Speaker Notch */}
        <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-slate-800" />

        {/* Screen Container */}
        <div
          className={`relative overflow-hidden rounded-[1.7rem] bg-[#faf8f5] text-slate-900 flex flex-col justify-between ${
            compact ? 'h-[360px]' : 'h-[470px]'
          }`}
        >
          {/* App Top Bar */}
          <div className="flex items-center justify-between px-3.5 pt-3 pb-2 bg-white/80 backdrop-blur border-b border-slate-100">
            <button
              type="button"
              onClick={() => setScreen('home')}
              aria-label="App menu or back"
              className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-xs"
            >
              {screen === 'voice' ? <ArrowLeft className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>

            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-md bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-[10px]">
                A
              </div>
              <div className="leading-none">
                <div className="font-heading font-bold text-[11px] text-slate-900">AI ZAYA</div>
                <div className="text-[8px] text-slate-500">Learn · Build · Innovate</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                <Search className="w-3 h-3" />
              </span>
              <span className="relative w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                <Bell className="w-3 h-3" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-orange-500" />
              </span>
            </div>
          </div>

          {/* Screen Body */}
          {screen === 'home' ? (
            <div className="flex-1 overflow-y-auto px-3.5 py-2.5 space-y-2.5 custom-scrollbar">
              {/* Greeting */}
              <div>
                <div className="font-heading font-bold text-sm text-slate-900 leading-tight">
                  Good Morning, <span className="text-orange-500">Explorer! 👋</span>
                </div>
                <p className="text-[9px] text-slate-500 mt-0.5">
                  Ready to learn, build and explore with AI ZAYA?
                </p>
              </div>

              {/* Dark Hero Banner */}
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-3 text-white shadow-md relative overflow-hidden">
                <div className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[8px] font-medium text-slate-200 mb-1.5">
                  <Rocket className="w-2.5 h-2.5 text-orange-400" />
                  AI Learning Platform
                </div>
                <div className="font-heading font-bold text-xs leading-snug">
                  Learn, Build &amp; Innovate <span className="text-orange-400">with AI</span>
                </div>
                <p className="text-[8.5px] text-slate-300 mt-1 leading-relaxed max-w-[85%]">
                  Access powerful AI tools, curated courses and student resources in one place.
                </p>
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-1 text-[9px] font-bold text-white">
                  Explore Now →
                </div>
              </div>

              {/* 4 Quick Actions */}
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: 'Courses', icon: GraduationCap },
                  { label: 'AI Tools', icon: LayoutGrid },
                  { label: 'Events', icon: Calendar },
                  { label: 'Resources', icon: Rocket },
                ].map((q) => (
                  <div
                    key={q.label}
                    className="rounded-xl bg-white border border-slate-100 py-2 px-1 flex flex-col items-center gap-1 shadow-2xs"
                  >
                    <q.icon className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-[8px] font-semibold text-slate-700">{q.label}</span>
                  </div>
                ))}
              </div>

              {/* AI Tools 4x2 Grid */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-heading font-bold text-[10px] text-slate-900 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-orange-500" /> AI Tools
                  </span>
                  <span className="text-[8.5px] font-semibold text-orange-500">See All →</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {aiTools.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl bg-white border border-slate-100 py-2 px-1 flex flex-col items-center gap-1 shadow-2xs"
                    >
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${tool.bg}`}>
                        <tool.icon className="w-3 h-3" />
                      </div>
                      <span className="text-[7.5px] font-medium text-slate-700 text-center leading-tight">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Continue Learning */}
              {!compact && (
                <div className="rounded-xl bg-white border border-slate-100 p-2 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-emerald-400">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-slate-900 leading-tight">
                        Python Programming
                      </div>
                      <div className="text-[7.5px] text-slate-500">Enrolled · 1 Lesson</div>
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-current" />
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Voice Assistant Screen */
            <div className="flex-1 flex flex-col items-center justify-between px-4 py-4 text-center">
              <div>
                <div className="font-heading font-extrabold text-xs tracking-wider text-slate-900 uppercase">
                  Voice Assistant
                </div>
                <p className="text-[9px] text-slate-500 mt-0.5">
                  Real-Time AI Voice · Speak naturally anytime
                </p>
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[8.5px] font-medium text-slate-700 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  Ready · Tap mic to speak
                </div>
                <div className="mt-2.5 rounded-xl bg-orange-50 border border-orange-200 px-2.5 py-1.5 text-[8px] text-orange-800 leading-snug">
                  In-App Tools Control Active · Say &apos;Open AI Chat&apos;, &apos;Calculator&apos;, &apos;Events Hub&apos;...
                </div>
              </div>

              {/* Center Glowing Orange Mic */}
              <div className="relative flex items-center justify-center my-3">
                <div className="absolute w-24 h-24 rounded-full border border-orange-300/60 animate-ping" />
                <div className="absolute w-20 h-20 rounded-full border border-orange-400/50" />
                <button
                  type="button"
                  onClick={() => setScreen('home')}
                  aria-label="Voice assistant microphone"
                  className="relative w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-500/40"
                >
                  <Mic className="w-6 h-6" />
                </button>
              </div>

              {/* Voice Controls Row */}
              <div className="grid grid-cols-4 gap-2 w-full pt-1">
                {[
                  { label: 'Clear', icon: Trash2, active: false },
                  { label: 'Tutor OFF', icon: GraduationCap, active: false },
                  { label: 'Tools ON', icon: Wrench, active: true },
                  { label: 'Auto OFF', icon: RefreshCw, active: false },
                ].map((ctrl) => (
                  <div key={ctrl.label} className="flex flex-col items-center gap-1">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center border ${
                        ctrl.active
                          ? 'bg-orange-100 border-orange-400 text-orange-600'
                          : 'bg-white border-slate-200 text-slate-500'
                      }`}
                    >
                      <ctrl.icon className="w-3 h-3" />
                    </div>
                    <span
                      className={`text-[7.5px] font-medium ${
                        ctrl.active ? 'text-orange-600 font-bold' : 'text-slate-500'
                      }`}
                    >
                      {ctrl.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Navigation Bar */}
          {screen === 'home' && (
            <div className="relative bg-white border-t border-slate-100 px-3 py-1.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="flex flex-col items-center text-orange-500"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="text-[7.5px] font-bold">Home</span>
              </button>
              <div className="flex flex-col items-center text-slate-400">
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="text-[7.5px]">Tools</span>
              </div>
              <button
                type="button"
                onClick={() => setScreen('voice')}
                aria-label="Open Voice Assistant"
                className="-mt-5 w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center shadow-md shadow-orange-500/40 border-2 border-white"
              >
                <Mic className="w-4 h-4" />
              </button>
              <div className="flex flex-col items-center text-slate-400">
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="text-[7.5px]">Chat</span>
              </div>
              <div className="flex flex-col items-center text-slate-400">
                <User className="w-3.5 h-3.5" />
                <span className="text-[7.5px]">Profile</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
