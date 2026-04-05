import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, AlertCircle } from 'lucide-react'

export default function AnamneseInvalidaPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 text-primary">
            <Brain className="h-8 w-8" />
            <span className="text-2xl font-semibold">PsiAnamnese</span>
          </div>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle className="text-2xl">
                Link Invalido
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Este link de anamnese nao existe ou expirou. 
                Por favor, entre em contato com seu profissional de saude 
                para obter um novo link.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
