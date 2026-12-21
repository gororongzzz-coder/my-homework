import { useState } from 'react';
import { Reveal } from './MotionPrimitives';

interface DetailsAndFooterProps {
  onOpenBuyModal: () => void;
}

interface AccordionEntry {
  id: string;
  title: string;
  content: { label?: string; text: string }[];
}

const ACCORDION_ITEMS: AccordionEntry[] = [
  {
    id: 'detail',
    title: '제품상세',
    content: [
      { label: '제품명:', text: '에스쁘아 실크 스킨 레이어 쿠션 SPF42 PA++' },
      { label: '용량 및 구성:', text: '13g × 2ea (본품 + 리필) / 7 Colors' },
      { label: '제조업자 및 책임판매업자:', text: '(주)아모레퍼시픽 / (주)에스쁘아' },
    ],
  },
  {
    id: 'ingredients',
    title: '전성분',
    content: [
      {
        label: '핵심 보습 성분:',
        text: 'NMN, DUAL PDRN(Lacto PDRN, BLUE PDRN), 저분자 히알루론산',
      },
      {
        label: '9가지 성분 FREE:',
        text: '동물성원료, 타르색소, 폴리아크릴아마이드, 이미다졸리디닐우레아, 트라이에탄올아민, 탤크, 벤잘코늄클로라이드, 벤제토늄클로라이드, 아이오도프로피닐부틸카바메이트',
      },
    ],
  },
  {
    id: 'faq',
    title: 'FAQ',
    content: [
      {
        label: 'Q. 기존 에스쁘아 쿠션 용기와 리필 호환이 가능한가요?',
        text: 'A. 네, 기존 비벨벳 커버 쿠션 및 비글로우 볼륨 쿠션 용기와 리필 호환이 가능합니다.',
      },
      {
        label: 'Q. 20.5 피치우롱은 어떤 피부톤에 잘 맞나요?',
        text: 'A. 21호 아이보리보다 반 톤 화사한 표현, 또는 20호 바닐라보다 쿨한 채도감을 원하시는 분께 추천합니다.',
      },
    ],
  },
];

export default function DetailsAndFooter({ onOpenBuyModal }: DetailsAndFooterProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <section className="py-10 sm:py-16 px-4 sm:px-8 max-w-4xl mx-auto">
        <div className="border-t border-b border-coolsky divide-y divide-coolsky bg-white/80">
          {ACCORDION_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-4 sm:py-5 px-3 sm:px-4 flex items-center justify-between text-left hover:bg-porcelain transition-colors cursor-pointer"
                >
                  <span className="text-sm font-bold text-deepslate">{item.title}</span>
                  <span
                    className={`text-lg font-light text-deepslate transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-3 sm:px-4 pb-5 text-xs sm:text-sm text-coolgray space-y-2 leading-relaxed">
                    {item.content.map((row, idx) => (
                      <p key={idx}>
                        {row.label && <strong className="text-deepslate mr-1.5">{row.label}</strong>}
                        <span>{row.text}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Closing Dark Contrast CTA Block */}
        <Reveal delayMs={80}>
          <div className="mt-10 sm:mt-14 bg-deepslate text-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="text-center sm:text-left">
              <p className="font-serif italic text-xl sm:text-2xl text-silksky">Weightless Icy Silk Layer</p>
              <p className="text-xs sm:text-sm text-white/80 mt-1 tabular-nums">
                실크 스킨 레이어 쿠션 <span className="whitespace-nowrap">SPF42 PA++</span> ·{' '}
                <span className="whitespace-nowrap">₩ 40,000</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBuyModal}
              className="w-full sm:w-auto px-10 py-3.5 bg-white text-deepslate text-xs font-bold tracking-[0.2em] uppercase hover:bg-silksky hover:text-deepslate transition-colors cursor-pointer whitespace-nowrap"
            >
              BUY NOW
            </button>
          </div>
        </Reveal>
        {/* Assignment Credits & Disclosure */}
        <Reveal delayMs={100}>
          <div id="credits" className="mt-12 sm:mt-16 border border-coolsky bg-white/85 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-coolsky">
              <div>
                <p className="text-[11px] font-mono tracking-[0.22em] text-silksky uppercase">
                  Credits &amp; Disclosure
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-deepslate tracking-tight mt-1">
                  CREDITS
                </h2>
              </div>
              <p className="text-xs text-coolgray">
                에스쁘아 실크 스킨 레이어 쿠션 웹 상세페이지 제작 정리
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-xs leading-relaxed">
              {/* 01. 내가 한 일 */}
              <div className="border border-coolsky/70 bg-porcelain/70 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[11px] tracking-widest text-silksky uppercase">
                    01 · Human Direction
                  </span>
                  <span className="text-xs font-bold text-deepslate">내가 한 일</span>
                </div>
                <ul className="space-y-1.5 text-coolgray list-disc pl-4">
                  <li>원본 상세페이지(초반·후반부) 분석 및 누락 핵심 소구점 선별</li>
                  <li>섹션별 대제목·서사 기획, 커서 파동·3D 조명 대비 등 인터랙션 피드백 및 디렉팅</li>
                  <li>GPT 6와 협업해 쿠션 3D 모델(.glb) 제작 및 GitHub Pages 배포용 파일 구성</li>
                  <li>공식 구매처(에스쁘아 공식몰·올리브영·네이버 브랜드스토어) 링크 지정</li>
                </ul>
              </div>

              {/* 02. AI가 한 일 */}
              <div className="border border-coolsky/70 bg-porcelain/70 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[11px] tracking-widest text-silksky uppercase">
                    02 · AI Implementation
                  </span>
                  <span className="text-xs font-bold text-deepslate">AI가 한 일</span>
                </div>
                <ul className="space-y-1.5 text-coolgray list-disc pl-4">
                  <li>React · TypeScript · Tailwind CSS · Three.js 기반 웹 상세페이지 구현</li>
                  <li>3D 쿠션 .glb 뷰어(열기/닫기 전환·성능/조명 최적화) 및 커서 실크 파동 UI 개발</li>
                  <li>Before/After 슬라이더, 쉐이드 매칭, 이미지 크롭 전처리 및 발수 테스트 MP4 변환</li>
                  <li>메인 히어로 이미지 생성, 공식 구매처 연결 모달 및 GitHub Pages 배포 워크플로 구성</li>
                </ul>
              </div>

              {/* 03. 출처 */}
              <div className="border border-coolsky/70 bg-porcelain/70 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[11px] tracking-widest text-silksky uppercase">
                    03 · Sources
                  </span>
                  <span className="text-xs font-bold text-deepslate">출처</span>
                </div>
                <ul className="space-y-1.5 text-coolgray list-disc pl-4">
                  <li>
                    <strong className="text-deepslate">에스쁘아 공식몰</strong> (제품 스펙·소윤 개발 노트·전성분·컬러 스와치)
                  </li>
                  <li>
                    <strong className="text-deepslate">(주)더마프로 임상시험</strong> (25.09.22–10.01 · 만 25–35세 여성 30명 기준)
                  </li>
                  <li>
                    <strong className="text-deepslate">공식 판매처</strong> (에스쁘아 공식몰 · 올리브영 온라인몰 · 네이버 브랜드스토어)
                  </li>
                  <li>
                    <strong className="text-deepslate">3D·미디어 협업</strong> (3D 쿠션 모델: 사용자 + GPT 6 협업 / 웹·히어로 컷: AI 지원)
                  </li>
                </ul>
              </div>

              {/* 04. AI로 만든 이미지 및 3D 표시 */}
              <div className="border border-coolsky/70 bg-porcelain/70 p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[11px] tracking-widest text-silksky uppercase">
                    04 · AI-Generated Media
                  </span>
                  <span className="text-xs font-bold text-deepslate">AI로 만든 이미지·3D 표시</span>
                </div>
                <div className="flex items-start gap-3">
                  <img
                    src={`${import.meta.env.BASE_URL}src/assets/images/espoir_cushion_hero_composite_1797260303963.jpg`}
                    alt="AI 생성 메인 히어로 제품 연출 이미지"
                    className="w-14 h-14 object-cover border border-coolsky shrink-0"
                  />
                  <div className="space-y-1 text-coolgray">
                    <p>
                      <strong className="text-deepslate">[AI 생성 이미지]</strong> 상단 Overview 히어로 섹션 제품 &amp; 아이시 실크 배경 연출 컷 1종
                    </p>
                    <p>
                      <strong className="text-deepslate">[GPT 6 협업 3D]</strong> Design 섹션 쿠션 3D 모델(.glb, 닫힘/열림) 및 인터랙티브 3D 뷰어
                    </p>
                    <p className="text-[11px] leading-relaxed">
                      ※ 그 외 인물(소윤), 모공 Before/After, 7쉐이드 발색·피치우롱 제형, 발수 테스트 영상, 퍼프·라인업 컷은 공식 상세페이지 원본 크롭본이며, 메쉬 도식은 코드(SVG)로 구현되었습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-coolsky bg-white/80 py-10 pb-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtlegray">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-deepslate tracking-tight">espoir</span>
            <span>Silk Skin Layer Cushion SPF42 PA++</span>
          </div>
          <p className="font-mono text-[11px]">Editorial Icy Silk Showcase</p>
        </div>
      </footer>
    </>
  );
}
