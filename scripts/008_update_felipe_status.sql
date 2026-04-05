-- Update status of patient Felipe to 'preenchido'
-- This is needed because he filled the form before the RLS policies were in place

UPDATE pacientes 
SET status = 'preenchido', updated_at = NOW()
WHERE nome ILIKE '%felipe%';
