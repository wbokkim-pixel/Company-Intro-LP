import React from 'react';
import { Check } from 'lucide-react';
import {
  COMPANY_INFO,
  COMPANY_OVERVIEW_TABLE,
  CORE_VALUES,
} from '../data/yangwooData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="no-print bg-white py-20 lg:py-28 border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#926F12] mb-3">
            회사소개 · Company Overview
          </p>
          <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-[#0B1F3A] leading-[1.28] tracking-[-0.02em]">
            {COMPANY_INFO.sloganKo}
          </h2>
          <p className="text-[15.5px] text-slate-600 leading-[1.75] mt-4">
            양우종합건설(주)은 건축물을 세우는 일을 넘어 사람이 살아가는 도시의 품격과
            내일의 안전을 설계합니다. 철저한 현장 중심 경영과 투명한 사업 수행으로 발주처와
            협력사, 고객 모두가 신뢰하는 종합건설 파트너로 성장해 왔습니다.
          </p>
        </div>

        {/* CEO Message & Corporate Summary Table (Balanced 2-Column Editorial Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
          {/* CEO Message */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-lg p-7 sm:p-9">
            <div>
              <p className="text-[12.5px] font-semibold text-[#1E3A8A] mb-3">
                CEO 메시지 · 경영철학
              </p>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0B1F3A] leading-[1.4] mb-5">
                &ldquo;기본에 충실한 정직한 시공으로
                <br />
                고객과 함께 성장하는 백년 건설사를 지향합니다.&rdquo;
              </h3>
              <div className="space-y-4 text-[14.5px] sm:text-[15px] text-slate-700 leading-[1.8]">
                <p>
                  안녕하십니까. 양우종합건설(주)을 성원해 주시는 발주처 관계자, 협력업체
                  임직원 그리고 고객 여러분께 진심으로 감사드립니다.
                </p>
                <p>
                  건설 산업은 사회의 기반을 이루고 수많은 사람의 삶이 담기는 공간을 창조하는
                  막중한 책임이 따르는 분야입니다. 양우종합건설은 단기적인 외형 확대보다
                  <strong className="font-semibold text-[#0B1F3A]"> 무결점 품질, 현장 안전 최우선, 약속된 공기 준수</strong>라는
                  본질적 가치를 지켜왔습니다.
                </p>
                <p>
                  앞으로도 건축·토목·플랜트·주택·재개발&amp;재건축·해외사업의 6대 핵심 분야에서
                  축적된 기술력과 유연한 현장 대응력을 바탕으로 &lsquo;건설 그 이상의 가치&rsquo;를
                  증명하는 든든한 동반자가 되겠습니다.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-4">
              <div>
                <div className="text-[12px] text-slate-500">YANGWOO ENG &amp; CONSTRUCTION Co., Ltd</div>
                <div className="text-[15px] font-bold text-[#0B1F3A] mt-0.5">
                  양우종합건설(주) 임직원 일동
                </div>
              </div>
              <div className="text-right font-mono text-[12px] text-[#926F12] font-medium">
                Value Beyond Construction
              </div>
            </div>
          </div>

          {/* Corporate Overview Summary Table */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-lg p-7 sm:p-9">
            <div>
              <p className="text-[12.5px] font-semibold text-[#1E3A8A] mb-3">
                기업 개요 · Corporate Profile
              </p>
              <h3 className="text-[20px] font-bold text-[#0B1F3A] mb-5">
                양우종합건설 핵심 현황
              </h3>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {COMPANY_OVERVIEW_TABLE.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-[13px] font-semibold text-[#0B1F3A]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-[14px] text-slate-700 leading-relaxed tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[12.5px] text-slate-500 mt-5">
              상세 지명원 및 회사소개서 문서는 상단 &lsquo;회사소개서 PDF&rsquo; 버튼을 통해 인쇄 또는 PDF로 즉시 저장하실 수 있습니다.
            </p>
          </div>
        </div>

        {/* 3 Core Values: Clean Editorial Hairline Grid */}
        <div className="pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <p className="text-[13px] font-semibold text-[#926F12] mb-1.5">
                핵심 가치 · Core Values
              </p>
              <h3 className="text-[22px] sm:text-[24px] font-bold text-[#0B1F3A]">
                양우종합건설을 움직이는 세 가지 약속
              </h3>
            </div>
            <p className="text-[13.5px] text-slate-500">
              {COMPANY_INFO.corePhilosophy}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => (
              <article
                key={val.index}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between hover:border-[#0B1F3A]/35 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                    <h4 className="text-[19px] font-bold text-[#0B1F3A]">
                      <span className="font-mono text-[#C59B27] mr-2 text-[15px]">{val.index}.</span>
                      {val.title}
                    </h4>
                    <span className="text-[12px] text-slate-400 font-medium shrink-0">
                      {val.subtitle}
                    </span>
                  </div>
                  <p className="text-[14.5px] text-slate-600 leading-[1.7] mb-5">
                    {val.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-100">
                  {val.practices.map((practice) => (
                    <li key={practice} className="flex items-start gap-2 text-[13.5px] text-slate-700 leading-snug">
                      <Check className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
