import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Política de Privacidade | Meditação e Atenção Plena",
  description:
    "Política de privacidade do curso Meditação e Atenção Plena.",
};

export default function Privacidade() {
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
            Política de Privacidade
          </h1>
          <p className="mt-2 text-sm text-warm-400">
            Última atualização: fevereiro de 2026
          </p>

          <div className="mt-10 space-y-8 text-warm-700 leading-relaxed">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                1. Introdução
              </h2>
              <p>
                Esta Política de Privacidade descreve como{" "}
                <strong>{SITE_CONFIG.instructorName}</strong>, responsável pelo
                curso <strong>{SITE_CONFIG.brandName}</strong>, coleta, utiliza
                e protege as informações pessoais dos visitantes deste site e
                alunos do curso. Estamos comprometidos com a proteção dos seus
                dados, em conformidade com a Lei Geral de Proteção de Dados
                (LGPD — Lei n.º 13.709/2018).
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                2. Dados Coletados
              </h2>
              <p>Podemos coletar os seguintes dados pessoais:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>
                  <strong>Dados de identificação:</strong> nome e endereço de
                  e-mail, fornecidos no momento da compra através da Hotmart;
                </li>
                <li>
                  <strong>Dados de navegação:</strong> informações de acesso ao
                  site como endereço IP, tipo de navegador, páginas visitadas e
                  tempo de permanência;
                </li>
                <li>
                  <strong>Dados de comunicação:</strong> mensagens enviadas
                  através dos nossos canais de contato (e-mail e WhatsApp).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                3. Finalidade do Uso dos Dados
              </h2>
              <p>Seus dados pessoais são utilizados para:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>Processar sua compra e liberar o acesso ao curso;</li>
                <li>Enviar comunicações relacionadas ao curso e atualizações;</li>
                <li>Responder dúvidas e fornecer suporte ao aluno;</li>
                <li>Melhorar a experiência de navegação no site;</li>
                <li>Cumprir obrigações legais e regulatórias.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                4. Compartilhamento de Dados
              </h2>
              <p>
                Seus dados pessoais não são vendidos ou alugados a terceiros.
                Podemos compartilhar informações apenas com:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>
                  <strong>Hotmart:</strong> plataforma responsável pelo
                  processamento de pagamentos e hospedagem do curso;
                </li>
                <li>
                  <strong>Prestadores de serviço:</strong> ferramentas de
                  e-mail marketing e análise de dados, estritamente para fins
                  operacionais;
                </li>
                <li>
                  <strong>Autoridades legais:</strong> quando exigido por lei
                  ou ordem judicial.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                5. Cookies
              </h2>
              <p>
                Este site pode utilizar cookies e tecnologias semelhantes para
                melhorar a experiência de navegação, analisar o tráfego e
                personalizar conteúdo. Você pode configurar seu navegador para
                recusar cookies, embora isso possa afetar o funcionamento de
                algumas funcionalidades do site.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                6. Segurança dos Dados
              </h2>
              <p>
                Adotamos medidas técnicas e organizacionais adequadas para
                proteger seus dados pessoais contra acesso não autorizado,
                perda, alteração ou destruição. O processamento de pagamentos é
                realizado inteiramente pela Hotmart, que possui seus próprios
                protocolos de segurança.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                7. Seus Direitos (LGPD)
              </h2>
              <p>
                De acordo com a LGPD, você tem direito a:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                <li>Confirmar a existência de tratamento dos seus dados;</li>
                <li>Acessar seus dados pessoais;</li>
                <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
                <li>
                  Solicitar a eliminação de dados tratados com seu
                  consentimento;
                </li>
                <li>Revogar o consentimento a qualquer momento;</li>
                <li>
                  Solicitar a portabilidade dos dados a outro fornecedor de
                  serviço.
                </li>
              </ul>
              <p className="mt-3">
                Para exercer qualquer um desses direitos, entre em contato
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

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                8. Retenção de Dados
              </h2>
              <p>
                Seus dados pessoais serão armazenados pelo tempo necessário
                para cumprir as finalidades descritas nesta política, ou
                conforme exigido por obrigações legais, contratuais ou
                regulatórias.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                9. Alterações nesta Política
              </h2>
              <p>
                Esta Política de Privacidade pode ser atualizada
                periodicamente. Alterações significativas serão comunicadas por
                e-mail aos alunos cadastrados. Recomendamos que você revise
                esta página regularmente.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-warm-900">
                10. Contato
              </h2>
              <p>
                Se você tiver dúvidas sobre esta Política de Privacidade ou
                sobre o tratamento dos seus dados pessoais, entre em contato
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
