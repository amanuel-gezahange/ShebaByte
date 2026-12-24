"use client";
import { useState } from "react";

const LONG = 150;

/** A review quote cut to a few lines, with a Read more / Show less toggle when it is long. */
export default function ReviewQuote({ text, lines = 4, className = "" }: { text: string; lines?: number; className?: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > LONG;
  return (
    <div className="flex flex-1 flex-col items-start">
      <blockquote className={`break-words leading-relaxed text-fg ${className}`} style={open || !long ? undefined : { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: lines, overflow: "hidden" }}>{text}</blockquote>
      {long && <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="link mt-2 text-sm">{open ? "Show less" : "Read more"}</button>}
    </div>
  );
}
