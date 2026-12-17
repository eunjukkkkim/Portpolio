"use client";

// 화면 피드백 오버레이 (개발 서버 전용, layout에서 development일 때만 렌더링).
// 피드백 모드를 켜고 블록을 클릭하면 의견을 적을 수 있다. "상위 블록"으로 섹션 단위까지 넓힐 수 있다.
// 의견은 scripts/feedback-server.mjs(기본 3101)를 거쳐 feedback/feedback.json에 저장된다.
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Item = {
  id: string;
  page: string;
  section: string;
  target: string;
  selector: string;
  comment: string;
  status: "open" | "resolved";
  reply: string;
};

// 휴대폰처럼 다른 기기에서 열어도 같은 컴퓨터의 피드백 서버로 가도록 현재 호스트를 쓴다
const api = () => process.env.NEXT_PUBLIC_FEEDBACK_URL ?? `http://${window.location.hostname}:3101/feedback`;
const BLOCK = "li, p, h1, h2, h3, h4, figure, dl, a[href], header, section, article, [data-fb]";
const ROOT = "[data-fb-root]";

function blockOf(el: Element | null): Element | null {
  const b = el?.closest(BLOCK) ?? null;
  return b && !b.closest(ROOT) && b.closest("main") ? b : null;
}

function parentBlock(el: Element): Element | null {
  return blockOf(el.parentElement);
}

// main 기준의 nth-of-type 경로. 같은 페이지에서 다시 찾을 때 쓴다.
function pathOf(el: Element): string {
  const parts: string[] = [];
  let cur: Element | null = el;
  while (cur && cur.tagName !== "MAIN") {
    const tag = cur.tagName.toLowerCase();
    const node: Element = cur;
    const sibs = node.parentElement ? Array.from(node.parentElement.children).filter((c) => c.tagName === node.tagName) : [];
    parts.unshift(sibs.length > 1 ? `${tag}:nth-of-type(${sibs.indexOf(node) + 1})` : tag);
    cur = node.parentElement;
  }
  return ["main", ...parts].join(" > ");
}

function sectionTitle(el: Element): string {
  const sec = el.closest("section, header, article");
  const h = sec?.querySelector("h1, h2, h3");
  return (h?.textContent ?? "").trim().slice(0, 40);
}

function snippet(el: Element): string {
  return (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60);
}

function rectOf(el: Element) {
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, left: r.left + window.scrollX, width: r.width, height: r.height };
}

export function FeedbackLayer() {
  const page = usePathname();
  const [on, setOn] = useState(false);
  const [panel, setPanel] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState("");
  const [hover, setHover] = useState<Element | null>(null);
  const [picked, setPicked] = useState<Element | null>(null);
  const [text, setText] = useState("");
  const [, force] = useState(0);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const call = useCallback(async (path = "", init?: RequestInit) => {
    try {
      const res = await fetch(api() + path, { ...init, headers: { "Content-Type": "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      setItems(await res.json());
      setError("");
    } catch {
      setError("피드백 서버에 연결하지 못했습니다. 터미널에서 npm run feedback 을 실행해 주세요.");
    }
  }, []);

  useEffect(() => {
    call();
  }, [call, page]);

  // 스크롤이나 크기가 바뀌면 표시 위치를 다시 계산
  useEffect(() => {
    const re = () => force((n) => n + 1);
    window.addEventListener("resize", re);
    window.addEventListener("scroll", re, { passive: true });
    return () => {
      window.removeEventListener("resize", re);
      window.removeEventListener("scroll", re);
    };
  }, []);

  useEffect(() => {
    if (!on) return;
    const move = (e: MouseEvent) => {
      if (!picked) setHover(blockOf(e.target as Element));
    };
    const click = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(ROOT)) return;
      const b = blockOf(t);
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      setPicked(b);
      setText("");
      setTimeout(() => textRef.current?.focus(), 0);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (picked) setPicked(null);
      else setOn(false);
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key);
    };
  }, [on, picked]);

  const submit = async () => {
    if (!picked || !text.trim()) return;
    await call("", {
      method: "POST",
      body: JSON.stringify({
        page,
        section: sectionTitle(picked),
        target: snippet(picked),
        selector: pathOf(picked),
        comment: text,
      }),
    });
    setPicked(null);
    setText("");
  };

  const pageItems = items.filter((i) => i.page === page);
  const open = pageItems.filter((i) => i.status === "open");
  const frame = picked ?? (on ? hover : null);
  const fr = frame ? rectOf(frame) : null;
  const pr = picked ? rectOf(picked) : null;

  return (
    <div data-fb-root className="no-print">
      {/* 선택 또는 가리킨 블록 테두리 */}
      {fr && (
        <div
          className="pointer-events-none absolute z-[90] rounded-md outline-2 outline-dashed outline-offset-2 outline-[#e5484d]"
          style={{ top: fr.top, left: fr.left, width: fr.width, height: fr.height }}
        />
      )}

      {/* 저장된 의견 위치 표시 */}
      {pageItems.map((it, n) => {
        const el = it.selector ? document.querySelector(it.selector) : null;
        if (!el) return null;
        const r = rectOf(el);
        return (
          <button
            key={it.id}
            type="button"
            title={it.comment}
            onClick={() => setPanel(true)}
            className={`absolute z-[91] grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[12px] font-[700] text-white shadow ${
              it.status === "open" ? "bg-[#e5484d]" : "bg-[#30a46c]"
            }`}
            style={{ top: r.top, left: r.left + r.width }}
          >
            {n + 1}
          </button>
        );
      })}

      {/* 의견 입력 */}
      {/* 휴대폰 폭에서는 큰 블록을 눌러도 화면 밖에 생기지 않도록 화면 위쪽에 고정한다(키보드에 가리지 않게 위쪽) */}
      {picked && pr && (
        <div
          className={`z-[95] rounded-lg bg-white p-4 text-[14px] text-[#1b2230] shadow-[0_8px_30px_rgb(0_0_0/0.18)] ${
            window.innerWidth < 640 ? "fixed inset-x-2 top-2" : "absolute w-[340px]"
          }`}
          style={
            window.innerWidth < 640
              ? undefined
              : { top: pr.top + Math.min(pr.height, 40) + 8, left: Math.max(8, Math.min(pr.left, window.innerWidth - 360)) }
          }
        >
          <p className="text-[12px] text-[#6b7280]">{sectionTitle(picked) || "섹션 없음"}</p>
          <p className="mt-0.5 line-clamp-2 font-[600]">{snippet(picked) || picked.tagName.toLowerCase()}</p>
          <textarea
            ref={textRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
            }}
            rows={4}
            placeholder="이 블록에 대한 피드백 (⌘+Enter로 저장)"
            className="mt-3 w-full resize-y rounded-md border border-[#d0d4da] p-2 outline-none focus:border-[#388548]"
          />
          <div className="mt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={!parentBlock(picked)}
              onClick={() => {
                const p = parentBlock(picked);
                if (p) setPicked(p);
              }}
              className="rounded-md px-2 py-1 text-[13px] text-[#388548] hover:bg-[#eaf6ec] disabled:text-[#c3c8d0]"
            >
              ↑ 상위 블록
            </button>
            <span className="flex gap-2">
              <button type="button" onClick={() => setPicked(null)} className="rounded-md px-3 py-1 hover:bg-[#f2f3f5]">
                취소
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={!text.trim()}
                className="rounded-md bg-[#388548] px-3 py-1 font-[600] text-white disabled:opacity-40"
              >
                저장
              </button>
            </span>
          </div>
        </div>
      )}

      {/* 의견 목록 */}
      {panel && (
        <aside className="fixed bottom-20 right-4 z-[96] flex max-h-[70vh] w-[360px] flex-col rounded-lg bg-white text-[14px] text-[#1b2230] shadow-[0_8px_30px_rgb(0_0_0/0.18)]">
          <div className="flex items-center justify-between border-b border-[#e5e7eb] px-4 py-3">
            <b>이 페이지 피드백 {pageItems.length}건</b>
            <button type="button" onClick={() => setPanel(false)} className="text-[#6b7280]">
              닫기
            </button>
          </div>
          <ol className="space-y-3 overflow-y-auto p-4">
            {pageItems.length === 0 && <li className="text-[#6b7280]">아직 남긴 피드백이 없습니다.</li>}
            {pageItems.map((it, n) => (
              <li key={it.id} className="rounded-md bg-[#f5f6f8] p-3">
                <p className="text-[12px] text-[#6b7280]">
                  {n + 1}. {it.section || "섹션 없음"} / {it.status === "open" ? "대기" : "반영됨"}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[12px] text-[#6b7280]">{it.target}</p>
                <p className="mt-1 whitespace-pre-wrap">{it.comment}</p>
                {it.reply && <p className="mt-2 rounded bg-[#e9f7ef] p-2 text-[13px]">답변: {it.reply}</p>}
                <div className="mt-2 flex gap-3 text-[12px]">
                  <button
                    type="button"
                    className="text-[#388548]"
                    onClick={() =>
                      call(`/${it.id}`, { method: "PATCH", body: JSON.stringify({ status: it.status === "open" ? "resolved" : "open" }) })
                    }
                  >
                    {it.status === "open" ? "반영됨으로 표시" : "다시 열기"}
                  </button>
                  <button type="button" className="text-[#e5484d]" onClick={() => call(`/${it.id}`, { method: "DELETE" })}>
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      )}

      {/* 하단 버튼 */}
      <div className="fixed bottom-4 right-4 z-[97] flex items-center gap-2">
        {error && <p className="max-w-[260px] rounded-md bg-[#fff1f0] px-3 py-2 text-[12px] text-[#c62a2f] shadow">{error}</p>}
        <button
          type="button"
          onClick={() => setPanel((v) => !v)}
          className="rounded-full bg-white px-4 py-2 text-[14px] font-[600] text-[#1b2230] shadow-[0_4px_14px_rgb(0_0_0/0.15)]"
        >
          목록 {open.length > 0 && <span className="text-[#e5484d]">{open.length}</span>}
        </button>
        <button
          type="button"
          onClick={() => {
            setOn((v) => !v);
            setPicked(null);
            setHover(null);
          }}
          className={`rounded-full px-4 py-2 text-[14px] font-[600] text-white shadow-[0_4px_14px_rgb(0_0_0/0.15)] ${
            on ? "bg-[#e5484d]" : "bg-[#1b2230]"
          }`}
        >
          {on ? "피드백 모드 끄기 (Esc)" : "피드백 남기기"}
        </button>
      </div>
    </div>
  );
}
