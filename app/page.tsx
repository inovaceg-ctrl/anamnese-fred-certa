import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Brain, ClipboardList, Shield, Lock, Mail, FileCheck } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-semibold text-foreground">Dr. Frederick Martins Parreira</span>
              <p className="text-xs text-muted-foreground">Psiquiatra</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost">Entrar</Button>
            </Link>
            <Link href="https://www.drfredmartins.com.br/" target="_blank">
              <Button variant="outline">Site Oficial</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm">
              <Lock className="h-4 w-4 text-primary" />
              <span>Formulario seguro e confidencial</span>
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Ficha de Anamnese
              <br />
              <span className="text-primary">Psiquiatrica</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
              Preencha sua ficha de anamnese de forma pratica e segura. 
              Suas informacoes sao confidenciais e protegidas pela LGPD.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/login">
                <Button size="lg" className="h-12 w-full px-8 sm:w-auto">
                  <Mail className="mr-2 h-5 w-5" />
                  Acessar com Convite
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Voce recebera um link exclusivo por e-mail ou WhatsApp para preencher sua ficha.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="border-t bg-card py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-3xl font-bold">
              Processo Simples e Seguro
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Sua privacidade e bem-estar sao nossa prioridade
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <FeatureCard
                icon={<ClipboardList className="h-8 w-8" />}
                title="Formulario Completo"
                description="Anamnese estruturada com todas as informacoes necessarias para sua avaliacao psiquiatrica."
              />
              <FeatureCard
                icon={<Shield className="h-8 w-8" />}
                title="Protecao LGPD"
                description="Seus dados sao protegidos conforme a Lei Geral de Protecao de Dados Pessoais."
              />
              <FeatureCard
                icon={<FileCheck className="h-8 w-8" />}
                title="Confidencialidade"
                description="Todas as informacoes sao sigilosas e acessadas apenas pelo seu medico."
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-3xl font-bold">
              Como Funciona
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <StepCard
                step="1"
                title="Receba o Link"
                description="Voce recebera um link exclusivo por e-mail ou WhatsApp."
              />
              <StepCard
                step="2"
                title="Preencha a Ficha"
                description="Responda as perguntas com calma, no seu tempo."
              />
              <StepCard
                step="3"
                title="Envie para o Medico"
                description="O Dr. Frederick recebera suas respostas de forma segura."
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="border-t bg-card py-20">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="text-2xl font-bold">Dr. Frederick Martins Parreira</h2>
            <p className="mt-2 text-primary">Medico Psiquiatra</p>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Esta ficha de anamnese foi desenvolvida para facilitar o processo de avaliacao 
              inicial e permitir que voce forneca informacoes importantes sobre sua saude 
              mental de forma confortavel e no seu proprio ritmo.
            </p>
            <div className="mt-8">
              <Link href="https://www.drfredmartins.com.br/" target="_blank">
                <Button variant="outline">
                  Conheca mais sobre o Dr. Frederick
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
          <p>Dr. Frederick Martins Parreira - Psiquiatra</p>
          <p className="mt-2">
            <Link href="https://www.drfredmartins.com.br/" target="_blank" className="text-primary hover:underline">
              www.drfredmartins.com.br
            </Link>
          </p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border bg-background p-6">
      <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

function StepCard({
  step,
  title,
  description,
}: {
  step: string
  title: string
  description: string
}) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
        {step}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
