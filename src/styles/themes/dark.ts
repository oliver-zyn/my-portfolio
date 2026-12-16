export const darkTheme = {
  // Direção C: fundo azul-petróleo escuro, texto claro e o azul de sempre como acento.
  bg: '#0C1A24',
  // Faixa mais escura (rodapé) e faixa de superfície (blog, campos do formulário).
  deep: '#081219',
  surface: '#112532',
  line: '#1E3646',
  text: '#EAF2F5',
  // Texto secundário: contraste de 6.7:1 sobre o fundo.
  muted: '#8FA3AF',
  // Nomes de projeto inativos: 3.7:1, só para texto grande.
  dim: '#5F7785',
  accent: '#42D3FF',

  // Faixa clara do Sobre: texto no tom do fundo escuro (14.9:1) e secundário com 5.6:1.
  paper: '#E4EDF1',
  paperMuted: '#46606F',
  paperLine: '#C5D3DA',

  fontDisplay:
    "'Big Shoulders Display', 'Big Shoulders Fallback', 'Big Shoulders Fallback Roboto', sans-serif",
  fontBody: "'Archivo', system-ui, sans-serif",
} as const
