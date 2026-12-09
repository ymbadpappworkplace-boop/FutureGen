"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A native <details> panel that also opens when the page is visited with `#id`,
 *  or when a link to `#id` is clicked. Style the open state with `group-open:`. */
export function HashDetails({ id, summary, children, className = "" }: { id: string; summary: ReactNode; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const open = () => {
      if (ref.current) ref.current.open = true;
    };
    const onHash = () => {
      if (window.location.hash === `#${id}`) open();
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(`a[href$="#${id}"]`)) open();
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [id]);

  return (
    <details ref={ref} id={id} className={`group scroll-mt-24 ${className}`}>
      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">{summary}</summary>
      {children}
    </details>
  );
}
