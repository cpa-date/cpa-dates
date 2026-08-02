"use client";

import { useState } from "react";
import { MessageCircleHeart, Send, CheckCircle2 } from "lucide-react";

export default function MessagePanel({ firstName }: { firstName: string }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-verified/30 bg-verified-tint px-4 py-3.5 text-sm font-medium text-verified">
        <CheckCircle2 className="h-4 w-4" />
        Message sent to {firstName}. They typically reply within a day.
      </div>
    );
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-rose-deep"
      >
        <MessageCircleHeart className="h-4 w-4" />
        Message {firstName}
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (message.trim()) setSent(true);
      }}
      className="space-y-2 rounded-xl border border-border bg-surface p-3"
    >
      <textarea
        autoFocus
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={`Say hello to ${firstName}...`}
        rows={3}
        className="w-full resize-none rounded-lg border border-border bg-canvas p-2.5 text-sm text-ink placeholder:text-ink-soft/70 focus:border-rose"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={!message.trim()}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-rose px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" />
          Send message
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-ink-soft hover:text-ink"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
