import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, FileText, Clock, Plus } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  // Get statistics for ALL patients
  const { count: totalPacientes } = await supabase
    .from('pacientes')
    .select('*', { count: 'exact', head: true })

  const { count: anamnesesConcluidas } = await supabase
    .from('pacientes')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'preenchido')

  const { count: anamnesePendentes } = await supabase
    .from('pacientes')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pendente')

  // Get recent patients (all)
  const { data: recentPacientes } = await supabase
    .from('pacientes')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Visao geral de todos os pacientes e anamneses
          </p>
        </div>
        <Link href="/dashboard/pacientes/novo">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Paciente
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total de Pacientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPacientes || 0}</div>
            <p className="text-xs text-muted-foreground">
              pacientes cadastrados no sistema
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Anamneses Concluidas</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{anamnesesConcluidas || 0}</div>
            <p className="text-xs text-muted-foreground">
              formularios preenchidos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{anamnesePendentes || 0}</div>
            <p className="text-xs text-muted-foreground">
              aguardando preenchimento
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Patients */}
      <Card>
        <CardHeader>
          <CardTitle>Pacientes Recentes</CardTitle>
          <CardDescription>
            Ultimos pacientes cadastrados no sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          {recentPacientes && recentPacientes.length > 0 ? (
            <div className="space-y-4">
              {recentPacientes.map((paciente) => {
                const status = paciente.status || 'pendente'
                
                return (
                  <Link
                    key={paciente.id}
                    href={`/dashboard/pacientes/${paciente.id}`}
                    className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium">{paciente.nome}</p>
                      <p className="text-sm text-muted-foreground">
                        {paciente.email || 'Sem e-mail'}
                      </p>
                    </div>
                    <StatusBadge status={status} />
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="py-8 text-center">
              <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <p className="mt-2 text-muted-foreground">
                Nenhum paciente cadastrado ainda
              </p>
              <Link href="/dashboard/pacientes/novo">
                <Button variant="outline" className="mt-4">
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar primeiro paciente
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    preenchido: 'bg-primary/10 text-primary',
    em_atendimento: 'bg-yellow-100 text-yellow-800',
    pendente: 'bg-muted text-muted-foreground',
    arquivado: 'bg-gray-100 text-gray-600',
  }

  const labels = {
    preenchido: 'Preenchido',
    em_atendimento: 'Em atendimento',
    pendente: 'Pendente',
    arquivado: 'Arquivado',
  }

  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status as keyof typeof styles] || styles.pendente}`}>
      {labels[status as keyof typeof labels] || 'Pendente'}
    </span>
  )
}