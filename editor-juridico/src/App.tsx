import { useEffect, useRef, useState } from 'react';
import { SuperDoc } from 'superdoc';
import 'superdoc/style.css';
import './App.css';

// Importar templates HTML
import { contratoTemplate, minutaTemplate, ataTemplate } from './templates';

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [showTemplateMenu, setShowTemplateMenu] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiDialog, setShowAiDialog] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const superdocRef = useRef<any>(null);

  useEffect(() => {
    if (!file || !containerRef.current) return;

    superdocRef.current?.destroy();
    superdocRef.current = new SuperDoc({
      selector: containerRef.current,
      document: file,
      toolbar: '#toolbar',
      modules: {
        toolbar: {
          // Toolbar completa com TODAS as funcionalidades
          groups: {
            left: ['undo', 'redo'],
            center: [
              'linkedStyles',      // Estilos
              'bold',
              'italic',
              'underline',
              'strikethrough',
              'color',
              'highlight',
              'fontFamily',
              'fontSize',
              'textAlign',
              'list',              // Listas multinível
              'numberedlist',
              'table',             // Tabelas
              'image',             // Imagens
              'link',
              'blockquote',
              'copyFormat',
            ],
            right: ['search', 'ruler', 'zoom', 'fullscreen'],
          },
          customButtons: [
            {
              type: 'button',
              name: 'clearFormat',
              tooltip: 'Limpar formatação',
              icon: eraserIcon,
              group: 'center',
              command: () => {
                superdocRef.current?.activeEditor?.commands.clearFormat();
              },
            },
            {
              type: 'button',
              name: 'insertTemplate',
              tooltip: 'Inserir template jurídico',
              icon: templateIcon,
              group: 'left',
              command: () => {
                setShowTemplateMenu(!showTemplateMenu);
              },
            },
            {
              type: 'button',
              name: 'aiAssist',
              tooltip: 'Assistente IA',
              icon: aiIcon,
              group: 'right',
              command: () => {
                setShowAiDialog(true);
              },
            },
          ],
        },
      },
    });

    return () => {
      superdocRef.current?.destroy();
      superdocRef.current = null;
    };
  }, [file]);

  // Criar documento em branco (sem link externo)
  const createNewDocument = async () => {
    // Criar DOCX vazio usando Document constructor do SuperDoc
    const docx = await import('docx');
    const doc = new docx.Document({
      sections: [{
        properties: {},
        children: [
          new docx.Paragraph({
            text: '',
          }),
        ],
      }],
    });

    const blob = await docx.Packer.toBlob(doc);
    const newFile = new File([blob], 'novo-documento.docx', {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    setFile(newFile);
  };

  // Inserir template HTML
  const insertTemplate = (templateType: string) => {
    if (!superdocRef.current?.activeEditor) return;

    const templates: Record<string, string> = {
      contrato: contratoTemplate,
      minuta: minutaTemplate,
      ata: ataTemplate,
    };

    const html = templates[templateType];
    if (html) {
      superdocRef.current.activeEditor.commands.insertContent(html, {
        contentType: 'html',
      });
    }
    setShowTemplateMenu(false);
  };

  // Assistente IA - Gerar conteúdo
  const generateWithAI = async () => {
    if (!aiPrompt.trim() || !superdocRef.current?.activeEditor) return;

    try {
      // Usar IA local ou API
      const content = await callAI(aiPrompt);

      superdocRef.current.activeEditor.commands.insertContent(content, {
        contentType: 'html',
      });

      setShowAiDialog(false);
      setAiPrompt('');
    } catch (error) {
      alert('Erro ao gerar conteúdo com IA: ' + error);
    }
  };

  // Função para chamar IA (pode ser Claude, OpenAI, etc)
  const callAI = async (prompt: string): Promise<string> => {
    // OPÇÃO 1: Usar API local/mock (para teste)
    return generateMockContent(prompt);

    // OPÇÃO 2: Usar Anthropic Claude (descomente e configure)
    /*
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 4096,
        messages: [{
          role: 'user',
          content: `Gere um documento jurídico profissional em HTML para: ${prompt}.
          Use tags HTML adequadas: <h1>, <h2>, <p>, <ul>, <ol>, <strong>.
          Mantenha formatação profissional e formal.`,
        }],
      }),
    });

    const data = await response.json();
    return data.content[0].text;
    */
  };

  // Mock de conteúdo gerado (para testes sem API)
  const generateMockContent = (prompt: string): string => {
    const promptLower = prompt.toLowerCase();

    if (promptLower.includes('contrato')) {
      return contratoTemplate;
    } else if (promptLower.includes('ata')) {
      return ataTemplate;
    } else if (promptLower.includes('cláusula') || promptLower.includes('clausula')) {
      return `<h2>CLÁUSULA GERADA</h2>
<p style="text-align: justify; line-height: 1.5;">
<strong>Cláusula X - ${prompt}</strong>: As partes acordam que os termos desta cláusula
serão aplicados conforme descrito neste instrumento, observando-se as disposições legais
vigentes e os princípios da boa-fé contratual.
</p>`;
    }

    return `<h2>CONTEÚDO GERADO</h2>
<p style="text-align: justify; line-height: 1.5;">
${prompt}
</p>
<p style="text-align: justify; line-height: 1.5;">
Este conteúdo foi gerado automaticamente com base na solicitação fornecida.
Revise e ajuste conforme necessário para atender aos requisitos específicos do documento.
</p>`;
  };

  const saveDocument = () => {
    if (superdocRef.current) {
      superdocRef.current.activeEditor?.commands.save({
        onSuccess: (blob: Blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = file?.name || 'documento.docx';
          a.click();
          URL.revokeObjectURL(url);
        },
      });
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">📄 Editor Jurídico SuperDoc</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={createNewDocument}>
            ➕ Novo
          </button>
          <label className="btn btn-secondary">
            📂 Abrir
            <input
              type="file"
              accept=".docx"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              style={{ display: 'none' }}
            />
          </label>
          {file && (
            <button className="btn btn-success" onClick={saveDocument}>
              💾 Salvar
            </button>
          )}
        </div>
      </header>

      {!file ? (
        <div className="welcome-screen">
          <div className="welcome-content">
            <h2>Bem-vindo ao Editor Jurídico SuperDoc</h2>
            <p>Editor completo de documentos Word com IA integrada</p>
            <div className="features">
              <div className="feature">
                <span className="icon">✨</span>
                <h3>Estilos Profissionais</h3>
                <p>Formatação completa com estilos pré-definidos</p>
              </div>
              <div className="feature">
                <span className="icon">📝</span>
                <h3>Templates Jurídicos</h3>
                <p>Minutas, contratos, atas e notificações</p>
              </div>
              <div className="feature">
                <span className="icon">🤖</span>
                <h3>IA Integrada</h3>
                <p>Geração automática e revisão de documentos</p>
              </div>
              <div className="feature">
                <span className="icon">🔗</span>
                <h3>Listas Multinível</h3>
                <p>Organização hierárquica de conteúdo</p>
              </div>
              <div className="feature">
                <span className="icon">🖼️</span>
                <h3>Imagens e Tabelas</h3>
                <p>Insira elementos visuais facilmente</p>
              </div>
              <div className="feature">
                <span className="icon">✅</span>
                <h3>Track Changes</h3>
                <p>Controle de alterações profissional</p>
              </div>
            </div>
            <div className="action-buttons">
              <button className="btn btn-primary btn-lg" onClick={createNewDocument}>
                ➕ Criar Novo Documento
              </button>
              <label className="btn btn-secondary btn-lg">
                📂 Abrir Documento Existente
                <input
                  type="file"
                  accept=".docx"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div id="toolbar" className="custom-toolbar" />
          <div ref={containerRef} className="editor-container" />

          {/* Menu de Templates */}
          {showTemplateMenu && (
            <div className="template-menu">
              <div className="menu-content">
                <h3>📝 Selecione um Template</h3>
                <button onClick={() => insertTemplate('contrato')}>
                  Contrato de Prestação de Serviços
                </button>
                <button onClick={() => insertTemplate('minuta')}>
                  Minuta Jurídica
                </button>
                <button onClick={() => insertTemplate('ata')}>
                  Ata de Assembleia
                </button>
                <button onClick={() => setShowTemplateMenu(false)} className="btn-cancel">
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {/* Dialog de IA */}
          {showAiDialog && (
            <div className="ai-dialog">
              <div className="dialog-content">
                <h3>🤖 Assistente IA</h3>
                <p>O que você deseja gerar?</p>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Ex: Gerar cláusula de confidencialidade para contrato de trabalho"
                  rows={4}
                />
                <div className="dialog-actions">
                  <button onClick={generateWithAI} className="btn btn-primary">
                    ✨ Gerar com IA
                  </button>
                  <button onClick={() => setShowAiDialog(false)} className="btn btn-secondary">
                    Cancelar
                  </button>
                </div>
                <small>💡 Dica: Seja específico para melhores resultados</small>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Ícones SVG customizados
const eraserIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.8 2.4c.8-.8 2-.8 2.8 0L21 6.8c.8.8.8 2 0 2.8L12 18"/></svg>`;

const templateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="11" x2="11" y2="11"/></svg>`;

const aiIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
