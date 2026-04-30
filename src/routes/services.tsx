import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe, Megaphone, PenTool, TrendingUp, ArrowLeft, Check, Bot } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا — Corevix Digital" },
      { name: "description", content: "تصميم مواقع، إدارة إعلانات Google و Facebook و Instagram، كتابة محتوى تسويقي، واستراتيجيات تسويق رقمي شاملة." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Globe,
    title: "تصميم وتطوير مواقع إلكترونية",
    desc: "نُصمم ونطوّر مواقع احترافية للشركات تجمع بين الأداء العالي والتصميم الجذاب. كل موقع متجاوب مع جميع الأجهزة، مُحسّن لسرعة التحميل، ومُهيأ لمحركات البحث.",
    points: ["مواقع تعريفية للشركات", "متاجر إلكترونية", "صفحات هبوط لحملات إعلانية", "تحسين SEO تقني"],
  },
  {
    icon: Megaphone,
    title: "إدارة الحملات الإعلانية",
    desc: "نُدير حملاتك الممولة على Google Ads و Facebook و Instagram بمنهجية مدروسة تركز على تحقيق أعلى عائد ممكن على الإنفاق الإعلاني.",
    points: ["إعلانات Google Ads (بحث/شبكة عرض)", "حملات Meta Ads (Facebook & Instagram)", "استهداف دقيق للجمهور", "تقارير شفافة دورية"],
  },
  {
    icon: Bot,
    title: "شات بوت ذكي للأعمال",
    desc: "نطوّر روبوت محادثة ذكي يرد على استفسارات عملائك على الموقع، واتساب، أو فيسبوك على مدار الساعة، ويغنيك عن توظيف فريق خدمة عملاء بتكلفة أقل بكثير وكفاءة أعلى.",
    points: ["رد آلي 24/7 على عملائك", "يدعم العربية والفرنسية والإنجليزية", "تكامل مع واتساب وميسنجر والموقع", "توفير تكاليف الموظفين"],
  },
  {
    icon: PenTool,
    title: "كتابة المحتوى التسويقي",
    desc: "نكتب نصوصاً إقناعية لصفحات الهبوط، الإعلانات، والمحتوى التسويقي بأسلوب يخاطب جمهورك ويحوّل الاهتمام إلى مبيعات فعلية.",
    points: ["نصوص إعلانية (Ad Copy)", "محتوى صفحات الهبوط", "وصف المنتجات", "محتوى البريد الإلكتروني"],
  },
  {
    icon: TrendingUp,
    title: "استراتيجيات تسويق رقمي شاملة",
    desc: "نضع لك خطة تسويقية كاملة تجمع بين القنوات المختلفة لزيادة المبيعات والوعي بالعلامة التجارية بشكل مدروس وقابل للقياس.",
    points: ["تحليل السوق والمنافسين", "خطة تسويقية مكتوبة", "اختيار القنوات الأنسب", "متابعة وتحسين مستمر"],
  },
];

function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">خدماتنا التسويقية</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            حلول تسويق رقمي مصممة لاحتياجات الشركات الجادة في النمو.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.title}
              className="bg-gradient-card rounded-2xl p-8 shadow-card-soft border border-border/60 hover:shadow-elegant transition">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow mb-5">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold mb-3">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
              <ul className="space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-semibold text-primary-foreground shadow-elegant hover:bg-primary/90 transition">
            ناقش مشروعك معنا <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
