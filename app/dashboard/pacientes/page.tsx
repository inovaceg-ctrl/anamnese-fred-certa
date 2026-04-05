import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Users, Search } from 'lucide-react'
import Link from 'next/link'
import { PatientSearch } from '@/components/dashboard/patient-search'

export default async function PacientesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const params = await searchParams
  const searchQuery = params.q || ''
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  // Query ALL patients
  let query = supabase
    .from('pacientes')
    .select('*')
    .order('created_at', { ascending: false })

  if (searchQuery) {
    query = query.ilike('nome', `%${searchQuery}%`)
  }

  const { data: pacientes } = await query

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Pacientes</h1>
          <p className="text-muted-foreground">
            Gerencie todos os pacientes cadastrados no sistema
          </p>
        </div>
        <Link href="/dashboard/pacientes/novo">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Novo Paciente
          </Button>
        </Link>
      </div>

      <PatientSearch initialQuery={searchQuery} />

      <Card>
        <CardHeader>
          <CardTitle>Lista de Pacientes</CardTitle>
          <CardDescription>
            {pacientes?.length || 0} paciente(s) encontrado(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pacientes && pacientes.length > 0 ? (
            <div className="space-y-3">
              {pacientes.map((paciente) => {
                const status = paciente.status || 'pendente'
                
                return (
                  <Link
                    key={paciente.id}
                    href={`/dashboard/pacientes/${paciente.id}`}
                    className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{paciente.nome}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {paciente.email || paciente.telefone || 'Sem contato'}
                      </p>
                    </div>
                    <div className="ml-4 flex items-center gap-3">
                      <StatusBadge status={status} />
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              {searchQuery ? (
                <>
                  <Search className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">
                    Nenhum paciente encontrado para &quot;{searchQuery}&quot;
                  </p>
                </>
              ) : (
                <>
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
                </>
              )}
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
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${styles[status as keyof typeof styles] || styles.pendente}`}>
      {labels[status as keyof typeof labels] || 'Pendente'}
    </span>
  )
}