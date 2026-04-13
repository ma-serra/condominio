# 📄 Editor Jurídico SuperDoc

Editor completo de documentos Word (.docx) com IA integrada, desenvolvido com SuperDoc + React + TypeScript.

## ✨ Funcionalidades

### Editor Completo
- ✅ **Estilos profissionais** - Formatação rica com estilos pré-definidos
- ✅ **Listas multinível** - Organização hierárquica com bullets e numeração
- ✅ **Tabelas** - Criação e edição de tabelas complexas
- ✅ **Imagens** - Inserção e manipulação de imagens
- ✅ **Links** - Hyperlinks e referências
- ✅ **Track Changes** - Controle de alterações profissional
- ✅ **Comentários** - Sistema de revisão com comentários
- ✅ **Zoom e Ruler** - Visualização profissional
- ✅ **Busca e substituição** - Localizar e substituir texto

### Funcionalidades Jurídicas
- 📝 **Templates jurídicos** - Minutas, contratos, atas, notificações
- 🤖 **IA integrada** - Geração automática e revisão de documentos
- ✅ **Assinatura eletrônica** - Fluxo completo de e-sign (em desenvolvimento)
- 🔗 **Skills Lawvable** - 70+ skills jurídicas prontas para uso

### Tecnologias
- **SuperDoc** - Motor DOCX nativo (OOXML real)
- **React 19** - Interface moderna e responsiva
- **TypeScript** - Type-safe development
- **Vite** - Build tool ultrarrápido
- **Lawvable Skills** - Agent skills para trabalho jurídico

## 🚀 Instalação e Uso

### Requisitos
- Node.js 18+ 
- npm ou pnpm

### Instalar dependências
```bash
npm install --legacy-peer-deps
```

### Rodar em modo desenvolvimento
```bash
npm run dev
```

Acesse: http://localhost:5173

### Build para produção
```bash
npm run build
```

Os arquivos compilados estarão em `dist/`

## 📋 Como Usar

1. **Criar novo documento**
   - Clique em "➕ Criar Novo Documento"
   - Um documento em branco será carregado

2. **Abrir documento existente**
   - Clique em "📂 Abrir"
   - Selecione um arquivo `.docx`

3. **Editar documento**
   - Use a toolbar completa com todos os recursos
   - Formatação, listas, tabelas, imagens, etc.

4. **Salvar documento**
   - Clique em "💾 Salvar"
   - O arquivo será baixado automaticamente

## 🧩 Skills Lawvable Integradas

### Microsoft Office Skills (9 skills)

#### Word (4 skills)
1. **docx-processing-lawvable** - Edição com preview ao vivo + tracked changes
2. **docx-processing-superdoc** - Busca, substitui, lê texto via CLI
3. **docx-processing-anthropic** - Criação completa com IA
4. **docx-processing-openai** - Leitura e criação com controle visual

#### Excel (3 skills)
1. **xlsx-processing-anthropic** - Criação, edição, análise com fórmulas
2. **xlsx-processing-openai** - Leitura, criação com QA visual
3. **xlsx-processing-manus** - Foco em estética e análise

#### PowerPoint (1 skill)
1. **pptx-processing-anthropic** - Criação, edição, layouts

#### Outlook (1 skill)
1. **outlook-emails-lawvable** - Ler, buscar, baixar emails via OAuth2

### Instalar Skills
```bash
# Copiar skills para .agents/skills/
mkdir -p ~/.agents/skills
cp -r ../awesome-legal-skills/skills/docx-* ~/.agents/skills/
cp -r ../awesome-legal-skills/skills/xlsx-* ~/.agents/skills/
cp -r ../awesome-legal-skills/skills/pptx-* ~/.agents/skills/
cp -r ../awesome-legal-skills/skills/outlook-* ~/.agents/skills/
```

## 🎨 Customização

### Adicionar Templates Jurídicos

Edite `src/App.tsx` e adicione seus templates:

```typescript
{
  type: 'button',
  name: 'insertTemplate',
  command: () => {
    const templates = {
      'minuta': '/templates/minuta.docx',
      'contrato': '/templates/contrato.docx',
      'ata': '/templates/ata.docx',
    };
  },
}
```

### Integrar IA (Claude, OpenAI)

Use o pacote `@superdoc-dev/ai`:

```typescript
import { AIActions } from '@superdoc-dev/ai';

const aiActions = new AIActions(editor);
await aiActions.insertContent({
  prompt: 'Gerar cláusula de confidencialidade',
  provider: 'anthropic',
  apiKey: 'sua-api-key',
});
```

## 📚 Recursos

- [SuperDoc Docs](https://docs.superdoc.dev)
- [Lawvable Skills](https://github.com/lawvable/awesome-legal-skills)
- [SuperDoc GitHub](https://github.com/superdoc-dev/superdoc)

## 🐛 Troubleshooting

### Erro de dependências
```bash
npm install --legacy-peer-deps
```

### Porta em uso
Edite `vite.config.ts`:
```typescript
export default defineConfig({
  server: { port: 3000 }
})
```

---

Desenvolvido com ❤️ usando SuperDoc + Lawvable Skills
