'use client';

import React, { useEffect } from 'react';

interface AdBannerProps {
  slotId?: string;
  format?: 'banner' | 'rectangle';
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slotId = '1234567890',
  format = 'banner',
  className = '',
}) => {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <aside
      aria-label="스폰서 광고"
      className={`relative mx-auto overflow-hidden rounded-xl border border-slate-700/60 bg-slate-800/40 backdrop-blur-xs flex flex-col items-center justify-center p-2 text-center text-slate-400 select-none ${
        format === 'rectangle' ? 'w-full max-w-[300px] h-[250px]' : 'w-full max-w-2xl min-h-[56px] sm:min-h-[64px]'
      } ${className}`}
    >
      <span className="absolute top-1 right-2 text-[9px] font-bold tracking-wider text-slate-500 uppercase">
        AD / 스폰서
      </span>

      {/* 구글 애드센스 반응형 유닛 */}
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-6673811107062081"
        data-ad-slot={slotId}
        data-ad-format={format === 'rectangle' ? 'rectangle' : 'horizontal'}
        data-full-width-responsive="true"
      />
    </aside>
  );
};
