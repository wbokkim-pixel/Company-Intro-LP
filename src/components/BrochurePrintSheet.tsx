import React from 'react';
import { Printer, X } from 'lucide-react';
import {
  BUSINESS_AREAS,
  COMPANY_INFO,
  COMPANY_OVERVIEW_TABLE,
  CORE_VALUES,
  PROJECTS,
  QUALITY_PILLARS,
} from '../data/yangwooData';
import { YangwooLogo } from './YangwooLogo';

interface BrochurePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BrochureSheetContent: React.FC = () => (
  <div className="text-slate-900 bg-white">
    {/* Cover Header */}
    <div className="border-b-2 border-[#0B1F3A] pb-5 mb-6 flex items-end justify-between gap-4">
      <div>
        <YangwooLogo variant="dark" />
        <h1 className="text-[22px] font-bold text-[#0B1F3A] mt-3">
          기업소개서 · 지명원 요약본
        </h1>
        <p className="text-[12.5px] text-slate-600 mt-1">
          {COMPANY_INFO.sloganKo} ({COMPANY_INFO.sloganEn})
        </p>
      </div>
      <div className="text-right text-[11.5px] text-slate-600 leading-relaxed tabular-nums">
        <div className="font-semibold text-[#0B1F3A]">OFFICIAL COMPANY PROFILE</div>
        <div>TEL. {COMPANY_INFO.phone}</div>
        <div>{COMPANY_INFO.website}</div>
      </div>
    </div>

    {/* 1. Corporate Overview */}
    <section className="mb-6 print-break-inside-avoid">
      <h2 className="text-[14px] font-bold text-[#0B1F3A] pb-1.5 mb-3 border-b border-slate-300">
        01. 기업 개요 및 경영이념
      </h2>
      <table className="w-full text-[12px] border-collapse border border-slate-300">
        <tbody>
          {COMPANY_OVERVIEW_TABLE.map((row) => (
            <tr key={row.label} className="border-b border-slate-200">
              <th className="w-32 text-left px-3 py-2 bg-slate-50 font-semibold text-[#0B1F3A] border-r border-slate-200">
                {row.label}
              </th>
              <td className="px-3 py-2 text-slate-800">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="grid grid-cols-3 gap-3 mt-3">
        {CORE_VALUES.map((val) => (
          <div key={val.index} className="border border-slate-200 rounded p-3 bg-slate-50/50">
            <div className="text-[12px] font-bold text-[#0B1F3A] mb-1">
              {val.index}. {val.title}
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">{val.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 2. Six Business Areas */}
    <section className="mb-6 print-break-inside-avoid">
      <h2 className="text-[14px] font-bold text-[#0B1F3A] pb-1.5 mb-3 border-b border-slate-300">
        02. 6대 핵심 사업분야
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {BUSINESS_AREAS.map((area) => (
          <div key={area.id} className="border border-slate-200 rounded p-3">
            <div className="text-[12.5px] font-bold text-[#0B1F3A] mb-1">
              {area.index}. {area.name}{' '}
              <span className="font-normal text-[10.5px] text-slate-500">{area.englishName}</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug mb-1.5">{area.summary}</p>
            <div className="text-[10.5px] text-slate-500">{area.applications}</div>
          </div>
        ))}
      </div>
    </section>

    {/* 3. Featured Portfolio */}
    <section className="mb-6 print-break-inside-avoid">
      <h2 className="text-[14px] font-bold text-[#0B1F3A] pb-1.5 mb-3 border-b border-slate-300">
        03. 주요 시공·수주 실적
      </h2>
      <table className="w-full text-[11.5px] border-collapse border border-slate-300">
        <thead>
          <tr className="bg-[#0B1F3A] text-white">
            <th className="text-left px-3 py-2 font-semibold">구분</th>
            <th className="text-left px-3 py-2 font-semibold">프로젝트명</th>
            <th className="text-left px-3 py-2 font-semibold">발주처 및 위치</th>
          </tr>
        </thead>
        <tbody>
          {PROJECTS.map((project) => (
            <tr key={project.id} className="border-b border-slate-200">
              <td className="px-3 py-2 font-semibold text-[#1E3A8A] whitespace-nowrap">
                {project.category}
              </td>
              <td className="px-3 py-2 font-semibold text-[#0B1F3A]">{project.title}</td>
              <td className="px-3 py-2 text-slate-600">
                {project.client} · {project.location}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>

    {/* 4. Quality & Certifications */}
    <section className="mb-6 print-break-inside-avoid">
      <h2 className="text-[14px] font-bold text-[#0B1F3A] pb-1.5 mb-3 border-b border-slate-300">
        04. 기술·품질경영 및 인증 체계
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {QUALITY_PILLARS.map((pillar) => (
          <div key={pillar.index} className="border border-slate-200 rounded p-3">
            <div className="text-[11px] font-mono text-[#926F12] font-semibold">
              {pillar.standard}
            </div>
            <div className="text-[12px] font-bold text-[#0B1F3A] mt-0.5 mb-1">
              {pillar.title}
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">{pillar.description}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Print Footer */}
    <div className="pt-3 border-t border-slate-300 flex items-center justify-between text-[10.5px] text-slate-500">
      <div>본사: {COMPANY_INFO.address} · 대표전화: {COMPANY_INFO.phone}</div>
      <div>{COMPANY_INFO.copyright}</div>
    </div>
  </div>
);

export const BrochurePrintSheet: React.FC = () => {
  return (
    <div className="hidden print-only p-2">
      <BrochureSheetContent />
    </div>
  );
};

export const BrochurePreviewModal: React.FC<BrochurePreviewModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061326]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-lg max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="px-6 py-4 bg-[#0B1F3A] text-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <h2 id="brochure-modal-title" className="text-[17px] font-bold">
              양우종합건설 회사소개서(지명원) 인쇄 / PDF 저장
            </h2>
            <p className="text-[12.5px] text-slate-300 mt-0.5">
              인쇄 대화상자에서 대상을 &lsquo;PDF로 저장&rsquo;으로 선택하시면 A4 문서로 즉시 저장됩니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-semibold bg-[#C59B27] text-[#061326] rounded-md hover:bg-[#DFB94D] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>인쇄 / PDF 저장</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="회사소개서 미리보기 닫기"
              className="w-9 h-9 rounded-md inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Preview Canvas */}
        <div className="overflow-y-auto p-6 sm:p-8 bg-slate-100 flex-1">
          <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 shadow-xs">
            <BrochureSheetContent />
          </div>
        </div>
      </div>
    </div>
  );
};
