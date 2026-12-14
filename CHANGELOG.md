# CHANGELOG

## v0.8.0

Para o beta 1.12 do sistema WTF (v1.11.90-beta).

### Novidades

- Compêndio: pasta UVG com as criaturas, equipamentos, traços e efeitos traduzidos
- Arma e Portador: a ficha da arma instrui a soltar o portador nela para formar o vínculo
- Tabela de Carousing traduzida
- Traços e enxertos de braços, mãos, visão, defesa e regeneração (pastas **Extras**) e seus efeitos: Braço Extra, Segundo Par de Braços, Cauda Preênsil, Pés Preensores, Massa de Tentáculos, Sem Mãos, Pernas Extras, Asas, Olhos Noturnos, Sentido de Tremores, Ver o Invisível, Visão ao Redor, Pele Resistente, Placas Ósseas, Ignífugo, Imune a Veneno, Regeneração e Veneno Persistente; enxertos de Braço Extra, Segundo Par de Braços, Cauda Enxertada, Arnês de Tentáculos, Braço Servo, Asas Enxertadas e Pernas Andarilhas
- **Base de Dose** (Dose Base) traduzida
- **Ecolocalização**, **Visão Termal** e as assinaturas térmicas (*Termal: Fervendo*, *Morno*, *Frio*, *Gélido* e *Sem calor*); o Pós-Mortal a Diesel ferve na visão termal e a Arma não tem calor
- As novas senses no equipamento, no poder dos olhos e nas criaturas (Óculos de Visão no Escuro, Olhos de Akaula…)
- **Percepção às Cegas**, **Sentir Sangue** (*Sangue: Fresco*, *Seco*, *Alheio* e *Ausente*) e **Visão Eletromagnética** (*EM: Ativo*, *Tênue* e *Ausente*) nas pastas **Extras**, com os Óculos de Scanner EM
- Descrições de 140 efeitos traduzidas: perfis de monstro, bônus, penalidades, combate, ambiente, NPC, equipamento, auras, viagem e cenas
- Contêineres: preço por slot extra em curva crescente (Ba de Caravana $460, Bolsa de Corrente $25, Cesto de Vime $60, Kit do Fazendeiro Aventureiro $110, Mochila de Carga $255)
- Equipamento para Carregador: *Suporte para mais uma saca* (capacidade +1 saca, para PdM)

### Correções

- Zonas: distâncias e destaque de tokens maiores que 1×1 medidos entre os espaços ocupados (borda a borda), com o anel de perto em volta do espaço todo (cantos incluídos com diagonais 5–10–5) e o tamanho real de cada retângulo
- Damage Upgrade é Melhoria de Dano, separado de Damage Boost
- Descrições corrigidas nos efeitos (Abençoado); fora as entradas Rajada e Discreto, que não existem mais no sistema, e incluídos Vedação Ambiental e Compacto
- Compêndio: o efeito Corroído sem a nota interna (quem o recebe a lê)
- Dispositivos: fora as entradas órfãs das bolsas antigas (Cartucheira, Bolsa de Cinto e Saco de Tela)
- Vinho de Vampiro agora **Vinho Vampiresco**

## v0.7.0

Para o beta 1.12 do sistema WTF (v1.11.90-beta). No sistema v1.11.0 os itens novos são ignorados, mas alguns textos já descrevem a automação do 1.12 (Luva de Campo, Sangrocha, Tático).

### Novidades

- Defesa de Aliado do Soldado descrita como aura; tradução dos efeitos Ossos Radiantes (despido) e Irresistível
- Tradução dos novos reabastecedores Microbateria, Nanomunição, Omnibateria e Cubo de Energia
- Tradução dos efeitos de visão Visão no Escuro (Óculos de Visão no Escuro), Visão em Pouca Luz (Óculos do Crepúsculo, Alterar o Eu) e Espectro Ampliado (Óleo Octarino)
- Tradução do efeito Regenera (Regenera, extras de PdM)
- Tradução dos novos poderes do Propósito Eterno da Arma (Vastlands Guidebook, pasta Traço Arma) a partir do texto do livro: Sentir Lealdade, Sol Viridiano, Purificação Cáustica, Fios Vivos, Cortar o Céu e Curto-Circuito Ha-Ka-Ba
- Poderes do Vastlands Guidebook com o texto do livro: linhas de Perigoso em Nihil Est! e na Cristalização de Stoyevod (com sua história), Maldição dos Dois Pés Esquerdos, esfera de 10m da Bola de Fogo, alvo de Nihil Est! e pequenos ajustes de texto
- Textos dos novos gatilhos (Sobrecarregador Sensorial, Varinha-Arma Zunkwaffel, Imolibizar Pessoa, Tático, Resistomorfo, Estilhaçar, Cadáver-relógio, Mordemorte, Mártir, Revenante em Espera, Fome da Morte, Eu Sou Legião, Metabolismo Vampírico), efeito Aura Ardente; Luva de Campo, Sangrocha e Tático sem o aviso de ligar o efeito à mão; abates contados sozinhos
- Tradução dos novos PdMs Pós-Mortal, seus 10 subtipos (tabela Subtipos de Pós-Mortal), Casca Quebrada e Morto Erguido, com os itens de cada um (novo conversor `itemCollection` para itens dentro de atores)
- Tradução dos novos extras de PdM Imorredouro, Ergue-se de Novo, Coração a Diesel, Elo de Colmeia, Mordida Infecciosa, Toque Fumegante e Inerguível
- Gatilhos de Animar Cadáver, Ressuscitar Morto e Imbuir Lâmina (com o efeito Fio Imbuído); Incapacitante: o segundo golpe agora é automático (textos dos gatilhos, conversor `triggerTexts` nos efeitos) — Animar Cadáver: o cadáver vira um zumbi pós-mortal; sobrecarregado, pergunta entre nível maior e especializado
- Nomes dos efeitos de resistência novos: Protegido da radiação (Loção UV) e Pele emborrachada (Elixir de Berinjela)
- Extras de PdM com resistência a dano: Come-Fogo (metade fogo), Sangue-Frio (dobro frio) e Gelatinoso (metade contundente); Toque Fumegante com dobro de fogo; e o mod (3) - Resistente agora escolhe o tipo nas Resistências do efeito, não mais na aba de mudanças
- Radiação é dano **radiante** (os textos continuam dizendo radiação): a aura do Fantasma de Radiação (1 por rodada), o Chifre Radiotérmico e o Blue God Blaster usam radiant; Loção UV e Endurecido dão metade e o Vedado é imune. Novos tipos no sistema: **Veneno**, **Sônico** e **Forçafixa** (stuckforce); tipos lidos do texto (pistola EM, lanças de feixe, emissor antimecânico: elétrico; Wandgun Âmbar: fogo; Canhão de Vidro: veneno; Bastão de Cerco Cristalino: necrótico; Cut the Sky, escudo e tarja de luz sólida, atuador de portão: forçafixa; granadas de fragmentação e arpão: perfurante); consumíveis têm **Tipo** ao lado de Dano (Glassbite e Sump Adder Venom: veneno); Esqueleto Brilhante ganhou +3 por grau (3 × rank) nas rolagens de corrupção
- Tradução dos traços de espécie do Bestiário, na pasta **Extras**: Autofac, Lorde Felino, Fetiche, Grande Povo, Povo-Marmota, Príncipe de Porcelana, Fantasma de Radiação, Quartoling, Espectro Sátrapa, Neonmade das Estepes, Ultra, Vech, Mevo (o *Vome* do original), Pós-Mortal e o Sintético (o golem do Bestiário), com os traços de PC numerados (telepatia felina, afinidade com ossos, corpos de cristal, tomador de corpos, energia do sol, sistema especialista…) e os efeitos de tamanho e de capacidade; a meio-linga pesa metade de um humano (5 mochilas) e o quartoling um quarto (2,5)
- Picareta de Plantação: o ×4 contra mevos agora é automático (dano contra a etiqueta *vome*), sem o efeito para ligar à mão
- **Pingulingos** (traços, pasta **Extras**): a origem, *Fofura Insuportável*, *Campo de Decência* e *Véu do Decoro Cósmico*
- **Queima de Carne** tem um Uso: o efeito *Rápido por um dia* traduzido
- Revisão do compêndio: Pipa de Pulso com uma carga, Manto do Vigia −1 de defesa, Óleo de Túmulo com dano dobrado contra mortos-vivos, Sangue de Ferrugem tira armadura, Esporos de Pulmão-Ferrugem também envenenam (1d4), Relicário sem o 1d6 solto, Monóculo da Morte, Ídolo Tagarela e Pipa Sombria com o texto do que fazem
- Fantasma de Radiação, Vech e Sintético dizem que são recomendados para NPCs (jogadores só com a aprovação do Mediador)
- Textos dos gatilhos novos: Sede de Sangue (recupera 1d6 ao matar), Toque Fumegante (incendeia, salvaguarda) e Mordida Narcótica (faz dormir, salvaguarda)
- Descrições dos efeitos do Óleo de Túmulo e do Manto do Vigia, que estavam em inglês
- **rodada** em vez de *round* em todo o compêndio, e **quadrado** (casa do grid) em vez de *quadra*
- Inquisition Squirtgun sem o espaço duplo no nome (a chave da tradução acompanha o sistema)
- **A arma e seu portador**: tradução do *0. Portador* (efeito *Mente da arma*) e da linha nova da *0. Arma* (efeito *Corpo de arma*: 1 mochila, sem atributos físicos nem itens, mais um espaço de companheiro)
- **Após a morte** (pasta **Morte**): os remanescentes *0. Ba-Zumbi* e *0. Eco* (efeito *Eco (sem corpo)*), a tabela *O Retornado Está Mudado* e o fardo *Marcado pelo Deus Podre*, com as sete marcas e o contador *Marcas* (fardos agora traduzem contadores)
- **Lema de Habilidade** (item do Golem) traduzido
- Tabela **Portador** (d20: força/resistência/rapidez, nível e vida; 20+ para o portador substituto, que rola d20 + o carisma da arma)
- Textos da automação dos traços de Arma e Portador: Purificador, Demolidor e Livro do Pensamento Verdadeiro (texto do Uso, novo mapeamento `useText`), Arauto da Perdição, efeitos *Fiado* de Fios Vivos e os gatilhos de Fios Vivos, Curto-Circuito Ha-Ka-Ba, Suspenso na Luz (e O Anel Duro) e Sentir Lealdade
- Efeito *Carne morta* do 0. Ba-Zumbi (o descanso não devolve vida)
- Macro *Limpar regiões*

## v0.6.0

Para o sistema WTF v1.11.0.

### Novidades

- Sentido Estranho e Olhos de Akaula: tradução do efeito e do gatilho Vê o invisível
- Voa: tradução do novo efeito Voando
- Piscador: tradução dos dois novos gatilhos (cega e deixa nauseado no acerto). Removidas as traduções dos efeitos de condição das armas naturais dos extras de PdM e da Lança Arzax, Varinha-Bastão de Atordoamento e Espinho do Prazer (o gatilho agora coloca a condição sem efeito no item)
- Tradução das notas de reforço de dano (`boostNote`: Martelo-estaca contra vampiros, Arma de Nave contra alvos sem armadura, Machado-Martelo do Ghoul de Fios contra armaduras pesadas, Revestimento do Flagelo) e dos gatilhos dos traços (conversor `triggerTexts` em traços: Afortunado)
- Engradado Felix Whizz: removida a instrução do efeito ativo (agora é um consumível com vida temporária)
- Traduzidos os rótulos dos contadores (Abates, Ferimentos, Crânios) e os textos dos gatilhos de rolagem das armas e do Broquel de Luz Sólida (novos conversores `counterLabels` e `triggerTexts`)
- Tradução dos novos consumíveis de recuperação: Unguento Curativo, Tônico Restaurador, Kit Médico e Tratamento de Cura Total
- Tradução dos contadores de uso dos traços com usos limitados (uma vez por turno, rodada, cena, dia ou sessão)
- Tradução do gatilho de Ur-Arma e dos efeitos de Lança Arzax, Bastão de Urânio de Quarenta Libras e Espinho do Prazer
- Meus Ossos Gravados avisa que a perda de resistência não é automatizada

## v0.5.0

Compatível com o sistema WTF v1.9.1.

### Novidades

- Tradução do novo compêndio "Montarias e Veículos"
- Traduzidos os nomes e descrições das tabelas de rolagem que estavam em inglês (caminhos, itens por categoria, poderes, Títulos do Mediador e Sacerdote Prismático)
- Traduzidas as tabelas de traços Todos os Caminhos, Outros Caminhos, Traços de Caminho e Caminho da Arma
- Traduzidos o folheto "Referência de Regras" e a macro "Gerador Aleatório de NPC"
- Traduzidas as pastas de tabelas de rolagem que faltavam
- Traduzidos os compêndios de Macros (mediador), Tabelas de Nomes e Tabela de Itens Estranhos
- Traduzidos os nomes de todos os efeitos ativos de itens, traços e criaturas

### Correções

- Tabelas de corrupção voltaram a ser traduzidas no Foundry v14
- Revisão geral de terminologia e consistência em todos os compêndios (traços, itens, armas, armaduras, poderes, égides, dispositivos, folhetos e tabelas)
- Textos atualizados conforme a versão mais recente em inglês, incluindo trechos que viraram características e foram removidos das descrições
- Corrigidos links quebrados entre compêndios
- Tabelas Papel 1 e Papel 2 com a mesma ordem em todas as linhas, para combinar resultados de linhas diferentes
- Ortografia "heroico"
- Padronizado "N de vida" (ex.: "restaura [[/r 1d6]] de vida")
- Removidas entradas de itens que não existem mais no sistema
- Removido o arquivo de idioma do módulo; os textos da interface vêm do próprio sistema
