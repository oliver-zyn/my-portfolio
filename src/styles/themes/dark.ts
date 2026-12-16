export const darkTheme = {
  // Direção C: fundo azul-petróleo escuro, texto claro e o azul de sempre como acento.
  bg: '#0C1A24',
  surface: '#112532',
  line: '#1E3646',
  text: '#EAF2F5',
  // Texto secundário: contraste de 6.7:1 sobre o fundo.
  muted: '#8FA3AF',
  // Nomes de projeto inativos: 3.7:1, só para texto grande.
  dim: '#5F7785',
  accent: '#42D3FF',

  fontDisplay: "'Big Shoulders Display', 'Arial Narrow', sans-serif",
  fontBody: "'Archivo', system-ui, sans-serif",

  // Tokens antigos, removidos quando todos os componentes migrarem.
  'light-blue': '#42D3FF',
  'gray-100': '#CECECE',
  'gray-500': '#29292e',
  'gray-600': '#18181A',
  'gray-700': '#121214',
  'text-base': '#FAFAFA',
} as const
