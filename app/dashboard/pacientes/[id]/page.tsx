import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Calendar, Mail, Phone, Link as LinkIcon, FileText, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { CopyLinkButton } from '@/components/dashboard/copy-link-button'
import { AnamneseViewer } from '@/components/dashboard/anamnese-viewer'

export default async function PacienteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Get patient (any professional can see any patient)
  const { data: paciente, error } = await supabase
    .from('pacientes')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !paciente) {
    notFound()
  }

  const { data: anamnese } = await supabase
    .from('anamneses')
    .select('*')
    .eq('paciente_id', paciente.id)
    .single()

  const anamneseToken = paciente.token_anamnese

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Nao informado'
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/pacientes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{paciente.nome}</h1>
          <p className="text-muted-foreground">
            Cadastrado em {formatDate(paciente.created_at)}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Patient Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Informacoes do Paciente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {paciente.data_nascimento && (
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Data de Nascimento</p>
                  <p className="font-medium">{formatDate(paciente.data_nascimento)}</p>
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">E-mail</p>
                <p className="font-medium">{paciente.email || 'Nao informado'}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Telefone</p>
                <p className="font-medium">{paciente.telefone || 'Nao informado'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Anamnesis Link */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Link da Anamnese</CardTitle>
            <CardDescription>
              Compartilhe este link para o paciente preencher
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 rounded-lg border bg-muted/50 p-3">
              <LinkIcon className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <p className="flex-1 truncate text-sm font-mono">/anamnese/{anamneseToken}</p>
            </div>
            <CopyLinkButton token={anamneseToken} />
          </CardContent>
        </Card>

        {/* Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Status da Anamnese</CardTitle>
          </CardHeader>
          <CardContent>
            {paciente.status === 'preenchido' ? (
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-primary">Preenchida</p>
                  <p className="text-sm text-muted-foreground">
                    Anamnese concluida
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Pendente</p>
                  <p className="text-sm text-muted-foreground">
                    Aguardando preenchimento
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Anamnesis Content */}
      {anamnese && paciente.status === 'preenchido' && (
        <AnamneseViewer anamnese={anamnese} />
      )}
    </div>
  )
}