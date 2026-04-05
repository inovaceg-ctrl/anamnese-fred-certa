-- Tabela de profissionais (perfis dos usuários autenticados)
CREATE TABLE IF NOT EXISTS profissionais (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome_completo TEXT NOT NULL,
  crp TEXT NOT NULL,
  especialidade TEXT,
  telefone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de pacientes
CREATE TABLE IF NOT EXISTS pacientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profissional_id UUID NOT NULL REFERENCES profissionais(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  email TEXT,
  telefone TEXT,
  data_nascimento DATE,
  cpf TEXT,
  status TEXT DEFAULT 'pendente' CHECK (status IN ('pendente', 'preenchido', 'em_atendimento', 'arquivado')),
  token_anamnese TEXT UNIQUE NOT NULL,
  token_expira_em TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de anamneses
CREATE TABLE IF NOT EXISTS anamneses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paciente_id UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
  profissional_id UUID NOT NULL REFERENCES profissionais(id) ON DELETE CASCADE,
  
  -- Dados Pessoais
  estado_civil TEXT,
  profissao TEXT,
  escolaridade TEXT,
  religiao TEXT,
  com_quem_mora TEXT,
  
  -- Queixa Principal
  queixa_principal TEXT,
  quando_comecou TEXT,
  ja_fez_tratamento BOOLEAN DEFAULT FALSE,
  tratamentos_anteriores TEXT,
  usa_medicamentos BOOLEAN DEFAULT FALSE,
  medicamentos_atuais TEXT,
  
  -- Histórico Pessoal
  historico_infancia TEXT,
  historico_adolescencia TEXT,
  relacionamentos_familiares TEXT,
  relacionamentos_amorosos TEXT,
  vida_profissional TEXT,
  
  -- Histórico de Saúde
  doencas_fisicas TEXT,
  cirurgias TEXT,
  internacoes TEXT,
  historico_psiquiatrico_familiar TEXT,
  uso_substancias TEXT,
  qualidade_sono TEXT,
  alimentacao TEXT,
  atividade_fisica TEXT,
  
  -- Estado Mental Atual
  humor_predominante TEXT,
  nivel_ansiedade INTEGER CHECK (nivel_ansiedade >= 1 AND nivel_ansiedade <= 10),
  pensamentos_suicidas BOOLEAN DEFAULT FALSE,
  pensamentos_suicidas_detalhes TEXT,
  autolesao BOOLEAN DEFAULT FALSE,
  
  -- Expectativas
  expectativas_tratamento TEXT,
  objetivos_terapia TEXT,
  disponibilidade_horarios TEXT,
  
  preenchido_em TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_pacientes_profissional ON pacientes(profissional_id);
CREATE INDEX IF NOT EXISTS idx_pacientes_token ON pacientes(token_anamnese);
CREATE INDEX IF NOT EXISTS idx_pacientes_status ON pacientes(status);
CREATE INDEX IF NOT EXISTS idx_anamneses_paciente ON anamneses(paciente_id);
CREATE INDEX IF NOT EXISTS idx_anamneses_profissional ON anamneses(profissional_id);
