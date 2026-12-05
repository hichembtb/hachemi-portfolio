"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { signalCompanion } from "@/components/companion/events";
import {
  Mail,
  Send,
  Check,
  Copy,
  MapPin,
  Clock,
  LoaderCircle,
  Smartphone,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedInIcon } from "@/components/ui/Icons";

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    "bot-field": "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const encode = (data: Record<string, string>) => {
    return Object.keys(data)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
      )
      .join("&");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    // Spam honeypot check (if bot filled hidden field)
    if (formData["bot-field"]) {
      setIsSubmitting(false);
      setIsSubmitted(true);
      return;
    }

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "contact",
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        signalCompanion({ mood: "happy", ms: 2000, say: "Message sent!" });
      } else {
        setErrorMessage(
          "There was an issue delivering your message via Netlify Forms. Please try again or reach out directly by email."
        );
      }
    } catch {
      setErrorMessage(
        "Network connection error. Please check your internet connection or email me directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Info Column */}
      <div className="lg:col-span-5 space-y-6">
        <div className="ui-panel space-y-6 border-t border-fg pt-6">
          <div className="space-y-2">
            <h2 className="display text-xl text-fg">Contact Information</h2>
            <p className="text-sm text-fg-400 leading-relaxed">
              Feel free to reach out directly via email or the contact form for inquiries, freelance projects, or mobile development consulting.
            </p>
          </div>

          {/* Direct Email Card */}
          <div className="flex items-center justify-between gap-3 border-y border-fg/20 py-4">
            <div className="flex items-center gap-3 truncate">
              <div className="py-2 pr-1 text-fg">
                <Mail className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-xs text-fg-400">Email Address</p>
                <p className="text-sm font-medium text-fg truncate">
                  {siteConfig.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="ui-icon-button shrink-0 border border-fg/30 p-2.5 text-fg transition-colors hover:bg-fg hover:text-canvas cursor-pointer"
              aria-label="Copy email to clipboard"
              title="Copy email to clipboard"
            >
              {copiedEmail ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Location & Availability */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm text-fg-300">
              <div className="py-2 pr-1 text-fg">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-fg-400">Location</p>
                <p className="font-medium text-fg">{siteConfig.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-fg-300">
              <div className="py-2 pr-1 text-fg">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-fg-400">Status</p>
                <p className="font-medium text-fg">{siteConfig.status}</p>
              </div>
            </div>
          </div>

          {/* Social Connect */}
          <div className="pt-4 border-t border-fg/[0.08] space-y-3">
            <p className="text-sm font-bold text-fg">
              Profiles & Repositories
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-icon-button inline-flex items-center gap-2 border border-fg/30 px-3.5 py-2 text-xs font-bold text-fg transition-colors hover:bg-fg hover:text-canvas"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-icon-button inline-flex items-center gap-2 border border-fg/30 px-3.5 py-2 text-xs font-bold text-fg transition-colors hover:bg-fg hover:text-canvas"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={siteConfig.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="ui-icon-button inline-flex items-center gap-2 border border-fg/30 px-3.5 py-2 text-xs font-bold text-fg transition-colors hover:bg-fg hover:text-canvas"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Play Store</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Column */}
      <div className="lg:col-span-7">
        <div className="ui-panel border-t border-fg pt-6">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-fg text-canvas flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="display text-2xl text-fg">Message Sent Successfully!</h2>
              <p className="text-fg-300 text-sm max-w-md mx-auto leading-relaxed">
                Thank you, {formData.name || "friend"}! Your message has been delivered through Netlify Forms and I will get back to you shortly.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setErrorMessage(null);
                    setFormData({ name: "", email: "", subject: "", message: "", "bot-field": "" });
                  }}
                  className="btn btn-line text-fg"
                >
                  Send another message
                </button>
                <a
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(formData.subject || "Project Inquiry")}&body=${encodeURIComponent(formData.message)}`}
                  className="btn btn-signal"
                >
                  Open in Email Client
                </a>
              </div>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              action="/__forms.html"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Hidden inputs required for Netlify Forms & Honeypot */}
              <input type="hidden" name="form-name" value="contact" />
              <div className="hidden" aria-hidden="true">
                <label>
                  Don’t fill this out if you are human:{" "}
                  <input
                    name="bot-field"
                    tabIndex={-1}
                    value={formData["bot-field"]}
                    onChange={(e) =>
                      setFormData({ ...formData, "bot-field": e.target.value })
                    }
                  />
                </label>
              </div>

              <div className="space-y-1">
                <h2 className="display text-xl text-fg">Send a Message</h2>
                <p className="text-xs text-fg-400">
                  Fill in the details below and I will respond as soon as possible.
                </p>
              </div>

              {/* Error Message Alert */}
              {errorMessage && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="bg-signal p-4 text-fg text-sm flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold">Unable to send message</p>
                    <p className="mt-0.5">{errorMessage}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-bold text-fg">
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Alex Morgan"
                    className="field"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-bold text-fg">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@example.com"
                    className="field"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-sm font-bold text-fg">
                  Subject / Project Type
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="e.g. Flutter Mobile App Development"
                  className="field"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-bold text-fg">
                  Your Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Describe your project, timeline, or any questions you have..."
                  className="field resize-y"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
                icon={
                  isSubmitting ? (
                    <LoaderCircle className="w-4 h-4 motion-safe:animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )
                }
              >
                {isSubmitting ? "Sending Message..." : "Send Message"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
