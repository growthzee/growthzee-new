"use client";

import { useState } from "react";
import { MessageCircleMore, Phone, X } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const chatLink = whatsappLink("Hi GrowthZee! I need some help with my brand's marketing.");

export function HelpWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className={`help-launcher ${open ? "is-hidden" : ""}`}
        onClick={() => setOpen(true)}
        aria-label="Need help? Open contact options"
        aria-expanded={open}
      >
        <span className="help-widget-avatar" aria-hidden="true" />
        <MessageCircleMore />
      </button>
      <aside className={`help-widget ${open ? "is-open" : ""}`} aria-label="Need help?">
        <div className="help-widget-head">
          <span className="help-widget-avatar" aria-hidden="true" />
          <span>Need help?</span>
          <button className="help-widget-close" onClick={() => setOpen(false)} aria-label="Close">
            <X />
          </button>
        </div>
        <div className="help-widget-actions">
          <a href="tel:+919963832825" className="help-widget-call">
            <Phone />
            Start a call
          </a>
          <a href={chatLink} target="_blank" rel="noopener noreferrer" className="help-widget-chat" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp">
            <MessageCircleMore />
          </a>
        </div>
      </aside>
    </>
  );
}
