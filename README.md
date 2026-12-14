# Vini dos Santos · Portfólio profissional

Portfólio em português brasileiro com experiência profissional, estudos de caso de engenharia, formação em Inteligência Artificial e canais de contato.

## Desenvolvimento

- Angular 22 e Angular CLI, TypeScript 6 em modo estrito, SCSS, Signals e Vitest.
- Node.js 24.15+ na linha 24 e npm. A [tabela oficial do Angular](https://angular.dev/reference/versions) lista as demais linhas compatíveis.
- Three.js com carregamento sob demanda para o Hero. Os demais elementos geométricos usam CSS e SVG.

```bash
npm ci
npm start
npm test -- --watch=false
npm run build
```

O servidor de desenvolvimento abre em `http://localhost:4200`.

## Build estático e publicação

O Angular pré-renderiza a rota `/` durante `npm run build`. O HTML inicial contém o conteúdo do portfólio e os links de currículo. No navegador, o Angular hidrata esse HTML com as interações e a reprodução de eventos padrão.

Publique somente o conteúdo de `dist/vspportfolio3/browser/`. Configure o host para servir `index.html` em `/` e os demais arquivos nos seus respectivos caminhos. A hospedagem precisa apenas servir arquivos estáticos. Para publicar em um subdiretório, gere o build com `npm run build -- --base-href /subdiretorio/`.

Para testar o artefato localmente com Python 3, execute `python -m http.server 8080 --directory dist/vspportfolio3/browser` e abra `http://localhost:8080`.

## Estrutura e atualizações

- `src/app/portfolio/portfolio.data.ts` contém o perfil, contatos, experiências, projetos, competências, formação, certificações e voluntariado. As métricas ficam nos registros de origem, com a descrição do que foi medido.
- `src/app/portfolio/portfolio.*` reúne o layout, a navegação e o progresso de leitura. `hero.*`, `project-case.*`, `hero-scene.ts` e `orbital-renderer.ts` concentram a apresentação do Hero, os estudos de caso e a cena WebGL.
- `src/styles.scss` concentra a paleta, fontes locais, estilos responsivos e movimento. `src/index.html` contém os metadados da página.
- **Retrato.** A foto servida no Hero é `public/images/profile.webp`, derivada do original `profile.png`. Para atualizá-la, substitua a versão WebP ou aponte `assets.portrait.src` para outro arquivo. Ajuste `--portrait-position` em `.portrait` para configurar o recorte. Em caso de falha de carregamento, o Hero exibe um monograma em texto.
- **Currículo.** Substitua `public/documents/curriculo-vini-santos.pdf` pelo PDF original atualizado. O caminho e o nome do download ficam em `assets.resume`. Gere um novo build após atualizar o arquivo. Se precisar remover o currículo, deixe `assets.resume.path` vazio para ocultar os links.
- **Projetos.** Acrescente uma entrada a `projects`. Os campos `image` (caminho em `public/`, dimensões e texto alternativo), `repository` e `demo` são opcionais. Os grafismos atuais representam conceitos de engenharia.
- **Certificações.** Edite `certifications`. Adicione `asset` e `verification` quando houver arquivo ou URL oficial.

## Acessibilidade e desempenho

O indicador de abertura está no HTML inicial e reaparece sempre que a página é carregada ou recarregada. O indicador fica visível por pelo menos 1 segundo e sai quando o retrato e, em dispositivos compatíveis, o primeiro quadro WebGL estiverem prontos. O limite de segurança é de 3 segundos, definido em `--intro-duration` em `src/index.html`. A saída leva 300 ms e é imediata no modo de movimento reduzido. O conteúdo está disponível no HTML pré-renderizado, e o carregamento do Angular, da foto e do WebGL acontece em paralelo. Os estudos de caso hidratam ao entrar na área visível.

A navegação usa âncoras e links nativos, indicadores visíveis de foco, menu móvel com Escape, detalhes expansíveis por teclado e retorno acessível ao copiar o e-mail. A área de transferência depende de HTTPS ou localhost. Os canais externos seguem as configurações do navegador e do dispositivo.

O controle de movimento pausa as animações, e o site respeita `prefers-reduced-motion`. Para desativar WebGL em todas as telas, ajuste `assets.enableThree` para `false`. A cena é carregada em telas de pelo menos 900 px quando visível e compatível, evita dispositivos com até quatro núcleos lógicos e respeita o modo de economia de dados quando disponível. A animação WebGL é pausada fora da tela e quando a aba está oculta. A composição estática permanece disponível em qualquer dispositivo.
