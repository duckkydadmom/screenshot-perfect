import { useState } from "react";
import type { ReactElement, SubmitEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";

export function ConciergeForm({
  residence = "Private consultation",
}: {
  residence?: string;
}): ReactElement {
  const [draft, setDraft] = useState<string | null>(null);
  function submit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    function field(key: string): string {
      return z.string().catch("").parse(data.get(key));
    }
    const body = `Name: ${field("name")}\nEmail: ${field("email")}\nInterest: ${field("interest")}\nPreferred date: ${field("date")}\n\n${field("message")}`;
    setDraft(
      `mailto:gia@castyliving.com?subject=${encodeURIComponent(residence)}&body=${encodeURIComponent(body)}`,
    );
  }
  if (draft !== null) {
    return (
      <div className="space-y-5">
        <h3 className="font-display text-3xl">A thoughtful beginning.</h3>
        <p className="text-xs leading-6">
          Your inquiry is ready. Open your email app to send it directly to Gia.
        </p>
        <Button asChild variant="outline">
          <a href={draft}>
            Open email inquiry <ArrowUpRight />
          </a>
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setDraft(null);
          }}
        >
          Edit inquiry
        </Button>
      </div>
    );
  }
  return (
    <form className="concierge-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" autoComplete="name" required placeholder="Full name" />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          I’m interested in
          <select name="interest" defaultValue="Buying a residence">
            <option>Buying a residence</option>
            <option>Selling a property</option>
            <option>Design & staging</option>
            <option>Investment advisory</option>
            <option>Private showing</option>
          </select>
        </label>
        <label>
          Preferred date
          <input name="date" type="date" />
        </label>
      </div>
      <label>
        A little about your plans
        <textarea name="message" rows={3} placeholder="Your vision, thoughtfully considered." />
      </label>
      <Button type="submit" variant="outline" className="justify-between">
        Prepare private inquiry <ArrowUpRight />
      </Button>
      <p className="text-[9px] opacity-60">
        Your inquiry will be sent through your email app. A preferred date is not a confirmed
        appointment.
      </p>
    </form>
  );
}
