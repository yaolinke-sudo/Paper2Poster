import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { Member } from "../types";
import { DetailSheet } from "./DetailSheet";
import { ProfileCard } from "./ProfileCard";

type Props = {
  deck: Member[];
  onSwipe: (member: Member, action: "connect" | "pass") => void;
  onReset: () => void;
};

export function Discover({ deck, onSwipe, onReset }: Props) {
  const [detail, setDetail] = useState<Member | null>(null);
  const top = deck[0];
  const next = deck[1];

  return (
    <section className="discover">
      <header className="topbar">
        <h1 className="topbar-brand">CIRCLE</h1>
        <span className="topbar-meta">发现 · {deck.length} 位待连接</span>
      </header>

      {top ? (
        <>
          <div className="deck">
            <AnimatePresence>
              {next && (
                <ProfileCard
                  key={next.id + "-bg"}
                  member={next}
                  active={false}
                  onSwipe={() => {}}
                  onOpen={() => {}}
                />
              )}
              <ProfileCard
                key={top.id}
                member={top}
                active
                onSwipe={(dir) => onSwipe(top, dir)}
                onOpen={() => setDetail(top)}
              />
            </AnimatePresence>
          </div>
          <div className="actions">
            <button
              type="button"
              className="action-btn pass"
              aria-label="跳过"
              onClick={() => onSwipe(top, "pass")}
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              className="action-btn connect"
              aria-label="连接"
              onClick={() => onSwipe(top, "connect")}
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                <path
                  d="M8 12h8M12 8v8"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </button>
          </div>
        </>
      ) : (
        <div className="empty-deck">
          <h2>今日圈层已阅完</h2>
          <p>新的受邀成员会陆续出现。也可重置样本卡组继续体验。</p>
          <button type="button" className="text-btn" onClick={onReset}>
            重置样本
          </button>
        </div>
      )}

      <DetailSheet member={detail} onClose={() => setDetail(null)} />
    </section>
  );
}
