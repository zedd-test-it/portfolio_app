"use client";

import { useState, useCallback } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { useIntersection } from "@/hooks/useIntersection";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string; // 스팸 방지 허니팟
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type SubmitStatus = "idle" | "loading" | "success" | "error";

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  honeypot: "",
};

export const ContactSection = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const { ref, isVisible } = useIntersection({ threshold: 0.1 });

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = "이름을 입력해주세요.";
    if (!form.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "올바른 이메일 형식을 입력해주세요.";
    }
    if (!form.message.trim()) newErrors.message = "메시지를 입력해주세요.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // 에러 즉시 클리어
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 허니팟 체크 (봇 방지)
    if (form.honeypot) return;

    if (!validate()) return;

    setSubmitStatus("loading");

    // 폼 제출 시뮬레이션 (실제 API 연동 시 교체)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setForm(initialForm);
      setTimeout(() => setSubmitStatus("idle"), 4000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 4000);
    }
  };

  const contactInfo = [
    { icon: <Mail size={20} />, label: "이메일", value: profile.email },
    { icon: <Phone size={20} />, label: "전화번호", value: profile.phone },
    { icon: <MapPin size={20} />, label: "위치", value: profile.location },
  ];

  return (
    <section id="contact" className="relative bg-white py-24 dark:bg-slate-950">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Contact"
          subtitle="프로젝트 문의나 제안을 보내주세요"
        />

        <div
          className={`grid gap-12 transition-all duration-700 ease-out md:grid-cols-5 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* 좌측: 연락처 정보 */}
          <div className="md:col-span-2">
            <h3 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">
              연락처 정보
            </h3>
            <div className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-base font-medium text-slate-900 dark:text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* 장식적 그라디언트 카드 */}
            <div className="mt-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 p-6 text-white">
              <h4 className="mb-2 text-lg font-bold">함께 일해요!</h4>
              <p className="text-sm leading-relaxed text-blue-100">
                새로운 프로젝트나 협업 기회에 항상 열려 있습니다. 편하게 연락
                주세요.
              </p>
            </div>
          </div>

          {/* 우측: 문의 폼 */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* 허니팟 (스팸 방지 - 숨김) */}
              <input
                type="text"
                name="honeypot"
                value={form.honeypot}
                onChange={handleChange}
                className="absolute -left-[9999px] opacity-0"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* 이름 */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  이름 <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="홍길동"
                  className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.name
                      ? "border-red-300 dark:border-red-700"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              {/* 이메일 */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  이메일 <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="hello@example.com"
                  className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.email
                      ? "border-red-300 dark:border-red-700"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              {/* 제목 */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  제목
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="문의 제목"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {/* 메시지 */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  메시지 <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="문의 내용을 작성해주세요."
                  className={`w-full resize-none rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.message
                      ? "border-red-300 dark:border-red-700"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {/* 제출 버튼 */}
              <button
                type="submit"
                disabled={submitStatus === "loading"}
                aria-label="문의 보내기"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {submitStatus === "loading" ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
                {submitStatus === "loading" ? "전송 중..." : "보내기"}
              </button>

              {/* 토스트 메시지 */}
              {submitStatus === "success" && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
                  <CheckCircle2 size={18} />
                  메시지가 성공적으로 전송되었습니다!
                </div>
              )}
              {submitStatus === "error" && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400">
                  <AlertCircle size={18} />
                  전송에 실패했습니다. 잠시 후 다시 시도해주세요.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
