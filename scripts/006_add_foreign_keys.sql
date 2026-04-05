-- Add foreign key relationship between anamneses and pacientes
-- This allows Supabase to understand the relationship for embedded queries

-- First, check if the constraint already exists and drop it if needed
ALTER TABLE anamneses 
DROP CONSTRAINT IF EXISTS anamneses_paciente_id_fkey;

-- Add the foreign key constraint
ALTER TABLE anamneses
ADD CONSTRAINT anamneses_paciente_id_fkey 
FOREIGN KEY (paciente_id) 
REFERENCES pacientes(id) 
ON DELETE CASCADE;

-- Add foreign key from pacientes to profissionais if not exists
ALTER TABLE pacientes 
DROP CONSTRAINT IF EXISTS pacientes_profissional_id_fkey;

ALTER TABLE pacientes
ADD CONSTRAINT pacientes_profissional_id_fkey 
FOREIGN KEY (profissional_id) 
REFERENCES profissionais(id) 
ON DELETE CASCADE;

-- Add foreign key from anamneses to profissionais if not exists
ALTER TABLE anamneses 
DROP CONSTRAINT IF EXISTS anamneses_profissional_id_fkey;

ALTER TABLE anamneses
ADD CONSTRAINT anamneses_profissional_id_fkey 
FOREIGN KEY (profissional_id) 
REFERENCES profissionais(id) 
ON DELETE CASCADE;
