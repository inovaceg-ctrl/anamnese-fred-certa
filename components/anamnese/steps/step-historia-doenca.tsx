'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AnamneseFormData } from '@/lib/types'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
}

export function StepHistoriaDoenca({ formData, updateFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="evolucao_sintomas">Evolucao dos Sintomas</Label>
        <p className="text-sm text-muted-foreground">
          Como os sintomas evoluiram desde o inicio? Melhoraram, pioraram ou permanecem iguais?
        </p>
        <Textarea
          id="evolucao_sintomas"
          placeholder="Descreva como os sintomas mudaram ao longo do tempo, o que voce ja tentou fazer para melhorar..."
          value={formData.evolucao_sintomas || ''}
          onChange={(e) => updateFormData({ evolucao_sintomas: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tratamentos_anteriores">Tratamentos Anteriores</Label>
        <p className="text-sm text-muted-foreground">
          Ja fez algum tipo de tratamento psicologico ou psiquiatrico antes?
        </p>
        <Textarea
          id="tratamentos_anteriores"
          placeholder="Descreva tratamentos anteriores: tipo de terapia, nome do profissional, quanto tempo durou, se ajudou ou nao..."
          value={formData.tratamentos_anteriores || ''}
          onChange={(e) => updateFormData({ tratamentos_anteriores: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="medicamentos_atuais">Medicamentos Atuais</Label>
        <p className="text-sm text-muted-foreground">
          Esta tomando algum medicamento atualmente? (psiquiatrico ou de outra especialidade)
        </p>
        <Textarea
          id="medicamentos_atuais"
          placeholder="Liste os medicamentos que esta usando atualmente, dosagem e frequencia. Ex: Sertralina 50mg 1x ao dia"
          value={formData.medicamentos_atuais || ''}
          onChange={(e) => updateFormData({ medicamentos_atuais: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="internacoes_anteriores">Internacoes Anteriores</Label>
        <p className="text-sm text-muted-foreground">
          Ja foi internado(a) em hospital ou clinica psiquiatrica?
        </p>
        <Textarea
          id="internacoes_anteriores"
          placeholder="Se sim, descreva quando, onde, por quanto tempo e o motivo da internacao..."
          value={formData.internacoes_anteriores || ''}
          onChange={(e) => updateFormData({ internacoes_anteriores: e.target.value })}
          rows={3}
        />
      </div>
    </div>
  )
}
