# ByteLab

Site estático em HTML, CSS e JavaScript. Não precisa instalar dependências nem compilar.

## Estrutura

- `index.html`: conteúdo e seções da página;
- `style.css`: identidade visual, temas, layouts responsivos e animações, separados por blocos comentados;
- `script.js`: textos em português, inglês e espanhol, preferências, escolha de layout, contato e interações;
- `intro.css` e `intro.js`: apresentação inicial, cartões conceituais e movimentos de entrada, cursor e rolagem;
- `assets/`: marca da ByteLab;
- `THIRD_PARTY_NOTICES.md`: créditos e licenças dos efeitos adaptados.

O cabeçalho se esconde ao rolar para baixo e reaparece ao subir. Ele permanece visível no topo, durante o uso do menu de idiomas e na navegação por teclado; a transição respeita a preferência por movimento reduzido.

A abertura usa a composição da referência de Deckard: tipografia grande e cartões sobrepostos que entram em sequência, flutuam e se espalham ao rolar para baixo, retornando ao subir. As miniaturas foram desenhadas em HTML/CSS nas cores da ByteLab e levam às seções correspondentes por clique, toque ou teclado. No celular a composição é mais compacta. Os movimentos pausam fora da tela, respeitam a preferência por movimento reduzido e não dependem de GSAP ou imagens externas. Os textos da abertura também ficam em `translations`.

Os tempos e as curvas da abertura seguem a referência: queda de 800 px com rebote (440 px em telas menores), entrada dos cartões do centro para as pontas, flutuação entre 8 e 18 px e retorno elástico ao retirar o cursor. O título entra por palavras e letras, cresce ao rolar e reage ao cursor. O cartão central mostra o conceito Nexo com telas em camadas e leva a Explore layouts. As constantes de movimento ficam no início de `intro.js`.

A frase grande entre Processo e Contato usa um gradiente que acompanha a rolagem para baixo e para cima. A cor fica estática quando o visitante prefere movimento reduzido.

As áreas Sobre e Skills apresentam a equipe e a stack da ByteLab. Em Skills, clique ou toque em uma tecnologia para abrir sua descrição; também funciona com Tab e Enter. As barras são um recurso visual de apresentação, sem porcentagens de proficiência. Os textos e descrições ficam no objeto `translations` de `script.js`.

Vamos criar reproduz o círculo com símbolo de código, os três cartões de tecnologias, a malha e as partículas do portfólio de referência, com as cores da ByteLab. Essas animações pausam fora da tela e ficam estáticas com movimento reduzido. O formulário permite escolher o tipo de projeto, o layout e uma ideia de até 1.200 caracteres; o serviço e o layout escolhidos acompanham a mensagem para contato.

## Ver localmente

Abra `index.html` em um navegador. Para conferir a responsividade, use as ferramentas de desenvolvedor nas larguras de 320, 390, 768 e 1440 pixels.

## Configurar antes de publicar

Edite o objeto `CONTATO` no início de `script.js`:

- `whatsappNumero`: DDI + DDD + número, apenas dígitos;
- `workana`: URL completa do perfil real;
- `instagram`: nome de usuário, sem `@`;
- `email`: endereço de e-mail real.

Campos vazios não aparecem no site. O formulário inclui o layout escolhido na mensagem. Quando houver WhatsApp ou e-mail configurado, o botão principal abre esse canal com a mensagem preparada. Se esses canais ainda estiverem vazios, o botão copia o resumo para a área de transferência.

Os quatro layouts são conceitos ilustrativos, não projetos publicados. Os textos da interface estão em português, inglês e espanhol no objeto `translations` de `script.js`.
