"use client";

import { useRef, useState, type FormEvent } from "react";

const sample = {
  scope: "Fit out two floors for office use, including partitions and electrical works.",
  location: "Abuja",
  timing: "Site visit next month",
};

const fieldClass = "mt-2 w-full rounded-lg border border-zinc-300 p-3 text-base text-zinc-900 focus:outline-primary";

export default function ContactPage() {
  const [brief, setBrief] = useState(sample);
  const [review, setReview] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReview(true);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function edit() {
    setReview(false);
    requestAnimationFrame(() => firstField.current?.focus());
  }

  return (
    <section className="mx-auto max-w-3xl px-5 pb-20 pt-32 sm:pt-40">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wide">GITS construction demo</p>
      <h1 className="mb-4 font-serif text-4xl sm:text-5xl">Prepare a project brief</h1>
      <p className="mb-8 max-w-xl">Try the sample project below. Your edits stay on this page. The preview shows what an estimator could receive.</p>
      <div className="rounded-2xl bg-white p-6 text-zinc-900 sm:p-10">
        {review ? (
          <>
            <h2 ref={heading} tabIndex={-1} className="mb-5 text-2xl font-semibold">Estimator preview</h2>
            <dl className="space-y-4 break-words">
              <div><dt className="font-semibold">Site location</dt><dd>{brief.location}</dd></div>
              <div><dt className="font-semibold">Target timing</dt><dd>{brief.timing}</dd></div>
              <div><dt className="font-semibold">Scope of work</dt><dd className="whitespace-pre-wrap">{brief.scope}</dd></div>
            </dl>
            <button onClick={edit} className="mt-6 rounded-full border border-zinc-700 px-5 py-2">Edit brief</button>
          </>
        ) : (
          <form onSubmit={preview} className="space-y-5">
            <label className="block font-medium">Site location
              <input ref={firstField} className={fieldClass} required value={brief.location} maxLength={150}
                onChange={event => setBrief({ ...brief, location: event.target.value })} />
            </label>
            <label className="block font-medium">Target timing
              <input className={fieldClass} required value={brief.timing} maxLength={150}
                onChange={event => setBrief({ ...brief, timing: event.target.value })} />
            </label>
            <label className="block font-medium">Scope of work
              <textarea className={fieldClass} required value={brief.scope} rows={4} maxLength={3000}
                onChange={event => setBrief({ ...brief, scope: event.target.value })} />
            </label>
            <button type="submit" className="rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white">Preview estimator brief</button>
          </form>
        )}
      </div>
    </section>
  );
}
