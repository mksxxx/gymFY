CREATE TABLE IF NOT EXISTS alunos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  idade INTEGER,
  cpf VARCHAR(11) NOT NULL,
  email VARCHAR(200) NOT NULL,
  isactive BOOLEAN NOT NULL DEFAULT TRUE
);

COMMENT ON TABLE public.alunos IS 'Cadastro geral dos alunos da academia';

COMMENT ON COLUMN public.alunos.id IS 'Chave primária do aluno';
COMMENT ON COLUMN public.alunos.nome IS 'Nome completo do aluno';
COMMENT ON COLUMN public.alunos.idade IS 'Idade do aluno';
COMMENT ON COLUMN public.alunos.cpf IS 'CPF do aluno (somente números)';
COMMENT ON COLUMN public.alunos.email IS 'Email do aluno';
COMMENT ON COLUMN public.alunos.isactive IS 'Indica se o aluno está ativo no sistema';
