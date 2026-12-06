"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  AGE_BANDS,
  DEFAULT_AGE_BAND,
  findAgeBand,
  type AgeBandId,
} from "@/lib/curriculum";

/**
 * 学段上下文
 * ==========
 *
 * 记录学习者所处的**年龄段**——平台面向全球华人，学制各不相同，
 * 所以按年龄分档（6–10 / 10–14 / 14–18）比按年级分档更普适。
 *
 * ⛔ 与 ``lib/curriculum.ts`` 的 ``AGE_BANDS`` 共用同一份定义——
 *    课程目录的年龄段切换条与这里永远一致。
 *
 * ⛔ **默认落在「10–14岁 初中」**——19 门数学课现在都在初中段。
 */

/** 存储键。 */
const STORAGE_KEY = "classique:age-band";

interface AgeBandValue {
  /** 当前学段 id。 */
  band: AgeBandId;
  /** 选一个学段。 */
  setBand: (id: AgeBandId) => void;
  /** 是否已经选过（决定要不要弹引导卡）。 */
  onboarded: boolean;
  /** 标记引导已完成。 */
  markOnboarded: () => void;
  /** 当前学段的元信息。 */
  option: (typeof AGE_BANDS)[number] | null;
  /** 「10–14岁 · 初中」这样的展示串。 */
  label: string;
}

const AgeBandContext = createContext<AgeBandValue | null>(null);

/** 读本地存的学段。 */
function readStoredBand(): AgeBandId {
  if (typeof window === "undefined") return DEFAULT_AGE_BAND;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw && AGE_BANDS.some((b) => b.id === raw)) return raw as AgeBandId;
  } catch {
    /* 隐私模式——忽略 */
  }
  return DEFAULT_AGE_BAND;
}

export function AgeBandProvider({ children }: { children: ReactNode }) {
  const [band, setBandState] = useState<AgeBandId>(DEFAULT_AGE_BAND);
  const [onboarded, setOnboarded] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // 挂载后读取——SSR 阶段没有 localStorage。
  useEffect(() => {
    const stored = readStoredBand();
    setBandState(stored);
    setOnboarded(true);
    setHydrated(true);
  }, []);

  const setBand = useCallback((id: AgeBandId) => {
    setBandState(id);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* 隐私模式下可能不可写——忽略 */
    }
  }, []);

  const markOnboarded = useCallback(() => {
    setOnboarded(true);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(`${STORAGE_KEY}.onboarded`, "1");
    } catch {
      /* 忽略 */
    }
  }, []);

  const value = useMemo<AgeBandValue>(() => {
    const option = findAgeBand(band);
    return {
      band,
      setBand,
      onboarded: onboarded || hydrated === false ? onboarded : onboarded,
      markOnboarded,
      option,
      label: `${option.ageZh} · ${option.nameZh}`,
    };
  }, [band, setBand, onboarded, hydrated, markOnboarded]);

  return (
    <AgeBandContext.Provider value={value}>{children}</AgeBandContext.Provider>
  );
}

/** 读学段上下文。 */
export function useAgeBand(): AgeBandValue {
  const context = useContext(AgeBandContext);
  const fallback = useMemo<AgeBandValue>(
    () => ({
      band: DEFAULT_AGE_BAND,
      setBand: () => {},
      onboarded: true,
      markOnboarded: () => {},
      option: findAgeBand(DEFAULT_AGE_BAND),
      label: "",
    }),
    [],
  );
  return context ?? fallback;
}
