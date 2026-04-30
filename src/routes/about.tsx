import { createFileRoute, Link } from "@tanstack/react-router";
import { Hexagon, Target, Eye, Zap, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — Corevix Digital" },
      { name: "description", content: "تعرف على أحمد ياسين، مؤسس Corevix Digital ورحلته في عالم التسويق الرقمي." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold">من نحن</h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            القصة وراء Corevix Digital
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-card rounded-2xl p-8 sm:p-12 shadow-card-soft border border-border/60">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow">
                <Hexagon className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">أحمد ياسين</h2>
                <p className="text-muted-foreground">مؤسس Corevix Digital</p>
              </div>
            </div>

            <div className="prose prose-lg max-w-none text-foreground space-y-5 leading-relaxed">
              <p>
                بدأت رحلتي في عالم التسويق الرقمي حين لاحظت أن كثيراً من الشركات الجادة تمتلك منتجات وخدمات ممتازة، لكنها تفتقر للأدوات والاستراتيجية الصحيحة للوصول إلى عملائها.
              </p>
              <p>
                من هنا وُلدت فكرة <strong>Corevix Digital</strong> — وكالة تسويق رقمي تركز على ما يهم فعلاً: نتائج ملموسة وقابلة للقياس، بدون وعود زائفة أو أرقام مبالغ فيها.
              </p>
              <p>
                ما تعلمته هو أن نجاح أي حملة لا يعتمد على الأدوات وحدها، بل على فهم حقيقي للسوق والجمهور المستهدف.
              </p>
              <p>
                مهمتي اليوم هي مساعدة الشركات والمنتجات على النمو رقمياً بطريقة احترافية وشفافة. كل مشروع نتعامل معه يحظى باهتمام شخصي مني مباشرة، لأنني أؤمن أن الجودة لا تأتي إلا بالتركيز.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: Target, title: "رسالتنا", desc: "تمكين الشركات من تحقيق نمو حقيقي عبر تسويق رقمي مدروس." },
              { icon: Eye, title: "رؤيتنا", desc: "أن نكون شريكاً موثوقاً للعلامات التجارية الجادة في رحلتها الرقمية." },
              { icon: Zap, title: "قيمنا", desc: "الشفافية، الجودة، والالتزام بالنتائج — بلا استثناء." },
            ].map((v) => (
              <div key={v.title} className="bg-card rounded-xl p-6 border border-border/60 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 font-semibold text-primary-foreground shadow-elegant hover:bg-primary/90 transition">
              تواصل معنا <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
