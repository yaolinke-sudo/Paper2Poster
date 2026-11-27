import { useCallback, useMemo, useState } from "react";
import { MEMBERS } from "../data/members";
import type { Member, SwipeAction } from "../types";

const STORAGE_KEY = "circle-network-v1";

type Stored = {
  passed: string[];
  connected: string[];
  /** Simulated mutual connects for demo delight */
  mutual: string[];
};

function load(): Stored {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { passed: [], connected: [], mutual: [] };
    return { passed: [], connected: [], mutual: [], ...JSON.parse(raw) };
  } catch {
    return { passed: [], connected: [], mutual: [] };
  }
}

function save(data: Stored) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useNetwork() {
  const [store, setStore] = useState<Stored>(() => load());
  const [matchFlash, setMatchFlash] = useState<Member | null>(null);

  const seen = useMemo(
    () => new Set([...store.passed, ...store.connected]),
    [store.passed, store.connected],
  );

  const deck = useMemo(
    () => MEMBERS.filter((m) => !seen.has(m.id)),
    [seen],
  );

  const connections = useMemo(
    () => MEMBERS.filter((m) => store.connected.includes(m.id)),
    [store.connected],
  );

  const mutualIds = useMemo(() => new Set(store.mutual), [store.mutual]);

  const swipe = useCallback((member: Member, action: SwipeAction) => {
    setStore((prev) => {
      const next: Stored = {
        passed: [...prev.passed],
        connected: [...prev.connected],
        mutual: [...prev.mutual],
      };
      if (action === "pass") {
        if (!next.passed.includes(member.id)) next.passed.push(member.id);
      } else {
        if (!next.connected.includes(member.id)) next.connected.push(member.id);
        // Demo: roughly half of connects "mutual" for product feel
        const becomesMutual =
          member.id.charCodeAt(1) % 2 === 0 && !next.mutual.includes(member.id);
        if (becomesMutual) {
          next.mutual.push(member.id);
          setMatchFlash(member);
        }
      }
      save(next);
      return next;
    });
  }, []);

  const dismissMatch = useCallback(() => setMatchFlash(null), []);

  const reset = useCallback(() => {
    const empty = { passed: [], connected: [], mutual: [] };
    save(empty);
    setStore(empty);
    setMatchFlash(null);
  }, []);

  return {
    deck,
    connections,
    mutualIds,
    swipe,
    matchFlash,
    dismissMatch,
    reset,
  };
}
