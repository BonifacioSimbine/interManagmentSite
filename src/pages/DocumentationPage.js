import { BarChart3, ClipboardCheck, FileText, Users } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-12">
      <div className="max-w-6xl mx-auto px-6">
        <BackButton />

        <header className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600 font-semibold">Documentação</p>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-950">SGE - Sistema de Gestão de Estagiários</h1>
          <p className="mt-4 text-slate-600 leading-8 max-w-3xl">
            Documento de especificação do Sistema de Gestão de Estagiários para a Universidade Pedagógica de Maputo.
            Aqui estão os objetivos, requisitos, metodologia e principais funcionalidades do projeto.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4 mb-10">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FileText size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-950">Introdução</h2>
            <p className="mt-3 text-slate-600 leading-7">
              O sistema foi criado para automatizar e centralizar a gestão dos estágios académicos na UP-Maputo.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Users size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-950">Perfis de Acesso</h2>
            <p className="mt-3 text-slate-600 leading-7">
              Suporta perfis de administrador, secretaria, supervisor e estagiário com permissões específicas.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <ClipboardCheck size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-950">Objetivo</h2>
            <p className="mt-3 text-slate-600 leading-7">
              Reduzir erros, agilizar o registo de estágios e manter histórico confiável de todos os processos.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <BarChart3 size={24} />
            </div>
            <h2 className="text-xl font-semibold text-slate-950">Relatórios</h2>
            <p className="mt-3 text-slate-600 leading-7">
              Geração de relatórios de desempenho, histórico de estágios e listagens por departamento ou supervisor.
            </p>
          </div>
        </section>

        <article className="space-y-10">
          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">1. Introdução</h2>
            <p className="mt-4 text-slate-600 leading-8">
              O Sistema de Gestão de Estagiários foi desenvolvido com o objectivo de automatizar e optimizar o processo de gestão dos estágios académicos realizados pelos estudantes na Universidade Pedagógica de Maputo (UP-Maputo). Atualmente, o controlo de estagiários, supervisores e avaliações é feito de forma manual, o que resulta em perda de tempo, falhas de registo e dificuldades na consulta de informações.
            </p>
            <p className="mt-4 text-slate-600 leading-8">
              O sistema permite o registo, acompanhamento, avaliação e emissão de relatórios de forma eficiente e centralizada. Além disso, possibilita acesso por perfis de utilizador e armazenamento histórico de todos os estágios realizados.
            </p>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">2. Escopo do Negócio</h2>
            <p className="mt-4 text-slate-600 leading-8">
              O sistema cobre o ciclo completo de estágios na UP-Maputo: registo de estagiários, gestão de supervisores, controlo de departamentos, acompanhamento de avaliações e geração de relatórios de desempenho.
            </p>
            <ul className="mt-4 list-disc pl-5 space-y-3 text-slate-600 leading-8">
              <li>Centralizar dados de estagiários e supervisores.</li>
              <li>Automatizar o fluxo de cadastro e atribuição de supervisor.</li>
              <li>Controlar avaliações e progresso do estágio.</li>
              <li>Gerar relatórios de presença, desempenho e conformidade.</li>
              <li>Assegurar histórico de todas as ações para auditoria institucional.</li>
            </ul>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">3. Problema a Ser Resolvido</h2>
            <ul className="mt-4 list-disc pl-5 space-y-3 text-slate-600 leading-8">
              <li>Dificuldade em aceder e atualizar informações dos estagiários de forma rápida e segura.</li>
              <li>Erros e perdas de dados durante o preenchimento e arquivamento de documentos.</li>
              <li>Demora na avaliação e emissão de relatórios de desempenho.</li>
              <li>Dificuldade em manter um histórico organizado dos estágios realizados.</li>
            </ul>
            <p className="mt-4 text-slate-600 leading-8">
              A solução proposta centraliza e automatiza a gestão de todas as informações relacionadas aos estágios, proporcionando eficiência, transparência e fiabilidade no processo.
            </p>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">4. Metodologia Utilizada</h2>
            <div className="mt-6 space-y-6 text-slate-600 leading-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-950">Levantamento de Requisitos</h3>
                <p className="mt-3">
                  Entrevista realizada no Centro de Informática à secretaria e identificação dos requisitos funcionais e não funcionais do sistema.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-950">Modelagem do Sistema</h3>
                <p className="mt-3">
                  Criação de diagramas UML para representar as interações e a estrutura do sistema. O desenvolvimento foi realizado de forma incremental, começando pelos requisitos e pela divisão em módulos do sistema: estagiário, supervisor, departamento e relatório.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-950">Desenvolvimento</h3>
                <p className="mt-3">
                  Implementação em PHP com Laravel, utilizando o padrão MVC e integração com banco de dados MySQL para persistência dos dados.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-950">Testes e Validação</h3>
                <p className="mt-3">
                  Testes de funcionalidades principais, como registo, edição, relatórios e autenticação, executados por supervisor especializado.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-950">Implantação e Documentação</h3>
                <p className="mt-3">
                  Preparação do ambiente de instalação e elaboração da documentação do sistema.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">5. Requisitos do Sistema</h2>
            <div className="mt-6 space-y-6 text-slate-600 leading-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-950">Requisitos Funcionais</h3>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>Registar, visualizar, editar e encerrar estagiários, mantendo histórico.</li>
                  <li>Gerir supervisores com cadastro, associação a repartições e a departamentos.</li>
                  <li>Gerir departamentos e repartições, com visualização e atualização de dados.</li>
                  <li>Registrar avaliações de estagiários, incluindo pontualidade, qualidade, colaboração, iniciativa e comentários do supervisor.</li>
                  <li>Gerir documentos como termos de compromisso, planos de estágio e certificados.</li>
                  <li>Gerar relatórios por curso, ano, departamento, supervisor e desempenho dos estagiários.</li>
                  <li>Implementar autenticação com perfis de acesso distintos.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-950">Requisitos Não Funcionais</h3>
                <ul className="mt-4 list-disc pl-5 space-y-3">
                  <li>Usabilidade: interface intuitiva e fácil de usar.</li>
                  <li>Desempenho: resposta em até 3 segundos para operações de registo, pesquisa e visualização.</li>
                  <li>Confiabilidade: integridade dos dados e prevenção de perdas.</li>
                  <li>Segurança: autenticação por usuário e senha com níveis de acesso.</li>
                  <li>Portabilidade: acesso via navegador web nos principais sistemas operativos.</li>
                  <li>Escalabilidade: adição de novos módulos sem grandes alterações estruturais.</li>
                  <li>Manutenibilidade: código modularizado em MVC.</li>
                  <li>Armazenamento: banco de dados relacional seguro.</li>
                  <li>Disponibilidade: funcionamento 24h com até 5% de tempo de manutenção.</li>
                  <li>Auditoria: registo de operações dos utilizadores.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">6. Arquitetura Técnica</h2>
            <div className="mt-4 text-slate-600 leading-8 space-y-4">
              <p>
                O sistema segue arquitetura em camadas com apresentação web, lógica de aplicação e persistência de dados. A aplicação usa Laravel para controlar as operações, autenticação e regras de negócio.
              </p>
              <p>
                O banco de dados MySQL armazena informações de estagiários, supervisores, departamentos, avaliações e relatórios. O front-end consume o back-end via rotas MVC e renderiza as interfaces pelo navegador.
              </p>
              <ul className="list-disc pl-5 space-y-3">
                <li>Camada de apresentação: páginas web responsivas com formulários e dashboards.</li>
                <li>Camada de aplicação: controladores Laravel que validam dados e gerem processos de negócio.</li>
                <li>Camada de persistência: MySQL para armazenar entidades e histórico de estágios.</li>
                <li>Segurança: middleware de autenticação, controle de sessões e perfis de acesso.</li>
              </ul>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">7. Modelo de Perfis e Casos de Uso</h2>
            <p className="mt-4 text-slate-600 leading-8">
              O sistema inclui os perfis de Administrador, Supervisor, Secretaria e Estagiário. O Administrador gere o sistema, o Supervisor avalia e acompanha estágios, a Secretaria organiza cadastros e o Estagiário consulta seu progresso.
            </p>
            <p className="mt-4 text-slate-600 leading-8">
              O fluxo de uso contempla registar estagiário, associar supervisor, gerir avaliação e encerrar estágio com a garantia de histórico e relatórios completos.
            </p>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">8. Interfaces do Sistema</h2>
            <p className="mt-4 text-slate-600 leading-8">
              A tela principal apresenta o dashboard com acesso aos módulos Estagiários, Supervisores, Departamentos e Relatórios. Cada módulo permite consulta detalhada e operações de cadastro, edição e visualização.
            </p>
            <p className="mt-4 text-slate-600 leading-8">
              O módulo de Estagiários permite inserir, editar e consultar dados pessoais, académicos e de contato, além do histórico de estágios e informações de alocação.
            </p>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-950">9. Guia de Operação</h2>
            <div className="mt-6 space-y-4 text-slate-600 leading-8">
              <p>
                Esta seção descreve as ações diárias e os passos para operar o sistema com segurança e eficiência.
              </p>
              <ol className="list-decimal pl-5 space-y-4">
                <li>
                  Aceder ao sistema com usuário e senha. Verificar se o perfil de acesso está correto antes de iniciar as operações.
                </li>
                <li>
                  No módulo Estagiários, registar novos estagiários ou atualizar dados existentes. Confirmar campos obrigatórios antes de gravar.
                </li>
                <li>
                  No módulo Supervisores, atribuir supervisores aos estagiários e verificar a ligação com o departamento correto.
                </li>
                <li>
                  No módulo Avaliações, lançar as observações e notas de desempenho, assegurando que cada avaliação fique associada ao estagiário certo.
                </li>
                <li>
                  Gerar relatórios periódicos para monitorar presença, desempenho e progresso. Exportar ou imprimir quando necessário para reuniões de coordenação.
                </li>
                <li>
                  Manter o histórico de estágios atualizado, incluindo encerramento e arquivamento após aprovação final.
                </li>
                <li>
                  Fazer logout ao terminar a sessão para proteger os dados e evitar acessos não autorizados.
                </li>
              </ol>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
