'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Anamnese } from '@/lib/types'
import { Shield, CheckCircle, User, MessageCircle, History, Users, Heart, Sparkles, Moon, FileText, PenLine } from 'lucide-react'

interface AnamneseViewerProps {
  anamnese: Anamnese
}

export function AnamneseViewer({ anamnese }: AnamneseViewerProps) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return null
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Anamnese Completa</h2>
        <div className="flex items-center gap-2">
          {anamnese.preenchido_em && (
            <Badge variant="secondary" className="gap-1">
              Preenchida em {formatDate(anamnese.preenchido_em)}
            </Badge>
          )}
          {anamnese.lgpd_consentimento && (
            <Badge variant="outline" className="gap-1 text-green-600 border-green-600">
              <CheckCircle className="h-3 w-3" />
              LGPD Aceito
            </Badge>
          )}
        </div>
      </div>

      {/* Identificacao */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-5 w-5 text-primary" />
            Identificacao
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Nome Social" value={anamnese.nome_social} />
          <InfoField label="Genero" value={anamnese.genero} />
          <InfoField label="Pronomes" value={anamnese.pronomes} />
          <InfoField label="Cidade/Estado" value={anamnese.cidade_estado} />
          <InfoField label="Estado Civil" value={anamnese.estado_civil} />
          <InfoField label="Profissao" value={anamnese.profissao} />
          <InfoField label="Escolaridade" value={anamnese.escolaridade} />
          <InfoField label="Religiao" value={anamnese.religiao} />
          <InfoField label="Com quem mora" value={anamnese.com_quem_mora} className="sm:col-span-2" />
        </CardContent>
      </Card>

      {/* Queixa Principal */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MessageCircle className="h-5 w-5 text-primary" />
            Queixa Principal
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InfoField label="Queixa Principal" value={anamnese.queixa_principal} />
          <InfoField label="Quando Comecou" value={anamnese.quando_comecou} />
          <InfoField label="Expectativas com o Tratamento" value={anamnese.expectativas_tratamento || anamnese.expectativas_terapia} />
        </CardContent>
      </Card>

      {/* Historia da Doenca */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <History className="h-5 w-5 text-primary" />
            Historia da Doenca Atual
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InfoField label="Tratamentos Anteriores" value={anamnese.tratamentos_anteriores} />
          <InfoField label="Medicamentos Atuais" value={anamnese.medicamentos_atuais} />
          <InfoField label="Internacoes" value={anamnese.internacoes} />
        </CardContent>
      </Card>

      {/* Historia Pessoal */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="h-5 w-5 text-primary" />
            Historia Pessoal
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InfoField label="Infancia" value={anamnese.historico_infancia} />
          <InfoField label="Adolescencia" value={anamnese.historico_adolescencia} />
          <InfoField label="Vida Profissional" value={anamnese.vida_profissional} />
          <InfoField label="Relacionamentos Familiares" value={anamnese.relacionamentos_familiares} />
          <InfoField label="Relacionamentos Amorosos" value={anamnese.relacionamentos_amorosos} />
        </CardContent>
      </Card>

      {/* Historia Familiar */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-primary" />
            Historia Familiar
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InfoField label="Historico Psiquiatrico Familiar" value={anamnese.historico_psiquiatrico_familiar} />
        </CardContent>
      </Card>

      {/* Habitos */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Moon className="h-5 w-5 text-primary" />
            Habitos e Estilo de Vida
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <InfoField label="Qualidade do Sono" value={anamnese.qualidade_sono} />
          <InfoField label="Alimentacao" value={anamnese.alimentacao} />
          <InfoField label="Atividade Fisica" value={anamnese.atividade_fisica} />
          <InfoField label="Uso de Substancias" value={anamnese.uso_substancias} />
          <InfoField label="Humor Predominante" value={anamnese.humor_predominante} className="sm:col-span-2" />
        </CardContent>
      </Card>

      {/* Sexualidade */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Heart className="h-5 w-5 text-primary" />
            Sexualidade
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoField label="Em Relacionamento" value={anamnese.em_relacionamento} />
            <InfoField label="Qualidade do Relacionamento" value={anamnese.qualidade_relacionamento} />
          </div>
          <InfoField label="Dificuldades no Relacionamento" value={anamnese.dificuldades_relacionamento} />
          <InfoField label="Dificuldades Sexuais" value={anamnese.dificuldades_sexuais} />
          <InfoField label="Sentimentos sobre Sexualidade" value={anamnese.sentimento_sexualidade} />
        </CardContent>
      </Card>

      {/* Espiritualidade */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="h-5 w-5 text-primary" />
            Espiritualidade e Religiosidade
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <InfoField label="Pratica Espiritual" value={anamnese.pratica_espiritual} />
          <InfoField label="Proposito de Vida" value={anamnese.proposito_vida} />
          <InfoField label="O que Busca no Momento" value={anamnese.busca_momento} />
        </CardContent>
      </Card>

      {/* Observacoes */}
      {anamnese.algo_importante && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="h-5 w-5 text-primary" />
              Observacoes Adicionais
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-foreground leading-relaxed">
              {anamnese.algo_importante}
            </p>
          </CardContent>
        </Card>
      )}

      {/* LGPD */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Shield className="h-5 w-5 text-primary" />
            Consentimento LGPD
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            {anamnese.lgpd_consentimento ? (
              <>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-green-600">Termo aceito</p>
                  {anamnese.lgpd_data_consentimento && (
                    <p className="text-sm text-muted-foreground">
                      em {formatDate(anamnese.lgpd_data_consentimento)}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <span className="text-muted-foreground">Termo nao aceito</span>
            )}
          </div>
          
          {anamnese.assinatura_eletronica && (
            <div className="flex items-center gap-2 rounded-lg border bg-muted/50 p-3">
              <PenLine className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Assinatura Eletronica</p>
                <p className="font-medium">{anamnese.assinatura_eletronica}</p>
              </div>
            </div>
          )}
          
          {anamnese.lgpd_email_autorizado && (
            <p className="text-sm text-muted-foreground">
              Autorizou receber comunicacoes por e-mail
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function InfoField({ 
  label, 
  value, 
  className = '' 
}: { 
  label: string
  value: string | null | undefined
  className?: string 
}) {
  if (!value) {
    return (
      <div className={className}>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="mt-1 text-muted-foreground/60 italic">Nao informado</p>
      </div>
    )
  }
  
  return (
    <div className={className}>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 whitespace-pre-wrap text-foreground leading-relaxed">
        {value}
      </p>
    </div>
  )
}
