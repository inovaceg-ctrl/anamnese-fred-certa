'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { AnamneseFormData } from '@/lib/types'
import { Shield, FileText, PenLine } from 'lucide-react'

interface StepProps {
  formData: AnamneseFormData
  updateFormData: (data: Partial<AnamneseFormData>) => void
  profissionalNome: string
}

export function StepLGPD({ formData, updateFormData, profissionalNome }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
        <Shield className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div className="text-sm">
          <p className="font-medium text-foreground">Termo de Consentimento - LGPD</p>
          <p className="mt-1 text-muted-foreground">
            Leia atentamente o termo abaixo antes de prosseguir. E necessario aceitar 
            para enviar sua anamnese.
          </p>
        </div>
      </div>

      <div className="rounded-lg border">
        <div className="flex items-center gap-2 border-b bg-muted/50 px-4 py-3">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Termo de Consentimento para Tratamento de Dados Pessoais</span>
        </div>
        <ScrollArea className="h-[300px] p-4">
          <div className="space-y-4 pr-4 text-sm text-muted-foreground">
            <p>
              Em conformidade com a Lei Geral de Protecao de Dados Pessoais (Lei n. 13.709/2018 - LGPD), 
              eu, paciente identificado neste formulario, autorizo expressamente o <strong className="text-foreground">Dr. Frederick Martins Parreira</strong> 
              {' '}a coletar, armazenar e utilizar meus dados pessoais e sensiveis fornecidos nesta ficha de anamnese.
            </p>

            <div>
              <p className="font-medium text-foreground">1. Dados Coletados</p>
              <p className="mt-1">
                Os dados coletados incluem, mas nao se limitam a: nome, data de nascimento, CPF, RG, 
                endereco, telefone, e-mail, informacoes sobre saude fisica e mental, historico medico, 
                historico familiar, habitos de vida, informacoes sobre sexualidade e espiritualidade.
              </p>
            </div>

            <div>
              <p className="font-medium text-foreground">2. Finalidade do Tratamento</p>
              <p className="mt-1">
                Os dados serao utilizados exclusivamente para as seguintes finalidades:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                <li>Avaliacao e acompanhamento psiquiatrico</li>
                <li>Elaboracao de diagnostico e plano terapeutico</li>
                <li>Prescricao de medicamentos quando necessario</li>
                <li>Comunicacao sobre agendamentos e tratamento</li>
                <li>Cumprimento de obrigacoes legais e regulatorias</li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-foreground">3. Compartilhamento de Dados</p>
              <p className="mt-1">
                Os dados nao serao compartilhados com terceiros, exceto quando houver obrigacao legal, 
                autorizacao expressa do paciente, ou necessidade de encaminhamento para outros profissionais 
                de saude envolvidos no tratamento.
              </p>
            </div>

            <div>
              <p className="font-medium text-foreground">4. Armazenamento e Seguranca</p>
              <p className="mt-1">
                Os dados serao armazenados de forma segura em sistemas com protecao adequada, 
                pelo periodo necessario ao acompanhamento do paciente e cumprimento de obrigacoes legais, 
                respeitando os prazos estabelecidos pelo Conselho Federal de Medicina.
              </p>
            </div>

            <div>
              <p className="font-medium text-foreground">5. Direitos do Titular</p>
              <p className="mt-1">
                Conforme a LGPD, o paciente tem direito a:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                <li>Confirmar a existencia de tratamento de seus dados</li>
                <li>Acessar seus dados pessoais</li>
                <li>Solicitar correcao de dados incompletos ou desatualizados</li>
                <li>Solicitar a eliminacao de dados desnecessarios</li>
                <li>Revogar este consentimento a qualquer momento</li>
              </ul>
            </div>

            <div>
              <p className="font-medium text-foreground">6. Contato</p>
              <p className="mt-1">
                Para exercer seus direitos ou esclarecer duvidas sobre o tratamento de dados, 
                entre em contato atraves do site oficial: <span className="text-primary">www.drfredmartins.com.br</span>
              </p>
            </div>

            <div className="rounded-lg bg-muted p-3">
              <p className="font-medium text-foreground">Declaro que:</p>
              <ul className="mt-2 list-inside list-disc space-y-1">
                <li>Li e compreendi este termo de consentimento</li>
                <li>Tive a oportunidade de esclarecer minhas duvidas</li>
                <li>Concordo voluntariamente com o tratamento dos meus dados</li>
                <li>Estou ciente de que posso revogar este consentimento a qualquer momento</li>
              </ul>
            </div>
          </div>
        </ScrollArea>
      </div>

      <div className="flex items-start gap-3 rounded-lg border p-4">
        <Checkbox
          id="aceite_lgpd"
          checked={formData.aceite_lgpd}
          onCheckedChange={(checked) => 
            updateFormData({ aceite_lgpd: checked === true })
          }
          className="mt-1"
        />
        <div>
          <Label htmlFor="aceite_lgpd" className="cursor-pointer font-medium">
            Li, compreendi e aceito o Termo de Consentimento para Tratamento de Dados Pessoais
          </Label>
          <p className="mt-1 text-sm text-muted-foreground">
            Ao marcar esta opcao, voce declara que leu e concorda com todos os termos acima.
          </p>
        </div>
      </div>

      {/* Assinatura Eletronica */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <PenLine className="h-4 w-4 text-muted-foreground" />
          <Label htmlFor="assinatura_eletronica" className="font-medium">
            Assinatura Eletronica
          </Label>
        </div>
        <Input
          id="assinatura_eletronica"
          placeholder="Digite seu nome completo como assinatura"
          value={formData.assinatura_eletronica || ''}
          onChange={(e) => updateFormData({ assinatura_eletronica: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          Ao digitar seu nome completo, voce confirma que leu e concorda com os termos acima.
        </p>
      </div>

      {(!formData.aceite_lgpd || !formData.assinatura_eletronica) && (
        <p className="text-sm text-destructive">
          * E necessario aceitar o termo LGPD e assinar eletronicamente para enviar a anamnese.
        </p>
      )}
    </div>
  )
}
