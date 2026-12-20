import { ExternalLink } from "lucide-react";
import { LinkedInIcon } from "@/components/book/LinkedInIcon";

const PORTFOLIO_URL = "https://greeneyester-maker.github.io/jose-cabral";
const LINKEDIN_URL = "https://www.linkedin.com/in/jos%C3%A9-cabral-81721a8a";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold">A Revolução dos Dados na Era da IA: o que a máquina absorve e o que sobra para você</p>
          <p className="text-xs text-muted-foreground">
            José Cabral · São Paulo, 2026 · Edição digital interativa — leitura completa na web.
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground/80">
            © 2026 José Cabral. Todos os direitos reservados. Proibida reprodução, obra
            derivada ou mineração de dados/IA sem autorização expressa. Marcas citadas
            pertencem a seus respectivos proprietários.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            Sobre o autor
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de José Cabral"
            title="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
