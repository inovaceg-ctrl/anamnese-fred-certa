'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AnamneseFormData } from '@/lib/types'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
}

export function StepQueixaPrincipal({ formData, updateFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="queixa_principal">Queixa Principal *</Label>
        <p className="text-sm text-muted-foreground">
          Descreva o principal motivo que o(a) levou a buscar ajuda psiquiatrica.
        </p>
        <Textarea
          id="queixa_principal"
          placeholder="O que esta te incomodando? Como voce se sente? Quais sintomas voce percebe?"
          value={formData.queixa_principal || ''}
          onChange={(e) => updateFormData({ queixa_principal: e.target.value })}
          rows={5}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="inicio_sintomas">Inicio dos Sintomas</Label>
        <p className="text-sm text-muted-foreground">
          Quando voce comecou a perceber esses sintomas ou dificuldades?
        </p>
        <Textarea
          id="inicio_sintomas"
          placeholder="Ha quanto tempo? Houve algum evento especifico que marcou o inicio?"
          value={formData.inicio_sintomas || ''}
          onChange={(e) => updateFormData({ inicio_sintomas: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="fatores_desencadeantes">Fatores Desencadeantes</Label>
        <p className="text-sm text-muted-foreground">
          Existe algo que piora ou desencadeia esses sintomas?
        </p>
        <Textarea
          id="fatores_desencadeantes"
          placeholder="Situacoes, pessoas, lugares, horarios, pensamentos..."
          value={formData.fatores_desencadeantes || ''}
          onChange={(e) => updateFormData({ fatores_desencadeantes: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="expectativas_tratamento">Expectativas com o Tratamento</Label>
        <p className="text-sm text-muted-foreground">
          O que voce espera alcançar com o tratamento?
        </p>
        <Textarea
          id="expectativas_tratamento"
          placeholder="Quais sao seus objetivos? O que voce gostaria de mudar ou melhorar em sua vida?"
          value={formData.expectativas_tratamento || ''}
          onChange={(e) => updateFormData({ expectativas_tratamento: e.target.value })}
          rows={3}
        />
      </div>
    </div>
  )
}
