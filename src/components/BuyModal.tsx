import { useState } from 'react';
import type { ShadeOption } from '../data/productData';

interface BuyModalProps {
  open: boolean;
  selectedShade: ShadeOption;
  onClose: () => void;
}

const CHANNELS = [
  {
    id: 'espoir',
    name: '에스쁘아 공식몰',
    note: '전 쉐이드 재고 보유 · 증정 퍼프 포함',
    url: 'https://www.espoir.com/ko/shop/shop_prd_view.do?i_sProductcd=125107246',
  },
  {
    id: 'oliveyoung',
    name: '올리브영 온라인몰',
    note: '오늘드림 배송 가능',
    url: 'https://oy.run/lKxbNdKsoSTJm9',
  },
  {
    id: 'naver',
    name: '네이버 브랜드스토어',
    note: '공식 단독 기획세트',
    url: 'https://www.amoremall.com/kr/ko/product/detail?onlineProdSn=68648&onlineProdCode=611120000815&utm_source=naver&utm_medium=sa&utm_campaign=ao_naver_shopping',
  },
];

export default function BuyModal({ open, selectedShade, onClose }: BuyModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedChannel, setSelectedChannel] = useState('espoir');
  const [confirmed, setConfirmed] = useState(false);

  if (!open) return null;

  const totalPrice = (40000 * quantity).toLocaleString('ko-KR');
  const activeChannel = CHANNELS.find((c) => c.id === selectedChannel) ?? CHANNELS[0];

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deepslate/45 backdrop-blur-xs p-5"
      onClick={handleClose}
    >
      <div
        className="bg-white border border-deepslate max-w-md w-full p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-5 text-coolgray hover:text-deepslate text-2xl leading-none cursor-pointer"
          aria-label="닫기"
        >
          &times;
        </button>

        <span className="text-[10px] font-mono tracking-widest text-silksky uppercase">
          Official Store Checkout
        </span>
        <h3 id="buy-modal-title" className="text-lg font-bold text-deepslate mt-1">
          {confirmed ? '구매처 페이지 연결' : '공식 구매처 이동 안내'}
        </h3>
        <p className="text-xs text-coolgray mt-1.5 leading-relaxed">
          {confirmed
            ? `${activeChannel.name} 새 창이 열렸습니다. 창이 열리지 않으면 아래 버튼을 눌러 이동해 주세요.`
            : '선택하신 쉐이드와 수량을 확인하고 공식 구매처를 선택해 주세요.'}
        </p>

        {/* Product Summary */}
        <div className="my-5 p-4 border border-coolsky bg-porcelain flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-7 h-7 border border-black/15 shrink-0"
              style={{ backgroundColor: selectedShade.hex }}
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-deepslate truncate">실크 스킨 레이어 쿠션 SPF42 PA++</p>
              <p className="text-xs text-silksky font-semibold mt-0.5 truncate">{selectedShade.name}</p>
            </div>
          </div>
          <span className="text-sm font-bold text-deepslate tabular-nums shrink-0">₩ {totalPrice}</span>
        </div>

        {!confirmed ? (
          <>
            {/* Quantity Stepper */}
            <div className="flex items-center justify-between border border-coolsky px-4 py-2.5 mb-4">
              <span className="text-xs font-semibold text-deepslate">수량 (13g × 2ea)</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 border border-coolsky text-deepslate text-xs font-bold hover:border-deepslate cursor-pointer"
                  aria-label="수량 감소"
                >
                  -
                </button>
                <span className="text-xs font-mono font-bold text-deepslate w-4 text-center tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                  className="w-7 h-7 border border-coolsky text-deepslate text-xs font-bold hover:border-deepslate cursor-pointer"
                  aria-label="수량 증가"
                >
                  +
                </button>
              </div>
            </div>

            {/* Channel Selector */}
            <div className="space-y-2 mb-5">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-coolgray">
                구매처 선택
              </span>
              {CHANNELS.map((channel) => {
                const isSelected = channel.id === selectedChannel;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => setSelectedChannel(channel.id)}
                    className={`w-full px-3.5 py-2.5 border text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-deepslate bg-icymist text-deepslate'
                        : 'border-coolsky bg-white text-coolgray hover:border-silksky'
                    }`}
                  >
                    <span className="text-xs font-bold">{channel.name}</span>
                    <span className="text-[11px] text-coolgray">{channel.note}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="py-3 border border-coolsky text-xs font-semibold text-coolgray hover:border-deepslate hover:text-deepslate transition-colors cursor-pointer"
              >
                닫기
              </button>
              <a
                href={activeChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setConfirmed(true)}
                className="py-3 bg-deepslate text-white text-xs font-bold tracking-wider uppercase hover:bg-silksky hover:text-deepslate transition-colors text-center block"
              >
                구매처 연결
              </a>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="border border-silksky bg-icymist p-4 text-xs text-deepslate leading-relaxed">
              <p className="font-bold">{activeChannel.name}</p>
              <p className="text-coolgray mt-1">
                선택 쉐이드: {selectedShade.name} · 수량 {quantity}개 · 합계 ₩ {totalPrice}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="py-3 border border-coolsky text-xs font-semibold text-coolgray hover:border-deepslate hover:text-deepslate transition-colors cursor-pointer"
              >
                다른 구매처 선택
              </button>
              <a
                href={activeChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 bg-deepslate text-white text-xs font-bold tracking-wider uppercase hover:bg-silksky hover:text-deepslate transition-colors text-center block"
              >
                구매처 다시 열기
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
