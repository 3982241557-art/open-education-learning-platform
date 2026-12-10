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
import { DEFAULT_SUBJECT, type SubjectId } from "@/lib/curriculum";

/**
 * 学科上下文
 * ==========
 *
 * 记录学习者当前查看的**学科**（《万物皆数学》/《语言即世界》）。
 *
 * ⛔ **目录页、成长与荣誉页、侧栏进度共用这一个真相源**——
 *    切到「语言即世界」后，其他页面不会再显示数学的课数。
 *
 * ⛔ **数学与语文的数据完全独立**——
 *    语文板块目前 0 课，预留好后续导入的结构。
 */

/** 存储键。 */
const STORAGE_KEY = "classique:subject";

interface SubjectValue {
  /** 当前学科 id。 */
  subject: SubjectId;
  /** 选一个学科。 */
  setSubject: (id: SubjectId) => void;
}

const SubjectContext = createContext<SubjectValue | null>(null);

/** 读本地存的学科。 */
function readStoredSubject(): SubjectId {
  if (typeof window === "undefined") return DEFAULT_SUBJECT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "math" || raw === "language") return raw;
  } catch {
    /* 隐私模式——忽略 */
  }
  return DEFAULT_SUBJECT;
}

export function SubjectProvider({ children }: { children: ReactNode }) {
  const [subject, setSubjectState] = useState<SubjectId>(DEFAULT_SUBJECT);

  // 挂载后读取——SSR 阶段没有 localStorage。
  useEffect(() => {
    setSubjectState(readStoredSubject());
  }, []);

  const setSubject = useCallback((id: SubjectId) => {
    setSubjectState(id);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* 隐私模式下可能不可写——忽略 */
    }
  }, []);

  const value = useMemo<SubjectValue>(
    () => ({ subject, setSubject }),
    [subject, setSubject],
  );

  return (
    <SubjectContext.Provider value={value}>{children}</SubjectContext.Provider>
  );
}

/** 读学科上下文。 */
export function useSubject(): SubjectValue {
  const context = useContext(SubjectContext);
  const fallback = useMemo<SubjectValue>(
    () => ({ subject: DEFAULT_SUBJECT, setSubject: () => {} }),
    [],
  );
  return context ?? fallback;
}
