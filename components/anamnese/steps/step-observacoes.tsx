'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AnamneseFormData } from '@/lib/types'
import { MessageSquare } from 'lucide-react'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
}

export function StepObservacoes({ formData, updateFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-lg border bg-muted/50 p-4">
        <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p className="text-sm text-muted-foreground">
          Este e o espaco para voce compartilhar qualquer informacao adicional que 
          considere importante e que nao foi abordada nas etapas anteriores.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="observacoes_adicionais">Observacoes Adicionais</Label>
        <p className="text-sm text-muted-foreground">
          Ha algo mais que gostaria de compartilhar com o Dr. Frederick?
        </p>
        <Textarea
          id="observacoes_adicionais"
          placeholder="Preocupacoes, duvidas, expectativas, medos sobre o tratamento, informacoes sobre cirurgias, doencas fisicas, alergias, ou qualquer outra coisa que considere relevante..."
          value={formData.observacoes_adicionais || ''}
          onChange={(e) => updateFormData({ observacoes_adicionais: e.target.value })}
          rows={8}
        />
      </div>

      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <h4 className="font-medium text-foreground">Proxima Etapa: Termo LGPD</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Na proxima etapa voce ira visualizar e aceitar o termo de consentimento 
          para tratamento de dados pessoais, conforme a Lei Geral de Protecao de Dados (LGPD).
        </p>
      </div>
    </div>
  )
}
