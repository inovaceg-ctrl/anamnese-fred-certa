'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AnamneseFormData } from '@/lib/types'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
}

export function StepHistoriaFamiliar({ formData, updateFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="composicao_familiar">Composicao Familiar</Label>
        <p className="text-sm text-muted-foreground">
          Quem faz parte da sua familia? Com quem voce mora atualmente?
        </p>
        <Textarea
          id="composicao_familiar"
          placeholder="Descreva sua familia: pais, irmaos, conjugue, filhos, outros familiares importantes..."
          value={formData.composicao_familiar || ''}
          onChange={(e) => updateFormData({ composicao_familiar: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="relacionamento_pais">Relacionamento com os Pais</Label>
        <p className="text-sm text-muted-foreground">
          Como e/era seu relacionamento com seus pais ou figuras parentais?
        </p>
        <Textarea
          id="relacionamento_pais"
          placeholder="Descreva a relacao com mae, pai ou quem exerceu esse papel. Proximidade, conflitos, apoio..."
          value={formData.relacionamento_pais || ''}
          onChange={(e) => updateFormData({ relacionamento_pais: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="relacionamento_irmaos">Relacionamento com Irmaos</Label>
        <p className="text-sm text-muted-foreground">
          Se tiver irmaos, como e a relacao com eles?
        </p>
        <Textarea
          id="relacionamento_irmaos"
          placeholder="Descreva a relacao com seus irmaos, rivalidades, companheirismo... (deixe em branco se nao tiver)"
          value={formData.relacionamento_irmaos || ''}
          onChange={(e) => updateFormData({ relacionamento_irmaos: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="historico_psiquiatrico_familiar">Historico de Saude Mental na Familia</Label>
        <p className="text-sm text-muted-foreground">
          Existe historico de transtornos mentais ou emocioanais na familia?
        </p>
        <Textarea
          id="historico_psiquiatrico_familiar"
          placeholder="Depressao, ansiedade, bipolaridade, esquizofrenia, dependencia quimica, suicidio..."
          value={formData.historico_psiquiatrico_familiar || ''}
          onChange={(e) => updateFormData({ historico_psiquiatrico_familiar: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="dinamica_familiar">Dinamica Familiar Atual</Label>
        <p className="text-sm text-muted-foreground">
          Como e o ambiente e relacionamento com sua familia atualmente?
        </p>
        <Textarea
          id="dinamica_familiar"
          placeholder="Comunicacao, apoio emocional, conflitos, proximidade, como voce se sente em familia..."
          value={formData.dinamica_familiar || ''}
          onChange={(e) => updateFormData({ dinamica_familiar: e.target.value })}
          rows={3}
        />
      </div>
    </div>
  )
}
