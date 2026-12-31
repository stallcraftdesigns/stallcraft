"use client";

import { useEffect, useState } from "react";
import { site, stallTypes } from "@/lib/site";
import { blank, setBrand, useBrand } from "./brand";

async function post(path, body) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Request failed with ${response.status}`);
}

function useSend(send) {
  const [state, setState] = useState("idle");
  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState("sending");
    try {
      await send(Object.fromEntries(new FormData(form)));
      form.reset();
      setState("sent");
    } catch (error) {
      console.error(error);
      setState("failed");
    }
  };
  return [state, onSubmit];
}

const Field = ({ label, hint, as: Tag = "input", ...props }) => (
  <label className="field">
    <span>{label}{hint && <small>{hint}</small>}</span>
    <Tag {...props} />
  </label>
);

export function QuoteForm() {
  const brand = useBrand();
  const [plot, setPlot] = useState({ type: "", size: "" });

  // Arriving from the stall planner carries the plot across
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const type = stallTypes.find((item) => item.key === query.get("type"));
    const [w, d] = [Number(query.get("w")), Number(query.get("d"))];
    if (type) setPlot((now) => ({ ...now, type: type.name, size: w > 0 && d > 0 ? `${w} x ${d} m` : "" }));
  }, []);

  const [state, onSubmit] = useSend(async ({ name, email, phoneNo, company, stall, size, show, message }) => {
    // The leads table has one message column, so the brief is written into it.
    const brief = [["Brand", company], ["Brand colour", company && brand.color !== blank.color && brand.color], ["Stall", stall], ["Size", size], ["Show", show]].filter(([, value]) => value).map(([key, value]) => `${key}: ${value}`);
    await post("/api/routes/leads", {
      name,
      email,
      phoneNo: phoneNo.trim(),
      message: [...brief, message].filter(Boolean).join("\n"),
      status: "new",
    });
    setPlot({ type: "", size: "" });
    setBrand(blank);
  });

  return (
    <form className="form" onSubmit={onSubmit}>
      <Field label="Your name" name="name" autoComplete="name" required maxLength={100} />
      <Field label="Phone" name="phoneNo" type="tel" autoComplete="tel" required pattern="[0-9+\s\-]{10,16}" title="10 digits, or include your country code" />
      <Field label="Email" name="email" type="email" autoComplete="email" required maxLength={200} />
      <Field label="Brand or company" hint="optional" name="company" autoComplete="organization" maxLength={100} value={plot.company ?? brand.name} onChange={(event) => setPlot({ ...plot, company: event.target.value })} />
      <Field label="Show and dates" hint="optional" name="show" maxLength={150} />
      <Field as="select" label="Stall type" hint="optional" name="stall" value={plot.type} onChange={(event) => setPlot({ ...plot, type: event.target.value })}>
        <option value="">Not sure yet</option>
        {stallTypes.map((item) => <option key={item.key}>{item.name}</option>)}
      </Field>
      <Field label="Plot size" hint="optional" name="size" placeholder="6 x 6 m" maxLength={60} value={plot.size} onChange={(event) => setPlot({ ...plot, size: event.target.value })} />
      <div className="form__wide"><Field as="textarea" label="What should the stall do for you?" name="message" rows={5} required maxLength={3000} /></div>
      <button className="btn btn--orange" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send enquiry"}</button>
      <p role="status" className="form__note">
        {state === "sent" && "Enquiry sent. We will call or email you back."}
        {state === "failed" && <>Your enquiry did not go through. Try again, or call <a href={site.phones[0].href}>{site.phones[0].label}</a>.</>}
      </p>
    </form>
  );
}

export function TestimonialForm() {
  const [state, onSubmit] = useSend(({ name, email, message }) =>
    post("/api/routes/testimonials", { name, email, message, status: "inactive" }));

  return (
    <form className="form" onSubmit={onSubmit}>
      <Field label="Your name" name="name" autoComplete="name" required maxLength={100} />
      <Field label="Email" hint="not published" name="email" type="email" autoComplete="email" required maxLength={200} />
      <div className="form__wide"><Field as="textarea" label="How did it go?" name="message" rows={5} required maxLength={2000} /></div>
      <button className="btn btn--orange" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send feedback"}</button>
      <p role="status" className="form__note">
        {state === "sent" && "Feedback sent. It will appear here once we have reviewed it."}
        {state === "failed" && "Your feedback did not go through. Check your connection and try again."}
      </p>
    </form>
  );
}
