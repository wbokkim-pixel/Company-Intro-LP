import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  TrainFront,
} from 'lucide-react';
import { COMPANY_INFO, INQUIRY_CATEGORIES } from '../data/yangwooData';

interface ContactAndLocationSectionProps {
  preselectedInquiryType?: string;
  onOpenBrochure: () => void;
  onOpenPrivacy: () => void;
}

interface InquiryFormState {
  company: string;
  name: string;
  phone: string;
  email: string;
  category: string;
  message: string;
  agreed: boolean;
}

interface SubmittedReceipt extends InquiryFormState {
  receiptId: string;
  submittedAt: string;
}

export const ContactAndLocationSection: React.FC<ContactAndLocationSectionProps> = ({
  preselectedInquiryType,
  onOpenBrochure,
  onOpenPrivacy,
}) => {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);
  const [form, setForm] = useState<InquiryFormState>({
    company: '',
    name: '',
    phone: '',
    email: '',
    category: INQUIRY_CATEGORIES[0],
    message: '',
    agreed: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (preselectedInquiryType) {
      setForm((prev) => ({ ...prev, category: preselectedInquiryType }));
      setReceipt(null);
    }
  }, [preselectedInquiryType]);

  const handleCopy = async (value: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.company.trim()) nextErrors.company = '회사명 또는 기관명을 입력해 주세요.';
    if (!form.name.trim()) nextErrors.name = '담당자 성함을 입력해 주세요.';

    const phoneClean = form.phone.replace(/[^0-9-]/g, '');
    if (!phoneClean || phoneClean.replace(/-/g, '').length < 8) {
      nextErrors.phone = '올바른 연락처(예: 010-1234-5678 또는 02-1234-5678)를 입력해 주세요.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = '유효한 이메일 주소를 입력해 주세요.';
    }

    if (form.message.trim().length < 10) {
      nextErrors.message = '문의 내용을 최소 10자 이상 구체적으로 입력해 주세요.';
    }

    if (!form.agreed) {
      nextErrors.agreed = '개인정보 수집 및 이용에 동의해 주셔야 접수가 가능합니다.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const receiptId = `YW-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    const submittedAt = `${now.getFullYear()}.${pad(now.getMonth() + 1)}.${pad(now.getDate())} ${pad(
      now.getHours()
    )}:${pad(now.getMinutes())}`;

    const created: SubmittedReceipt = {
      ...form,
      receiptId,
      submittedAt,
    };

    try {
      const existingRaw = localStorage.getItem('yangwoo_inquiry_history');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        'yangwoo_inquiry_history',
        JSON.stringify([created, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage restrictions in private browsing
    }

    setReceipt(created);
  };

  const buildMailtoHref = (data: SubmittedReceipt) => {
    const subject = `[양우종합건설 온라인 상담] ${data.category} - ${data.company} (${data.name})`;
    const body = [
      `접수번호: ${data.receiptId}`,
      `접수일시: ${data.submittedAt}`,
      `문의유형: ${data.category}`,
      `회사명/기관명: ${data.company}`,
      `담당자: ${data.name}`,
      `연락처: ${data.phone}`,
      `이메일: ${data.email}`,
      '',
      '[상세 문의 내용]',
      data.message,
    ].join('\n');

    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const encodedAddress = encodeURIComponent('경기도 의왕시 이미로 40 인덕원IT밸리');

  return (
    <section id="contact" className="no-print bg-white py-20 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#926F12] mb-3">
            오시는길 · 상담 문의 · Contact &amp; Location
          </p>
          <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-[#0B1F3A] leading-[1.28] tracking-[-0.02em]">
            프로젝트 시공·견적 상담 및 본사 위치 안내
          </h2>
          <p className="text-[15px] text-slate-600 leading-[1.75] mt-3.5">
            신규 시공 견적, 재개발·재건축 사업 제안, 우수 협력업체 등록 등 모든 대외 문의를
            신속하고 정확하게 안내해 드립니다.
          </p>
        </div>

        {/* 2-Column Main Layout: Location & Brochure (Left 5) + Online Consultation Form (Right 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: HQ Location, Vector Map, Copy Address & Brochure Print */}
          <div className="lg:col-span-5 space-y-6">
            {/* Headquarters Contact Info Card */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 sm:p-7">
              <h3 className="text-[18px] font-bold text-[#0B1F3A] mb-5">
                양우종합건설(주) 본사 안내
              </h3>

              <div className="space-y-4">
                {/* Address with One-Click Copy */}
                <div className="pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 mb-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>본사 주소</span>
                  </div>
                  <p className="text-[14.5px] font-semibold text-[#0B1F3A] leading-snug mb-3">
                    {COMPANY_INFO.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.address, 'address')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12.5px] font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-md hover:border-[#0B1F3A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">주소가 복사되었습니다</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                        <span>주소 원클릭 복사</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Representative Phone */}
                <div className="pb-4 border-b border-slate-200 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 mb-1">
                      <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                      <span>대표전화</span>
                    </div>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="font-mono tabular-nums text-[20px] font-bold text-[#0B1F3A] hover:text-[#1E3A8A] transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:border-[#0B1F3A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                        <span>번호 복사</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Business Hours & Transit */}
                <div className="space-y-2.5 text-[13.5px] text-slate-600">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.businessHours}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <TrainFront className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>
                      지하철 4호선 인덕원역 2번 출구 방면 연계버스(포일·인덕원IT밸리 정류장) 및
                      인덕원IT밸리 B동 방문객 주차 지원
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bespoke Architectural Location Map Card (Zero External API Keys Needed) */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="relative bg-[#F1F5F9] p-4 border-b border-slate-200">
                <svg
                  viewBox="0 0 480 260"
                  className="w-full h-auto block rounded-md"
                  role="img"
                  aria-label="경기도 의왕시 이미로 40 인덕원IT밸리 본사 위치 안내 약도"
                >
                  {/* Base Terrain */}
                  <rect width="480" height="260" fill="#F8FAFC" />

                  {/* Subtle architectural grid */}
                  <g stroke="#E2E8F0" strokeWidth="1">
                    <line x1="0" y1="52" x2="480" y2="52" />
                    <line x1="0" y1="104" x2="480" y2="104" />
                    <line x1="0" y1="156" x2="480" y2="156" />
                    <line x1="0" y1="208" x2="480" y2="208" />
                    <line x1="96" y1="0" x2="96" y2="260" />
                    <line x1="192" y1="0" x2="192" y2="260" />
                    <line x1="288" y1="0" x2="288" y2="260" />
                    <line x1="384" y1="0" x2="384" y2="260" />
                  </g>

                  {/* Greenbelt / Mountain Contour (Cheonggyesan foothills) */}
                  <path d="M350 0 H480 V120 Q420 95 385 60 Q360 35 350 0 Z" fill="#E6F0EC" />
                  <path d="M0 190 Q85 185 155 215 L155 260 H0 Z" fill="#E9F2EE" />

                  {/* Arterial Roads */}
                  {/* Gwacheon-daero (Vertical West Main Road) */}
                  <path d="M112 0 L112 260" stroke="#CBD5E1" strokeWidth="18" />
                  <path d="M112 0 L112 260" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />

                  {/* Heungan-daero (Horizontal Main Road through Indeogwon Intersection) */}
                  <path d="M0 138 L480 138" stroke="#CBD5E1" strokeWidth="16" />
                  <path d="M0 138 L480 138" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />

                  {/* Poil-ro & Imi-ro connecting to Indeogwon IT Valley */}
                  <path d="M235 138 L235 72 L360 72" fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinejoin="round" />
                  <path d="M235 138 L235 72 L360 72" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinejoin="round" />

                  {/* Indeogwon Subway Line 4 Track */}
                  <path d="M40 0 Q105 90 112 138 Q120 190 175 260" fill="none" stroke="#1E3A8A" strokeWidth="3" strokeDasharray="4 3" opacity="0.65" />

                  {/* Indeogwon Station Node */}
                  <g transform="translate(112, 138)">
                    <circle r="11" fill="#1E3A8A" />
                    <circle r="6" fill="#FFFFFF" />
                    <text x="0" y="3.5" textAnchor="middle" fill="#1E3A8A" fontSize="8.5" fontWeight="700">4</text>
                  </g>
                  <rect x="28" y="154" width="90" height="22" rx="3" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                  <text x="73" y="168.5" textAnchor="middle" fill="#0B1F3A" fontSize="10.5" fontWeight="600">인덕원역 (4호선)</text>

                  {/* Road Labels */}
                  <text x="112" y="24" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">과천 방면</text>
                  <text x="430" y="128" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">판교·청계 방면</text>
                  <text x="275" y="92" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">이미로</text>
                  <text x="196" y="160" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">포일사거리</text>

                  {/* Indeogwon IT Valley Complex Footprint */}
                  <rect x="308" y="42" width="118" height="62" rx="4" fill="#0B1F3A" fillOpacity="0.08" stroke="#0B1F3A" strokeWidth="1.2" strokeDasharray="3 2" />

                  {/* Highlighted Destination Pin: Yangwoo HQ */}
                  <g transform="translate(362, 68)">
                    <circle r="18" fill="#C59B27" fillOpacity="0.22" />
                    <circle r="8" fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="2.5" />
                    <circle r="3" fill="#DFB94D" />
                  </g>

                  {/* Destination Callout Box */}
                  <g transform="translate(260, 14)">
                    <rect x="0" y="0" width="204" height="36" rx="4" fill="#0B1F3A" />
                    <text x="102" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">양우종합건설(주) 본사</text>
                    <text x="102" y="29" textAnchor="middle" fill="#DFB94D" fontSize="9.2" fontWeight="500">인덕원IT밸리 B동 308~312호</text>
                  </g>
                </svg>
              </div>

              {/* Direct External Map Links (Safe Anchor Tags, No window.open) */}
              <div className="p-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-slate-500">지도 앱으로 길찾기</span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`https://map.naver.com/p/search/${encodedAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-[12.5px] font-medium text-[#0B1F3A] bg-slate-50 border border-slate-200 rounded-md hover:border-[#0B1F3A] transition-colors whitespace-nowrap"
                  >
                    <span>네이버 지도</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                  <a
                    href={`https://map.kakao.com/?q=${encodedAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-[12.5px] font-medium text-[#0B1F3A] bg-slate-50 border border-slate-200 rounded-md hover:border-[#0B1F3A] transition-colors whitespace-nowrap"
                  >
                    <span>카카오맵</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-[12.5px] font-medium text-[#0B1F3A] bg-slate-50 border border-slate-200 rounded-md hover:border-[#0B1F3A] transition-colors whitespace-nowrap"
                  >
                    <span>구글 지도</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>

            {/* Company Profile / Brochure Print & PDF Save Block */}
            <div className="bg-[#0B1F3A] text-white rounded-lg p-6">
              <p className="text-[12px] font-semibold text-[#DFB94D] mb-1.5">
                지명원 · 회사소개서 자료 출력
              </p>
              <h3 className="text-[17px] font-bold mb-2">
                양우종합건설 공식 회사소개서 인쇄 / PDF 저장
              </h3>
              <p className="text-[13.5px] text-slate-300 leading-relaxed mb-5">
                발주처 제출 및 내부 품의용으로 최적화된 A4 인쇄 전용 회사소개서(기업개요·6대 사업분야·대표 실적·인증현황 포함)를 바로 출력하거나 PDF로 저장하세요.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-semibold bg-[#C59B27] text-[#061326] rounded-md hover:bg-[#DFB94D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileDown className="w-4 h-4 shrink-0" />
                  <span>지명원 미리보기 · PDF 저장</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[13.5px] font-medium text-white border border-white/25 bg-white/8 hover:bg-white/15 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span>바로 인쇄</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Online Consultation / Quote / Partner Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-9">
            <div className="pb-6 mb-6 border-b border-slate-200">
              <p className="text-[12.5px] font-semibold text-[#1E3A8A] mb-1.5">
                Online Consultation
              </p>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0B1F3A]">
                온라인 견적·협력·시공 상담 문의
              </h3>
              <p className="text-[14px] text-slate-600 mt-1.5">
                아래 양식을 작성해 접수하시면 접수 확인서 발급 및 담당 부서 이메일 연동 발송을 즉시 지원합니다.
              </p>
            </div>

            {receipt ? (
              /* Immediate Submission Confirmation & Email Dispatch State */
              <div className="space-y-6">
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[16px] font-bold text-emerald-950 mb-1">
                      상담 문의가 정상적으로 접수되었습니다.
                    </h4>
                    <p className="text-[13.5px] text-emerald-900/90 leading-relaxed">
                      입력하신 내용이 안전하게 정리되었습니다. 아래 <strong>&lsquo;이메일로 바로 전송하기&rsquo;</strong> 버튼을 누르시면 작성된 상담 내용이 메일 본문에 자동 입력되어 본사 담당자에게 즉시 발송할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-200">
                    <span className="text-[13px] font-semibold text-[#0B1F3A]">접수 확인 요약</span>
                    <span className="font-mono text-[12.5px] text-slate-600 tabular-nums">
                      접수번호 {receipt.receiptId} · {receipt.submittedAt}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[13.5px]">
                    <div>
                      <dt className="text-slate-500 text-[12px]">문의 유형</dt>
                      <dd className="font-semibold text-[#0B1F3A] mt-0.5">{receipt.category}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 text-[12px]">회사명 / 담당자</dt>
                      <dd className="font-medium text-slate-800 mt-0.5">
                        {receipt.company} / {receipt.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 text-[12px]">연락처</dt>
                      <dd className="font-mono text-slate-800 mt-0.5 tabular-nums">{receipt.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 text-[12px]">회신 이메일</dt>
                      <dd className="text-slate-800 mt-0.5">{receipt.email}</dd>
                    </div>
                    <div className="sm:col-span-2 pt-2 border-t border-slate-200/80">
                      <dt className="text-slate-500 text-[12px] mb-1">상세 문의 내용</dt>
                      <dd className="text-slate-700 whitespace-pre-line leading-relaxed">
                        {receipt.message}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={buildMailtoHref(receipt)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>이메일로 바로 전송하기</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setForm({
                        company: '',
                        name: '',
                        phone: '',
                        email: '',
                        category: INQUIRY_CATEGORIES[0],
                        message: '',
                        agreed: false,
                      });
                    }}
                    className="inline-flex items-center justify-center px-5 py-3 text-[14px] font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    새 문의 작성하기
                  </button>
                </div>
              </div>
            ) : (
              /* Consultation Form */
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Company */}
                  <div>
                    <label htmlFor="inquiry-company" className="block text-[13.5px] font-semibold text-[#0B1F3A] mb-1.5">
                      회사명 / 기관명 <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => {
                        setForm({ ...form, company: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: undefined });
                      }}
                      placeholder="예: (주)대한산업개발"
                      className={`w-full px-3.5 py-2.5 text-[14.5px] text-slate-900 bg-white border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27]/60 focus:border-[#0B1F3A] ${
                        errors.company ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.company && (
                      <p className="mt-1.5 text-[12.5px] text-red-600">{errors.company}</p>
                    )}
                  </div>

                  {/* Contact Name */}
                  <div>
                    <label htmlFor="inquiry-name" className="block text-[13.5px] font-semibold text-[#0B1F3A] mb-1.5">
                      담당자 성함 / 직급 <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="예: 홍길동 팀장"
                      className={`w-full px-3.5 py-2.5 text-[14.5px] text-slate-900 bg-white border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27]/60 focus:border-[#0B1F3A] ${
                        errors.name ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[12.5px] text-red-600">{errors.name}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label htmlFor="inquiry-phone" className="block text-[13.5px] font-semibold text-[#0B1F3A] mb-1.5">
                      연락처 <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="010-0000-0000"
                      className={`w-full px-3.5 py-2.5 text-[14.5px] text-slate-900 bg-white border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27]/60 focus:border-[#0B1F3A] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12.5px] text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="inquiry-email" className="block text-[13.5px] font-semibold text-[#0B1F3A] mb-1.5">
                      이메일 <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="name@company.co.kr"
                      className={`w-full px-3.5 py-2.5 text-[14.5px] text-slate-900 bg-white border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27]/60 focus:border-[#0B1F3A] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12.5px] text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label htmlFor="inquiry-category" className="block text-[13.5px] font-semibold text-[#0B1F3A] mb-1.5">
                    문의 유형 <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="inquiry-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-[14.5px] text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#C59B27]/60 focus:border-[#0B1F3A]"
                  >
                    {INQUIRY_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="inquiry-message" className="block text-[13.5px] font-semibold text-[#0B1F3A] mb-1.5">
                    상세 문의 내용 <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="공사 위치, 예상 규모, 희망 착공 일정 또는 협력 분야 등 상담에 필요한 사항을 자유롭게 기재해 주세요."
                    className={`w-full px-3.5 py-2.5 text-[14.5px] text-slate-900 bg-white border rounded-md leading-relaxed transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27]/60 focus:border-[#0B1F3A] ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-[12.5px] text-red-600">{errors.message}</p>
                  )}
                </div>

                {/* Privacy Consent */}
                <div className="pt-1">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="inquiry-agree"
                      type="checkbox"
                      checked={form.agreed}
                      onChange={(e) => {
                        setForm({ ...form, agreed: e.target.checked });
                        if (errors.agreed) setErrors({ ...errors, agreed: undefined });
                      }}
                      className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#0B1F3A] focus:ring-[#C59B27] cursor-pointer"
                    />
                    <label htmlFor="inquiry-agree" className="text-[13.5px] text-slate-700 leading-snug cursor-pointer">
                      상담 접수 및 회신을 위한 개인정보 수집·이용에 동의합니다.{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="underline font-semibold text-[#1E3A8A] hover:text-[#0B1F3A] cursor-pointer"
                      >
                        개인정보처리방침 보기
                      </button>
                    </label>
                  </div>
                  {errors.agreed && (
                    <p className="mt-1.5 text-[12.5px] text-red-600">{errors.agreed}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12.5px] text-slate-500">
                    유선 빠른 상담: <strong className="font-mono text-[#0B1F3A]">{COMPANY_INFO.phone}</strong>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
                  >
                    <Send className="w-4 h-4 shrink-0" />
                    <span>상담 문의 접수하기</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
