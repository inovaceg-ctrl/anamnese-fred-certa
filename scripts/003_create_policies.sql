-- Habilitar RLS em todas as tabelas
ALTER TABLE profissionais ENABLE ROW LEVEL SECURITY;
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE anamneses ENABLE ROW LEVEL SECURITY;

-- Políticas para profissionais
DROP POLICY IF EXISTS "profissionais_select_own" ON profissionais;
CREATE POLICY "profissionais_select_own" ON profissionais
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "profissionais_insert_own" ON profissionais;
CREATE POLICY "profissionais_insert_own" ON profissionais
  FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profissionais_update_own" ON profissionais;
CREATE POLICY "profissionais_update_own" ON profissionais
  FOR UPDATE USING (auth.uid() = id);

-- Políticas para pacientes
DROP POLICY IF EXISTS "pacientes_select_own" ON pacientes;
CREATE POLICY "pacientes_select_own" ON pacientes
  FOR SELECT USING (auth.uid() = profissional_id);

DROP POLICY IF EXISTS "pacientes_insert_own" ON pacientes;
CREATE POLICY "pacientes_insert_own" ON pacientes
  FOR INSERT WITH CHECK (auth.uid() = profissional_id);

DROP POLICY IF EXISTS "pacientes_update_own" ON pacientes;
CREATE POLICY "pacientes_update_own" ON pacientes
  FOR UPDATE USING (auth.uid() = profissional_id);

DROP POLICY IF EXISTS "pacientes_delete_own" ON pacientes;
CREATE POLICY "pacientes_delete_own" ON pacientes
  FOR DELETE USING (auth.uid() = profissional_id);

-- Política especial para acesso público via token (para formulário de anamnese)
DROP POLICY IF EXISTS "pacientes_select_by_token" ON pacientes;
CREATE POLICY "pacientes_select_by_token" ON pacientes
  FOR SELECT USING (true);

-- Políticas para anamneses
DROP POLICY IF EXISTS "anamneses_select_own" ON anamneses;
CREATE POLICY "anamneses_select_own" ON anamneses
  FOR SELECT USING (auth.uid() = profissional_id);

DROP POLICY IF EXISTS "anamneses_insert_public" ON anamneses;
CREATE POLICY "anamneses_insert_public" ON anamneses
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "anamneses_update_own" ON anamneses;
CREATE POLICY "anamneses_update_own" ON anamneses
  FOR UPDATE USING (auth.uid() = profissional_id);
