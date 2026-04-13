import { useEffect, useRef, useState } from 'react';
import { SuperDoc } from 'superdoc';
import 'superdoc/style.css';
import './App.css';

export default function App() {
  const [file, setFile] = useState<File | null>(null);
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
                alert('Templates jurídicos: Minutas, Contratos, Atas, Notificações');
                // Aqui você pode integrar com Lawvable Skills
              },
            },
            {
              type: 'button',
              name: 'aiAssist',
              tooltip: 'Assistente IA',
              icon: aiIcon,
              group: 'right',
              command: () => {
                alert('IA: Gerar documento, revisar contrato, sugerir cláusulas');
                // Integração com @superdoc-dev/ai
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

  const createNewDocument = async () => {
    // Criar documento em branco
    const response = await fetch('https://docs.superdoc.dev/sample.docx');
    const blob = await response.blob();
    const newFile = new File([blob], 'novo-documento.docx', {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    setFile(newFile);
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
        </>
      )}
    </div>
  );
}

// Ícones SVG customizados
const eraserIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.8 2.4c.8-.8 2-.8 2.8 0L21 6.8c.8.8.8 2 0 2.8L12 18"/></svg>`;

const templateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/><line x1="9" y1="11" x2="11" y2="11"/></svg>`;

const aiIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
