'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Brain, ChevronLeft, ChevronRight, Loader2, Shield } from 'lucide-react'
import { 
  AnamneseFormData, 
  ESTADO_CIVIL_OPTIONS, 
  ESCOLARIDADE_OPTIONS,
  ESTADOS_BRASIL,
  ORIENTACAO_SEXUAL_OPTIONS,
  IDENTIDADE_GENERO_OPTIONS,
  FREQUENCIA_OPTIONS,
  Paciente 
} from '@/lib/types'
import { StepIdentificacao } from './steps/step-identificacao'
import { StepQueixaPrincipal } from './steps/step-queixa-principal'
import { StepHistoriaDoenca } from './steps/step-historia-doenca'
import { StepHistoriaPessoal } from './steps/step-historia-pessoal'
import { StepHistoriaFamiliar } from './steps/step-historia-familiar'
import { StepHabitos } from './steps/step-habitos'
import { StepSexualidade } from './steps/step-sexualidade'
import { StepEspiritualidade } from './steps/step-espiritualidade'
import { StepObservacoes } from './steps/step-observacoes'
import { StepLGPD } from './steps/step-lgpd'

interface AnamneseFormProps {
  paciente: Paciente & { profissionais?: { nome_completo: string } | null }
  profissionalNome: string
  anamneseId?: string
  token: string
}

const STEPS = [
  { id: 1, title: 'Identificacao', description: 'Dados pessoais e contato' },
  { id: 2, title: 'Queixa Principal', description: 'Motivo da consulta' },
  { id: 3, title: 'Historia da Doenca', description: 'Evolucao e tratamentos' },
  { id: 4, title: 'Historia Pessoal', description: 'Sua trajetoria de vida' },
  { id: 5, title: 'Historia Familiar', description: 'Contexto familiar' },
  { id: 6, title: 'Habitos de Vida', description: 'Rotina e estilo de vida' },
  { id: 7, title: 'Sexualidade', description: 'Saude sexual (opcional)' },
  { id: 8, title: 'Espiritualidade', description: 'Crencas e valores' },
  { id: 9, title: 'Observacoes', description: 'Informacoes adicionais' },
  { id: 10, title: 'Termo LGPD', description: 'Consentimento de dados' },
]

const initialFormData: AnamneseFormData = {
  // Identificacao
  nome_social: '',
  cpf: '',
  rg: '',
  naturalidade: '',
  nacionalidade: 'Brasileira',
  estado_civil: '',
  profissao: '',
  escolaridade: '',
  endereco: '',
  cep: '',
  cidade: '',
  estado: '',
  
  // Queixa Principal
  queixa_principal: '',
  inicio_sintomas: '',
  fatores_desencadeantes: '',
  expectativas_tratamento: '',
  
  // Historia da Doenca
  evolucao_sintomas: '',
  tratamentos_anteriores: '',
  medicamentos_atuais: '',
  internacoes_anteriores: '',
  
  // Historia Pessoal
  infancia: '',
  adolescencia: '',
  vida_adulta: '',
  relacionamentos: '',
  vida_profissional: '',
  eventos_traumaticos: '',
  
  // Historia Familiar
  composicao_familiar: '',
  historico_psiquiatrico_familiar: '',
  dinamica_familiar: '',
  relacionamento_pais: '',
  relacionamento_irmaos: '',
  
  // Habitos
  sono: '',
  alimentacao: '',
  atividade_fisica: '',
  uso_substancias: '',
  lazer: '',
  rotina_diaria: '',
  
  // Sexualidade
  orientacao_sexual: '',
  identidade_genero: '',
  vida_sexual_ativa: '',
  satisfacao_sexual: '',
  dificuldades_sexuais: '',
  historico_abusos: '',
  
  // Espiritualidade
  religiao: '',
  pratica_religiosa: '',
  importancia_espiritualidade: '',
  crencas_influencia_saude: '',
  
  // Observacoes
  observacoes_adicionais: '',
  
  // LGPD
  aceite_lgpd: false,
  assinatura_eletronica: '',
  pronomes: '',
}

export function AnamneseForm({ paciente, profissionalNome, anamneseId, token }: AnamneseFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<AnamneseFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const progress = (currentStep / STEPS.length) * 100

  const updateFormData = (data: Partial<AnamneseFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    if (!formData.aceite_lgpd) {
      setError('Voce precisa aceitar o termo LGPD para continuar.')
      return
    }
    
    if (!formData.assinatura_eletronica?.trim()) {
      setError('Voce precisa assinar eletronicamente (digitar seu nome) para continuar.')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      const supabase = createClient()

      // Map form fields to database columns
      const anamneseData = {
        // Identificacao
        nome_social: formData.nome_social || null,
        genero: formData.identidade_genero || null,
        pronomes: formData.pronomes || null,
        cidade_estado: formData.cidade && formData.estado ? `${formData.cidade}/${formData.estado}` : null,
        estado_civil: formData.estado_civil || null,
        profissao: formData.profissao || null,
        escolaridade: formData.escolaridade || null,
        religiao: formData.religiao || null,
        com_quem_mora: formData.composicao_familiar || null,
        
        // Queixa Principal
        queixa_principal: formData.queixa_principal || null,
        quando_comecou: formData.inicio_sintomas || null,
        expectativas_tratamento: formData.expectativas_tratamento || null,
        expectativas_terapia: formData.expectativas_tratamento || null,
        
        // Historia da Doenca
        tratamentos_anteriores: formData.tratamentos_anteriores || null,
        ja_fez_tratamento: formData.tratamentos_anteriores ? true : false,
        medicamentos_atuais: formData.medicamentos_atuais || null,
        usa_medicamentos: formData.medicamentos_atuais ? true : false,
        
        // Historia Pessoal
        historico_infancia: formData.infancia || null,
        historico_adolescencia: formData.adolescencia || null,
        vida_profissional: formData.vida_profissional || null,
        relacionamentos_familiares: formData.relacionamento_pais || null,
        relacionamentos_amorosos: formData.relacionamentos || null,
        
        // Historia Familiar
        historico_psiquiatrico_familiar: formData.historico_psiquiatrico_familiar || null,
        
        // Saude Fisica
        doencas_fisicas: null,
        cirurgias: null,
        internacoes: formData.internacoes_anteriores || null,
        
        // Habitos
        uso_substancias: formData.uso_substancias || null,
        qualidade_sono: formData.sono || null,
        alimentacao: formData.alimentacao || null,
        atividade_fisica: formData.atividade_fisica || null,
        humor_predominante: null,
        
        // Sexualidade
        em_relacionamento: formData.vida_sexual_ativa || null,
        qualidade_relacionamento: formData.satisfacao_sexual || null,
        dificuldades_relacionamento: null,
        dificuldades_sexuais: formData.dificuldades_sexuais || null,
        sentimento_sexualidade: formData.historico_abusos || null,
        
        // Espiritualidade
        pratica_espiritual: formData.pratica_religiosa || null,
        proposito_vida: formData.importancia_espiritualidade || null,
        busca_momento: formData.crencas_influencia_saude || null,
        
        // Preferencias
        preferencia_modalidade: null,
        preferencia_abordagem: null,
        como_conheceu: null,
        
        // Observacoes
        algo_importante: formData.observacoes_adicionais || null,
        
        // LGPD
        lgpd_consentimento: formData.aceite_lgpd,
        lgpd_data_consentimento: new Date().toISOString(),
        lgpd_email_autorizado: true,
        assinatura_eletronica: formData.assinatura_eletronica || paciente.nome,
        
        // Metadata
        preenchido_em: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      if (anamneseId) {
        const { error: updateError } = await supabase
          .from('anamneses')
          .update(anamneseData)
          .eq('id', anamneseId)

        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase
          .from('anamneses')
          .insert({
            paciente_id: paciente.id,
            profissional_id: paciente.profissional_id,
            ...anamneseData,
          })

        if (insertError) throw insertError
      }

      // Update patient status to 'preenchido'
      const { error: statusError } = await supabase
        .from('pacientes')
        .update({ status: 'preenchido', updated_at: new Date().toISOString() })
        .eq('id', paciente.id)

      if (statusError) throw statusError

      router.push('/anamnese/concluida')
    } catch (err) {
      console.error('Error submitting anamnese:', err)
      setError('Ocorreu um erro ao enviar a anamnese. Por favor, tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const stepProps = {
    formData,
    updateFormData,
    estadoCivilOptions: ESTADO_CIVIL_OPTIONS,
    escolaridadeOptions: ESCOLARIDADE_OPTIONS,
    estadosBrasil: ESTADOS_BRASIL,
    orientacaoSexualOptions: ORIENTACAO_SEXUAL_OPTIONS,
    identidadeGeneroOptions: IDENTIDADE_GENERO_OPTIONS,
    frequenciaOptions: FREQUENCIA_OPTIONS,
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepIdentificacao {...stepProps} />
      case 2:
        return <StepQueixaPrincipal {...stepProps} />
      case 3:
        return <StepHistoriaDoenca {...stepProps} />
      case 4:
        return <StepHistoriaPessoal {...stepProps} />
      case 5:
        return <StepHistoriaFamiliar {...stepProps} />
      case 6:
        return <StepHabitos {...stepProps} />
      case 7:
        return <StepSexualidade {...stepProps} />
      case 8:
        return <StepEspiritualidade {...stepProps} />
      case 9:
        return <StepObservacoes {...stepProps} />
      case 10:
        return <StepLGPD {...stepProps} profissionalNome={profissionalNome} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-svh bg-background py-8">
      <div className="mx-auto max-w-2xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Ficha de Anamnese</p>
          <h1 className="mt-1 text-xl font-semibold">
            Dr. Frederick Martins Parreira
          </h1>
          <p className="mt-2 text-muted-foreground">
            Ola, <span className="font-medium text-foreground">{paciente.nome}</span>
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">
              Etapa {currentStep} de {STEPS.length}
            </span>
            <span className="text-muted-foreground">
              {Math.round(progress)}% concluido
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step indicators */}
        <div className="mb-6 flex justify-center gap-1">
          {STEPS.map((step) => (
            <div
              key={step.id}
              className={`h-1.5 w-6 rounded-full transition-colors ${
                step.id <= currentStep ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Form Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {currentStep === 10 && <Shield className="h-5 w-5 text-primary" />}
              {STEPS[currentStep - 1].title}
            </CardTitle>
            <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {renderStep()}

            {error && (
              <p className="mt-4 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </p>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1 || isSubmitting}
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Anterior
              </Button>

              {currentStep < STEPS.length ? (
                <Button type="button" onClick={handleNext}>
                  Proximo
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting || !formData.aceite_lgpd || !formData.assinatura_eletronica?.trim()}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    'Enviar Anamnese'
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Privacy note */}
        <div className="mt-6 flex items-start gap-2 rounded-lg border bg-card p-4 text-xs text-muted-foreground">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p>
            Suas informacoes sao confidenciais e protegidas pela Lei Geral de Protecao 
            de Dados (LGPD). Serao utilizadas exclusivamente para fins de acompanhamento 
            medico pelo Dr. Frederick Martins Parreira.
          </p>
        </div>
      </div>
    </div>
  )
}
