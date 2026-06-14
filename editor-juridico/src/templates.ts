// Templates HTML para documentos jurídicos
// Use estes templates como base e customize conforme necessário

export const contratoTemplate = `
<h1 style="font-family: Arial; font-size: 16pt; text-align: center; font-weight: bold; margin-bottom: 24pt;">
CONTRATO DE PRESTAÇÃO DE SERVIÇOS
</h1>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
Pelo presente instrumento particular, de um lado <strong>[NOME DO CONTRATANTE]</strong>,
inscrito no CPF/CNPJ sob o nº <strong>[NÚMERO]</strong>, com endereço na <strong>[ENDEREÇO]</strong>,
doravante denominado <strong>CONTRATANTE</strong>, e de outro lado <strong>[NOME DO CONTRATADO]</strong>,
inscrito no CPF/CNPJ sob o nº <strong>[NÚMERO]</strong>, com endereço na <strong>[ENDEREÇO]</strong>,
doravante denominado <strong>CONTRATADO</strong>, têm entre si justo e acertado o presente
Contrato de Prestação de Serviços, que se regerá pelas cláusulas seguintes:
</p>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
1. DO OBJETO
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
O presente contrato tem por objeto a prestação de serviços de <strong>[DESCRIÇÃO DOS SERVIÇOS]</strong>,
conforme especificações detalhadas no Anexo I, que integra este instrumento para todos os fins de direito.
</p>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
2. DO PRAZO
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
O prazo de vigência do presente contrato será de <strong>[PRAZO]</strong>, com início em
<strong>[DATA DE INÍCIO]</strong> e término em <strong>[DATA DE TÉRMINO]</strong>,
podendo ser prorrogado mediante acordo entre as partes, formalizado por escrito.
</p>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
3. DO VALOR E FORMA DE PAGAMENTO
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
Pelos serviços objeto deste contrato, o CONTRATANTE pagará ao CONTRATADO o valor total de
<strong>R$ [VALOR] ([VALOR POR EXTENSO])</strong>, da seguinte forma:
</p>

<ul style="font-family: Times New Roman; font-size: 12pt; margin-left: 36pt; line-height: 1.5;">
<li>[Parcela 1]</li>
<li>[Parcela 2]</li>
<li>[Parcela 3]</li>
</ul>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
4. DAS OBRIGAÇÕES DO CONTRATANTE
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 6pt;">
São obrigações do CONTRATANTE:
</p>

<ol style="font-family: Times New Roman; font-size: 12pt; margin-left: 36pt; line-height: 1.5;">
<li>Efetuar os pagamentos nas datas acordadas;</li>
<li>Fornecer todas as informações necessárias para a execução dos serviços;</li>
<li>Designar representante para acompanhamento dos serviços.</li>
</ol>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
5. DAS OBRIGAÇÕES DO CONTRATADO
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 6pt;">
São obrigações do CONTRATADO:
</p>

<ol style="font-family: Times New Roman; font-size: 12pt; margin-left: 36pt; line-height: 1.5;">
<li>Executar os serviços com zelo e qualidade;</li>
<li>Manter sigilo sobre informações confidenciais;</li>
<li>Cumprir os prazos estabelecidos.</li>
</ol>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
6. DA RESCISÃO
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
O presente contrato poderá ser rescindido por qualquer das partes, mediante notificação prévia
de <strong>[PRAZO]</strong> dias, sem prejuízo das obrigações já assumidas até a data da rescisão.
</p>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
7. DO FORO
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
Fica eleito o foro da Comarca de <strong>[CIDADE]</strong> para dirimir quaisquer questões
oriundas do presente contrato, renunciando as partes a qualquer outro, por mais privilegiado que seja.
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-top: 24pt; margin-bottom: 12pt;">
E, por estarem assim justos e contratados, firmam o presente instrumento em 2 (duas) vias
de igual teor e forma, na presença das testemunhas abaixo.
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: center; margin-top: 48pt;">
<strong>[CIDADE]</strong>, <strong>[DATA]</strong>
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: center; margin-top: 48pt; border-top: 1px solid #000; display: inline-block; padding-top: 6pt; min-width: 300px;">
CONTRATANTE
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: center; margin-top: 48pt; border-top: 1px solid #000; display: inline-block; padding-top: 6pt; min-width: 300px;">
CONTRATADO
</p>
`;

export const minutaTemplate = `
<h1 style="font-family: Arial; font-size: 16pt; text-align: center; font-weight: bold; margin-bottom: 24pt;">
MINUTA
</h1>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: right; margin-bottom: 24pt;">
<strong>[CIDADE]</strong>, <strong>[DATA]</strong>
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
<strong>REF.:</strong> [ASSUNTO]
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
Prezado(a) Senhor(a),
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt; text-indent: 36pt;">
[CONTEÚDO DA MINUTA]
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-top: 48pt;">
Atenciosamente,
</p>

<p style="font-family: Times New Roman; font-size: 12pt; margin-top: 48pt;">
___________________________________<br>
<strong>[NOME]</strong><br>
[CARGO]
</p>
`;

export const ataTemplate = `
<h1 style="font-family: Arial; font-size: 16pt; text-align: center; font-weight: bold; margin-bottom: 24pt;">
ATA DE ASSEMBLEIA
</h1>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
Aos <strong>[DIA]</strong> dias do mês de <strong>[MÊS]</strong> de <strong>[ANO]</strong>,
às <strong>[HORA]</strong> horas, reuniram-se em <strong>[LOCAL]</strong>, os membros
de <strong>[ORGANIZAÇÃO]</strong>, conforme lista de presença anexa, para deliberar
sobre a seguinte ordem do dia:
</p>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
ORDEM DO DIA:
</h2>

<ol style="font-family: Times New Roman; font-size: 12pt; margin-left: 36pt; line-height: 1.5;">
<li>[ITEM 1]</li>
<li>[ITEM 2]</li>
<li>[ITEM 3]</li>
</ol>

<h2 style="font-family: Arial; font-size: 14pt; font-weight: bold; margin-top: 18pt; margin-bottom: 6pt;">
DELIBERAÇÕES:
</h2>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
<strong>1.</strong> [DELIBERAÇÃO 1]
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-bottom: 12pt;">
<strong>2.</strong> [DELIBERAÇÃO 2]
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: justify; line-height: 1.5; margin-top: 24pt; margin-bottom: 12pt;">
Nada mais havendo a tratar, foi encerrada a reunião, da qual se lavrou a presente ata,
que vai assinada por todos os presentes.
</p>

<p style="font-family: Times New Roman; font-size: 12pt; text-align: center; margin-top: 48pt;">
<strong>[CIDADE]</strong>, <strong>[DATA]</strong>
</p>

<p style="font-family: Times New Roman; font-size: 12pt; margin-top: 48pt;">
___________________________________<br>
<strong>PRESIDENTE</strong>
</p>

<p style="font-family: Times New Roman; font-size: 12pt; margin-top: 24pt;">
___________________________________<br>
<strong>SECRETÁRIO</strong>
</p>
`;
