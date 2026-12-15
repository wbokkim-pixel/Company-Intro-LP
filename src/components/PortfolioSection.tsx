import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, X } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/yangwooData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onSelectInquiryType: (inquiryType: string) => void;
}

const CATEGORIES: ProjectCategory[] = ['전체', '주택·재개발', '건축·플랜트', '토목·환경'];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectInquiryType }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('전체');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === '전체') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const getCategoryCount = (cat: ProjectCategory) =>
    cat === '전체' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="portfolio" className="no-print bg-white py-20 lg:py-28 border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#926F12] mb-3">
              주요 실적 · Featured Portfolio
            </p>
            <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-bold text-[#0B1F3A] leading-[1.28] tracking-[-0.02em]">
              현장으로 증명하는 양우종합건설의 시공·수주 실적
            </h2>
          </div>

          {/* Interactive Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="실적 카테고리 필터"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-[13.5px] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1F3A] font-medium'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-1.5 font-mono text-[12px] tabular-nums ${
                      isSelected ? 'text-[#DFB94D]' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid (Asymmetric prominence for first card when viewing all 5) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {filteredProjects.map((project, idx) => {
            const isLeadCard = activeCategory === '전체' && idx < 2;
            const colSpanClass =
              activeCategory === '전체'
                ? isLeadCard
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : filteredProjects.length === 1
                ? 'md:col-span-2 lg:col-span-4'
                : 'lg:col-span-3';

            return (
              <article
                key={project.id}
                className={`${colSpanClass} group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col hover:border-[#0B1F3A] hover:shadow-[0_10px_28px_rgba(11,31,58,0.07)] transition-all duration-200`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C59B27]"
                >
                  {/* Visual Cover */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <ResilientImage
                      src={project.image}
                      alt={`${project.title} 현장 이미지`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#061326]/45 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Card Body — Clean Unboxed Metadata */}
                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-500 mb-2">
                        <span className="text-[#926F12] font-semibold">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.client}</span>
                      </div>

                      <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0B1F3A] leading-[1.35] group-hover:text-[#1E3A8A] transition-colors mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-[14px] text-slate-600 leading-[1.65] line-clamp-2 mb-5">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-[13px]">
                      <span className="inline-flex items-center gap-1.5 text-slate-500 truncate">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] whitespace-nowrap shrink-0">
                        <span>상세보기</span>
                        <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#061326]/75 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-lg max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero Image Header */}
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#0B1F3A] overflow-hidden">
              <ResilientImage
                src={selectedProject.image}
                alt={`${selectedProject.title} 상세 전경`}
                fallbackTitle={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#061326]/90 via-[#061326]/35 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="프로젝트 상세 닫기"
                className="absolute top-4 right-4 w-10 h-10 rounded-md bg-[#061326]/65 text-white hover:bg-[#061326] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-[12.5px] font-medium text-[#DFB94D] mb-1">
                  {selectedProject.category} <span className="mx-1.5 text-white/40">·</span> {selectedProject.period}
                </p>
                <h3 id="project-modal-title" className="text-[20px] sm:text-[24px] font-bold leading-snug">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            {/* Detail Content */}
            <div className="p-6 sm:p-8 space-y-7">
              {/* Structured Specs Grid */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pb-6 border-b border-slate-200">
                <div>
                  <dt className="text-[12px] font-semibold text-slate-500 mb-1">발주처</dt>
                  <dd className="text-[14.5px] font-semibold text-[#0B1F3A]">{selectedProject.client}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-slate-500 mb-1">현장 위치</dt>
                  <dd className="text-[14.5px] font-medium text-slate-800">{selectedProject.location}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-slate-500 mb-1">사업 분야</dt>
                  <dd className="text-[14.5px] font-medium text-slate-800">{selectedProject.category}</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-slate-500 mb-1">공사 규모</dt>
                  <dd className="text-[14.5px] font-medium text-slate-800">{selectedProject.scale}</dd>
                </div>
              </dl>

              {/* Overview */}
              <div>
                <h4 className="text-[14px] font-bold text-[#0B1F3A] mb-2.5">공사 개요</h4>
                <p className="text-[14.5px] text-slate-700 leading-[1.78]">
                  {selectedProject.overview}
                </p>
              </div>

              {/* Scope & Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-5">
                  <h4 className="text-[13.5px] font-bold text-[#0B1F3A] mb-3">주요 시공 범위</h4>
                  <ul className="space-y-2">
                    {selectedProject.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13.5px] text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-5">
                  <h4 className="text-[13.5px] font-bold text-[#0B1F3A] mb-3">시공 특장점</h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13.5px] text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 text-[14px] font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  목록으로 닫기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const inquiryType = selectedProject.relatedInquiryType;
                    setSelectedProject(null);
                    onSelectInquiryType(inquiryType);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#132F57] transition-colors cursor-pointer"
                >
                  <span>유사 프로젝트 시공·견적 문의</span>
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
