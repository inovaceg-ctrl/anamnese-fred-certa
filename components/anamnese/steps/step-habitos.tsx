'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AnamneseFormData } from '@/lib/types'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
}

export function StepHabitos({ formData, updateFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="rotina_diaria">Rotina Diaria</Label>
        <p className="text-sm text-muted-foreground">
          Descreva brevemente sua rotina diaria tipica.
        </p>
        <Textarea
          id="rotina_diaria"
          placeholder="Como e seu dia a dia? Trabalho, estudo, tarefas domesticas, cuidados pessoais..."
          value={formData.rotina_diaria || ''}
          onChange={(e) => updateFormData({ rotina_diaria: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sono">Sono</Label>
        <p className="text-sm text-muted-foreground">
          Como esta seu sono? Quantas horas dorme por noite?
        </p>
        <Textarea
          id="sono"
          placeholder="Qualidade do sono, insonia, pesadelos, dificuldade para dormir ou acordar, horarios..."
          value={formData.sono || ''}
          onChange={(e) => updateFormData({ sono: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="alimentacao">Alimentacao</Label>
        <p className="text-sm text-muted-foreground">
          Como esta sua alimentacao atualmente?
        </p>
        <Textarea
          id="alimentacao"
          placeholder="Apetite (aumentado, diminuido), rotina alimentar, restricoes, compulsao alimentar..."
          value={formData.alimentacao || ''}
          onChange={(e) => updateFormData({ alimentacao: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="atividade_fisica">Atividade Fisica</Label>
        <p className="text-sm text-muted-foreground">
          Pratica alguma atividade fisica regular?
        </p>
        <Textarea
          id="atividade_fisica"
          placeholder="Tipo de atividade, frequencia semanal, motivacao ou falta dela..."
          value={formData.atividade_fisica || ''}
          onChange={(e) => updateFormData({ atividade_fisica: e.target.value })}
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="uso_substancias">Uso de Substancias</Label>
        <p className="text-sm text-muted-foreground">
          Faz uso de alguma substancia? (alcool, cigarro, outras drogas)
        </p>
        <Textarea
          id="uso_substancias"
          placeholder="Tipo de substancia, frequencia, quantidade, se ja teve problemas com uso..."
          value={formData.uso_substancias || ''}
          onChange={(e) => updateFormData({ uso_substancias: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lazer">Lazer e Tempo Livre</Label>
        <p className="text-sm text-muted-foreground">
          O que voce faz para se divertir ou relaxar?
        </p>
        <Textarea
          id="lazer"
          placeholder="Hobbies, atividades de lazer, tempo com amigos/familia, redes sociais..."
          value={formData.lazer || ''}
          onChange={(e) => updateFormData({ lazer: e.target.value })}
          rows={2}
        />
      </div>
    </div>
  )
}
