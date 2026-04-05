'use client'

import { Input } from '@/components/ui/input'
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

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
  frequenciaOptions: string[]
}

export function StepEspiritualidade({ 
  formData, 
  updateFormData,
  frequenciaOptions,
}: StepProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        A espiritualidade e religiosidade podem influenciar a saude mental de diversas formas. 
        Estas perguntas ajudam a compreender melhor seus valores e recursos de enfrentamento.
      </p>

      <div className="space-y-2">
        <Label htmlFor="religiao">Religiao ou Crenca Espiritual</Label>
        <Input
          id="religiao"
          value={formData.religiao || ''}
          onChange={(e) => updateFormData({ religiao: e.target.value })}
          placeholder="Ex: Catolica, Evangelica, Espirita, Umbanda, Agnostico, Ateu, Outra..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="pratica_religiosa">Pratica Religiosa ou Espiritual</Label>
        <p className="text-sm text-muted-foreground">
          Com que frequencia voce pratica sua fe ou espiritualidade?
        </p>
        <Select
          value={formData.pratica_religiosa || ''}
          onValueChange={(value) => updateFormData({ pratica_religiosa: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione a frequencia" />
          </SelectTrigger>
          <SelectContent>
            {frequenciaOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="importancia_espiritualidade">Importancia da Espiritualidade</Label>
        <p className="text-sm text-muted-foreground">
          Qual a importancia da espiritualidade ou religiao na sua vida?
        </p>
        <Textarea
          id="importancia_espiritualidade"
          placeholder="Como a espiritualidade/religiao influencia suas decisoes, rotina, ou como voce lida com dificuldades..."
          value={formData.importancia_espiritualidade || ''}
          onChange={(e) => updateFormData({ importancia_espiritualidade: e.target.value })}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="crencas_influencia_saude">Influencia na Saude Mental</Label>
        <p className="text-sm text-muted-foreground">
          Voce acredita que sua fe ou crencas influenciam sua saude mental?
        </p>
        <Textarea
          id="crencas_influencia_saude"
          placeholder="De que forma? Positivamente, negativamente, como fonte de conforto, de culpa..."
          value={formData.crencas_influencia_saude || ''}
          onChange={(e) => updateFormData({ crencas_influencia_saude: e.target.value })}
          rows={3}
        />
      </div>
    </div>
  )
}
