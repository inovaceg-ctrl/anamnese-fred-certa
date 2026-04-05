'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { AnamneseFormData } from '@/lib/types'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
}

export function StepHistoriaPessoal({ formData, updateFormData }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="infancia">Infancia</Label>
        <p className="text-sm text-muted-foreground">
          Como foi sua infancia? Conte um pouco sobre suas memorias e experiencias.
        </p>
        <Textarea
          id="infancia"
          placeholder="Ambiente familiar, escola, amizades, eventos marcantes, medos, alegrias..."
          value={formData.infancia || ''}
          onChange={(e) => updateFormData({ infancia: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="adolescencia">Adolescencia</Label>
        <p className="text-sm text-muted-foreground">
          Como foi sua adolescencia?
        </p>
        <Textarea
          id="adolescencia"
          placeholder="Escola, relacionamentos, desafios, descobertas, mudancas corporais e emocionais..."
          value={formData.adolescencia || ''}
          onChange={(e) => updateFormData({ adolescencia: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="vida_adulta">Vida Adulta</Label>
        <p className="text-sm text-muted-foreground">
          Como tem sido sua vida adulta ate o momento?
        </p>
        <Textarea
          id="vida_adulta"
          placeholder="Conquistas, dificuldades, mudancas importantes, marcos significativos..."
          value={formData.vida_adulta || ''}
          onChange={(e) => updateFormData({ vida_adulta: e.target.value })}
          rows={4}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="relacionamentos">Relacionamentos Afetivos</Label>
        <p className="text-sm text-muted-foreground">
          Como sao seus relacionamentos afetivos e amorosos?
        </p>
        <Textarea
          id="relacionamentos"
          placeholder="Relacionamentos atuais e passados, padroes que percebe, dificuldades, o que busca..."
          value={formData.relacionamentos || ''}
          onChange={(e) => updateFormData({ relacionamentos: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="vida_profissional">Vida Profissional</Label>
        <p className="text-sm text-muted-foreground">
          Como esta sua vida profissional atualmente?
        </p>
        <Textarea
          id="vida_profissional"
          placeholder="Satisfacao, estresse, ambiente de trabalho, relacao com colegas, perspectivas..."
          value={formData.vida_profissional || ''}
          onChange={(e) => updateFormData({ vida_profissional: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="eventos_traumaticos">Eventos Traumaticos</Label>
        <p className="text-sm text-muted-foreground">
          Voce ja vivenciou algum evento traumatico ou muito dificil?
        </p>
        <Textarea
          id="eventos_traumaticos"
          placeholder="Perdas, acidentes, violencias, situacoes que deixaram marcas emocionais... (se nao se sentir confortavel, pode pular)"
          value={formData.eventos_traumaticos || ''}
          onChange={(e) => updateFormData({ eventos_traumaticos: e.target.value })}
          rows={3}
        />
      </div>
    </div>
  )
}
