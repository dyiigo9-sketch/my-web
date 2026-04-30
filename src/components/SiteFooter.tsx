import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Hexagon } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-gradient-hero text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <Hexagon className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold">Corevix Digital</span>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              وكالة تسويق رقمي تساعد الشركات على النمو من خلال استراتيجيات واقعية ونتائج قابلة للقياس.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link to="/" className="hover:text-white">الرئيسية</Link></li>
              <li><Link to="/services" className="hover:text-white">الخدمات</Link></li>
              <li><Link to="/about" className="hover:text-white">من نحن</Link></li>
              <li><Link to="/contact" className="hover:text-white">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:dyiigo9@gmail.com" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-white">
                  <Mail className="h-4 w-4" /><span>dyiigo9@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/213662891761" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-white">
                  <MessageCircle className="h-4 w-4" /><span dir="ltr">+213 662 891 761</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Corevix Digital — جميع الحقوق محفوظة. تأسست بواسطة أحمد ياسين.
        </div>
      </div>
    </footer>
  );
}
