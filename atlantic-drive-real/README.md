# Figueira — Atlantic Drive 3.0

Edição independente, baseada no motor do Figueira Open World do próprio repositório, com autorização do utilizador. O jogo original e os menus da Central 30 não são alterados.

## Jogar

Servir o repositório através de um servidor HTTP estático (por exemplo GitHub Pages) e abrir /atlantic-drive-real/. Os dados geográficos e CSS são reutilizados de ../figueira-mundo/, portanto não basta descarregar apenas este diretório.

## Alterações

- Cinco perfis gráficos, incluindo Mínimo; maior alcance, água mais subdividida e densidade de trânsito/peões nos perfis Alto e Ultra.
- Resolução dinâmica ligada por defeito, exposição e bloom reajustados.
- Joystick com zona morta reduzida de 18% para 12%, resposta progressiva, limpeza de input no pagehide.
- Comando standard: analógico esquerdo, direito, A, X, Y, LB, RB, RT/LT, View e Menu.
- Armazenamento isolado em memória, sem escrever no armazenamento permanente; sair para o menu reinicia o jogo.
- Dados originais preservados: Overture Maps / OpenStreetMap ODbL, relevo SRTM/Terrarium; consultar os créditos dentro do jogo. Three.js e shader Sky MIT. Alturas dos edifícios estimadas, interiores fictícios.

## Validação

Compilação sintática JavaScript e 11 testes isolados da classe de input: teclado, toque, eixos de comando, gatilhos analógicos, interação sem repetição e desconexão. Não foi realizado teste completo de WebGL2, teste físico em iPad, nem benchmark comparativo de FPS. Não está comprovado que esta edição seja visualmente superior em todos os dispositivos.