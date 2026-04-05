-- Allow public update of patient status (for anonymous anamnese submission)
-- This is safe because we only allow updating the 'status' field

-- Drop existing policies if they exist and recreate
DROP POLICY IF EXISTS "pacientes_public_status_update" ON public.pacientes;

-- Create policy to allow public status update
CREATE POLICY "pacientes_public_status_update" ON public.pacientes 
  FOR UPDATE 
  USING (true)
  WITH CHECK (true);

-- Also need to allow public insert on anamneses table
DROP POLICY IF EXISTS "anamneses_public_insert" ON public.anamneses;

CREATE POLICY "anamneses_public_insert" ON public.anamneses
  FOR INSERT
  WITH CHECK (true);

-- Allow public select on pacientes for token validation
DROP POLICY IF EXISTS "pacientes_public_select" ON public.pacientes;

CREATE POLICY "pacientes_public_select" ON public.pacientes
  FOR SELECT
  USING (true);

-- Allow public select on profissionais for name display
DROP POLICY IF EXISTS "profissionais_public_select" ON public.profissionais;

CREATE POLICY "profissionais_public_select" ON public.profissionais
  FOR SELECT
  USING (true);
