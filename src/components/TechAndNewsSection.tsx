import React, { useMemo, useState } from 'react';
import { Award, Check, ChevronRight, ShieldCheck, Wrench, X } from 'lucide-react';
import {
  NOTICES,
  NoticeCategory,
  NoticeItem,
  QUALITY_PILLARS,
} from '../data/yangwooData';

const NOTICE_TABS: NoticeCategory[] = ['전체', '공지·협력사', '수주 소식', '경영·결산공고'];

const PILLAR_ICONS = [
  <ShieldCheck key="q" className="w-6 h-6" strokeWidth={1.6} />,
  <Wrench key="s" className="w-6 h-6" strokeWidth={1.6} />,
  <Award key="a" className="w-6 h-6" strokeWidth={1.6} />,
];

export const TechAndNewsSection: React.FC = () => {
  const [noticeTab, setNoticeTab] = useState<NoticeCategory>('전체');
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);

  const filteredNotices = useMemo(() => {
    if (noticeTab === '전체') return NOTICES;
    return NOTICES.filter((item) => item.category === noticeTab);
  }, [noticeTab]);

  return (
    <>
      {/* Section 6-A: Technology, Quality Management & Certifications */}
      <section id="technology" className="no-print bg-[#0B1F3A] text-white py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#DFB94D] mb-3">
                기술·품질경영 · Quality &amp; Technology
              </p>
              <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-[1.28] tracking-[-0.02em]">
                국제 표준 품질·안전 시스템으로
                <br className="hidden sm:inline" /> 완성하는 무결점 시공 경쟁력
              </h2>
            </div>
            <p className="text-[14.5px] text-slate-300 max-w-md leading-[1.7] tracking-[0.005em]">
              ISO 품질·환경·안전보건 통합경영체계를 현장 공정 전반에 내재화하여,
              발주처가 안심할 수 있는 기술 신뢰와 안전 성과를 만들어 갑니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {QUALITY_PILLARS.map((pillar, index) => (
              <article
                key={pillar.index}
                className="bg-[#132F57]/60 border border-white/12 rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-md bg-white/8 text-[#DFB94D] flex items-center justify-center">
                      {PILLAR_ICONS[index]}
                    </div>
                    <span className="font-mono text-[12px] text-slate-300">
                      {pillar.standard}
                    </span>
                  </div>

                  <p className="text-[12.5px] font-semibold text-[#DFB94D] mb-1.5">
                    {pillar.category}
                  </p>
                  <h3 className="text-[19px] font-bold text-white leading-snug mb-3.5">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] text-slate-300 leading-[1.72] mb-6">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-5 border-t border-white/12">
                  {pillar.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-[13.5px] text-slate-200 leading-snug">
                      <Check className="w-4 h-4 text-[#DFB94D] shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Certifications & Standards Strip */}
          <div className="mt-10 pt-8 border-t border-white/12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { code: 'ISO 9001', label: '품질경영시스템 인증' },
              { code: 'ISO 14001', label: '환경경영시스템 인증' },
              { code: 'ISO 45001', label: '안전보건경영시스템 인증' },
              { code: '종합건설업', label: '토목·건축·주택·플랜트 수행' },
            ].map((cert) => (
              <div key={cert.code}>
                <div className="font-mono text-[16px] font-semibold text-[#DFB94D] tabular-nums">
                  {cert.code}
                </div>
                <div className="text-[13.5px] text-slate-300 mt-1">{cert.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6-B: Notices & Yangwoo News Board */}
      <section id="news" className="no-print bg-[#F8FAFC] py-20 lg:py-28 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#926F12] mb-3">
                공지·뉴스 · Notice &amp; Yangwoo News
              </p>
              <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-[#0B1F3A] leading-[1.28] tracking-[-0.02em]">
                공지사항 및 주요 수주 소식
              </h2>
            </div>

            {/* Interactive Notice Category Filter */}
            <div
              role="tablist"
              aria-label="공지 및 뉴스 분류"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
            >
              {NOTICE_TABS.map((tab) => {
                const isSelected = noticeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setNoticeTab(tab)}
                    className={`px-3.5 py-2 text-[13.5px] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] ${
                      isSelected
                        ? 'bg-white text-[#0B1F3A] font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-[#0B1F3A] font-medium'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Enterprise Notice List */}
          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
            {filteredNotices.map((notice) => (
              <button
                key={notice.id}
                type="button"
                onClick={() => setSelectedNotice(notice)}
                className="w-full text-left px-5 sm:px-7 py-5 hover:bg-slate-50/90 transition-colors duration-150 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C59B27]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-slate-500 mb-1.5">
                    <span className="font-semibold text-[#1E3A8A]">{notice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{notice.department}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{notice.date}</span>
                  </div>
                  <h3 className="text-[16px] sm:text-[17px] font-semibold text-[#0B1F3A] leading-snug mb-1">
                    {notice.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 line-clamp-1">
                    {notice.summary}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0 self-start md:self-center">
                  <span>내용 보기</span>
                  <ChevronRight className="w-4 h-4 text-[#C59B27]" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Notice Detail Modal */}
        {selectedNotice && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061326]/70 backdrop-blur-xs"
            onClick={() => setSelectedNotice(null)}
          >
            <div
              className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 sm:px-8 py-6 border-b border-slate-200 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-slate-500 mb-2">
                    <span className="font-semibold text-[#1E3A8A]">{selectedNotice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedNotice.department}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{selectedNotice.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-400">{selectedNotice.referenceCode}</span>
                  </div>
                  <h3 id="notice-modal-title" className="text-[19px] sm:text-[21px] font-bold text-[#0B1F3A] leading-snug">
                    {selectedNotice.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  aria-label="공지사항 닫기"
                  className="w-10 h-10 rounded-md inline-flex items-center justify-center text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 sm:px-8 py-6 space-y-4">
                {selectedNotice.content.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[14.5px] sm:text-[15px] text-slate-700 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="px-6 sm:px-8 py-4 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-[12.5px] text-slate-500">
                  관련 문의: 양우종합건설(주) 대표전화 02-2021-0400
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="px-5 py-2 text-[13.5px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] transition-colors cursor-pointer whitespace-nowrap"
                >
                  확인
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
