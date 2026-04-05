export interface Profissional {
  id: string
  nome_completo: string
  crp: string | null
  especialidade: string | null
  telefone: string | null
  created_at: string
  updated_at: string
}

export interface Paciente {
  id: string
  profissional_id: string
  nome: string
  data_nascimento: string | null
  email: string | null
  telefone: string | null
  cpf: string | null
  status: string
  token_anamnese: string
  nome_social: string | null
  genero: string | null
  pronomes: string | null
  cidade_estado: string | null
  como_conheceu: string | null
  token_expira_em: string | null
  created_at: string
  updated_at: string
}

// Anamnese type matching the actual database schema
export interface Anamnese {
  id: string
  paciente_id: string
  profissional_id: string | null
  
  // Identificacao
  nome_social: string | null
  genero: string | null
  pronomes: string | null
  cidade_estado: string | null
  estado_civil: string | null
  profissao: string | null
  escolaridade: string | null
  religiao: string | null
  com_quem_mora: string | null
  
  // Queixa Principal
  queixa_principal: string | null
  quando_comecou: string | null
  expectativas_tratamento: string | null
  expectativas_terapia: string | null
  
  // Historia da Doenca
  tratamentos_anteriores: string | null
  ja_fez_tratamento: boolean | null
  medicamentos_atuais: string | null
  usa_medicamentos: boolean | null
  sintomas_atuais: any | null
  
  // Historia Pessoal
  historico_infancia: string | null
  historico_adolescencia: string | null
  vida_profissional: string | null
  relacionamentos_familiares: string | null
  relacionamentos_amorosos: string | null
  
  // Historia Familiar
  historico_psiquiatrico_familiar: string | null
  
  // Saude Fisica
  doencas_fisicas: string | null
  cirurgias: string | null
  internacoes: string | null
  
  // Habitos
  uso_substancias: string | null
  qualidade_sono: string | null
  alimentacao: string | null
  atividade_fisica: string | null
  humor_predominante: string | null
  
  // Sexualidade
  em_relacionamento: string | null
  qualidade_relacionamento: string | null
  dificuldades_relacionamento: string | null
  dificuldades_sexuais: string | null
  sentimento_sexualidade: string | null
  
  // Espiritualidade
  pratica_espiritual: string | null
  proposito_vida: string | null
  busca_momento: string | null
  
  // Saude Mental
  nivel_ansiedade: number | null
  pensamentos_suicidas: boolean | null
  pensamentos_suicidas_detalhes: string | null
  autolesao: boolean | null
  
  // Preferencias
  preferencia_modalidade: string | null
  preferencia_abordagem: string | null
  disponibilidade_horarios: string | null
  objetivos_terapia: string | null
  como_conheceu: string | null
  
  // Observacoes
  algo_importante: string | null
  
  // LGPD
  lgpd_consentimento: boolean | null
  lgpd_data_consentimento: string | null
  lgpd_email_autorizado: boolean | null
  assinatura_eletronica: string | null
  
  // Metadata
  preenchido_em: string | null
  created_at: string
  updated_at: string
}

export interface AnamneseFormData {
  // Step 1: Identificacao
  nome_social: string
  cpf: string
  rg: string
  naturalidade: string
  nacionalidade: string
  estado_civil: string
  profissao: string
  escolaridade: string
  endereco: string
  cep: string
  cidade: string
  estado: string
  
  // Step 2: Queixa Principal
  queixa_principal: string
  inicio_sintomas: string
  fatores_desencadeantes: string
  expectativas_tratamento: string
  
  // Step 3: Historia da Doenca Atual
  evolucao_sintomas: string
  tratamentos_anteriores: string
  medicamentos_atuais: string
  internacoes_anteriores: string
  
  // Step 4: Historia Pessoal
  infancia: string
  adolescencia: string
  vida_adulta: string
  relacionamentos: string
  vida_profissional: string
  eventos_traumaticos: string
  
  // Step 5: Historia Familiar
  composicao_familiar: string
  historico_psiquiatrico_familiar: string
  dinamica_familiar: string
  relacionamento_pais: string
  relacionamento_irmaos: string
  
  // Step 6: Habitos e Estilo de Vida
  sono: string
  alimentacao: string
  atividade_fisica: string
  uso_substancias: string
  lazer: string
  rotina_diaria: string
  
  // Step 7: Sexualidade
  orientacao_sexual: string
  identidade_genero: string
  vida_sexual_ativa: string
  satisfacao_sexual: string
  dificuldades_sexuais: string
  historico_abusos: string
  
  // Step 8: Espiritualidade
  religiao: string
  pratica_religiosa: string
  importancia_espiritualidade: string
  crencas_influencia_saude: string
  
  // Step 9: Observacoes
  observacoes_adicionais: string
  
  // Step 10: LGPD
  aceite_lgpd: boolean
  assinatura_eletronica: string
  pronomes: string
}

export const ESTADO_CIVIL_OPTIONS = [
  'Solteiro(a)',
  'Casado(a)',
  'Divorciado(a)',
  'Viuvo(a)',
  'Uniao Estavel',
  'Separado(a)',
  'Outro'
]

export const ESCOLARIDADE_OPTIONS = [
  'Ensino Fundamental Incompleto',
  'Ensino Fundamental Completo',
  'Ensino Medio Incompleto',
  'Ensino Medio Completo',
  'Ensino Superior Incompleto',
  'Ensino Superior Completo',
  'Pos-Graduacao',
  'Mestrado',
  'Doutorado'
]

export const ESTADOS_BRASIL = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

export const ORIENTACAO_SEXUAL_OPTIONS = [
  'Heterossexual',
  'Homossexual',
  'Bissexual',
  'Pansexual',
  'Assexual',
  'Prefiro nao informar',
  'Outro'
]

export const IDENTIDADE_GENERO_OPTIONS = [
  'Cisgenero',
  'Transgenero',
  'Nao-binario',
  'Genero fluido',
  'Prefiro nao informar',
  'Outro'
]

export const FREQUENCIA_OPTIONS = [
  'Nunca',
  'Raramente',
  'As vezes',
  'Frequentemente',
  'Sempre'
]
