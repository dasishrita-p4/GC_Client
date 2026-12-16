import { useCallback, useEffect, useMemo, useState } from "react";
import { STUDY_STORAGE_KEY, isStudyTask, type StudyTask } from "../lib/studyPlanner";
import { readStorage } from "../lib/storage";
import { useStoredState } from "./useStoredState";

const isList = (value: unknown): value is unknown[] => Array.isArray(value);

function canStore() {
  try {
    const probe = `${STUDY_STORAGE_KEY}_probe`;
    localStorage.setItem(probe, "1");
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function useStudyTasks() {
  // Entries are checked one by one, so a single damaged entry does not hide the rest.
  const [stored, setStored] = useStoredState<unknown[]>(STUDY_STORAGE_KEY, [], isList);
  const [persists] = useState(canStore);
  const tasks = useMemo(() => stored.filter(isStudyTask), [stored]);

  // Keeps two open tabs in step, so saving in one does not undo a change made in the other.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STUDY_STORAGE_KEY || event.key === null) setStored(readStorage<unknown[]>(STUDY_STORAGE_KEY, [], isList));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [setStored]);

  /** Replaces the task with the same id, or adds it: at `index` when undoing a delete, otherwise last. */
  const save = useCallback(
    (task: StudyTask, index?: number) =>
      setStored((current) => {
        const list = current.filter(isStudyTask);
        if (list.some((item) => item.id === task.id)) return list.map((item) => (item.id === task.id ? task : item));
        const at = index ?? list.length;
        return [...list.slice(0, at), task, ...list.slice(at)];
      }),
    [setStored],
  );

  const remove = useCallback((id: string) => setStored((current) => current.filter(isStudyTask).filter((task) => task.id !== id)), [setStored]);

  return { tasks, persists, save, remove };
}
