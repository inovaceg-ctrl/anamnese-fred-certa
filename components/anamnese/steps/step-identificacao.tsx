'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AnamneseFormData } from '@/lib/types'

interface StepIdentificacaoProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
  estadoCivilOptions: string[]
  escolaridadeOptions: string[]
  estadosBrasil: string[]
}

export function StepIdentificacao({
  formData,
  updateFormData,
  estadoCivilOptions,
  escolaridadeOptions,
  estadosBrasil,
}: StepIdentificacaoProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="nome_social">Nome Social (se houver)</Label>
        <Input
          id="nome_social"
          value={formData.nome_social || ''}
          onChange={(e) => updateFormData({ nome_social: e.target.value })}
          placeholder="Como voce gostaria de ser chamado(a)?"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="cpf">CPF</Label>
          <Input
            id="cpf"
            value={formData.cpf || ''}
            onChange={(e) => updateFormData({ cpf: e.target.value })}
            placeholder="000.000.000-00"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="rg">RG</Label>
          <Input
            id="rg"
            value={formData.rg || ''}
            onChange={(e) => updateFormData({ rg: e.target.value })}
            placeholder="Documento de identidade"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="naturalidade">Naturalidade</Label>
          <Input
            id="naturalidade"
            value={formData.naturalidade || ''}
            onChange={(e) => updateFormData({ naturalidade: e.target.value })}
            placeholder="Cidade onde nasceu"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="nacionalidade">Nacionalidade</Label>
          <Input
            id="nacionalidade"
            value={formData.nacionalidade || ''}
            onChange={(e) => updateFormData({ nacionalidade: e.target.value })}
            placeholder="Ex: Brasileira"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="estado_civil">Estado Civil</Label>
          <Select
            value={formData.estado_civil || ''}
            onValueChange={(value) => updateFormData({ estado_civil: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {estadoCivilOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="escolaridade">Escolaridade</Label>
          <Select
            value={formData.escolaridade || ''}
            onValueChange={(value) => updateFormData({ escolaridade: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {escolaridadeOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="profissao">Profissao</Label>
        <Input
          id="profissao"
          value={formData.profissao || ''}
          onChange={(e) => updateFormData({ profissao: e.target.value })}
          placeholder="Sua profissao ou ocupacao atual"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="endereco">Endereco Completo</Label>
        <Input
          id="endereco"
          value={formData.endereco || ''}
          onChange={(e) => updateFormData({ endereco: e.target.value })}
          placeholder="Rua, numero, bairro"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="cep">CEP</Label>
          <Input
            id="cep"
            value={formData.cep || ''}
            onChange={(e) => updateFormData({ cep: e.target.value })}
            placeholder="00000-000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cidade">Cidade</Label>
          <Input
            id="cidade"
            value={formData.cidade || ''}
            onChange={(e) => updateFormData({ cidade: e.target.value })}
            placeholder="Sua cidade"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="estado">Estado</Label>
          <Select
            value={formData.estado || ''}
            onValueChange={(value) => updateFormData({ estado: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="UF" />
            </SelectTrigger>
            <SelectContent>
              {estadosBrasil.map((uf) => (
                <SelectItem key={uf} value={uf}>
                  {uf}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
