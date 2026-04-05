import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { AnamneseForm } from '@/components/anamnese/anamnese-form'

export default async function AnamnesiPublicPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  const supabase = await createClient()

  // Find patient by access token
  const { data: paciente, error: pacienteError } = await supabase
    .from('pacientes')
    .select('*, profissionais(nome_completo)')
    .eq('token_anamnese', token)
    .single()

  if (pacienteError || !paciente) {
    redirect('/anamnese/invalido')
  }

  // Check if anamnese already exists
  const { data: anamneseExistente } = await supabase
    .from('anamneses')
    .select('id, status')
    .eq('paciente_id', paciente.id)
    .single()

  // If completed, show message
  if (paciente.status === 'preenchido') {
    redirect('/anamnese/concluida')
  }

  return (
    <AnamneseForm
      paciente={paciente}
      profissionalNome={paciente.profissionais?.nome_completo || 'Profissional'}
      anamneseId={anamneseExistente?.id}
      token={token}
    />
  )
}
