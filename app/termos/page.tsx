import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Termos de Uso | Meditação e Atenção Plena",
  description: "Termos de uso do curso Meditação e Atenção Plena.",
};

export default function Termos() {
  return (
    <main className="min-h-screen bg-warm-50">
      <div className="bg-gradient-to-b from-primary-50 to-warm-50 pt-12 pb-8">
        <Container className="text-center">
          <a
            href="/"
            className="inline-block font-heading text-lg font-bold text-primary-700 transition-colors hover:text-primary-600"
          >
            {SITE_CONFIG.brandName}
          </a>
        </Container>
      </div>

      <Container>
        <article className="prose-warm mx-auto max-w-3xl py-12">
          <h1 className="font-heading text-3xl font-bold text-warm-900 md:text-4xl">
            Termos de Uso
          </h1>
          <p className="mt-2 text-sm text-warm-400">
            Última atualização: fevereiro de 2026
          </p>

          <div className="mt-10 space-y-8 text-warm-700 leading-relaxed">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                1. Aceitação dos Termos
              </h2>
              <p>
                Ao acessar e utilizar este site e adquirir o curso{" "}
                <strong>{SITE_CONFIG.brandName}</strong>, você concorda com
                estes Termos de Uso. Caso não concorde com alguma disposição,
                solicitamos que não utilize nossos serviços.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                2. Descrição do Serviço
              </h2>
              <p>
                Oferecemos um curso online de meditação e atenção plena
                (mindfulness), disponibilizado através da plataforma Hotmart.
                O conteúdo inclui videoaulas, áudios de meditação guiada e
                materiais complementares em formato digital.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                3. Acesso ao Curso
              </h2>
              <p>
                Após a confirmação do pagamento, o acesso ao curso é liberado
                imediatamente através da plataforma Hotmart. O acesso é
                pessoal, intransferível e vitalício, respeitando os termos da
                plataforma Hotmart.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                4. Política de Reembolso
              </h2>
              <p>
                Oferecemos garantia incondicional de {SITE_CONFIG.guarantee}.
                Dentro deste prazo, caso não esteja satisfeito, você pode
                solicitar o reembolso integral diretamente pela plataforma
                Hotmart, sem necessidade de justificativa.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                5. Propriedade Intelectual
              </h2>
              <p>
                Todo o conteúdo do curso — incluindo textos, vídeos, áudios,
                imagens e materiais complementares — é protegido por direitos
                autorais e pertence a {SITE_CONFIG.instructorName}. É proibida
                a reprodução, distribuição, compartilhamento ou
                comercialização do conteúdo, total ou parcialmente, sem
                autorização prévia por escrito.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                6. Responsabilidades do Usuário
              </h2>
              <p>O usuário se compromete a:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>Utilizar o conteúdo exclusivamente para uso pessoal;</li>
                <li>Não compartilhar suas credenciais de acesso com terceiros;</li>
                <li>Não reproduzir ou distribuir o conteúdo do curso;</li>
                <li>
                  Fornecer informações verdadeiras e atualizadas no momento da
                  compra.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                7. Isenção de Responsabilidade
              </h2>
              <p>
                O curso tem caráter educacional e informativo. O conteúdo não
                substitui orientação médica, psicológica ou psiquiátrica. Os
                resultados podem variar de pessoa para pessoa e dependem da
                dedicação individual à prática.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                8. Plataforma Hotmart
              </h2>
              <p>
                O processamento de pagamentos e a hospedagem do curso são
                realizados pela Hotmart. Ao realizar a compra, o usuário
                também está sujeito aos{" "}
                <a
                  href="https://www.hotmart.com/legal/pt-BR/terms-of-use"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 underline hover:text-primary-700"
                >
                  termos de uso da Hotmart
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                9. Alterações nos Termos
              </h2>
              <p>
                Reservamo-nos o direito de modificar estes Termos de Uso a
                qualquer momento. Alterações significativas serão comunicadas
                por e-mail aos alunos cadastrados.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                10. Contato
              </h2>
              <p>
                Em caso de dúvidas sobre estes termos, entre em contato
                através da nossa{" "}
                <a
                  href="/contato"
                  className="text-primary-600 underline hover:text-primary-700"
                >
                  página de contato
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-12 text-center">
            <a
              href="/"
              className="text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
            >
              &larr; Voltar para a página principal
            </a>
          </div>
        </article>
      </Container>
    </main>
  );
}
