import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe, Megaphone, PenTool, ArrowLeft, Target, BarChart3, Sparkles, Bot } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Corevix Digital — التسويق الرقمي بنتائج حقيقية" },
      { name: "description", content: "خدمات تسويق رقمي متكاملة: تصميم مواقع، إعلانات ممولة، كتابة محتوى تسويقي، واستراتيجيات نمو." },
    ],
  }),
  component: HomePage,
});

const topServices = [
  { icon: Globe, title: "تصميم وتطوير المواقع", desc: "مواقع احترافية سريعة، متجاوبة، ومُهيأة لمحركات البحث تعكس هوية علامتك التجارية." },
  { icon: Megaphone, title: "إدارة الحملات الإعلانية", desc: "حملات Google Ads و Facebook و Instagram مدروسة لتحقيق أعلى عائد على الإنفاق." },
  { icon: Bot, title: "شات بوت ذكي للأعمال", desc: "روبوت محادثة يرد على عملائك 24/7 ويغنيك عن توظيف فريق خدمة العملاء بتكلفة أقل بكثير." },
  { icon: PenTool, title: "كتابة محتوى تسويقي", desc: "نصوص إقناعية لصفحات الهبوط والإعلانات تحوّل الزوار إلى عملاء فعليين." },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/10" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-28 lg:py-40 text-center">
          <div className="animate-fade-up flex flex-col items-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-sm border border-white/15">
              <Sparkles className="h-3.5 w-3.5" /> وكالة تسويق رقمي يقودها أحمد ياسين
            </span>
            <h1 className="mt-8 text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
              <span className="block text-transparent bg-clip-text bg-gradient-to-l from-white via-pink-200 to-[var(--color-pink)] drop-shadow-[0_2px_20px_rgba(236,72,153,0.25)]">
                Corevix Digital
              </span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl font-semibold text-white/90">
              ننمّي علامتك التجارية بـ<span className="text-white bg-[var(--color-pink)]/80 px-2 mx-1 rounded">استراتيجيات حقيقية</span>
            </p>
            <p className="mt-6 text-base sm:text-lg text-primary-foreground/75 leading-relaxed max-w-2xl">
              نساعد الشركات والمنتجات على الوصول للعملاء الصحيحين عبر تصميم مواقع احترافية، إدارة إعلانات مدروسة، شات بوت ذكي، ومحتوى تسويقي يبيع — بدون وعود مبالغ فيها.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white text-primary px-7 py-3.5 font-semibold shadow-elegant hover:bg-white/90 hover:scale-105 transition-all">
                اطلب خدمة الآن <ArrowLeft className="h-4 w-4" />
              </Link>
              <a href="https://wa.me/213662891761" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition">
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold">خدماتنا الأساسية</h2>
            <p className="mt-4 text-muted-foreground">
              نقدم حلولاً تسويقية متكاملة مصممة لتحقيق نمو فعلي وقابل للقياس لأعمالك.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {topServices.map((s, i) => (
              <div key={s.title}
                className="group relative bg-gradient-card rounded-2xl p-7 shadow-card-soft border border-border/60 hover:-translate-y-1 hover:shadow-elegant hover:border-primary/30 transition-all"
                style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-accent text-white shadow-glow mb-5 group-hover:scale-110 transition-transform">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              عرض جميع الخدمات <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-secondary/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-3">
          {[
            { icon: Target, title: "تركيز على النتائج", desc: "نقيس كل حملة بمؤشرات أداء واضحة، لا تخمين ولا وعود فارغة." },
            { icon: BarChart3, title: "قرارات مبنية على البيانات", desc: "نحلل سلوك جمهورك ونحسّن باستمرار لتحقيق أفضل عائد ممكن." },
            { icon: Sparkles, title: "شفافية كاملة", desc: "تقارير منتظمة وتواصل مباشر — تعرف بالضبط أين تذهب ميزانيتك." },
          ].map((f) => (
            <div key={f.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">جاهز لرفع مستوى تسويقك الرقمي؟</h2>
          <p className="mt-4 text-muted-foreground">احصل على استشارة مجانية لمناقشة أهداف عملك ووضع خطة عمل مبدئية.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-semibold text-primary-foreground shadow-elegant hover:bg-primary/90 transition">
            ابدأ مشروعك معنا <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
