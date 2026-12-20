"use client";

import { toPng } from "html-to-image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ResultCard from "@/components/ResultCard";
import { track } from "@/lib/analytics";
import type { MbtiResult } from "@/lib/mbti";

const KAKAO_KEY = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
const KAKAO_SDK = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";

interface KakaoSdk {
  isInitialized(): boolean;
  init(key: string): void;
  Share: { sendDefault(options: unknown): void };
}
declare global {
  interface Window {
    Kakao?: KakaoSdk;
  }
}

/** 카카오톡·인스타그램 등 앱 안의 브라우저는 파일 다운로드를 막는 경우가 많다 */
function isInAppBrowser() {
  return /KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER|DaumApps/i.test(navigator.userAgent);
}

const noop = () => () => {};
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);

export default function ShareButtons({ result }: { result: MbtiResult }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isClient = useIsClient();
  const [toast, setToast] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [kakaoReady, setKakaoReady] = useState(false);

  const path = `/result/${result.code.toLowerCase()}`;
  const origin = isClient ? window.location.origin : "";
  const host = isClient ? window.location.host : "";
  const canNativeShare = isClient && typeof navigator.share === "function";
  const shareText = `나의 MBTI는 ${result.code} "${result.nickname}"! 너는 어떤 유형이야?`;

  const urlFor = (source: string) => `${origin}${path}?utm_source=${source}&utm_medium=share`;

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2000);
  };

  // 카카오 앱 키가 있을 때만 SDK를 불러온다.
  useEffect(() => {
    if (!KAKAO_KEY) return;
    const ready = () => {
      if (!window.Kakao) return;
      if (!window.Kakao.isInitialized()) window.Kakao.init(KAKAO_KEY);
      setKakaoReady(true);
    };
    if (window.Kakao) return ready();
    const script = document.createElement("script");
    script.src = KAKAO_SDK;
    script.async = true;
    script.onload = ready;
    document.head.appendChild(script);
  }, []);

  const saveImage = async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        // 화면 밖에 숨겨 둔 위치값이 캡처 결과에 들어가지 않도록 덮어쓴다.
        style: { position: "static", left: "0", top: "0" },
      });

      if (isInAppBrowser()) {
        setPreviewUrl(dataUrl);
        track("image_save", { mbti_type: result.code, method: "longpress" });
        return;
      }
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `mbti-${result.code}.png`;
      a.click();
      track("image_save", { mbti_type: result.code, method: "download" });
      showToast("이미지를 저장했어요");
    } catch {
      showToast("이미지 생성에 실패했어요. 다시 시도해 주세요");
    } finally {
      setSaving(false);
    }
  };

  const copyLink = async () => {
    const url = urlFor("link");
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // 클립보드 API를 쓸 수 없는 환경을 위한 대체 방법
      const input = document.createElement("textarea");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    track("share_click", { channel: "link" });
    showToast("링크가 복사되었어요");
  };

  const nativeShare = async () => {
    track("share_click", { channel: "native" });
    try {
      await navigator.share({ title: `MBTI ${result.code}`, text: shareText, url: urlFor("native") });
    } catch {
      // 사용자가 공유 창을 닫은 경우
    }
  };

  const kakaoShare = () => {
    if (!window.Kakao) return;
    track("share_click", { channel: "kakao" });
    const link = { mobileWebUrl: urlFor("kakao"), webUrl: urlFor("kakao") };
    const home = { mobileWebUrl: `${origin}/?utm_source=kakao`, webUrl: `${origin}/?utm_source=kakao` };
    window.Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: `나의 MBTI는 ${result.code} - ${result.nickname}`,
        description: result.summary,
        imageUrl: `${origin}${path}/opengraph-image`,
        link,
      },
      buttons: [
        { title: "결과 보기", link },
        { title: "나도 검사하기", link: home },
      ],
    });
  };

  const openPopup = (channel: "x" | "facebook") => {
    track("share_click", { channel });
    const url = encodeURIComponent(urlFor(channel));
    const target =
      channel === "x"
        ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${url}`
        : `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    window.open(target, "_blank", "noopener,noreferrer,width=600,height=600");
  };

  return (
    <section className="mt-4 rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold">결과 공유하기</h2>

      <button
        type="button"
        onClick={saveImage}
        disabled={saving}
        className="mb-3 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-violet-700 text-base font-bold text-white transition hover:bg-violet-800 active:scale-[0.98] disabled:opacity-60"
      >
        {saving ? "이미지 만드는 중..." : "🖼️ 결과 이미지 저장"}
      </button>

      <div className="grid grid-cols-2 gap-2">
        {KAKAO_KEY && kakaoReady && (
          <ShareButton onClick={kakaoShare} className="bg-[#FEE500] text-[#191919]">
            카카오톡
          </ShareButton>
        )}
        {canNativeShare && (
          <ShareButton onClick={nativeShare} className="bg-neutral-900 text-white">
            공유하기
          </ShareButton>
        )}
        <ShareButton onClick={copyLink} className="bg-neutral-100 text-neutral-800">
          🔗 링크 복사
        </ShareButton>
        <ShareButton onClick={() => openPopup("x")} className="bg-black text-white">
          X (트위터)
        </ShareButton>
        <ShareButton onClick={() => openPopup("facebook")} className="bg-[#1877F2] text-white">
          페이스북
        </ShareButton>
      </div>

      {/* 이미지로 저장할 카드: 화면 밖에 그려 둔다 */}
      {isClient && (
        <div aria-hidden className="pointer-events-none fixed top-0 -left-[9999px]">
          <ResultCard ref={cardRef} result={result} siteHost={host} />
        </div>
      )}

      {previewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="결과 이미지 저장"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/80 p-6"
          onClick={() => setPreviewUrl(null)}
        >
          <p className="text-center font-bold text-white">이미지를 길게 눌러 저장하세요</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- 방금 만든 data URL이라 next/image를 쓸 수 없다 */}
          <img
            src={previewUrl}
            alt={`${result.code} 결과 이미지`}
            className="max-h-[70vh] w-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button type="button" className="rounded-full bg-white px-6 py-2 font-semibold" onClick={() => setPreviewUrl(null)}>
            닫기
          </button>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="animate-fade-up fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </section>
  );
}

function ShareButton({
  onClick,
  className,
  children,
}: {
  onClick: () => void;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-12 rounded-xl text-sm font-bold transition hover:opacity-90 active:scale-[0.98] ${className}`}
    >
      {children}
    </button>
  );
}
