import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO, HERO_IMAGE, HERO_METRICS } from '../data/yangwooData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigatePortfolio: () => void;
  onNavigateContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigatePortfolio,
  onNavigateContact,
}) => {
  return (
    <section
      id="top"
      className="no-print relative bg-[#0B1F3A] text-white overflow-hidden pt-16"
    >
      {/* Background Architectural Image with Measured Contrast Scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="양우종합건설이 지향하는 현대적 도시 건축 스카이라인 전경"
          fallbackTitle="YANGWOO ENG & CONSTRUCTION"
          priority
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#061326]/92 via-[#0B1F3A]/82 to-[#0B1F3A]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061326] via-transparent to-[#061326]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="max-w-3xl">
          {/* Quiet Typographic Brand Kicker (No Pill Box) */}
          <p className="text-[13px] sm:text-[14px] font-medium tracking-[0.04em] text-[#DFB94D] mb-5">
            {COMPANY_INFO.sloganEn} <span className="mx-2 text-white/35" aria-hidden="true">·</span> {COMPANY_INFO.subSloganKo}
          </p>

          {/* Dominant Display Headline */}
          <h1 className="text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.2] tracking-[-0.025em] text-white mb-6">
            도시와 사람, 삶을 잇는
            <br className="hidden sm:inline" /> 건설 그 이상의 가치
          </h1>

          {/* Clear Enterprise Proposition */}
          <p className="text-[15px] sm:text-[17px] leading-[1.7] text-slate-200 max-w-2xl mb-9 font-normal tracking-[0.005em]">
            양우종합건설(주)은 <strong className="font-semibold text-white">정직한 시공, 기술혁신, 고객 신뢰</strong>를
            바탕으로 건축·토목·플랜트·주택·재개발&amp;재건축·해외사업 전 영역에서 발주처와
            지역사회가 믿고 맡길 수 있는 종합건설 역량을 실현합니다.
          </p>

          {/* Focused CTA Actions: 1 Primary + 1 Secondary */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-semibold bg-[#C59B27] text-[#061326] rounded-md hover:bg-[#DFB94D] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>시공·견적 상담 문의</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onNavigatePortfolio}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[15px] font-medium text-white border border-white/35 bg-white/8 hover:bg-white/15 rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
            >
              <span>주요 실적 살펴보기</span>
              <ChevronDown className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Key Metrics Summary Strip Anchored Below Hero */}
      <div className="relative z-10 border-t border-white/15 bg-[#061326]/80 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="font-mono tabular-nums text-[22px] sm:text-[24px] font-semibold text-[#DFB94D] tracking-tight">
                  {metric.value}
                </div>
                <div className="text-[14px] font-semibold text-white mt-1">
                  {metric.label}
                </div>
                <div className="text-[12.5px] text-slate-300 mt-1 leading-snug">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
