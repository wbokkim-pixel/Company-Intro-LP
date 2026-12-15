import React, { useState } from 'react';
import {
  ArrowRight,
  Building,
  Building2,
  CheckCircle2,
  Factory,
  Globe2,
  Home,
  Route,
  X,
} from 'lucide-react';
import { BUSINESS_AREAS, BusinessArea } from '../data/yangwooData';

interface BusinessSectionProps {
  onSelectInquiryType: (inquiryType: string) => void;
}

const BUSINESS_ICONS: Record<string, React.ReactNode> = {
  architecture: <Building2 className="w-6 h-6" strokeWidth={1.6} />,
  civil: <Route className="w-6 h-6" strokeWidth={1.6} />,
  plant: <Factory className="w-6 h-6" strokeWidth={1.6} />,
  housing: <Home className="w-6 h-6" strokeWidth={1.6} />,
  redevelopment: <Building className="w-6 h-6" strokeWidth={1.6} />,
  overseas: <Globe2 className="w-6 h-6" strokeWidth={1.6} />,
};

export const BusinessSection: React.FC<BusinessSectionProps> = ({ onSelectInquiryType }) => {
  const [selectedArea, setSelectedArea] = useState<BusinessArea | null>(null);

  return (
    <section id="business" className="no-print bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#926F12] mb-3">
              6대 사업분야 · Business Areas
            </p>
            <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-[#0B1F3A] leading-[1.28] tracking-[-0.02em]">
              공간과 인프라의 전 영역을 아우르는
              <br className="hidden sm:inline" /> 종합건설 전문 역량
            </h2>
          </div>
          <p className="text-[14.5px] text-slate-600 max-w-md leading-[1.7]">
            각 사업분야 카드를 클릭하시면 세부 시공 범위, 핵심 엔지니어링 강점 및 주요 적용 시설을 바로 확인하실 수 있습니다.
          </p>
        </div>

        {/* 6 Business Areas Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BUSINESS_AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              onClick={() => setSelectedArea(area)}
              className="group text-left bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between hover:border-[#0B1F3A] hover:shadow-[0_8px_24px_rgba(11,31,58,0.06)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-md bg-[#0B1F3A]/6 text-[#0B1F3A] group-hover:bg-[#0B1F3A] group-hover:text-[#DFB94D] flex items-center justify-center transition-colors duration-200">
                    {BUSINESS_ICONS[area.id]}
                  </div>
                  <span className="font-mono text-[13px] font-semibold text-slate-400 group-hover:text-[#926F12] transition-colors">
                    {area.index}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-2.5">
                  <h3 className="text-[19px] font-bold text-[#0B1F3A]">{area.name}</h3>
                  <span className="text-[12.5px] text-slate-400 font-medium">
                    {area.englishName}
                  </span>
                </div>

                <p className="text-[14.5px] text-slate-600 leading-[1.68] mb-5">
                  {area.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[13px]">
                <span className="text-slate-500 truncate pr-3">{area.applications}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] group-hover:text-[#0B1F3A] whitespace-nowrap shrink-0">
                  <span>세부 범위</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Business Area Detail Modal */}
      {selectedArea && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="business-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061326]/70 backdrop-blur-xs"
          onClick={() => setSelectedArea(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#0B1F3A] text-white px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-[12.5px] font-mono text-[#DFB94D] mb-1.5">
                  Business Area {selectedArea.index} · {selectedArea.englishName}
                </p>
                <h3 id="business-modal-title" className="text-[22px] sm:text-[24px] font-bold">
                  {selectedArea.name} 사업분야
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArea(null)}
                aria-label="사업분야 상세 닫기"
                className="w-10 h-10 rounded-md inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-7">
              <p className="text-[15.5px] text-slate-700 leading-[1.75]">
                {selectedArea.summary}
              </p>

              <div>
                <h4 className="text-[14px] font-bold text-[#0B1F3A] pb-2 mb-3.5 border-b border-slate-200">
                  세부 시공 범위
                </h4>
                <ul className="space-y-2.5">
                  {selectedArea.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[14px] font-bold text-[#0B1F3A] pb-2 mb-3.5 border-b border-slate-200">
                  양우종합건설 시공 강점
                </h4>
                <ul className="space-y-2.5">
                  {selectedArea.strengths.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-4">
                <div className="text-[12px] font-semibold text-slate-500 mb-1">주요 적용 분야</div>
                <div className="text-[14px] font-medium text-[#0B1F3A]">
                  {selectedArea.applications}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedArea(null)}
                  className="px-5 py-2.5 text-[14px] font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  닫기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const inquiryType = selectedArea.inquiryCategory;
                    setSelectedArea(null);
                    onSelectInquiryType(inquiryType);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] transition-colors cursor-pointer"
                >
                  <span>{selectedArea.name} 분야 시공·견적 문의</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
