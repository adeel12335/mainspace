"use client";

import { useEffect, useState } from "react";

export type ToastInput = {
  tone: "ok" | "err";
  title: string;
  text?: string;
};

type ToastItem = ToastInput & { id: number };

let items: ToastItem[] = [];
const listeners = new Set<(next: ToastItem[]) => void>();
let seq = 0;

function emit() {
  const snapshot = items;
  listeners.forEach((listener) => listener(snapshot));
}

export function dismissToast(id: number) {
  items = items.filter((item) => item.id !== id);
  emit();
}

export function toast(input: ToastInput) {
  const id = ++seq;
  items = [...items, { ...input, id }].slice(-4);
  emit();
  window.setTimeout(() => dismissToast(id), 6400);
  return id;
}

export function Toaster() {
  const [current, setCurrent] = useState<ToastItem[]>([]);

  useEffect(() => {
    listeners.add(setCurrent);
    setCurrent(items);
    return () => {
      listeners.delete(setCurrent);
    };
  }, []);

  if (!current.length) return null;

  return (
    <div className="toaster">
      {current.map((item) => (
        <div
          className={item.tone === "err" ? "toast toast--err" : "toast toast--ok"}
          key={item.id}
          role={item.tone === "err" ? "alert" : "status"}
        >
          <div>
            <strong>{item.title}</strong>
            {item.text ? <p>{item.text}</p> : null}
          </div>
          <button type="button" aria-label="Dismiss" onClick={() => dismissToast(item.id)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
