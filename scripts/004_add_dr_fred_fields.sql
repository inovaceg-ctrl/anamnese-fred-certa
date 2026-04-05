-- Adicionar campos especificos para Dr. Frederick Martins Parreira
-- Psicanalista, Sexologo e Espiritualista

-- Campos de identificacao adicional
ALTER TABLE pacientes 
ADD COLUMN IF NOT EXISTS nome_social TEXT,
ADD COLUMN IF NOT EXISTS genero TEXT,
ADD COLUMN IF NOT EXISTS pronomes TEXT,
ADD COLUMN IF NOT EXISTS cidade_estado TEXT,
ADD COLUMN IF NOT EXISTS como_conheceu TEXT;

-- Campos de anamnese especificos
ALTER TABLE anamneses
ADD COLUMN IF NOT EXISTS nome_social TEXT,
ADD COLUMN IF NOT EXISTS genero TEXT,
ADD COLUMN IF NOT EXISTS pronomes TEXT,
ADD COLUMN IF NOT EXISTS cidade_estado TEXT,
ADD COLUMN IF NOT EXISTS como_conheceu TEXT,

-- Sintomas (checkbox multiplo - armazenado como array JSON)
ADD COLUMN IF NOT EXISTS sintomas_atuais JSONB DEFAULT '[]'::jsonb,

-- Relacionamentos e Sexualidade
ADD COLUMN IF NOT EXISTS em_relacionamento TEXT,
ADD COLUMN IF NOT EXISTS qualidade_relacionamento TEXT,
ADD COLUMN IF NOT EXISTS dificuldades_relacionamento TEXT,
ADD COLUMN IF NOT EXISTS dificuldades_sexuais TEXT,
ADD COLUMN IF NOT EXISTS sentimento_sexualidade TEXT,

-- Aspectos Espirituais e Existenciais  
ADD COLUMN IF NOT EXISTS pratica_espiritual TEXT,
ADD COLUMN IF NOT EXISTS proposito_vida TEXT,
ADD COLUMN IF NOT EXISTS busca_momento TEXT,

-- Expectativas com Tratamento
ADD COLUMN IF NOT EXISTS expectativas_terapia TEXT,
ADD COLUMN IF NOT EXISTS preferencia_modalidade TEXT,
ADD COLUMN IF NOT EXISTS preferencia_abordagem TEXT,
ADD COLUMN IF NOT EXISTS algo_importante TEXT,

-- LGPD Consent
ADD COLUMN IF NOT EXISTS lgpd_consentimento BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS lgpd_email_autorizado BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS lgpd_data_consentimento TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS assinatura_eletronica TEXT;
