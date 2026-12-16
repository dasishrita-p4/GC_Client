import { useCallback, useEffect, useMemo, useState } from "react";
import { EXAMS_STORAGE_KEY, isExam, type Exam } from "../lib/exams";
import { readStorage } from "../lib/storage";
import { useStoredState } from "./useStoredState";

const isList = (value: unknown): value is unknown[] => Array.isArray(value);

function canStore() {
  try {
    const probe = `${EXAMS_STORAGE_KEY}_probe`;
    localStorage.setItem(probe, "1");
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function useExams() {
  // Entries are checked one by one, so a single damaged entry does not hide the rest.
  const [stored, setStored] = useStoredState<unknown[]>(EXAMS_STORAGE_KEY, [], isList);
  const [persists] = useState(canStore);
  const exams = useMemo(() => stored.filter(isExam), [stored]);

  // Keeps two open tabs in step, so saving in one does not undo a change made in the other.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === EXAMS_STORAGE_KEY || event.key === null) setStored(readStorage<unknown[]>(EXAMS_STORAGE_KEY, [], isList));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [setStored]);

  const save = useCallback(
    (exam: Exam) =>
      setStored((current) => {
        const list = current.filter(isExam);
        return list.some((item) => item.id === exam.id) ? list.map((item) => (item.id === exam.id ? exam : item)) : [...list, exam];
      }),
    [setStored],
  );

  const remove = useCallback((id: string) => setStored((current) => current.filter(isExam).filter((item) => item.id !== id)), [setStored]);

  return { exams, persists, save, remove };
}
