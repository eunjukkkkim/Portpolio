"use client";

// 화면 문구 직접 수정 (개발 서버 전용, layout에서 development일 때만 렌더링).
// 수정 모드를 켜고 문장을 클릭하면 그 자리에서 고칠 수 있다. 저장하면 scripts/feedback-server.mjs(POST /edit)가
// src 안에서 똑같은 문구를 찾아 바꾸고, 개발 서버가 변경을 감지하면 화면이 저절로 바뀐다. PDF는 npm run pdf로 따로 다시 만든다.
import { useEffect, useRef, useState } from "react";

const api = () => `http://${window.location.hostname}:3101/edit`;
const TEXT = "p, li, h1, h2, h3, h4, dt, dd, span, a, td, th, figcaption, strong";
const ROOT = "[data-fb-root]";

function textBlockOf(el: Element | null): Element | null {
  const b = el?.closest(TEXT) ?? null;
  return b && !b.closest(ROOT) && b.closest("main") && (b.textContent ?? "").trim() ? b : null;
}

const clean = (el: Element) => (el.textContent ?? "").replace(/\s+/g, " ").trim();

function rectOf(el: Element) {
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, left: r.left + window.scrollX, width: r.width, height: r.height };
}

export function TextEditLayer() {
  const [on, setOn] = useState(false);
  const [hover, setHover] = useState<Element | null>(null);
  const [picked, setPicked] = useState<Element | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState("");
  const [many, setMany] = useState<{ total: number; files: string[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const [, force] = useState(0);
  const ref = useRef<HTMLTextAreaElement>(null);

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
      if (!picked) setHover(textBlockOf(e.target as Element));
    };
    const click = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(ROOT)) return;
      const b = textBlockOf(t);
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      const text = clean(b);
      setPicked(b);
      setFrom(text);
      setTo(text);
      setMsg("");
      setMany(null);
      setTimeout(() => ref.current?.focus(), 0);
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

  const save = async (all = false) => {
    setBusy(true);
    try {
      const res = await fetch(api(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, all }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 409) {
        setMany({ total: body.total, files: body.files });
        setMsg(body.error);
      } else if (!res.ok) {
        setMsg(body.error ?? `저장하지 못했습니다 (${res.status})`);
      } else {
        setMsg(`저장했습니다 (${body.total}곳). 몇 초 뒤 화면에 반영됩니다.`);
        setTimeout(() => setPicked(null), 1500);
      }
    } catch {
      setMsg("피드백 서버에 연결하지 못했습니다. 터미널에서 npm run feedback 을 실행해 주세요.");
    } finally {
      setBusy(false);
    }
  };

  const frame = picked ?? (on ? hover : null);
  const fr = frame ? rectOf(frame) : null;
  const pr = picked ? rectOf(picked) : null;
  const narrow = typeof window !== "undefined" && window.innerWidth < 640;

  return (
    <div data-fb-root className="no-print">
      {fr && (
        <div
          className="pointer-events-none absolute z-[90] rounded-sm outline-2 outline-offset-2 outline-[#388548]"
          style={{ top: fr.top, left: fr.left, width: fr.width, height: fr.height }}
        />
      )}

      {picked && pr && (
        <div
          className={`z-[95] rounded-lg bg-white p-4 text-[14px] text-[#1b2230] shadow-[0_8px_30px_rgb(0_0_0/0.18)] ${
            narrow ? "fixed inset-x-2 top-2" : "absolute w-[460px]"
          }`}
          style={narrow ? undefined : { top: pr.top + pr.height + 8, left: Math.max(8, Math.min(pr.left, window.innerWidth - 480)) }}
        >
          <p className="text-[12px] text-[#6b7280]">문구 수정 (⌘+Enter 저장, Esc 닫기)</p>
          <textarea
            ref={ref}
            value={to}
            onChange={(e) => {
              setTo(e.target.value);
              setMany(null);
              setMsg("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                save();
              }
            }}
            rows={Math.min(8, Math.max(3, Math.ceil(to.length / 40)))}
            className="mt-2 w-full resize-y rounded-md border border-[#d0d4da] p-2 leading-relaxed outline-none focus:border-[#388548]"
          />
          {msg && <p className={`mt-2 text-[13px] ${msg.startsWith("저장했습니다") ? "text-[#388548]" : "text-[#c62a2f]"}`}>{msg}</p>}
          {many && <p className="mt-1 text-[12px] text-[#6b7280]">{many.files.join(", ")}</p>}
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setPicked(null)} className="rounded-md px-3 py-1 hover:bg-[#f2f3f5]">
              취소
            </button>
            {many ? (
              <button type="button" disabled={busy} onClick={() => save(true)} className="rounded-md bg-[#388548] px-3 py-1 font-[600] text-white disabled:opacity-40">
                {many.total}곳 모두 바꾸기
              </button>
            ) : (
              <button
                type="button"
                disabled={busy || !to.trim() || to.trim() === from}
                onClick={() => save()}
                className="rounded-md bg-[#388548] px-3 py-1 font-[600] text-white disabled:opacity-40"
              >
                저장
              </button>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setOn((v) => !v);
          setPicked(null);
          setHover(null);
        }}
        className={`fixed bottom-16 right-4 z-[97] rounded-full px-4 py-2 text-[14px] font-[600] shadow-[0_4px_14px_rgb(0_0_0/0.15)] ${
          on ? "bg-[#388548] text-white" : "bg-white text-[#1b2230]"
        }`}
      >
        {on ? "문구 수정 끄기 (Esc)" : "문구 수정"}
      </button>
    </div>
  );
}
