'use client';

import React from 'react';
import { Sparkles, Calendar, Play, Trophy, HelpCircle, Layers, Volume2, VolumeX } from 'lucide-react';

interface HomeScreenProps {
  onStartDaily: () => void;
  onOpenCategories: () => void;
  onStartFreePlay: () => void;
  highScore: number;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStartDaily,
  onOpenCategories,
  onStartFreePlay,
  highScore,
  isMuted = false,
  onToggleMute,
}) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between p-6 sm:p-10 select-none relative overflow-hidden">
      {/* 배경 장식 원형 그라데이션 */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-b from-indigo-500/15 via-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      {/* 1. 상단 미니 바 */}
      <header className="w-full max-w-xl mx-auto flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-indigo-500 to-amber-500 flex items-center justify-center font-black text-white text-sm shadow-md">
            T
          </div>
          <span className="text-xs font-black tracking-widest text-slate-400">TRIVIO</span>
        </div>

        <div className="flex items-center gap-2.5">
          {highScore > 0 && (
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700/80 text-xs">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] text-slate-400">최고 기록</span>
              <strong className="text-amber-300 font-black">{highScore}점</strong>
            </div>
          )}

          {onToggleMute && (
            <button
              type="button"
              onClick={onToggleMute}
              className="p-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700/80 transition-colors cursor-pointer"
              title={isMuted ? '소리 켜기' : '소리 끄기'}
              aria-label={isMuted ? '소리 켜기' : '소리 끄기'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
            </button>
          )}
        </div>
      </header>

      {/* 2. 중앙 히어로 섹션 (레퍼런스 이미지 디자인 완벽 재현) */}
      <div className="my-auto py-10 flex flex-col items-center text-center max-w-md mx-auto w-full relative z-10">
        {/* 서비스 로고 & 타이틀 */}
        <div className="mb-2">
          <span className="text-[11px] font-black uppercase tracking-[0.25em] text-amber-400/90 block mb-1">
            Timeline Trivia Game
          </span>
          <h1 className="text-5xl sm:text-6xl font-serif font-black tracking-tight text-white">
            Trivio
          </h1>
          <p className="text-lg font-bold text-slate-300 mt-1">
            트리비오
          </p>
        </div>

        {/* 슬로건 */}
        <p className="text-sm sm:text-base font-medium text-slate-300 mt-3 leading-relaxed max-w-xs sm:max-w-sm">
          세상의 모든 지식과 순간을<br className="sm:hidden" /> 시간순으로 맞혀보세요.
        </p>
        <p className="text-xs text-slate-400 mt-1 font-normal tracking-tight">
          Put the world&apos;s knowledge in chronological order.
        </p>

        {/* 3. 모드 선택 버튼 2종 (DAILY & SELECT) */}
        <div className="w-full max-w-xs mt-10 space-y-3">
          {/* DAILY BUTTON */}
          <button
            type="button"
            onClick={onStartDaily}
            className="w-full py-4 px-6 rounded-2xl bg-slate-100 hover:bg-white active:scale-98 text-slate-950 font-black text-sm tracking-widest uppercase transition-all shadow-xl hover:shadow-2xl cursor-pointer flex items-center justify-center gap-2 group"
          >
            <Calendar className="w-4 h-4 text-slate-950" />
            <span>DAILY</span>
          </button>

          {/* SELECT BUTTON */}
          <button
            type="button"
            onClick={onOpenCategories}
            className="w-full py-4 px-6 rounded-2xl border-2 border-slate-700 hover:border-slate-500 bg-slate-900/60 hover:bg-slate-800 active:scale-98 text-white font-black text-sm tracking-widest uppercase transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Layers className="w-4 h-4 text-amber-400" />
            <span>SELECT</span>
          </button>
        </div>

        {/* 카테고리 퀵 스타트 힌트 */}
        <div className="mt-4">
          <button
            type="button"
            onClick={onStartFreePlay}
            className="text-xs font-semibold text-slate-400 hover:text-amber-300 transition-colors cursor-pointer underline underline-offset-4"
          >
            모든 분야 믹스로 바로 시작하기 →
          </button>
        </div>
      </div>

      {/* 4. 하단 게임 가이드 & 특징 */}
      <footer className="w-full max-w-xl mx-auto pt-6 border-t border-slate-800/80 text-center relative z-10">
        <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-400">
          <div className="flex flex-col items-center">
            <span className="text-base mb-1">❤️</span>
            <span className="font-bold text-slate-300 text-[11px]">목숨 3개</span>
            <span className="text-[10px] text-slate-400">오답 시 위치 자동 정렬</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-base mb-1">🔄</span>
            <span className="font-bold text-slate-300 text-[11px]">3D 카드 뒤집기</span>
            <span className="text-[10px] text-slate-400">역사적 배경 힌트 확인</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-base mb-1">📚</span>
            <span className="font-bold text-slate-300 text-[11px]">210종 사건 덱</span>
            <span className="text-[10px] text-slate-400">한국사·세계사·대중문화</span>
          </div>
        </div>

        {/* 검색 로봇(SEO 크롤러)을 위한 시맨틱 콘텐츠 */}
        <article className="sr-only">
          <h2>트리비오(Trivio) - 한국어 타임라인 역사 상식 퀴즈 게임</h2>
          <p>
            위키트리비아(WikiTrivia)의 감성을 한국 사용자에 맞게 재해석한 타임라인 상식 퀴즈 게임입니다.
            단군왕검 고조선 건국부터 현대 K-POP, 인공지능 역사까지 210종의 방대한 사건 카드를 올바른 시간순으로 배치해보세요.
          </p>
          <ul>
            <li>한반도 5천년 실록: 한국사 주요 사건 순서 맞추기</li>
            <li>세계사 &amp; 격동의 전장: 인류 문명사와 세계 대전</li>
            <li>팝 컬처 &amp; 엔터: 전설적인 영화와 빌보드 명곡</li>
            <li>게이머즈 오디세이: 패미컴 마리오부터 최신 닌텐도 스위치까지 비디오 게임 역사</li>
            <li>실리콘밸리 &amp; 테크: 백열전구 발명부터 스마트폰과 ChatGPT까지 기술사</li>
            <li>불멸의 챔피언스: 올림픽과 월드컵의 명장면 스포츠 역사</li>
          </ul>
        </article>

        {/* 패밀리 서비스 상호 연결 */}
        <div className="mt-4 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-400">
          <a
            href="https://room-tetris.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 transition-colors"
          >
            룸테트리스 (가구배치)
          </a>
          <span className="text-slate-700">·</span>
          <a
            href="https://fix-note-alpha.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-teal-400 transition-colors"
          >
            고정비노트 (구독절약)
          </a>
          <span className="text-slate-700">·</span>
          <a
            href="https://eat-together-tau.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            잇투게더 (영양제체크)
          </a>
          <span className="text-slate-700">·</span>
          <a
            href="https://greenmate-plant-care.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300 transition-colors"
          >
            금잔디은잔디 (반려식물)
          </a>
        </div>

        {/* 법적 사업자 고시 */}
        <div className="mt-2 text-[10px] text-slate-500 space-y-0.5">
          <p>
            <strong className="text-slate-400 font-semibold">서비스 운영사: 트리니티 (Trinity)</strong> | 대표자: 김성우 | 사업자등록번호: 412-11-52425
          </p>
          <p>
            사업장: 서울특별시 광진구 용마산로32길 23, 301호 | 통신판매업 / 전자상거래 | 문의: lanvall2@gmail.com
          </p>
          <p className="text-slate-600">© {new Date().getFullYear()} 트리니티 (Trivio). All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
