import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Brain, CheckCircle, ExternalLink } from 'lucide-react'

export default function AnamnesesConcluidaPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle className="text-2xl">
                Anamnese Enviada com Sucesso!
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <p className="text-muted-foreground">
                Sua ficha de anamnese foi enviada para o <strong className="text-foreground">Dr. Frederick Martins Parreira</strong>. 
                Ele recebera suas informacoes e estara preparado para sua consulta.
              </p>
              <div className="rounded-lg border bg-muted/50 p-4 text-left text-sm">
                <p className="font-medium text-foreground">Proximos passos:</p>
                <ul className="mt-2 space-y-1 text-muted-foreground">
                  <li>1. Aguarde o contato da secretaria para confirmacao</li>
                  <li>2. Prepare-se para sua consulta</li>
                  <li>3. Anote duvidas que deseja discutir</li>
                </ul>
              </div>
              <p className="text-sm text-muted-foreground">
                Obrigado pela confianca em nosso trabalho!
              </p>
              <div className="pt-4">
                <Link href="https://www.drfredmartins.com.br/" target="_blank">
                  <Button variant="outline" className="w-full">
                    Visitar Site Oficial
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
          <p className="text-center text-xs text-muted-foreground">
            Dr. Frederick Martins Parreira - Psiquiatra
          </p>
        </div>
      </div>
    </div>
  )
}
