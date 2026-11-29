"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/**
 * The project form as it will look. In the mockup round it sends nothing:
 * pressing Send says so plainly, so nobody thinks a message went out.
 */
export function ProjectFormPreview({ idPrefix }: { idPrefix: string }) {
  const [notice, setNotice] = useState("");
  const field = "mt-1 w-full rounded-token border border-line bg-surface px-3 py-3 text-ink";
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setNotice("This early look does not send messages yet. The real form arrives in the build.");
      }}
    >
      <div>
        <label htmlFor={`${idPrefix}-name`} className="font-semibold">
          Your name
        </label>
        <input id={`${idPrefix}-name`} name="name" autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-reach`} className="font-semibold">
          Email or phone
        </label>
        <input id={`${idPrefix}-reach`} name="reach" autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-idea`} className="font-semibold">
          What are you thinking of?
        </label>
        <textarea id={`${idPrefix}-idea`} name="idea" rows={3} className={field} />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-token bg-accent px-6 font-semibold text-on-accent"
        >
          Send
        </button>
        <a href={site.contact.callUrl} className="inline-flex min-h-11 items-center font-semibold underline">
          {site.contact.callLabel}
        </a>
      </div>
      <p role="status" className="min-h-6 text-sm text-muted">
        {notice}
      </p>
    </form>
  );
}
