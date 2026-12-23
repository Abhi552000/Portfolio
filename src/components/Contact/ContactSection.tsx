"use client";

import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Loader2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolioData";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    botcheck: false,
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validateForm = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }

    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address (e.g. name@domain.com).";
    }

    if (trimmedMessage.length < 10) {
      errors.message = "Please enter a short message (at least 10 characters).";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (formData.botcheck) return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setErrorMessage("Form endpoint is not configured right now. Please email me directly.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `Portfolio message from ${formData.name.trim() || "Visitor"}`,
          from_name: formData.name.trim() || "Portfolio Contact Form",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "", botcheck: false });
        setFieldErrors({});
      } else {
        setStatus("error");
        setErrorMessage(
          result.message || "Could not send message. Please try again or email me directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection or email me directly.");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrorMessage("");
    setFieldErrors({});
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            If you&apos;re hiring for a frontend or full-stack role, or want to chat about a project, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 paper-card rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">Direct contact</h3>

            <div className="p-3.5 rounded-xl bg-[#e7edf4] border border-slate-300 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  Email
                </span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-xs sm:text-sm font-mono text-slate-900 hover:text-[#0f766e] break-all block mt-0.5"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-[#f4f7fb] hover:bg-slate-200 border border-slate-300 text-slate-700 hover:text-slate-900 transition-colors shrink-0 cursor-pointer"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? (
                  <CheckCircle2 className="w-4 h-4 text-[#0f766e]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-[#e7edf4] border border-slate-300 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#f4f7fb] border border-slate-300 text-[#1e3a5f] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  Location
                </span>
                <span className="text-sm font-medium text-slate-900">
                  {PERSONAL_INFO.location} (IST / UTC+5:30)
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#e7edf4] hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs sm:text-sm font-medium transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-[#1e3a5f]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#e7edf4] hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs sm:text-sm font-medium transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-slate-900" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 paper-card rounded-2xl p-6 sm:p-7">
            {status === "success" ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-200 text-[#0f766e] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-semibold text-slate-900">Message sent</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thanks for writing in — I&apos;ll get back to you as soon as I can.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e7edf4] hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Send another message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-slate-900">Send a message</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Replies via email</span>
                  </span>
                </div>

                {/* Botcheck Honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={formData.botcheck}
                  onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked })}
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {status === "error" && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">{errorMessage}</p>
                      <p className="text-rose-700 mt-1">
                        Direct email:{" "}
                        <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">
                          {PERSONAL_INFO.email}
                        </a>
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium text-slate-700 block">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={status === "submitting"}
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: undefined });
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#e7edf4] border text-slate-900 text-sm focus:outline-none focus:bg-[#f4f7fb] disabled:opacity-50 transition-colors ${
                        fieldErrors.name
                          ? "border-rose-400 focus:border-rose-500"
                          : "border-slate-300 focus:border-[#0f766e]"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-rose-600">{fieldErrors.name}</p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium text-slate-700 block">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      disabled={status === "submitting"}
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#e7edf4] border text-slate-900 text-sm focus:outline-none focus:bg-[#f4f7fb] disabled:opacity-50 transition-colors ${
                        fieldErrors.email
                          ? "border-rose-400 focus:border-rose-500"
                          : "border-slate-300 focus:border-[#0f766e]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-rose-600">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-slate-700 block">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    disabled={status === "submitting"}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (fieldErrors.message) setFieldErrors({ ...fieldErrors, message: undefined });
                    }}
                    placeholder="Tell me a bit about the role or project..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-[#e7edf4] border text-slate-900 text-sm focus:outline-none focus:bg-[#f4f7fb] disabled:opacity-50 transition-colors resize-none ${
                      fieldErrors.message
                        ? "border-rose-400 focus:border-rose-500"
                        : "border-slate-300 focus:border-[#0f766e]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-xs text-rose-600">{fieldErrors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#1e3a5f] hover:bg-[#162c49] text-[#f4f7fb] font-medium text-sm transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
