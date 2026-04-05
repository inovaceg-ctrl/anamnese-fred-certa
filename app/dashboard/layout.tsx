import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { DashboardHeader } from '@/components/dashboard/header'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    redirect('/auth/login')
  }

  // Tenta buscar o perfil profissional
  let { data: profissional } = await supabase
    .from('profissionais')
    .select('*')
    .eq('id', user.id)
    .single()

  // Se não existir, cria um perfil básico para evitar erros de chave estrangeira
  if (!profissional) {
    const { data: newProfissional, error: insertError } = await supabase
      .from('profissionais')
      .insert({
        id: user.id,
        nome_completo: user.user_metadata?.nome_completo || 'Profissional',
        crp: user.user_metadata?.crp || null,
      })
      .select()
      .single()
    
    if (!insertError) {
      profissional = newProfissional
    }
  }

  return (
    <div className="flex min-h-svh">
      <DashboardSidebar profissional={profissional} />
      <div className="flex flex-1 flex-col">
        <DashboardHeader profissional={profissional} userEmail={user.email || ''} />
        <main className="flex-1 overflow-auto bg-background p-6">
          {children}
        </main>
      </div>
    </div>
  )
}