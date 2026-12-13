# Rede de Inovação Aberta MG

Protótipo navegável de uma rede de empresas, instituições de pesquisa e curadores de Minas Gerais.

Abra `public/index.html` no navegador. Não há dependências de execução. Para publicar, sirva apenas o diretório `public`.

Em **Entrar**, escolha Empresa Aurora e registre um desafio. Alterne entre curadoria, empresa e parceiro para testar aprovação, sigilo, conversa técnica e resultado. O guia do protótipo permite restaurar a demonstração.

Os perfis e dados são simulados. Não use informações reais. As alterações ficam no navegador.

- **design** reúne a marca aprovada (06), variações e estudos anteriores.
- **media** contém a imagem e o vídeo de origem. A versão offline incorpora os 192 quadros.
- **tests** reúne verificações de interface e jornada.

## Versão offline e testes

Na raiz, execute `node offline.cjs` para gerar o HTML único `Rede-MG.html`. Para testar, use `npm install` e `npm test`.
