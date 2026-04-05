'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AnamneseFormData } from '@/lib/types'
import { AlertCircle } from 'lucide-react'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
  orientacaoSexualOptions: string[]
  identidadeGeneroOptions: string[]
}

export function StepSexualidade({ 
  formData, 
  updateFormData,
  orientacaoSexualOptions,
  identidadeGeneroOptions,
}: StepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div className="text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Esta secao e opcional</p>
          <p className="mt-1">
            Voce pode pular qualquer pergunta que nao se sentir confortavel em responder. 
            Essas informacoes ajudam no entendimento integral da sua saude, mas o preenchimento nao e obrigatorio.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="orientacao_sexual">Orientacao Sexual</Label>
          <Select
            value={formData.orientacao_sexual || ''}
            onValueChange={(value) => updateFormData({ orientacao_sexual: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione (opcional)" />
            </SelectTrigger>
            <SelectContent>
              {orientacaoSexualOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="identidade_genero">Identidade de Genero</Label>
          <Select
            value={formData.identidade_genero || ''}
            onValueChange={(value) => updateFormData({ identidade_genero: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione (opcional)" />
            </SelectTrigger>
            <SelectContent>
              {identidadeGeneroOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="vida_sexual_ativa">Vida Sexual</Label>
        <p className="text-sm text-muted-foreground">
          Voce tem vida sexual ativa atualmente?
        </p>
        <Textarea
          id="vida_sexual_ativa"
          placeholder="Se desejar, descreva brevemente. Ex: Sim, estou em relacionamento estavel / Nao estou em relacionamento no momento..."
          value={formData.vida_sexual_ativa || ''}
          onChange={(e) => updateFormData({ vida_sexual_ativa: e.target.value })}
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="satisfacao_sexual">Satisfacao Sexual</Label>
        <p className="text-sm text-muted-foreground">
          Como voce avalia sua satisfacao nessa area?
        </p>
        <Textarea
          id="satisfacao_sexual"
          placeholder="Satisfeito(a), insatisfeito(a), com dificuldades..."
          value={formData.satisfacao_sexual || ''}
          onChange={(e) => updateFormData({ satisfacao_sexual: e.target.value })}
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="dificuldades_sexuais">Dificuldades Sexuais</Label>
        <p className="text-sm text-muted-foreground">
          Possui alguma dificuldade relacionada a sexualidade?
        </p>
        <Textarea
          id="dificuldades_sexuais"
          placeholder="Falta de desejo, dificuldade de excitacao, dor, outras questoes..."
          value={formData.dificuldades_sexuais || ''}
          onChange={(e) => updateFormData({ dificuldades_sexuais: e.target.value })}
          rows={2}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="historico_abusos">Historico de Abusos ou Violencia Sexual</Label>
        <p className="text-sm text-muted-foreground">
          Voce ja passou por alguma situacao de abuso ou violencia sexual?
        </p>
        <Textarea
          id="historico_abusos"
          placeholder="Se se sentir confortavel, pode compartilhar. Isso ajuda no planejamento do tratamento. Deixe em branco se preferir nao responder."
          value={formData.historico_abusos || ''}
          onChange={(e) => updateFormData({ historico_abusos: e.target.value })}
          rows={3}
        />
      </div>
    </div>
  )
}
