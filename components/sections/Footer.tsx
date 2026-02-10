import { FOOTER, SITE_CONFIG } from "@/lib/constants";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-warm-900 py-12 text-warm-400">
      <Container>
        <div className="text-center">
          <p className="font-heading text-lg font-bold text-white">
            {SITE_CONFIG.brandName}
          </p>
          <p className="mt-2 text-sm">
            por {SITE_CONFIG.instructorName}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
            {FOOTER.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-3xl border-t border-warm-700 pt-8">
            <p className="text-xs leading-relaxed text-warm-500">
              {FOOTER.disclaimer}
            </p>
          </div>

          <p className="mt-6 text-xs text-warm-600">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. Todos os
            direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
