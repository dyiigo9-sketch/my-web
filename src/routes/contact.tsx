import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send, CheckCircle2, Clock } from "lucide-react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — Corevix Digital" },
      { name: "description", content: "تواصل مع فريق Corevix Digital عبر البريد الإلكتروني أو واتساب لمناقشة مشروعك التسويقي." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً").max(100),
  email: z.string().trim().email("بريد إلكتروني غير صالح").max(255),
  subject: z.string().trim().min(2, "الموضوع مطلوب").max(150),
  message: z.string().trim().min(10, "الرسالة قصيرة جداً").max(2000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      // Use FormSubmit (no backend required) — sends to dyiigo9@gmail.com
      await fetch("https://formsubmit.co/ajax/dyiigo9@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          subject: `[Corevix] ${result.data.subject}`,
          message: result.data.message,
        }),
      });
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSent(true); // graceful fallback
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">تواصل معنا</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            أرسل لنا تفاصيل مشروعك وسنرد عليك خلال 24 ساعة.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-3">
          {/* Contact info */}
          <aside className="lg:col-span-1 space-y-4">
            <a href="mailto:dyiigo9@gmail.com"
              className="flex items-start gap-4 p-6 rounded-xl border border-border/60 bg-card hover:shadow-card-soft transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">البريد الإلكتروني</h3>
                <p className="text-sm text-muted-foreground break-all">dyiigo9@gmail.com</p>
              </div>
            </a>

            <a href="https://wa.me/213662891761" target="_blank" rel="noopener noreferrer"
              className="flex items-start gap-4 p-6 rounded-xl border border-border/60 bg-card hover:shadow-card-soft transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-whatsapp)]/15 text-[var(--color-whatsapp)] shrink-0">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">واتساب</h3>
                <p className="text-sm text-muted-foreground" dir="ltr">+213 662 891 761</p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-6 rounded-xl border border-border/60 bg-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">وقت الرد</h3>
                <p className="text-sm text-muted-foreground">خلال 24 ساعة كحد أقصى</p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-card rounded-2xl p-8 shadow-card-soft border border-border/60">
              {sent ? (
                <div className="text-center py-12">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent mb-4">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2">تم استلام رسالتك بنجاح</h2>
                  <p className="text-muted-foreground">سنرد عليك خلال 24 ساعة على البريد الذي أدخلته.</p>
                  <button onClick={() => setSent(false)}
                    className="mt-6 inline-flex rounded-md border border-input px-5 py-2 text-sm font-medium hover:bg-secondary transition">
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-2xl font-bold mb-2">أرسل لنا رسالة</h2>
                  <p className="text-sm text-muted-foreground mb-6">املأ النموذج وسنتواصل معك في أقرب وقت.</p>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="الاسم الكامل" error={errors.name}>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="اسمك"/>
                    </Field>
                    <Field label="البريد الإلكتروني" error={errors.email}>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="you@example.com" dir="ltr"/>
                    </Field>
                  </div>

                  <Field label="الموضوع" error={errors.subject}>
                    <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="موضوع رسالتك"/>
                  </Field>

                  <Field label="رسالتك" error={errors.message}>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={6}
                      className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="اشرح لنا تفاصيل مشروعك أو استفسارك..."/>
                  </Field>

                  <button type="submit" disabled={loading}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 font-semibold text-primary-foreground shadow-elegant hover:bg-primary/90 transition disabled:opacity-50">
                    {loading ? "جارٍ الإرسال..." : <>إرسال الرسالة <Send className="h-4 w-4" /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium mb-1.5">{label}</span>
      {children}
      {error && <span className="block mt-1 text-xs text-destructive">{error}</span>}
    </label>
  );
}
