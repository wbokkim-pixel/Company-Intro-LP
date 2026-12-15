import React from 'react';
import { X } from 'lucide-react';
import { COMPANY_INFO, PRIVACY_POLICY_SECTIONS } from '../data/yangwooData';
import { YangwooLogo } from './YangwooLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenBrochure: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenBrochure }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="no-print bg-[#061326] text-slate-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Brand & Corporate Info */}
          <div className="lg:col-span-6 space-y-4">
            <YangwooLogo variant="light" />
            <p className="text-[14px] text-slate-300 leading-relaxed max-w-md pt-1">
              {COMPANY_INFO.sloganKo} ({COMPANY_INFO.sloganEn})
              <br />
              정직한 시공, 기술혁신, 고객 신뢰로 함께 성장하는 종합건설 파트너
            </p>
            <div className="text-[13px] text-slate-400 space-y-1 pt-2 tabular-nums">
              <div>본사 주소: {COMPANY_INFO.address}</div>
              <div>
                대표전화:{' '}
                <a href={`tel:${COMPANY_INFO.phone}`} className="text-slate-200 hover:text-white">
                  {COMPANY_INFO.phone}
                </a>
                <span className="mx-2 text-white/25">|</span>
                공식 웹사이트:{' '}
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white underline underline-offset-2"
                >
                  www.ywconst.com
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-white mb-4">바로가기</h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 text-[13.5px]">
              {[
                { id: 'about', label: '회사소개' },
                { id: 'business', label: '6대 사업분야' },
                { id: 'portfolio', label: '주요 실적' },
                { id: 'technology', label: '기술·품질경영' },
                { id: 'news', label: '공지·양우뉴스' },
                { id: 'contact', label: '오시는길·상담 문의' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Utility & Legal Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-white mb-4">기업 자료 및 안내</h3>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="text-slate-300 hover:text-[#DFB94D] transition-colors cursor-pointer"
                >
                  회사소개서(지명원) PDF 출력
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-slate-300 hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  개인정보처리방침
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-slate-400">
          <p className="font-mono tracking-tight">{COMPANY_INFO.copyright}</p>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-slate-300 hover:text-white underline underline-offset-4 self-start sm:self-auto cursor-pointer"
          >
            개인정보처리방침
          </button>
        </div>
      </div>
    </footer>
  );
};

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061326]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-lg max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-7 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold text-[#1E3A8A]">양우종합건설(주)</p>
            <h2 id="privacy-modal-title" className="text-[19px] font-bold text-[#0B1F3A] mt-0.5">
              개인정보처리방침
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="개인정보처리방침 닫기"
            className="w-10 h-10 rounded-md inline-flex items-center justify-center text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
          {PRIVACY_POLICY_SECTIONS.map((sec) => (
            <div key={sec.title}>
              <h3 className="text-[14.5px] font-bold text-[#0B1F3A] mb-1.5">{sec.title}</h3>
              <p className="text-[13.5px] text-slate-700 leading-[1.75]">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="px-6 sm:px-7 py-4 bg-[#F8FAFC] border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-[13.5px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
