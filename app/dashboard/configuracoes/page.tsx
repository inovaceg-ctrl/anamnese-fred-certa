'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, Save } from 'lucide-react'

export default function ConfiguracoesPage() {
  const [nomeCompleto, setNomeCompleto] = useState('')
  const [crp, setCrp] = useState('')
  const [especialidade, setEspecialidade] = useState('')
  const [telefone, setTelefone] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data: profissional } = await supabase
          .from('profissionais')
          .select('*')
          .eq('id', user.id)
          .single()

        if (profissional) {
          setNomeCompleto(profissional.nome_completo || '')
          setCrp(profissional.crp || '')
          setEspecialidade(profissional.especialidade || '')
          setTelefone(profissional.telefone || '')
        }
      }
      setIsLoading(false)
    }

    loadProfile()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setMessage(null)

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) throw new Error('Usuario nao autenticado')

      const { error } = await supabase
        .from('profissionais')
        .update({
          nome_completo: nomeCompleto,
          crp: crp || null,
          especialidade: especialidade || null,
          telefone: telefone || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)

      if (error) throw error

      setMessage({ type: 'success', text: 'Configuracoes salvas com sucesso!' })
    } catch (err) {
      console.error('Error saving settings:', err)
      setMessage({ type: 'error', text: 'Erro ao salvar configuracoes' })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Configuracoes</h1>
        <p className="text-muted-foreground">
          Gerencie suas informacoes profissionais
        </p>
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>Perfil Profissional</CardTitle>
          <CardDescription>
            Estas informacoes serao exibidas para seus pacientes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="nome">Nome Completo</Label>
            <Input
              id="nome"
              value={nomeCompleto}
              onChange={(e) => setNomeCompleto(e.target.value)}
              placeholder="Dr(a). Nome Sobrenome"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="crp">CRP</Label>
            <Input
              id="crp"
              value={crp}
              onChange={(e) => setCrp(e.target.value)}
              placeholder="00/00000"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="especialidade">Especialidade</Label>
            <Input
              id="especialidade"
              value={especialidade}
              onChange={(e) => setEspecialidade(e.target.value)}
              placeholder="Psicologia Clinica, TCC, etc."
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="telefone">Telefone de Contato</Label>
            <Input
              id="telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(00) 00000-0000"
            />
          </div>

          {message && (
            <p className={`text-sm ${message.type === 'success' ? 'text-primary' : 'text-destructive'}`}>
              {message.text}
            </p>
          )}

          <Button onClick={handleSave} disabled={isSaving} className="mt-2">
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Salvando...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alteracoes
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
