import { useState } from "react";
import { CirclePanel } from "./components/CirclePanel";
import { Discover } from "./components/Discover";
import { Landing } from "./components/Landing";
import { MatchModal } from "./components/MatchModal";
import { ProfilePanel } from "./components/ProfilePanel";
import { useNetwork } from "./hooks/useNetwork";
import type { Tab } from "./types";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [tab, setTab] = useState<Tab>("discover");
  const { deck, connections, mutualIds, swipe, matchFlash, dismissMatch, reset } =
    useNetwork();

  if (!entered) {
    return <Landing onEnter={() => setEntered(true)} />;
  }

  return (
    <div className="app-shell">
      <main className="app-main">
        {tab === "discover" && (
          <Discover deck={deck} onSwipe={swipe} onReset={reset} />
        )}
        {tab === "circle" && (
          <CirclePanel connections={connections} mutualIds={mutualIds} />
        )}
        {tab === "profile" && <ProfilePanel />}
      </main>

      <nav className="nav" aria-label="主导航">
        <button
          type="button"
          className={tab === "discover" ? "active" : undefined}
          onClick={() => setTab("discover")}
        >
          <span className="nav-mark">◎</span>
          发现
        </button>
        <button
          type="button"
          className={tab === "circle" ? "active" : undefined}
          onClick={() => setTab("circle")}
        >
          <span className="nav-mark">{connections.length || "○"}</span>
          圈层
        </button>
        <button
          type="button"
          className={tab === "profile" ? "active" : undefined}
          onClick={() => setTab("profile")}
        >
          <span className="nav-mark">人</span>
          档案
        </button>
      </nav>

      <MatchModal member={matchFlash} onClose={dismissMatch} />
    </div>
  );
}
