/*
 * Exaltaria content, for Path of Exile 2 (version 1.0).
 *
 * In the texts, {{id}} becomes a clickable glossary term and
 * {{id|text}} does the same while showing different text.
 * Item and currency names stay in English, as the community uses them.
 */

const GLOSSARIO = {
  afixo: {
    nome: 'Affix (mod)',
    texto: 'Each bonus line on an item. Every affix is either a prefix or a suffix.'
  },
  prefixo: {
    nome: 'Prefix',
    texto: 'One of the two types of affix. Life, mana, defenses, weapon damage and movement speed are prefixes. A Rare item can have up to 3.'
  },
  sufixo: {
    nome: 'Suffix',
    texto: 'The other type of affix. Resistances, attributes, attack speed and critical hits are suffixes. A Rare item can have up to 3.'
  },
  livre: {
    nome: 'Open affix',
    texto: 'A prefix or suffix slot that is still empty. It is where an Exalted Orb or an Abyss bone can add a mod.'
  },
  raridade: {
    nome: 'Rarity',
    texto: 'Normal (white) has no affixes. Magic (blue) has up to 1 prefix and 1 suffix. Rare (yellow) has up to 3 prefixes and 3 suffixes.'
  },
  tier: {
    nome: 'Tier',
    texto: 'The strength range of an affix. The lower the number, the stronger: T1 is the best. Hold Alt over the item in game to see the tier and type of each line.'
  },
  ilvl: {
    nome: 'Item level (ilvl)',
    texto: 'The level of the item, visible by holding Alt. It defines which tiers can appear: the higher it is, the stronger the possible mods. At item level 82, all equipment tiers are available.'
  },
  base: {
    nome: 'Base',
    texto: 'The type of the item before its affixes. It defines the defense or damage values. In PoE 2 you cannot "wipe" an item, so each base is one attempt.'
  },
  qualidade: {
    nome: 'Quality',
    texto: 'A bonus to defense or damage, up to 20% by default. Armourer\'s Scrap for armour, Blacksmith\'s Whetstone for attack weapons, Arcanist\'s Etcher for wands, staves and sceptres. On rings and amulets, quality comes from catalysts and strengthens one type of mod.'
  },
  transmutation: {
    icone: "Orb of Transmutation",
    nome: 'Orb of Transmutation',
    texto: 'Turns a Normal item into a Magic one, with 1 mod.'
  },
  augmentation: {
    icone: "Orb of Augmentation",
    nome: 'Orb of Augmentation',
    texto: 'Adds a random mod to a Magic item that has only one.'
  },
  regal: {
    icone: "Regal Orb",
    nome: 'Regal Orb',
    texto: 'Turns a Magic item into a Rare one, adding 1 mod. The mods that were already on the item are kept.'
  },
  exalted: {
    icone: "Exalted Orb",
    nome: 'Exalted Orb',
    texto: 'Adds a random mod to a Rare item that still has an open affix. It is the basic currency for crafting and trading in PoE 2.'
  },
  alchemy: {
    icone: "Orb of Alchemy",
    nome: 'Orb of Alchemy',
    texto: 'Turns a Normal or Magic item into a Rare one with 4 random mods. Fast, but with no control at all.'
  },
  chaos: {
    icone: "Chaos Orb",
    nome: 'Chaos Orb',
    texto: 'Removes a random mod from a Rare item and puts another random one in its place. It may be the good mod that gets removed.'
  },
  annulment: {
    icone: "Orb of Annulment",
    nome: 'Orb of Annulment',
    texto: 'Removes a random mod from the item, opening a slot.'
  },
  divine: {
    icone: "Divine Orb",
    nome: 'Divine Orb',
    texto: 'Rerolls the numeric values of the mods, without changing the mods. It is expensive: only use it on a finished item.'
  },
  maiores: {
    icone: "Greater Exalted Orb",
    nome: 'Greater and Perfect',
    texto: 'Better versions of the basic currencies. They only roll mods from a minimum level up: 35 (Greater) and 50 (Perfect) for Regal, Exalted and Chaos; 44 and 70 for Transmutation and Augmentation. The game does not let you use one on an item whose item level is below that minimum.'
  },
  essence: {
    icone: "Essence of the Body",
    nome: 'Essence',
    texto: 'A currency that turns a Magic item into a Rare one by adding a guaranteed mod. Each type guarantees one mod: Body gives life, Abrasion gives physical damage, Sorcery gives spell damage. The Perfect versions are different: they work on a Rare item and swap a random mod for theirs. An item only holds one essence mod at a time. In the game data, the mod of almost every ordinary essence is a tier of the natural mod (Essence of Insulation gives ordinary fire resistance), and the most likely reason an essence is refused on an item that already has that mod is that an item does not accept two mods of the same family. This is not a confirmed rule: one community tool disagrees, and this site has not tested it. Hover over the name of an essence to see the mod and which items it works on. Essences drop from essence monsters, trapped in crystals in maps; the rest is bought on trade.'
  },
  runa: {
    icone: "Desert Rune",
    nome: 'Rune',
    texto: 'An item that fits into a socket on a piece of equipment and gives a fixed, guaranteed bonus, such as resistance or life. It has four levels: Lesser, normal, Greater and Perfect. Once socketed, it cannot be removed, only replaced by another one (the Orb of Extraction returns the runes, but destroys the item). Hover over the name of a rune to see the bonus on each type of item. The "Bonded" lines in a rune\'s description only apply to the Druid\'s Shaman ascendancy: ignore them if that is not you.'
  },
  socket: {
    icone: "Artificer's Orb",
    nome: 'Socket',
    texto: 'A slot on a piece of equipment where a rune fits. The Artificer\'s Orb adds a socket to armour, attack weapons, wands and staves. Body armours and two-handed weapons can have 2; the other pieces, 1. Ten Artificer\'s Shards become one orb; according to guides, each socketed item dismantled at the Salvage Bench gives one shard.'
  },
  forja: {
    nome: 'Forgemaster\'s Bench',
    texto: 'A bench that combines three identical items into a better one. Three runes or essences of the same type become one of the next level, up to Greater: the Perfect ones do not come from it. Three Magic or Rare pieces of equipment of the same base become one new, unidentified item of that base. It was called the Reforging Bench until version 1.0, and that name still appears in some game texts.'
  },
  omen: {
    icone: "Omen of Sinistral Exaltation",
    nome: 'Omen',
    texto: 'An item that changes the effect of the next currency used. Activate it with a right-click in your inventory; it is consumed when the currency is used. Example: making the next Exalted Orb add only suffixes. Crafting omens come from Ritual rewards; desecration omens drop in the Abyss. If you do not play those mechanics, the way is to buy them on trade.'
  },
  osso: {
    icone: "Preserved Rib",
    nome: 'Abyss bones',
    texto: 'Abyss currencies that "desecrate" a Rare item: they add a hidden mod that you reveal later, choosing among three options. Rib for armour (shields and foci included), Collarbone for rings, amulets and belts, Jawbone for weapons and quivers. An item only holds one desecrated mod at a time, and on an item with no open slot the bone removes a random mod to make room.'
  },
  poco: {
    nome: 'Well of Souls',
    texto: 'A place discovered in Act 2 where you reveal the hidden mod of a desecrated item. It shows three options and you keep one.'
  },
  catalisador: {
    icone: "Flesh Catalyst",
    nome: 'Catalyst',
    texto: 'A Breach currency that gives quality to rings and amulets, strengthening one type of mod. The Flesh Catalyst strengthens life mods. They come from the Breach Genesis Tree.'
  },
  corrupcao: {
    icone: "Vaal Orb",
    nome: 'Corruption',
    texto: "A permanent state the Vaal Orb gives an item: regular crafting currency stops working on it. In exchange, corruption can give an exclusive enchantment or an extra socket, or make the item worse. Only three currencies still work on a corrupted item: Orb of Sacrifice, Vaal Siphoner and Architect's Orb. The game data flags ordinary runes as socketable into Corrupted or Sanctified items; this site has not tested it."
  },
  forgemark: {
    icone: "Crimson Iron",
    nome: 'Forgemark',
    texto: 'A mark from the Conquerors of Wraeclast league. A material from castle treasures puts the Forgemark in place of a mod you choose: Iron on weapons and quivers, Hide on armour and belts, Gold on rings and amulets. The mark is an unfinished mod: when you reforge the item at the bench, it becomes a new fractured mod, rolled from the mods the item accepts. An item can have several marks, but it does not accept a Forgemark if it already has a fractured mod. Greater guarantees a mod of level 35 or higher; Perfect, 50 or higher. The game data indicates that the basic Forgemark only works on items up to item level 64 and that Bloodvials give a mod of level 65 or higher. The in-game tutorial gives the order: right-click the material, click the item, click the mod to replace, then reforge at the Reforging Bench. Careful: according to player reports on the official forum in the first week of the league, the marked mod disappears at once, there is no undo, the basic Forgemark can return a weak tier, and some items got stuck and would not reforge. Reforging cost nothing in the only test this site has (one basic Forgemark, done by the site owner in the first week of the league). The site has a recipe with the basic Forgemark; Greater, Perfect and Bloodvial were not tested.'
  },
  bloodmark: {
    nome: 'Bloodmark',
    texto: 'A Forgemark variant, applied by a Bloodvial in place of a suffix you choose. It works like a Forgemark, but on reforging it becomes a Bloodforged mod, from an exclusive list (for example, +1 Charm Slots). An item can only have one Bloodmark. That is the game text; which mods each Bloodvial gives still has no source.'
  },
  dessacrado: {
    icone: "Preserved Rib",
    nome: 'Desecrated mod',
    texto: 'A mod placed by an Abyss bone. It comes in hidden and is revealed at the Well of Souls, where you choose among three options. It takes a prefix or suffix slot like the others, and an item only holds one at a time. Some only exist this way: the Abyss-only mods.'
  },
  encantamento: {
    icone: "Vaal Orb",
    nome: 'Corruption enchantment',
    texto: 'A bonus the Vaal Orb can give when it corrupts an item. It sits outside the six affixes, like an extra implicit. Each base accepts its own list, which Paste item and Plan show. The Orb of Sacrifice upgrades an enchantment, once only.'
  },
  santificar: {
    nome: 'Sanctify',
    texto: 'Using a Divine Orb with the Omen of Sanctification active on a Rare item. Each number on the item is multiplied by something between 78% and 122%, up or down, and the item becomes Sanctified: most crafting methods stop working on it.'
  },
  fraturado: {
    nome: 'Fractured mod',
    texto: 'A mod locked onto the item for good: no currency removes or changes it. It comes from the Fracturing Orb or from Forgemarks. A desecrated mod cannot be fractured.'
  },
  implicito: {
    nome: 'Implicit',
    texto: 'A bonus that comes with the item base, before any crafting, such as the resistance on a ring. It sits outside the six affixes: it takes no prefix or suffix slot, and ordinary crafting currencies do not change it.'
  },
  lock: {
    icone: "Hinekora's Lock",
    nome: "Hinekora's Lock",
    texto: 'A currency that lets the item foresee the result of the next currency used on it. If you do not like the result, any change to the item removes the foresight. It is one of the most expensive currencies in the game: it only makes sense on the last step of a very expensive item.'
  },
  passada: {
    nome: 'One pass',
    texto: 'A term of this site: the cost of doing each step of a plan or recipe exactly once. Random-roll steps usually take several attempts, and the game does not publish the odds, so the real cost is higher and the site cannot estimate it.'
  },
  alloy: {
    icone: "Sovereign Alloy",
    nome: 'Alloy',
    texto: 'A currency from Expedition (Runic Remnants) that works like a Perfect Essence: on a Rare item, it removes a random mod and puts a guaranteed mod in its place. There are 13, each with one mod per item type, several of them impossible to get any other way, such as the one from the Sovereign Alloy. The Perfect Essence recipe lists all 13, with the card of each one on hover. The mod counts as an essence mod: an item only holds one, and the Crystallisation omens choose which side the removed mod comes from. The site has no recipe with Alloys yet and does not include them in Plan.'
  },
  trade: {
    nome: 'Trade',
    texto: 'Trading between players. For someone just starting out, buying the finished piece usually costs less than crafting it.'
  }
};

const ITENS = [
  { id: 'armadura', arte: 'armours-bodyarmours-basetypes-bodystr08.webp', nome: 'Body armour, helmet or gloves', desc: 'Armour pieces worn on the body' },
  { id: 'botas', arte: 'armours-boots-basetypes-bootsstr05.webp', nome: 'Boots', desc: 'Where movement speed lives' },
  { id: 'acessorio', arte: 'rings-basetypes-amethystring.webp', nome: 'Ring, amulet or belt', desc: 'Accessories' },
  { id: 'arma', arte: 'weapons-onehandweapons-onehandswords-basetypes-1hsword02.webp', nome: 'Attack weapon', desc: 'Mace, sword, spear, dagger, bow, crossbow and the like' },
  { id: 'arma-magia', arte: 'weapons-onehandweapons-wands-basetypes-wand13.webp', nome: 'Wand, staff or focus', desc: 'Caster weapons' }
];

const OBJETIVOS = {
  basico: { icone: "Orb of Transmutation", nome: 'Learn basic crafting', desc: 'From a white item to a Rare, step by step' },
  'vida-res': { icone: "Essence of the Body", nome: 'Life and resistances', desc: 'The basics for surviving' },
  velocidade: { icone: "Essence of Haste", nome: 'Movement speed and life', desc: 'The standard boots for almost every build' },
  resistencias: { icone: "Desert Rune", nome: 'Fix resistances fast', desc: 'A guaranteed bonus, with no random roll' },
  fisico: { icone: "Essence of Abrasion", nome: 'High physical damage', desc: 'For physical attack builds' },
  magia: { icone: "Essence of Sorcery", nome: 'High spell damage', desc: 'For caster builds' },
  elemental: { icone: "Essence of Flames", nome: 'High elemental damage', desc: 'Fire, cold or lightning on the weapon' },
  completar: { icone: "Exalted Orb", nome: 'Improve a Rare I already have', desc: 'Fill slots or swap a bad mod' }
};

const OBJETIVOS_POR_ITEM = {
  armadura: ['basico', 'vida-res', 'resistencias', 'completar'],
  botas: ['basico', 'velocidade', 'resistencias', 'completar'],
  acessorio: ['basico', 'vida-res', 'resistencias', 'completar'],
  arma: ['basico', 'fisico', 'elemental', 'completar'],
  'arma-magia': ['basico', 'magia', 'completar']
};

const ORCAMENTOS = [
  { id: 'baixo', icone: "Exalted Orb", nome: 'Low', desc: 'I am just starting, I have few Exalted Orbs' },
  { id: 'medio', icone: "Chaos Orb", nome: 'Medium', desc: 'I can spend a few dozen Exalted Orbs' },
  { id: 'alto', icone: "Divine Orb", nome: 'High', desc: 'I have Divine Orbs to invest' }
];

const TODOS = ['armadura', 'botas', 'acessorio', 'arma', 'arma-magia'];

const RECEITAS = [
  {
    id: 'craft-basico',
    icone: "Regal Orb",
    titulo: 'Basic crafting: from white to Rare',
    resumo: 'The sequence every PoE 2 craft follows: Transmutation, Augmentation, Regal and Exalted. Learn this one and the other recipes become variations of it.',
    alvo: {
      quer: "A Rare with three or more mods your build uses. On armour: life (prefix) and resistances (suffixes). On a weapon: the damage mods for your kind of attack or spell.",
      pronto: "The item is better than the one you are wearing. It does not need to be full or have T1. Unsure about the tiers? Paste the item into the Paste item screen.",
      desista: "Both mods on the Magic item are bad, or two bad mods in a row came from the Exalted Orbs."
    },
    metodo: 'Basic currency',
    dificuldade: 'Very easy',
    custo: 'Low: common currency and 1 to 3 Exalted Orbs per item that is worth it.',
    itens: TODOS,
    objetivos: ['basico', 'vida-res', 'velocidade', 'fisico', 'magia'],
    orcamentos: ['baixo', 'medio', 'alto'],
    moedas: [
      ["Orb of Transmutation", 1],
      ["Orb of Augmentation", 1],
      ["Regal Orb", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Several white {{base|bases}} of the same type, with the highest {{ilvl|item level}} you have',
      'Several {{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'A few {{regal|Regal Orbs}}',
      'A few {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Gather several white bases',
        texto: 'Keep or buy several Normal (white) {{base|bases}} of the type your build uses. Prefer the ones with the highest {{ilvl|item level}}.',
        porque: 'In PoE 2 there is no currency to wipe an item and start over. Each base is one attempt, so you need several.'
      },
      {
        titulo: 'Turn it into Magic',
        texto: 'Use an {{transmutation|Orb of Transmutation}} on each base. The item becomes Magic (blue) with 1 mod.',
        porque: 'A Magic item has at most 1 {{prefixo|prefix}} and 1 {{sufixo|suffix}}. It is the cheapest stage for finding out whether the base is promising.'
      },
      {
        titulo: 'Add the second mod',
        texto: 'Use an {{augmentation|Orb of Augmentation}} to add the second mod. Hold Alt and see what you got.',
        sucesso: 'Both mods are useful for your build, with a good {{tier}}. Continue with this item. With only one good mod, guides recommend not spending the Regal: keep the item to trade three of the same base for a new one at the {{forja|Forgemaster\'s Bench}}.',
        falha: 'Both mods are bad. Set this item aside and move on to the next base. Do not spend expensive currency on it.'
      },
      {
        titulo: 'Turn it into Rare',
        texto: 'On the items that passed, use a {{regal|Regal Orb}}. The item becomes Rare (yellow) and gains a third mod, keeping the previous two.',
        porque: 'A Rare can have up to 6 mods: 3 prefixes and 3 suffixes. It is only worth paying for the Regal on an item that already started well. During the campaign, Exalted Orbs are also your money: spend them sparingly.'
      },
      {
        titulo: 'Fill it with Exalted Orbs',
        texto: 'Each {{exalted|Exalted Orb}} adds a random mod in an {{livre|open affix}}. Use one at a time and evaluate.',
        sucesso: 'The item is now better than the one you are using. You can stop here, even with empty slots.',
        falha: 'If you get two bad mods in a row, stop investing in this item and go back to another base.'
      },
      {
        titulo: 'Finish with runes',
        texto: 'If the item has {{socket|sockets}}, socket {{runa|runes}} to cover what is missing, such as a resistance.',
        porque: 'Runes give a fixed bonus, with no random roll. They are the guaranteed finishing touch of any craft.'
      }
    ],
    erros: [
      'Spending Exalted Orbs on an item whose first two mods were already bad.',
      'Using an Orb of Alchemy expecting control: it rolls 4 mods at once, with no stages for you to evaluate.',
      'Doing everything on a single base. The point of the method is to discard early and cheaply.'
    ],
    proximo: 'The next step is to swap the Regal Orb for an essence, which guarantees the most important mod.'
  },

  {
    id: 'essence-vida',
    icone: "Essence of the Body",
    titulo: 'Guaranteed life with Essence of the Body',
    resumo: 'Instead of the Regal Orb, use an essence to turn the Magic item into a Rare one that already has guaranteed life.',
    alvo: {
      quer: "Maximum life guaranteed by the essence (prefix), plus one or two resistances (suffixes).",
      pronto: "Life and two resistances already make a good piece for the campaign and early maps.",
      desista: "The Exalted Orbs brought mods your build does not use and the piece does not beat your current one. It cannot be undone: start over on another base."
    },
    metodo: 'Essences',
    dificuldade: 'Easy',
    custo: 'Low to medium: one essence and 1 to 3 Exalted Orbs per attempt.',
    itens: ['armadura', 'acessorio'],
    objetivos: ['vida-res'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Natural life on body armour', classe: 'Body Armours', base: 'Rusted Cuirass', familia: 'IncreasedLife' },
      { titulo: 'Natural life on a ring', classe: 'Rings', base: 'Iron Ring', familia: 'IncreasedLife' }
    ],
    moedas: [
      ["Orb of Transmutation", 1],
      ["Orb of Augmentation", 1],
      ["Essence of the Body", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Several white {{base|bases}} with a high {{ilvl|item level}}',
      '{{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'Essence of the Body: one per attempt (normal or Greater)',
      'A few {{exalted|Exalted Orbs}}',
      'Armourer\'s Scraps for {{qualidade|quality}}, in the case of armour'
    ],
    passos: [
      {
        titulo: 'Prepare Magic items without life',
        texto: 'Use {{transmutation|Transmutation}} and {{augmentation|Augmentation}} on several bases. You want a Magic item with a good resistance as the {{sufixo|suffix}} and that does not have life yet.',
        porque: 'The essence will add the life. If the Magic item already has a life mod, keep it for basic crafting with a Regal Orb.'
      },
      {
        titulo: 'Use the Essence of the Body',
        texto: 'Apply the {{essence}} to the Magic item. It becomes Rare and gains a guaranteed life mod, keeping the mods it already had.',
        porque: 'The normal Essence of the Body gives 100 to 119 life on body armour, helmet and belt, and 80 to 99 on boots, gloves, ring and amulet. The Greater gives 20 more, but does not work on rings. These are mid-tier values: good for the campaign and the start of maps.'
      },
      {
        titulo: 'Fill it with Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, looking for more resistances in the suffixes.',
        sucesso: 'Life plus two resistances already make a good piece for the campaign and the start of maps.',
        falha: 'If the new mods are bad, stop and start over on another base. It cannot be undone.'
      },
      {
        titulo: 'Finish with runes or catalysts',
        texto: 'On armour, socket resistance {{runa|runes}} into the {{socket|sockets}}. On rings and amulets, use a {{catalisador|Flesh Catalyst}} to strengthen the life mod.',
        sucesso: 'Piece finished.'
      }
    ],
    erros: [
      'Using the essence on a white item: Lesser, normal and Greater essences work on a Magic item.',
      'Using the essence on a Magic item with two bad mods. It keeps the mods that are already there.'
    ],
    proximo: 'In the endgame, natural life surpasses the essence: an item level 80 body armour can roll 225 to 250. At that point it is worth looking for the life on the Magic item and using the essence for another mod, such as resistance: Insulation (fire), Thawing (cold) and Grounding (lightning) guarantee 21% to 25% in the normal version.'
  },

  {
    id: 'botas-velocidade',
    icone: "Orb of Augmentation",
    titulo: 'Boots with movement speed and life',
    resumo: 'Look for movement speed while the item is still Magic, which is cheap, and then guarantee the life with an essence.',
    alvo: {
      quer: "Movement speed of 25% or more (prefix), life (prefix, guaranteed by the essence) and one or two resistances (suffixes).",
      pronto: "Speed and life already make usable boots. Every resistance after that is a bonus.",
      desista: "The Magic boots did not roll movement speed. Do not use the essence on them: move on to the next pair."
    },
    metodo: 'Essences',
    dificuldade: 'Easy',
    custo: 'Low to medium: a lot of common currency, one essence and a few Exalted Orbs.',
    itens: ['botas'],
    objetivos: ['velocidade'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Movement speed', classe: 'Boots', base: 'Iron Greaves', familia: 'MovementVelocity' },
      { titulo: 'Natural life on boots', classe: 'Boots', base: 'Iron Greaves', familia: 'IncreasedLife' }
    ],
    moedas: [
      ["Orb of Transmutation", 10],
      ["Orb of Augmentation", 10],
      ["Essence of the Body", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Many white boots: {{ilvl|item level}} 46 or higher to reach 25% speed, 65 for 30% and 82 for 35%',
      'Many {{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'Essence of the Body (normal or Greater)',
      'A few {{exalted|Exalted Orbs}}',
      'Resistance {{runa|runes}}'
    ],
    passos: [
      {
        titulo: 'Look for speed on the Magic item',
        texto: 'Use {{transmutation|Transmutation}} on each pair of white boots and look at the mod. If it is not movement speed, use an {{augmentation|Augmentation}} to try for the second mod.',
        porque: 'Movement speed is a {{prefixo|prefix}} with six tiers: 10%, 15%, 20%, 25%, 30% and 35%. Looking for it on the Magic item costs only common currency per attempt.',
        sucesso: 'You got movement speed of 25% or more. Set these boots aside.',
        falha: 'You did not get it. Move on to the next pair of white boots.'
      },
      {
        titulo: 'Guarantee the life with the essence',
        texto: 'On the boots with speed, use the Essence of the Body. They become Rare, keep the speed and gain guaranteed life (80 to 99 in the normal version).',
        porque: 'This way the two most important prefixes on the boots are settled without depending on luck on the Rare item.'
      },
      {
        titulo: 'Look for resistances with Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time. What you want now is in the {{sufixo|suffixes}}: resistances.',
        sucesso: 'One or two good resistances. You can stop.',
        falha: 'If you get a bad mod, evaluate whether the boots are already good enough as they are. Speed and life already make usable boots.'
      },
      {
        titulo: 'Finish with runes',
        texto: 'Socket resistance {{runa|runes}} into the {{socket|sockets}} to cover the element that is missing.',
        sucesso: 'Boots finished.'
      }
    ],
    erros: [
      'Using the essence on boots without movement speed, hoping it comes later from the Exalted.',
      'Giving up early: finding the speed on the Magic item can take dozens of bases.'
    ],
    proximo: 'With a bigger budget, the Omen of Dextral Exaltation makes the Exalted Orb add only suffixes, which is where the resistances are. For speed, there is the Essence of Hysteria: used on Rare boots, it swaps a random mod for 30% movement speed. It is rare and expensive.'
  },

  {
    id: 'runas',
    icone: "Desert Rune",
    titulo: 'Guaranteed bonuses with runes',
    resumo: 'The only craft in the game with no random roll: socket a rune and get exactly the bonus written on it. On armour, it is the fastest way to fix resistance and life.',
    alvo: {
      quer: "The bonus written on the rune, most often the resistance you are missing or life. Nothing is random.",
      pronto: "Every socket on the item is filled and the bonus shows on the item."
    },
    metodo: 'Runes',
    dificuldade: 'Very easy',
    custo: 'Very low: runes drop often. The Artificer\'s Orb costs a little more.',
    itens: ['armadura', 'botas', 'arma', 'arma-magia'],
    objetivos: ['resistencias', 'completar', 'vida-res'],
    orcamentos: ['baixo', 'medio'],
    moedas: [
      ["Artificer's Orb", 1],
      ["Desert Rune", 1]
    ],
    materiais: [
      'An armour piece, attack weapon, wand or staff with an open {{socket}}',
      'An Artificer\'s Orb, if the piece has no socket',
      '{{runa|Runes}}: Desert (fire), Glacial (cold), Storm (lightning) or Body (life)'
    ],
    passos: [
      {
        titulo: 'See which resistance is missing',
        texto: 'Open the character sheet and check the fire, cold and lightning resistances. The goal is 75% in each one. If the item is a weapon, skip this step: on weapons, runes give damage, not resistance.',
        porque: 'Low resistance is the most common cause of death for players who are just starting out.'
      },
      {
        titulo: 'Open a socket, if needed',
        texto: 'If the piece has no {{socket}}, use an Artificer\'s Orb. It adds a socket to armour, attack weapons, wands and staves.',
        porque: 'Body armours and two-handed weapons can have up to 2 sockets. Helmets, gloves, boots, shields and one-handed weapons can have 1.'
      },
      {
        titulo: 'Socket the rune',
        texto: 'Put the {{runa|rune}} in the socket. On armour, the Desert, Glacial and Storm runes give fire, cold and lightning resistance: 10% (Lesser), 14% (normal), 18% (Greater) or 22% (Perfect). The Body Rune gives 30, 60, 75 or 90 life.',
        porque: 'The same rune gives a different bonus on weapons. Read the description: it shows the effect for each type of item. A socketed rune cannot be removed, but it can be replaced by another one: the old one is lost. The only way to get runes back is the Orb of Extraction, which destroys the equipment and returns what was socketed.',
        sucesso: 'The bonus shows up on the item right away, with no random roll.'
      },
      {
        titulo: 'Upgrade runes at the Forgemaster\'s Bench',
        texto: 'Three identical runes become one of the next level at the {{forja|Forgemaster\'s Bench}}: three Lesser become one normal, three normal become one Greater. The Perfect ones do not come from the bench. To be used, normal runes require level 15, Greater ones 30 and Perfect ones 50.',
        sucesso: 'Combine the leftover weak runes instead of selling them.'
      }
    ],
    erros: [
      'Leaving sockets empty. It is the cheapest bonus in the game.',
      'Spending Exalted Orbs chasing resistance when a rune would solve it.'
    ],
    proximo: 'On attack weapons, the Desert, Glacial and Storm runes add fire, cold and lightning damage, and the Body Rune gives life leech. Hover over the name of any rune to see the exact bonus. During the campaign, the Rune of the Prism gives +20% to all elemental resistances on a body armour, but reduces maximum resistances by 10%: replace it when you reach maps.'
  },

  {
    id: 'arma-fisica',
    icone: "Essence of Abrasion",
    titulo: 'Physical weapon with Essence of Abrasion',
    resumo: 'Look for percent physical damage on the Magic item and use the essence to guarantee the added physical damage.',
    alvo: {
      quer: "Three damage mods: percent physical damage (prefix), added physical damage (prefix, guaranteed by the essence) and attack speed (suffix).",
      pronto: "Judge by the damage per second shown on the weapon, not by the list of mods: if it beats your current weapon, it is done.",
      desista: "The Magic item has neither percent physical damage nor attack speed, or the Exalted Orbs brought mods that do not raise damage."
    },
    metodo: 'Essences',
    dificuldade: 'Easy',
    custo: 'Low to medium: common currency, one essence and a few Exalted Orbs per attempt.',
    itens: ['arma'],
    objetivos: ['fisico'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Percent physical damage', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalPhysicalDamagePercent' },
      { titulo: 'Added physical damage (two-handed)', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalPhysicalDamage' },
      { titulo: 'Attack speed', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalIncreasedAttackSpeed' }
    ],
    moedas: [
      ["Blacksmith's Whetstone", 4],
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Greater Essence of Abrasion", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Several white {{base|bases}} of the weapon your build uses, of the highest type available',
      'Blacksmith\'s Whetstones for {{qualidade|quality}}',
      '{{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'Essence of Abrasion (normal or Greater)',
      'A few {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Choose the base',
        texto: 'Use the highest-level {{base}} of your build\'s weapon type. Leave {{qualidade|quality}} for the end.',
        porque: 'The base damage is multiplied by the mods. The base matters as much as the affixes. The best tier of percent physical damage (170% to 179%) requires item level 82.'
      },
      {
        titulo: 'Look for percent physical damage on the Magic item',
        texto: 'Use {{transmutation|Transmutation}} and {{augmentation|Augmentation}}. You want "% increased Physical Damage", which is a {{prefixo|prefix}}, or attack speed, which is a {{sufixo|suffix}}.',
        sucesso: 'One of these two mods with a good value. Set the weapon aside.',
        falha: 'Move on to the next base.'
      },
      {
        titulo: 'Use the Essence of Abrasion',
        texto: 'Apply the {{essence}} to the Magic item. It becomes Rare with guaranteed added physical damage.',
        porque: 'A strong physical weapon combines added physical damage, percent physical damage and attack speed. The essence guarantees the first. Its mod does not depend on item level: on an item level 54 weapon, the Greater one gave a level 60 mod, which that weapon would not roll on its own.'
      },
      {
        titulo: 'Fill it with Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, going after the main mod that is still missing.',
        sucesso: 'Compare the damage per second with that of your current weapon. If it went up, it is finished.',
        falha: 'If you get useless mods, stop and start over on another base.'
      },
      {
        titulo: 'Socket runes',
        texto: 'If the weapon has {{socket|sockets}}, socket {{runa|runes}}. On attack weapons, the Iron Rune gives increased physical damage (from 14% on the Lesser to 20% on the Perfect); others give added elemental damage or life leech.',
        sucesso: 'Runes socketed.'
      },
      {
        titulo: 'Raise quality last',
        texto: 'Only now use Blacksmith\'s Whetstones until {{qualidade|quality}} stops going up.',
        porque: 'Quality does not change which mods roll, so the order does not alter the result. But this recipe discards several bases along the way: applying it early spends Whetstones on weapons you will throw away.',
        sucesso: 'Weapon finished.'
      }
    ],
    erros: [
      'Raising quality before knowing whether the base will stay: Whetstones spent on a discarded base do not come back.',
      'Judging the weapon by its mods instead of the final damage per second.',
      'Using a low-level base because it was the one at hand.'
    ],
    proximo: 'This sequence was done once in game by the site owner (13 Dec 2026, item level 54 Snare Trap): the Greater Essence of Abrasion gave the announced range, and the random roll steps did not hit their targets. On another weapon, the Essence of Haste guarantees attack speed: 17% to 19% on melee weapons in the normal version. The two essences cannot be combined on the same weapon.'
  },

  {
    id: 'arma-magia',
    icone: "Essence of Sorcery",
    titulo: 'Wand, staff or focus with Essence of Sorcery',
    resumo: 'Guarantee the spell damage with the essence and look for the other caster mods before and after.',
    alvo: {
      quer: "Spell damage (prefix, guaranteed by the essence) plus one or two more caster mods, such as levels of spell skills or cast speed.",
      pronto: "Your spells deal more damage than with your current weapon.",
      desista: "The Magic item has no caster mod, or already has spell damage (the essence would add nothing)."
    },
    metodo: 'Essences',
    dificuldade: 'Easy',
    custo: 'Low to medium: common currency, one essence and a few Exalted Orbs per attempt.',
    itens: ['arma-magia'],
    objetivos: ['magia'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Spell damage on a wand', classe: 'Wands', base: 'Withered Wand', familia: 'WandMoreSpellDamage' },
      { titulo: 'Spell skill levels on a wand', classe: 'Wands', base: 'Withered Wand', familia: 'GlobalIncreaseSpellSkillGemLevelWeapon' },
      { titulo: 'Cast speed on a wand', classe: 'Wands', base: 'Withered Wand', familia: 'IncreasedCastSpeed' }
    ],
    moedas: [
      ["Arcanist's Etcher", 4],
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Essence of Sorcery", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Several white wand, staff or focus {{base|bases}} with a high {{ilvl|item level}}',
      'Arcanist\'s Etchers for {{qualidade|quality}}, on wands and staves',
      '{{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'Essence of Sorcery (normal or Greater)',
      'A few {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Look for a caster mod on the Magic item',
        texto: 'Use {{transmutation|Transmutation}} and {{augmentation|Augmentation}}. Good finds: extra levels for spell skills (a {{prefixo|prefix}} on wands and staves), cast speed or critical hit chance with spells (both {{sufixo|suffixes}}).',
        sucesso: 'One of these mods with a good value, and the item still without spell damage.',
        falha: 'Move on to the next base.'
      },
      {
        titulo: 'Use the Essence of Sorcery',
        texto: 'Apply the {{essence}} to the Magic item. It becomes Rare with guaranteed spell damage.',
        porque: 'In the normal version, it gives 32% to 36% on wands, 51% to 57% on staves and 16% to 17% on foci. Spell damage is a prefix, so the Magic item must not have it yet.'
      },
      {
        titulo: 'Fill it with Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, going after what your build is still missing.',
        sucesso: 'Your spell damage went up compared to your current weapon.',
        falha: 'If you get useless mods, stop and start over on another base.'
      },
      {
        titulo: 'Socket runes',
        texto: 'Wands and staves can have {{socket|sockets}}. On them, the Desert, Glacial and Storm {{runa|runes}} give extra fire, cold or lightning damage: from 12% (Lesser) to 18% (Perfect) of the damage, added to what the spell already deals.',
        sucesso: 'The runes are in.'
      },
      {
        titulo: 'Raise quality last',
        texto: 'On a wand or staff, use Arcanist\'s Etchers until {{qualidade|quality}} stops going up. The game says that, on equipment that grants a skill, quality gives a bonus to that skill; the value depends on the skill.',
        sucesso: 'Weapon finished.'
      }
    ],
    erros: [
      'Forgetting that the essence keeps the Magic item\'s mods: start from a good Magic item.',
      'Ignoring skill levels. For casters, they are usually worth more than percent damage.'
    ],
    proximo: 'On another item, the Essence of Alacrity guarantees cast speed and the Essence of Seeking guarantees critical hit chance. An item only holds one essence mod. For guaranteed spell skill levels, see the wand or staff recipe with the Perfect Essence of Sorcery; since 1.0 those levels are prefixes.'
  },

  {
    id: 'varinha-niveis',
    icone: "Perfect Essence of Sorcery",
    titulo: 'Wand or staff with spell skill levels (1.0)',
    resumo: 'A 1.0 route: suffixes first, then the Perfect Essence of Sorcery to guarantee the spell skill levels, and the prefixes last. It comes from a single 1.0 guide and has not been tested in game.',
    alvo: {
      quer: "+2 to level of all spell skills on a wand (+3 on a staff), guaranteed by the Perfect Essence, with caster suffixes and damage prefixes.",
      pronto: "The weapon has the Perfect Essence mod, the suffixes you wanted and at least one spell damage prefix.",
      desista: "The Exalted Orbs gave two useless suffixes in a row. Stop before spending the Perfect Essence and its omen, which are the expensive part."
    },
    metodo: 'Essences and omens',
    dificuldade: 'Medium',
    custo: 'Medium to high: the Omen of Sinistral Crystallisation is usually the most expensive piece. See the cost table.',
    itens: ['arma-magia'],
    objetivos: ['magia', 'completar'],
    orcamentos: ['medio', 'alto'],
    tiers: [
      { titulo: 'Spell skill levels on a wand (a prefix since 1.0)', classe: 'Wands', base: 'Withered Wand', familia: 'GlobalIncreaseSpellSkillGemLevelWeapon' },
      { titulo: 'Cast speed on a wand', classe: 'Wands', base: 'Withered Wand', familia: 'IncreasedCastSpeed' }
    ],
    moedas: [
      ["Greater Orb of Transmutation", 3],
      ["Greater Orb of Augmentation", 3],
      ["Regal Orb", 1],
      ["Omen of Dextral Exaltation", 2],
      ["Exalted Orb", 4],
      ["Omen of Sinistral Crystallisation", 1],
      ["Perfect Essence of Sorcery", 1],
      ["Omen of Sinistral Exaltation", 2]
    ],
    materiais: [
      'Several white wand or staff {{base|bases}} with {{ilvl|item level}} 81 or higher',
      'Greater Orbs of Transmutation and Greater Orbs of Augmentation',
      'A {{regal|Regal Orb}} and a few {{exalted|Exalted Orbs}}',
      'Omen of Dextral Exaltation and Omen of Sinistral Exaltation',
      'A Perfect Essence of Sorcery and an Omen of Sinistral Crystallisation'
    ],
    passos: [
      {
        titulo: 'Find a good suffix on the Magic item',
        texto: 'Use Greater Orb of Transmutation and Greater Orb of Augmentation on several bases until a good {{sufixo|suffix}} comes up, ideally cast speed.',
        porque: 'This is the cheap stage. The Greater versions only roll mods of level 44 or higher, which takes the weakest tiers out of the roll (see {{maiores|Greater and Perfect currencies}}).',
        sucesso: 'A Magic item with a good caster suffix.',
        falha: 'Useless suffix. Move on to the next base.'
      },
      {
        titulo: 'Make it Rare with a Regal Orb, not an essence',
        texto: 'Use a {{regal|Regal Orb}}. Do not use a regular {{essence}} here.',
        porque: 'The game text says an item can only have one "crafted" mod. An essence now would take that place, and the Perfect Essence in step 4 would not go in.'
      },
      {
        titulo: 'Fill the suffixes',
        texto: 'Activate an Omen of Dextral Exaltation and use an {{exalted|Exalted Orb}}; repeat until all three suffixes are taken.',
        porque: 'The {{omen}} makes the Exalted Orb add only a suffix. That keeps the prefixes open for the next steps.',
        sucesso: 'Three suffixes, at least two of them useful.',
        falha: 'Two useless suffixes. Stop here: what comes next is the expensive part.'
      },
      {
        titulo: 'Guarantee the levels with the Perfect Essence',
        texto: 'Activate the Omen of Sinistral Crystallisation and use the Perfect Essence of Sorcery. It removes one mod and adds "+2 to Level of all Spell Skills" on a wand, or +3 on a staff.',
        porque: 'The Perfect Essence removes a random mod; with this omen it only removes a prefix, and the suffixes you built stay intact. Since 1.0, spell skill levels are prefixes on these weapons.',
        sucesso: 'The level mod went in and the suffixes are still there.',
        falha: 'The guide does not say what happens if the item has no prefix to remove. If the game refuses, add a prefix first.'
      },
      {
        titulo: 'Complete the prefixes',
        texto: 'Activate an Omen of Sinistral Exaltation and use an {{exalted|Exalted Orb}} for each open prefix, going for spell damage.',
        porque: 'With the suffixes full, the omen would not even be required, but it avoids a surprise if a suffix was lost along the way. The guide\'s alternative is a {{osso|Preserved Jawbone}}, to choose the prefix among three.',
        sucesso: 'A weapon with levels, spell damage and the right suffixes.'
      },
      {
        titulo: 'Runes and quality last',
        texto: 'Socket the {{runa|runes}} and use Arcanist\'s Etchers until {{qualidade|quality}} stops going up.',
        sucesso: 'Weapon finished.'
      }
    ],
    erros: [
      'Using a regular essence at the start: it takes the only "crafted" mod slot and the Perfect Essence no longer fits.',
      'Using the Perfect Essence without the omen, with the suffixes already done.',
      'Following this route on a sceptre or focus: the Perfect Essence of Sorcery only lists wand and staff.'
    ],
    proximo: 'If the budget is short, the recipe with a regular Essence of Sorcery gives guaranteed spell damage for far less.'
  },

  {
    id: 'dois-de-uma-vez',
    icone: "Omen of Greater Exaltation",
    titulo: 'Two high-tier mods in one go',
    resumo: 'Three pieces together: one omen picks the side, the Omen of Greater Exaltation makes the orb add two mods, and the Perfect Exalted Orb takes the weak tiers out of the roll. Good for two high resistances or two damage prefixes.',
    alvo: {
      quer: "Two good mods on the same side: two resistances (suffixes) on armour or an accessory, or two damage prefixes on a weapon.",
      pronto: "Both new mods are ones your build uses. Paste the item into the Paste item screen to check the tiers.",
      desista: "Two mods your build does not use came in: both slots were spent at once. Only go on if the item is still worth swapping mods, which costs a lot more."
    },
    metodo: 'Omens',
    dificuldade: 'Medium',
    custo: 'High: one Perfect Exalted Orb and two omens per attempt, and the result is still a random roll.',
    itens: TODOS,
    objetivos: ['resistencias', 'elemental'],
    orcamentos: ['alto'],
    moedas: [
      ["Omen of Dextral Exaltation", 1],
      ["Omen of Greater Exaltation", 1],
      ["Perfect Exalted Orb", 1]
    ],
    moedasOpcao: {
      titulo: 'If the two open slots are prefixes',
      moedas: [
        ["Omen of Sinistral Exaltation", 1],
        ["Omen of Greater Exaltation", 1],
        ["Perfect Exalted Orb", 1]
      ]
    },
    materiais: [
      'A Rare item already worth the spend, with two {{livre|open slots}} on the same side',
      'One Perfect Exalted Orb',
      'Omen of Greater Exaltation',
      'Omen of Dextral Exaltation (suffixes) or Omen of Sinistral Exaltation (prefixes)'
    ],
    passos: [
      {
        titulo: 'Check the two slots and the item level',
        texto: 'Paste the item into the Paste item screen. You need two {{livre|open slots}} on the side you want: {{sufixo|suffixes}} for resistances, {{prefixo|prefixes}} for weapon damage. Look at the {{ilvl|item level}} too: the higher it is, the more good tiers are in the roll.',
        porque: 'The Omen of Greater Exaltation only works with two open slots. If one of them is on the other side, the side omen forces the orb to use only the chosen side, and one mod has nowhere to go.'
      },
      {
        titulo: 'Activate both omens',
        texto: 'With both {{omen|omens}} in your inventory, right-click each one. Use the Omen of Dextral Exaltation for suffixes or the Omen of Sinistral Exaltation for prefixes, together with the Omen of Greater Exaltation.',
        porque: 'One omen picks the side and the other doubles the amount. Both are spent on the same orb.'
      },
      {
        titulo: 'Use the Perfect Exalted Orb',
        texto: 'Apply the Perfect Exalted Orb. It adds two mods on the chosen side, without the weakest tiers, because {{maiores|Perfect}} currencies only roll mods from a minimum level up.',
        sucesso: 'Two mods your build uses came in, at high tiers.',
        falha: 'One good mod and one bad one came in, or two bad ones. The omen picks the side, not the mod: chaos resistance, attributes and other suffixes are still in the roll.'
      }
    ],
    erros: [
      'Using it on an item with a single open slot: the second mod has nowhere to go.',
      'Using it on a low item level item: the Perfect Exalted Orb is expensive precisely to reach tiers that only exist at high item level.',
      'Counting on two right resistances: the site does not know the odds, because the game does not publish mod weights.',
      'Forgetting to activate one of the omens before using the orb.'
    ],
    proximo: 'The combination comes from two guides for version 1.0 and has not been tested in game by this site. To ask for specific mods and tiers and see the whole plan, use Plan.'
  },
  {
    id: 'exalted-omens',
    icone: "Omen of Dextral Exaltation",
    titulo: 'Fill empty slots with control',
    resumo: 'Use omens to decide whether the Exalted Orb adds a prefix or a suffix, and Greater or Perfect currencies to avoid weak mods.',
    alvo: {
      quer: "A useful mod on the side you chose: prefix (life, defences, damage) or suffix (resistances, attributes, speeds).",
      pronto: "The new mod is one your build uses. To check its tier, paste the item into the Paste item screen.",
      desista: "A bad mod came in: the slot is spent. Only go on if there is still an empty slot and the item is worth another Exalted Orb."
    },
    metodo: 'Omens',
    dificuldade: 'Medium',
    custo: 'Medium to high: omens and Greater or Perfect currencies cost a lot more than the common ones.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Omen of Dextral Exaltation", 1],
      ["Greater Exalted Orb", 1]
    ],
    materiais: [
      'A good Rare item with at least one {{livre|open affix}}',
      '{{exalted|Exalted Orbs}}, preferably {{maiores|Greater or Perfect}}',
      'Omen of Sinistral Exaltation (prefixes) or Omen of Dextral Exaltation (suffixes)'
    ],
    passos: [
      {
        titulo: 'Count the open slots',
        texto: 'Hold Alt and count {{prefixo|prefixes}} and {{sufixo|suffixes}}. A Rare can have 3 of each. Note where the empty slot is and what you want in it.',
        porque: 'Life and defenses are prefixes; resistances and attributes are suffixes. Knowing which side the slot is on tells you which omen to use.'
      },
      {
        titulo: 'Activate the omen',
        texto: 'With the {{omen}} in your inventory, right-click it to activate it. Sinistral Exaltation makes the next Exalted Orb add only prefixes; Dextral Exaltation, only suffixes.',
        porque: 'Without an omen, the Exalted picks among all possible mods. With it, the mods of the other side are out of the roll.'
      },
      {
        titulo: 'Use the Exalted Orb',
        texto: 'Apply the {{exalted|Exalted Orb}}. The {{maiores|Greater and Perfect}} versions only roll mods with a minimum level of 35 and 50, which eliminates the weakest tiers.',
        sucesso: 'A useful mod landed on the right side.',
        falha: 'A bad mod landed. The slot is spent: to try again, you need to remove a mod, which is the subject of the recipe for replacing a bad mod.'
      }
    ],
    erros: [
      'Using a Perfect currency on a low-ilvl item: it is a waste, because the item cannot reach the high-level mods the currency exists to guarantee.',
      'Spending a Sinistral or Dextral omen when only one side has room: the Exalted Orb would go there anyway.',
      'Forgetting to activate the omen before using the orb.'
    ],
    proximo: 'The Omen of Greater Exaltation makes a single Exalted Orb add two mods; the item needs to have two open slots.'
  },

  {
    id: 'trocar-mod',
    icone: "Chaos Orb",
    titulo: 'Replace a bad mod on a Rare',
    resumo: 'The Chaos Orb removes a random mod and adds another. With the Omen of Whittling, it removes the lowest-level mod. The omen is expensive: check the cost first.',
    alvo: {
      quer: "The bad mod gone and a useful one in its place, without losing the good ones.",
      pronto: "The mod that came in is better than the one that left.",
      desista: "The lowest-level mod is now a good one: with the Omen of Whittling, the next Chaos Orb would remove it."
    },
    metodo: 'Chaos Orb',
    dificuldade: 'Medium',
    custo: 'High, and with risk: the omen costs far more than the Chaos Orb, and without it the orb can remove the item\'s best mod.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Omen of Whittling", 1],
      ["Chaos Orb", 1]
    ],
    materiais: [
      'A Rare item with one mod clearly worse than the others',
      '{{chaos|Chaos Orbs}}',
      'Omen of Whittling, or Omen of Sinistral or Dextral Erasure'
    ],
    passos: [
      {
        titulo: 'Identify the bad mod',
        texto: 'Find out whether the bad mod is the lowest-level one on the item and whether it is a {{prefixo|prefix}} or a {{sufixo|suffix}}. The "level" here is the item level the mod requires, not the {{tier}} number, and the game does not show this number: paste the item on the Paste item screen, which shows the level of each mod and which one the omen would remove.',
        porque: 'This decides which omen protects the good mods. A T3 mod from one family can have a higher level than a T1 from another, so comparing only the tiers is misleading.'
      },
      {
        titulo: 'Choose the protection',
        texto: 'If the bad mod is the lowest-level one, activate an Omen of Whittling: the next Chaos Orb removes that mod, as long as no other mod ties with it in level. If it is not, use the Omen of Sinistral Erasure (removes only prefixes) or Dextral Erasure (removes only suffixes) to at least limit the side.',
        porque: 'Without an {{omen}}, the Chaos Orb can remove any mod on the item, including the best one.'
      },
      {
        titulo: 'Use the Chaos Orb',
        texto: 'Apply the {{chaos|Chaos Orb}}. It removes one mod and adds another random one.',
        sucesso: 'The bad mod is gone and a better one came in.',
        falha: 'The new mod is also bad. You can repeat, but first check whether it is still the lowest-level one. If two mods tie for the lowest level, the omen does not guarantee which one goes.'
      }
    ],
    erros: [
      'Using a Chaos Orb without an omen on an item that is already good. Without an omen, it can remove any mod, including the best ones.',
      'Confusing it with the Chaos Orb from the first game: here it replaces just one mod, not the whole item.'
    ],
    proximo: 'The Orb of Annulment removes a mod without adding another, and it also has omens to choose the side.'
  },

  {
    id: 'dessacrar',
    icone: "Preserved Rib",
    titulo: 'Choose a mod with Abyss bones',
    resumo: 'Desecrating an item adds a hidden mod. At the Well of Souls you see three options and keep one.',
    alvo: {
      quer: "A mod you pick out of three options, in the slot that was empty.",
      pronto: "One of the three options is a mod your build uses.",
      desista: "No option was good. Take the least bad one and stop: trying again means removing the desecrated mod, which is expensive."
    },
    metodo: 'Abyss',
    dificuldade: 'Medium',
    custo: 'Medium: one bone per item. Bones drop in the Abyss.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Preserved Rib", 1]
    ],
    materiais: [
      'A Rare item with an {{livre|open affix}}',
      'A {{osso|bone}} of the right type: Rib (armour), Collarbone (ring, amulet or belt) or Jawbone (weapons and quivers)',
      'Optional: Omen of Sinistral Necromancy or Omen of Dextral Necromancy, to choose the side',
      'Access to the {{poco|Well of Souls}}'
    ],
    passos: [
      {
        titulo: 'Check the open slot',
        texto: 'Hold Alt and see whether there is an {{livre|open affix}}. On body armour, helmets, gloves, boots and shields, the Abyss-exclusive mods are all {{sufixo|suffixes}}; according to guides, the bone can also offer regular mods, including prefixes.',
        porque: 'Only desecrate with an open slot. On a full item the bone still works, but the game text warns: "If modifiers are full then a random modifier is also removed". You lose a random mod, which may be the best one.'
      },
      {
        titulo: 'Choose the side, if you want',
        texto: 'If the item has an open slot on both sides, an {{omen}} decides where the mod goes: the Omen of Sinistral Necromancy makes the bone add only prefixes; the Omen of Dextral Necromancy, only suffixes. Activate it with a right-click before using the bone.',
        porque: 'This step is optional. Without an omen, the desecrated mod can land on any side that has room.'
      },
      {
        titulo: 'Use the bone',
        texto: 'Apply the {{osso|bone}} to the Rare item. It gains a desecrated mod that is still hidden.',
        porque: 'Gnawed bones only work on items up to ilvl 64. Ancient ones only roll mods of level 40 or higher.'
      },
      {
        titulo: 'Reveal at the Well of Souls',
        texto: 'Take the item to the {{poco|Well of Souls}}. It shows three mods and you choose one.',
        sucesso: 'One of the three options works for your build.',
        falha: 'None of the options is good. Choose the least bad one: an item only holds one desecrated mod at a time. To try again you need to remove that mod first, which is expensive: see the recipe for redoing the desecration.'
      }
    ],
    erros: [
      'Desecrating a full item: the bone removes a random mod to make room, and it may be a good one.',
      'Spending an expensive bone on an item you plan to replace soon. In the campaign, prefer Gnawed bones, which are cheap.'
    ],
    proximo: 'The Omen of Abyssal Echoes lets you reroll the three options, once. And the Omen of Light with an Orb of Annulment removes only the desecrated mod, freeing the item for another bone.'
  },

  {
    id: 'acabamento',
    icone: "Vaal Orb",
    titulo: 'Final gamble: sanctify or corrupt',
    resumo: 'With the item finished, you can risk one last gain: sanctifying only changes the numbers; corrupting can give an enchantment or an extra socket, or ruin the piece.',
    alvo: {
      quer: "An extra gain on a piece that is already finished: higher numbers (sanctify) or a corruption enchantment or extra socket (corrupt).",
      pronto: "Sanctify: the mods that matter went up or stayed the same. Corrupt: you got a useful enchantment or an extra socket, and the mods are still the same.",
      desista: "You have no spare piece and cannot go without this one. Both gambles are final and both can make the item worse."
    },
    metodo: 'Omen of Sanctification or Vaal Orb',
    dificuldade: 'Easy to do, risky',
    custo: 'Corrupting costs one Vaal Orb, which is cheap: the real cost is the risk. Sanctifying takes an Omen of Sanctification and a Divine Orb, which are far more expensive.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Vaal Orb", 1]
    ],
    moedasOpcao: { titulo: 'If you sanctify instead of corrupting', moedas: [["Omen of Sanctification", 1], ["Divine Orb", 1]] },
    materiais: [
      'A finished Rare item, with all the mods you want',
      'To corrupt: a Vaal Orb',
      'To sanctify: an Omen of Sanctification and a {{divine|Divine Orb}}'
    ],
    passos: [
      {
        titulo: 'Finish the item first',
        texto: 'Fill every affix, take {{qualidade|quality}} to the maximum, open the {{socket|sockets}} and place the runes. Only then think about the final gamble.',
        porque: 'The game text says most crafting methods do not work on a corrupted item or on a sanctified item. Whatever is missing after the gamble stays missing for good.'
      },
      {
        titulo: 'Pick one of the two gambles',
        texto: 'If the piece is already good and you only want better numbers, sanctify. If you want a corruption enchantment or an extra socket and accept losing the piece, corrupt.',
        porque: 'The game text says the same about both states: most crafting methods do not work on a corrupted item or on a sanctified item. According to guides, that includes one gamble after the other.'
      },
      {
        titulo: 'Lower-risk path: sanctify',
        texto: 'Activate the Omen of Sanctification (right click) and use a Divine Orb on the Rare item. Each mod has its value multiplied by something between 78% and 122%.',
        porque: 'The 78% to 122% range is the game text. The mods are never replaced, only the numbers change; according to guides, they can go past the tier maximum.',
        sucesso: 'The mods that matter went up.',
        falha: 'Some number dropped. There is no second try: the item is already sanctified.'
      },
      {
        titulo: 'Risky path: corrupt',
        texto: "Use the Vaal Orb on the item. According to Maxroll's corruption guide (updated for 1.0), on a Magic or Rare item the outcome is one of these: nothing happens; 1 to 3 mods are rerolled; the item gains a corruption enchantment, outside the six affixes; or a special outcome: a socket beyond the limit (helmet, gloves, boots, body armour, shield, focus and martial weapons) or quality above the maximum, up to 23% (wand and staff).",
        porque: 'The game does not publish the odds of each outcome, and the 1.0 patch notes mention no change to that list. The Paste item screen shows which enchantments your base accepts.',
        sucesso: 'You got a useful enchantment or an extra socket.',
        falha: 'The mods were rerolled or the numbers dropped. The item stays that way.'
      },
      {
        titulo: 'Optional: after corruption',
        texto: "A corrupted item still accepts three currencies. The Orb of Sacrifice upgrades the corruption enchantment, once only, and removes a random mod. The Vaal Siphoner, on rings, amulets and belts, siphons a random mod and improves the numbers of the others. The Architect's Orb changes the item unpredictably or destroys it.",
        porque: 'Those are the game texts. All of them cost a mod or risk the whole item: only worth it on a piece that already worked out and that you accept losing.'
      }
    ],
    erros: [
      'Corrupting before doing quality, sockets and runes.',
      'Gambling on the only piece you have for that slot.',
      'Mixing the two up: the Omen of Sanctification works with the Divine Orb, not with the Vaal Orb.',
      'Using a Vaal Infuser without knowing it can corrupt the item.'
    ],
    proximo: "The Vaal Infusers take quality up to 10% above the maximum, with a chance to corrupt. Hinekora's Lock shows the result of the next currency before you confirm, but it is extremely expensive."
  },
  {
    id: 'catalisadores',
    icone: "Flesh Catalyst",
    titulo: 'Strengthen rings and amulets with catalysts',
    resumo: 'Catalysts give quality to rings and amulets, increasing the mods of one type without touching anything else.',
    alvo: {
      quer: "Higher values on the mods of one type (life, resistances, damage and others) on a ring or amulet, without changing any mod.",
      pronto: "Quality reached the maximum (20% by default) and the numbers on mods of that type went up."
    },
    metodo: 'Catalysts',
    dificuldade: 'Very easy',
    custo: 'Medium: about twenty catalysts of the same type to reach 20%; the cost table has today\'s price. They come from Breach, through the Genesis Tree, and do not drop from monsters.',
    itens: ['acessorio'],
    objetivos: ['completar', 'vida-res'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Flesh Catalyst", 20]
    ],
    materiais: [
      'A ring or amulet you already use and plan to keep',
      'Several {{catalisador|catalysts}} of the same type, such as the Flesh Catalyst for life'
    ],
    passos: [
      {
        titulo: 'Choose the catalyst type',
        texto: 'See which mod on the item matters most. The Flesh Catalyst strengthens life mods; the Neural, mana mods; Xoph, Tul and Esh strengthen fire, cold and lightning; the Adaptive, attributes.',
        porque: 'Each {{catalisador|catalyst}} only affects one type of mod. Choose the one that covers the item\'s best mod.'
      },
      {
        titulo: 'Apply up to the maximum',
        texto: 'Use the catalysts on the ring or amulet until the {{qualidade|quality}} stops going up. The standard maximum is 20%.',
        porque: 'It is an upgrade with no risk: it does not replace, remove or roll any mod.',
        sucesso: 'The values of the mods of that type increased.'
      },
      {
        titulo: 'Do not mix types',
        texto: 'Applying a catalyst of another type replaces the previous quality. Stick to a single type per item.',
        falha: 'If you switch types, the old quality is lost and you start over.'
      },
      {
        titulo: 'Optional: use the quality to steer an Exalted Orb',
        texto: 'If the item still has an {{livre|open affix}}, activate the Omen of Catalysing Exaltation before using an {{exalted|Exalted Orb}}. The omen consumes all the catalyst quality and increases the chance of a mod of that type landing. Afterwards, apply the catalysts again.',
        porque: 'It only increases the chance, it does not guarantee it. Guides warn that it is not fully reliable.'
      }
    ],
    erros: [
      'Using them on a belt: catalysts work on rings and amulets.',
      'Spending them on a temporary item. Save them for pieces that will stay in the build.'
    ],
    proximo: 'The Omen of Catalysing Exaltation consumes the item\'s catalyst quality to increase the chance that the next Exalted Orb adds a mod of that type. For jewels there are Refined catalysts, which work the same way.'
  },
  {
    id: 'essence-resistencia',
    icone: "Essence of Insulation",
    titulo: 'Guaranteed resistance with essences',
    resumo: 'Each element has its own essence: Insulation for fire, Thawing for cold and Grounding for lightning. They work on armour, belts, rings and amulets.',
    alvo: {
      quer: "The resistance your build is missing (suffix, guaranteed by the essence) and life (prefix).",
      pronto: "Life and two resistances make a good piece for the campaign and early maps.",
      desista: "The Exalted Orbs brought bad mods. Stop: what the essence guaranteed is still there, and the piece may do as it is."
    },
    metodo: 'Essences',
    dificuldade: 'Easy',
    custo: 'Low to medium: one essence and 1 to 3 Exalted Orbs per attempt.',
    itens: ['acessorio', 'armadura', 'botas'],
    objetivos: ['resistencias', 'vida-res'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Natural fire resistance', classe: 'Rings', base: 'Iron Ring', familia: 'FireResistance' }
    ],
    moedas: [
      ["Orb of Transmutation", 1],
      ["Orb of Augmentation", 1],
      ["Essence of Insulation", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Several white {{base|bases}} with a high {{ilvl|item level}}',
      '{{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'The essence of the element you are missing: Insulation (fire), Thawing (cold) or Grounding (lightning)',
      'A few {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Find out which resistance is missing',
        texto: 'Open the character sheet. The goal is 75% in fire, cold and lightning. Choose the essence of the lowest element.',
        porque: 'On armour, a {{runa|rune}} solves the same problem for less. The essence pays off on rings, amulets and belts, which have no {{socket|sockets}}.'
      },
      {
        titulo: 'Prepare a Magic item with life',
        texto: 'Use {{transmutation|Transmutation}} and {{augmentation|Augmentation}} on several bases. You want life in the {{prefixo|prefix}} and the {{sufixo|suffix}} without the resistance the essence will give.',
        porque: 'The resistance is a suffix. By looking for life first, the Rare item starts out with the two main mods already.'
      },
      {
        titulo: 'Use the essence',
        texto: 'Apply the {{essence}} to the Magic item. It becomes Rare with the resistance guaranteed: 11% to 15% on the Lesser, 21% to 25% on the normal and 31% to 35% on the Greater.',
        sucesso: 'The item ended up with life and the resistance that was missing.'
      },
      {
        titulo: 'Fill it with Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, going after one more resistance.',
        sucesso: 'Two resistances and life make a good accessory for the campaign and the start of maps.',
        falha: 'If you get bad mods, stop. It cannot be undone.'
      }
    ],
    erros: [
      'Using the essence on a Magic item with two bad mods: it keeps what is already on the item.',
      'Spending an essence on armour when a rune would give the same resistance.'
    ],
    proximo: 'The Essence of Ruin does the same for chaos resistance, with lower values.'
  },

  {
    id: 'arma-elemental',
    icone: "Essence of Flames",
    titulo: 'Elemental weapon with essences',
    resumo: 'The Flames, Ice and Electricity essences guarantee added fire, cold or lightning damage on the weapon.',
    alvo: {
      quer: "Added damage of one element (prefix, guaranteed by the essence) plus more mods that raise damage, such as another element or attack speed (suffix).",
      pronto: "The damage per second shown on the weapon beats your current weapon.",
      desista: "The Magic item already has the essence's element, or the Exalted Orbs brought mods that do not raise damage."
    },
    metodo: 'Essences',
    dificuldade: 'Easy',
    custo: 'Low to medium: common currency, one essence and a few Exalted Orbs per attempt.',
    itens: ['arma'],
    objetivos: ['elemental'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Added fire damage (two-handed)', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalFireDamage' },
      { titulo: 'Percent elemental damage', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'IncreasedWeaponElementalDamagePercent' }
    ],
    moedas: [
      ["Blacksmith's Whetstone", 4],
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Essence of Flames", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Several white {{base|bases}} of the weapon your build uses, of the highest type available',
      '{{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'Essence of Flames (fire), Ice (cold) or Electricity (lightning)',
      'A few {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Look for elemental damage on the Magic item',
        texto: 'Use {{transmutation|Transmutation}} and {{augmentation|Augmentation}}. You want a second added element, "increased Elemental Damage with Attacks" or attack speed.',
        porque: 'A strong elemental weapon stacks several elemental damage mods. The three added elements and percent elemental damage are all {{prefixo|prefixes}}, and only three fit.',
        sucesso: 'One of these mods with a good value, without the element the essence will give.',
        falha: 'Move on to the next base.'
      },
      {
        titulo: 'Use the essence of the element',
        texto: 'Apply the {{essence}} to the Magic item. It becomes Rare with the damage of that element guaranteed.',
        porque: 'The normal Essence of Flames adds 20–24 to 32–37 fire damage on one-handed weapons and 27–34 to 41–52 on two-handed weapons. The Greater nearly doubles that.'
      },
      {
        titulo: 'Fill it with Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, going after more elemental damage or attack speed.',
        sucesso: 'Damage per second went up compared to your current weapon.',
        falha: 'If you get useless mods, stop and start over on another base.'
      },
      {
        titulo: 'Socket elemental runes',
        texto: 'On weapons, the Desert, Glacial and Storm {{runa|runes}} add fire, cold and lightning damage.',
        sucesso: 'The runes are in.'
      },
      {
        titulo: 'Raise quality last',
        texto: 'Use Blacksmith\'s Whetstones until {{qualidade|quality}} stops going up. On a weapon, quality only raises physical damage; if yours has almost none, skip this step.',
        sucesso: 'Weapon finished.'
      }
    ],
    erros: [
      'Mixing physical and elemental damage on the same weapon without the build calling for it.',
      'Using the essence of an element the Magic item already has.'
    ],
    proximo: 'With a bigger budget, the Omen of Sinistral Exaltation steers the Exalted Orbs to the prefixes, where all the elemental damage is.'
  },

  {
    id: 'anular',
    icone: "Orb of Annulment",
    titulo: 'Remove a mod to open a slot',
    resumo: 'The Orb of Annulment removes a random mod. With an omen, it removes only from one side of the item.',
    alvo: {
      quer: "An empty slot where the bad mod was, with the good mods untouched.",
      pronto: "The bad mod is gone. The open slot takes an Exalted Orb.",
      desista: "A good mod was removed. Judge the item as it stands before spending more on it."
    },
    metodo: 'Annulment',
    dificuldade: 'Medium',
    custo: 'High, and with risk: the orb on its own can remove the best mod, and the omens that control it are expensive.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Orb of Annulment", 1],
      ["Omen of Dextral Annulment", 1],
      ["Exalted Orb", 1]
    ],
    materiais: [
      'A full Rare item with one bad mod',
      '{{annulment|Orbs of Annulment}}',
      'Omen of Sinistral Annulment (prefixes) or Omen of Dextral Annulment (suffixes)',
      '{{exalted|Exalted Orbs}} to fill the opened slot'
    ],
    passos: [
      {
        titulo: 'See which side the bad mod is on',
        texto: 'Hold Alt, or use the Paste item screen. Count how many good mods there are on the same side as the bad one.',
        porque: 'The omen limits the side, but does not choose the mod. If the side has one bad mod and two great ones, the orb can take any of the three, and two of them are the ones you want to keep. The game does not disclose the odds.'
      },
      {
        titulo: 'Activate the omen for the right side',
        texto: 'Right-click the {{omen}}: Sinistral Annulment removes only prefixes, Dextral Annulment removes only suffixes.',
        porque: 'Without an omen, the {{annulment|Orb of Annulment}} picks among all the mods on the item.'
      },
      {
        titulo: 'Use the Orb of Annulment',
        texto: 'Apply the orb. A mod on that side is removed and the slot is open.',
        sucesso: 'The bad mod is gone. Fill the slot with an {{exalted|Exalted Orb}}.',
        falha: 'A good mod is gone. The slot is open all the same: use an Exalted Orb and judge whether the item is still worth using.'
      }
    ],
    erros: [
      'Using it on a side where all the mods are good, just because the item is full.',
      'Forgetting that fractured mods are not removed, which changes the odds.'
    ],
    proximo: 'The Omen of Light makes the Orb of Annulment remove only desecrated mods.'
  },

  {
    id: 'essence-perfeita',
    icone: "Perfect Essence of the Body",
    titulo: 'Special mod with a Perfect Essence',
    resumo: 'Perfect Essences work on Rare items: they remove a random mod and add a special mod that does not appear any other way.',
    alvo: {
      quer: "The special mod of the Perfect Essence in place of a weak mod.",
      pronto: "The mod that left was one of the weak ones.",
      desista: "A good mod was removed. Decide whether the trade was worth it: an item holds only one essence mod, so there is no second try."
    },
    metodo: 'Essences',
    dificuldade: 'Medium',
    custo: 'High, and risky: the essence removes a random mod before adding its own, and the omen that protects one side usually costs far more than the essence.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Perfect Essence of the Body", 1],
      ["Omen of Dextral Crystallisation", 1]
    ],
    materiais: [
      'A Rare item of a type the Perfect Essence accepts',
      'The Perfect Essence you want',
      'Omen of Sinistral or Dextral Crystallisation, to protect one of the sides'
    ],
    passos: [
      {
        titulo: 'Choose the essence by item type',
        texto: 'Each Perfect Essence only works on certain item types; hover over its name to see which. Examples: Body gives 8% to 10% maximum life on body armour; Battle gives +2 or +3 levels to attack skills on weapons; Sorcery gives +2 on a wand or +3 on a staff to spell skills.',
        porque: 'These are different mods from the ones the normal version of the same essence guarantees.'
      },
      {
        titulo: 'Protect one side with the omen',
        texto: 'Activate the {{omen}} with a right-click: Sinistral Crystallisation makes the essence remove only prefixes, Dextral Crystallisation only suffixes.',
        porque: 'The Perfect Essence removes a random mod. The omen guarantees that the mods on the other side stay intact.'
      },
      {
        titulo: 'Use the Perfect Essence',
        texto: 'Apply the {{essence}} to the Rare item. One mod is removed and the guaranteed mod is added.',
        sucesso: 'A weak mod was removed and the special mod was added.',
        falha: 'A good mod was removed. The special mod was added all the same: judge whether the swap was worth it.',
        porque: 'An item only holds one mod of this kind (the game calls it "crafted"). You cannot stack two Perfect Essences on the same item.'
      }
    ],
    erros: [
      'Using it without an omen on an item with several good mods.',
      'Confusing it with normal essences, which work on Magic items.'
    ],
    proximo: 'Three identical essences become one of the next level at the Forgemaster\'s Bench, but only up to Greater: Perfect ones do not come from the bench. The Expedition {{alloy|Alloys}} follow the same steps, with the same omens: Runic Alloy, Adaptive Alloy, Protective Alloy, Expansive Alloy, Swift Alloy, Cyclonic Alloy, Prismatic Alloy, Mystic Alloy, Sovereign Alloy, Celestial Alloy, Transcendent Alloy, The Runebinder\'s Alloy, The Runefather\'s Alloy. Hover over each name to see the mod.'
  },

  {
    id: 'fraturar',
    icone: "Fracturing Orb",
    titulo: 'Lock a mod with a Fracturing Orb',
    resumo: 'The Fracturing Orb locks a random mod on the item forever. After that, you can change the others without fear of losing it.',
    alvo: {
      quer: "The item's best mod locked forever (fractured).",
      pronto: "The mod that got locked is the excellent one. You can now change the others without risk of losing it.",
      desista: "A bad mod got locked: it never leaves. The item is only worth keeping if the locked mod is at least decent."
    },
    metodo: 'Fracturing Orb',
    dificuldade: 'Advanced',
    custo: 'Very high: the Fracturing Orb is one of the most expensive currencies, and which mod gets locked is random.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Fracturing Orb", 1],
      ["Chaos Orb", 10]
    ],
    materiais: [
      'A Rare item with exactly 4 mods that can be fractured, at least 1 of them excellent',
      'A Fracturing Orb',
      '{{chaos|Chaos Orbs}} and {{exalted|Exalted Orbs}} to redo the rest'
    ],
    passos: [
      {
        titulo: 'Prepare an item with 4 mods',
        texto: 'The Fracturing Orb requires a Rare with at least 4 mods that can be fractured, and it does not work on an item that already has a fractured mod. With exactly 4, the orb has the smallest possible number of mods to choose from.',
        porque: 'Each extra mod on the item is one more wrong option for the orb to choose. The game does not disclose the odds. Desecrated mods cannot be fractured and do not count toward the 4.'
      },
      {
        titulo: 'Use the Fracturing Orb',
        texto: 'Apply the orb. A random mod is fractured and stays locked on the item.',
        sucesso: 'It locked the excellent mod. Now it can no longer be removed.',
        falha: 'It locked another mod. The item may still be usable if the locked mod is reasonable; if it is bad, the investment was lost.'
      },
      {
        titulo: 'Redo the other mods',
        texto: 'With the good mod locked, use {{chaos|Chaos Orbs}} to change the rest and {{exalted|Exalted Orbs}} to fill open slots. The fractured mod is never removed.',
        porque: 'With the main mod locked, you can keep trying on the same item with no risk of losing it. In this league, {{forgemark|Forgemarks}} also create fractured mods.'
      }
    ],
    erros: [
      'Using it on an item with 5 or 6 mods, which lowers the chance of hitting the right one.',
      'Trying this before mastering the cheaper recipes. The loss from a mistake is large.'
    ],
    proximo: 'Desecrated mods cannot be fractured. If the idea is to use an Abyss bone on the same item, fracture first.'
  },

  {
    id: 'forgemark',
    icone: "Crimson Iron",
    fase: 'campanha',
    titulo: 'Swap a bad mod for a fractured one with a Forgemark',
    resumo: 'The Conquerors of Wraeclast league mechanic: you mark the mod you do not want, reforge at the bench, and it becomes a new mod, rolled at random and locked on the item for good. The basic material is cheap and only works on items up to item level 64.',
    alvo: {
      quer: "Swap the worst mod on the item for another on the same side, without spending a Chaos Orb or risking the good mods.",
      pronto: "The new mod suits your build. It stays fractured: no currency removes or changes it.",
      desista: "The new mod came out bad. It is fractured too and never leaves: the item now has a slot lost for good. That is why you use this on a cheap item."
    },
    metodo: 'Forgemark',
    dificuldade: 'Easy',
    custo: 'Low with the basic material, which only works up to item level 64. Greater and Perfect work at any item level and cost far more.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['baixo', 'medio'],
    moedas: [
      ["Scarlet Hide", 1]
    ],
    moedasOpcao: {
      titulo: 'With a Greater Forgemark, for a high item level item',
      moedas: [
        ["Incurable Hide", 1]
      ]
    },
    materiais: [
      'A Rare item with no {{fraturado|fractured}} mod and one mod you do not want',
      'The material for the item type: Crimson Iron (weapons and quivers), Scarlet Hide (armour and belts) or Vermilion Gold (rings and amulets)',
      'Access to the league\'s Reforging Bench'
    ],
    passos: [
      {
        titulo: 'Check the item',
        texto: 'Paste the item into the Paste item screen. It must not have a {{fraturado|fractured}} mod: the game refuses the {{forgemark|Forgemark}} in that case. For the basic material, the {{ilvl|item level}} must be 64 or lower.',
        porque: 'The limit of 64 comes from the game data and matches a player report. Above that, only the Greater materials (Sanguine Iron, Incurable Hide, Auric Gold) and the Perfect ones (Sovereign Iron, Undying Hide, Eternal Gold) work.'
      },
      {
        titulo: 'Choose the mod that will go',
        texto: 'Pick the worst mod on the item. The mark stays on the same side: marking a {{sufixo|suffix}} gives a new suffix, marking a {{prefixo|prefix}} gives a new prefix.',
        porque: 'The marked mod disappears at once and does not come back. Mark a mod you would already write off.'
      },
      {
        titulo: 'Apply the material',
        texto: 'Right-click the material, click the item and then the chosen mod. A "Forgemark" line appears in its place. If you paste the item into the site at this point, it shows the mark and tells you to reforge.',
        porque: 'Until the mark is reforged, that slot gives no bonus at all.'
      },
      {
        titulo: 'Reforge at the bench',
        texto: 'Open the Reforging Bench, place the item and use Reforge. The mark becomes a new {{fraturado|fractured}} mod, rolled from the mods the item accepts. In this site\'s test, the bench charged nothing.',
        sucesso: 'A useful mod came out, now locked on the item. You can go on crafting the other mods without fear of losing it.',
        falha: 'A bad or low-tier mod came out. It stays on the item for good. One player reported three bottom-tier results in a row with the basic material.'
      }
    ],
    erros: [
      'Using it on the best item you own: the result is a random roll and there is no undo.',
      'Marking a good mod hoping it comes back better: the new mod is any mod from the item\'s list, not the same one.',
      'Using another currency on the item before reforging: the site does not know what a Chaos Orb, an Orb of Annulment or essences do to the mark.',
      'Buying the basic material for an item above item level 64.',
      'Mixing it up with the Upgrading Forgemark (Sanguar Resin, Sanguar Thread or Sanguar Oil; called Crimson Copper, Crimson Leather and Crimson Silver until patch 1.0.0c), which only exists in Acts 1 and 2, works up to item level 35 and raises the tier of the marked mod instead of swapping it.'
    ],
    proximo: 'This recipe comes from the game text and data, the league tutorial and three real items from the site owner. One of them is a pair of item level 53 gloves pasted before and after reforging: the mark was on a suffix and became a fractured suffix, the other four mods did not change and the bench charged nothing. Greater, Perfect and Bloodvial were not tested. An item can take more than one mark before reforging.'
  },
  {
    id: 'osso-campanha',
    icone: "Gnawed Rib",
    titulo: 'Choose a mod during the campaign with a cheap bone',
    resumo: 'Gnawed bones cost little and work on items up to item level 64. During the campaign, they are the cheapest way to choose one mod out of three instead of rolling one at random.',
    alvo: {
      quer: "A mod that covers what you are missing right now, usually a resistance or life, picked out of three options.",
      pronto: "One of the options covers what was missing.",
      desista: "No option was good. Take the least bad one and keep playing: in the campaign the piece gets replaced within a few levels."
    },
    fase: 'campanha',
    metodo: 'Abyss',
    dificuldade: 'Easy',
    custo: 'Low: one Gnawed bone per item, plus a few Exalted Orbs. The cost table below has today\'s prices.',
    itens: TODOS,
    objetivos: ['completar', 'vida-res', 'resistencias'],
    orcamentos: ['baixo'],
    moedas: [
      ["Gnawed Rib", 1]
    ],
    materiais: [
      'A Rare item of {{ilvl|item level}} 64 or lower, with an {{livre|open affix}}',
      'A Gnawed {{osso|bone}} of the right type: Gnawed Rib (armour), Gnawed Collarbone (ring, amulet or belt) or Gnawed Jawbone (weapons and quivers)',
      'Access to the {{poco|Well of Souls}}, unlocked in Act 2'
    ],
    passos: [
      {
        titulo: 'Check the item level and the open slot',
        texto: 'Hold Alt over the Rare item. The {{ilvl|item level}} must be 64 or lower, and the item must have at least one {{livre|open affix}}. If in doubt, paste the item on the Paste item screen.',
        porque: 'Gnawed bones do not work on items above item level 64. Above that, the equivalent bone is the Preserved one, which costs several times more.'
      },
      {
        titulo: 'Use the Gnawed bone',
        texto: 'Apply the {{osso|bone}} to the item. It gains a desecrated mod that is still hidden.',
        porque: 'An Exalted Orb rolls one random mod and that is it. The bone lets you choose among three.'
      },
      {
        titulo: 'Reveal at the Well of Souls',
        texto: 'Take the item to the {{poco|Well of Souls}} and choose one of the three mods shown.',
        sucesso: 'One of the options covers what was missing, such as a resistance or life.',
        falha: 'No option is good. Keep the least bad one: during the campaign the item will be replaced in a few levels.'
      },
      {
        titulo: 'Finish with Exalted Orbs and runes, if it is worth it',
        texto: 'If there is still an open slot and the item is going to stay with you for a while, use an {{exalted|Exalted Orb}}. Socket {{runa|runes}} into the {{socket|sockets}} for what is still missing.',
        porque: 'During the campaign, Exalted Orbs are also your money. Spend them on pieces you will use for several levels, such as your weapon.'
      }
    ],
    erros: [
      'Filling the item with Exalted Orbs before the bone: with no open slot, the bone removes a random mod to get in. Check the open slots first.',
      'Saving Gnawed bones for the endgame. They only work up to item level 64.'
    ],
    proximo: 'In maps, the same method continues with Preserved bones, which have no item level limit, and with omens that choose the side of the mod.'
  },

  {
    id: 'vida-res-completa',
    icone: "Greater Essence of the Body",
    titulo: 'Life and resistances piece from start to finish',
    resumo: 'The route that version 1.0 guides teach: find two good mods on the Magic item, guarantee the third with a Greater Essence, fill with Exalted Orbs and finish by choosing the last mod with a bone.',
    alvo: {
      quer: "Life (prefix) and two or three resistances (suffixes), with one mod guaranteed by the Greater Essence and the last one picked with a bone.",
      pronto: "Four or more useful mods. To see the tier of each, paste the item into the Paste item screen.",
      desista: "The Magic item has only one good mod, or two bad mods in a row came from the Exalted Orbs. Do not spend the bone on a piece you will not use."
    },
    metodo: 'Essences and Abyss',
    dificuldade: 'Medium',
    custo: 'Medium: one Greater Essence, two Exalted Orbs and one Preserved bone per attempt.',
    itens: ['armadura', 'botas', 'acessorio'],
    objetivos: ['vida-res'],
    orcamentos: ['medio'],
    tiers: [
      {
        titulo: 'Natural life on body armour',
        classe: 'Body Armours',
        base: 'Rusted Cuirass',
        familia: 'IncreasedLife'
      },
      {
        titulo: 'Natural fire resistance',
        classe: 'Rings',
        base: 'Iron Ring',
        familia: 'FireResistance'
      }
    ],
    moedas: [
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Greater Essence of Insulation", 1],
      ["Exalted Orb", 2],
      ["Preserved Rib", 1]
    ],
    materiais: [
      'Several white {{base|bases}} with a high {{ilvl|item level}}',
      '{{transmutation|Orbs of Transmutation}} and {{augmentation|Orbs of Augmentation}}',
      'A Greater Essence for the mod that will be missing: Greater Essence of the Body (life), or Greater Essence of Insulation, Thawing or Grounding (fire, cold or lightning resistance)',
      'Two {{exalted|Exalted Orbs}}',
      'A Preserved {{osso|bone}} of the right type: Preserved Rib (armour) or Preserved Collarbone (ring, amulet or belt)'
    ],
    passos: [
      {
        titulo: 'Find a Magic item with two good mods',
        texto: 'Use {{transmutation|Transmutation}} and {{augmentation|Augmentation}} on several bases until a Magic item ends up with two mods you want: for example, life as the {{prefixo|prefix}} and a resistance as the {{sufixo|suffix}}.',
        porque: 'It is the cheapest stage of the craft, so this is where you keep trying. The guides recommend only moving on with two good mods, not with one.',
        sucesso: 'Two useful mods with a good {{tier}}. Set the item aside.',
        falha: 'Only one good mod or none. Move on to the next base.'
      },
      {
        titulo: 'Guarantee the third mod with the Greater Essence',
        texto: 'Apply the {{essence}} for the missing mod to the Magic item. If the item already has life, use a resistance one; if it already has the resistance, use the Greater Essence of the Body.',
        porque: 'The essence plays the role of the Regal Orb, but with a mod you choose. The Greater Essence of the Body does not work on rings: hover over the essence\'s name to see where it works.'
      },
      {
        titulo: 'Use two Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, leaving one {{livre|open affix}} for the bone.',
        sucesso: 'At least one more useful mod came in.',
        falha: 'Two bad mods in a row. Stop here and judge whether the piece is already usable; do not spend the bone on an item you will not use.'
      },
      {
        titulo: 'Finish by choosing the last mod with a bone',
        texto: 'Apply the Preserved {{osso|bone}} and reveal at the {{poco|Well of Souls}}, choosing one of the three mods.',
        porque: 'Leaving the bone for last makes the choice among three happen when you already know what the item needs.',
        sucesso: 'Piece finished. On armour, socket {{runa|runes}}; on rings and amulets, use {{catalisador|catalysts}}.'
      }
    ],
    erros: [
      'Moving on with a Magic item that has only one good mod, out of haste.',
      'Filling the item with Exalted Orbs and leaving no open slot for the bone.',
      'Using a Preserved bone on an item of item level 64 or lower: there the Gnawed one does the same for much less.'
    ],
    proximo: 'With a bigger budget, the Exaltation omens choose the side for Exalted Orbs, and the Necromancy ones choose the side for the bone.'
  },

  {
    id: 'converter-resistencia',
    icone: "Blazing Flux",
    titulo: 'Change the element of a resistance with Flux',
    resumo: 'Flux turns one resistance on the item into another, of the element you need. It is for making use of a good piece that came with the wrong resistance.',
    alvo: {
      quer: "The same piece with the resistance of the element you are missing, at the same tier.",
      pronto: "The resistance changed to the right element.",
      desista: "The item has two elemental resistances and the Flux changed the wrong one. Check what it has now before using another."
    },
    metodo: 'Flux',
    dificuldade: 'Easy',
    custo: 'Low: one Flux per change.',
    itens: ['armadura', 'botas', 'acessorio'],
    objetivos: ['resistencias', 'completar'],
    orcamentos: ['baixo', 'medio'],
    moedas: [
      ["Blazing Flux", 1]
    ],
    materiais: [
      'A good Magic or Rare item, with an elemental resistance that is not the one you need',
      'The Flux of the element you want: Blazing Flux (fire), Chilling Flux (cold), Crackling Flux (lightning) or Void Flux (chaos)'
    ],
    passos: [
      {
        titulo: 'See which resistance is missing',
        texto: 'Open the character sheet. The goal is 75% in fire, cold and lightning. Find out which one is low and which one you have to spare.',
        porque: 'Pieces with the "wrong" resistance for most people tend to be cheaper on {{trade}}. With Flux, they work just the same.'
      },
      {
        titulo: 'Choose an item with only one resistance',
        texto: 'Prefer an item that has only one elemental resistance, the one you want to change.',
        porque: 'Flux transforms a random resistance among the ones it accepts. If the item has two, it may change the one you wanted to keep.'
      },
      {
        titulo: 'Use the Flux',
        texto: 'Apply the Flux to the item. The resistance becomes an equivalent one of the Flux\'s element.',
        sucesso: 'The item now gives the resistance that was missing, with the same {{tier}}.',
        falha: 'The Flux changed the other resistance. You can use another Flux, but first check what the item has now.'
      }
    ],
    erros: [
      'Using it on an item with two elemental resistances without accepting the risk of changing the wrong one.',
      'Paying a lot for a piece with the exact resistance when the same piece with another element costs less.'
    ],
    proximo: 'Void Flux turns an elemental resistance into chaos resistance, which is harder to get.'
  },

  {
    id: 'botas-compradas',
    icone: "Essence of Haste",
    titulo: 'High movement speed boots from a bought base',
    resumo: 'Instead of rolling for speed on dozens of boots, buy Magic boots that already have high movement speed and finish the craft on them.',
    alvo: {
      quer: "High movement speed (prefix, already on the boots you buy), life (prefix, guaranteed by the essence) and resistances (suffixes).",
      pronto: "Speed, life and one or two resistances.",
      desista: "The Exalted Orbs brought bad mods. Speed and life already make usable boots: think before spending more."
    },
    metodo: 'Trade and essences',
    dificuldade: 'Easy',
    custo: 'Medium: the Magic boots, one Greater Essence, Exalted Orbs and a bone.',
    itens: ['botas'],
    objetivos: ['velocidade'],
    orcamentos: ['medio', 'alto'],
    tiers: [
      {
        titulo: 'Movement speed',
        classe: 'Boots',
        base: 'Iron Greaves',
        familia: 'MovementVelocity'
      }
    ],
    moedas: [
      ["Greater Essence of the Body", 1],
      ["Exalted Orb", 2],
      ["Preserved Rib", 1]
    ],
    materiais: [
      'Magic boots with movement speed, bought on {{trade}}: {{ilvl|item level}} 82 to reach 35%, or 65 for 30%',
      'A Greater Essence: Greater Essence of the Body (life) or a resistance one',
      '{{exalted|Exalted Orbs}}',
      'A Preserved Rib'
    ],
    passos: [
      {
        titulo: 'Buy the Magic boots',
        texto: 'On {{trade}}, search for boots of Magic rarity with movement speed and the item level you want. If you can, pick a pair that also has a resistance as the {{sufixo|suffix}}.',
        porque: 'No Greater Essence guarantees movement speed, so it needs to be on the boots already. Magic boots with this mod tend to be cheap, because many people sell them instead of finishing the craft.'
      },
      {
        titulo: 'Guarantee life with the Greater Essence',
        texto: 'Apply the Greater Essence of the Body. The boots become Rare, keep the speed and gain 100 to 119 life.',
        porque: 'If the boots already have life, use a resistance Greater Essence instead.'
      },
      {
        titulo: 'Use Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, one at a time, looking for resistances, leaving one {{livre|open affix}} for the bone.',
        sucesso: 'One or two good resistances.',
        falha: 'Bad mods. Speed and life already make usable boots; judge before spending more.'
      },
      {
        titulo: 'Finish with a bone and runes',
        texto: 'Use the Preserved Rib, reveal at the {{poco|Well of Souls}} and choose one of the three mods. Then socket a resistance {{runa|rune}}.',
        sucesso: 'Boots finished.'
      }
    ],
    erros: [
      'Buying the boots without checking the item level: it is what sets how high the speed can go.',
      'Buying Rare boots with speed and bad mods thinking you can wipe them. You cannot.'
    ],
    proximo: 'To make the base yourself, the Perfect Orb of Transmutation and the Perfect Orb of Augmentation only roll mods of level 70 or higher on bases with a high item level.'
  },

  {
    id: 'refazer-dessacracao',
    icone: "Omen of Light",
    titulo: 'Redo a bad desecrated mod',
    resumo: 'The Omen of Light makes the Orb of Annulment remove only the desecrated mod. With the slot back, the item accepts another bone. It is expensive: only worth it on a very good piece.',
    alvo: {
      quer: "A desecrated mod better than the current one, without touching the other mods.",
      pronto: "One of the three new options is better than the previous one.",
      desista: "Set a spending limit before you start: each attempt costs the omen, the Orb of Annulment and another bone."
    },
    metodo: 'Abyss and omens',
    dificuldade: 'Advanced',
    custo: 'High: the Omen of Light costs much more than the bone.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Omen of Light", 1],
      ["Orb of Annulment", 1],
      ["Preserved Rib", 1]
    ],
    materiais: [
      'A very good Rare item, with a bad desecrated mod',
      'An Omen of Light',
      'An {{annulment|Orb of Annulment}}',
      'A new {{osso|bone}} of the right type'
    ],
    passos: [
      {
        titulo: 'Confirm that it is worth it',
        texto: 'Compare the cost of this recipe, in the table below, with the price of a similar piece on {{trade}}. Only go ahead if the item\'s other mods are hard to repeat.',
        porque: 'An item only holds one desecrated mod at a time. Removing the one that is there is the only way to use another bone.'
      },
      {
        titulo: 'Activate the Omen of Light',
        texto: 'Right-click the {{omen}} in your inventory.',
        porque: 'With it active, the next Orb of Annulment removes only desecrated mods. The other mods stay intact.'
      },
      {
        titulo: 'Use the Orb of Annulment',
        texto: 'Apply the {{annulment|Orb of Annulment}} to the item. The desecrated mod is removed and the slot is open.',
        sucesso: 'The item has an {{livre|open affix}} again and no desecrated mod.'
      },
      {
        titulo: 'Desecrate again',
        texto: 'Use the new {{osso|bone}} and reveal at the {{poco|Well of Souls}}.',
        sucesso: 'One of the three options is better than the previous one.',
        falha: 'The options were bad again. Repeating costs the same: decide beforehand how much you are willing to spend.'
      }
    ],
    erros: [
      'Using the Orb of Annulment without activating the omen: it removes a random mod.',
      'Doing this on a mediocre item. It is almost always cheaper to start over on another base.'
    ],
    proximo: 'The Omen of Abyssal Echoes, active at the moment of revealing, lets you reroll the three options once.'
  }
];

// What changed on the site, newest first. Same structure as js/data.js.
const NOVIDADES = [
  { data: '2026-12-19', titulo: "Plan with Alloys and Liquid Emotions", mudancas: [
    "Plan has a new choice, \"Guaranteed mod\": the mod from an Alloy (on equipment) or from a Liquid Emotion (on jewels). The plan gains the step that replaces a random mod with it, at the point where the fewest good mods are at risk.",
    "The step says how many of the mods that can be removed are mods you want to keep, and when the Crystallisation omen lowers that count. It is a count, not a chance.",
    "The guaranteed mod counts as crafted: with one chosen, the plan stops using essences.",
    "The site now knows which side (prefix or suffix) each Alloy's mod takes on each item class, from the poe2db table. None of this has been tested in game."
  ] },
  { data: '2026-12-19', titulo: "More of the game in Paste item, and jewels in Plan", mudancas: [
    "Alloys: on a Rare item, they show up in the same list as Perfect Essences, with each one's guaranteed mod for the item type and the omens that choose the side of the mod removed.",
    "Sockets: the option to socket runes now lists every augment that fits the item (runes, soul cores and idols), with effect and price.",
    "New options: Bloodvials (item level 65 or higher), Omen of Putrefaction, Omen of the Blessed, Greater and Perfect Regal Orb, Orb of Chance on Normal items with both omens, and flask quality.",
    "Unique items: the site shows the few currencies that work on them (Divine Orb, Vaal Orb and Vaal Cultivation Orb).",
    "Plan accepts jewels, with the 2 prefix and 2 suffix limit. A jewel plan uses only regular currency: the jewel bone and Liquid Emotions stay in Paste item.",
    "None of this has been tested in game. Where the site has no source (for example, which mods each Bloodvial gives), the text says so."
  ] },
  { data: '2026-12-19', titulo: "The right catalyst, Abyss lord omens and jewels", mudancas: [
    "Paste item: on a ring, amulet or jewel copied with Ctrl+Alt+C, the site shows which catalysts match the mods on the item and how many mods each one increases, with today's price.",
    "Paste item and Plan: when the Abyss mod you want belongs to Kurgal, Amanamu or Ulaman, the bone step shows the omen that guarantees a mod from that lord, with the count of that lord's mods on the base.",
    "Jewels in Paste item: the 2 prefix and 2 suffix limit, the jewel bone (with the warning that the jewel can be destroyed), the Liquid Emotions that work on the gem with each one's mod, the jewel Forgemark and Refined catalysts. Plan still does not build plans for jewels.",
    "Pasted Waystones, tablets, relics and gems: the site now says it does not cover them instead of listing equipment options.",
    "The owner pasted a real Rare jewel: the site was reading the instruction line at the end (\"Place into an allocated Jewel Socket...\") as one more mod. Fixed; the jewel has 2 prefixes and 2 suffixes, as guides say.",
    "None of this has been tested in game; each option says where its information comes from."
  ] },
  { data: '2026-12-16', titulo: "Patch 1.0.0c: three materials were renamed", mudancas: [
    "The Upgrading Forgemark materials have new names: Crimson Copper is now Sanguar Resin, Crimson Leather is now Sanguar Thread and Crimson Silver is now Sanguar Oil. Only the name and the picture changed. The site already uses the new names and pictures.",
    "The rest of the patch was checked and does not change any recipe."
  ] },
  { data: '2026-12-14', titulo: "The site now suggests Forgemarks", mudancas: [
    "Paste item: when the item accepts it, there is an option to replace a mod you choose with a random fractured one, with the right material for the item class, today's price and the count of competing mods.",
    "On campaign items (up to item level 35), Paste item and Plan show the Upgrading Forgemark, which raises the tier of a mod that stays.",
    "Each suggestion says what has been tested (only the basic Forgemark, on a suffix) and warns when not to use it: the new mod never leaves."
  ] },
  { data: '2026-12-13', titulo: "Forgemark: before and after", mudancas: [
    "The owner pasted the same gloves before and after reforging: the suffix mark became a fractured suffix and the other mods did not change. The Forgemark recipe records this."
  ] },
  { data: '2026-12-13', titulo: "Paste the item after each step", mudancas: [
    "At the end of the plan, paste the item as it is now: Plan says what landed, what is missing and what came without being asked for, and rebuilds the plan from it.",
    "When more than one requested mod has an essence, the plan guarantees the one on the side with more different mods competing and shows the other essences as alternatives.",
    "The bone step offers the Ancient bone whenever it works, and the count warns that it drops with each mod that lands.",
    "The physical weapon recipe was corrected (the Iron Rune gives increased physical damage) and records the first craft made in game with the site."
  ] },
  { data: '2026-12-13', titulo: "Counts instead of guesswork", mudancas: [
    "Plan now says, on every roll step, how many different mods compete with the one you want on that side of the item. It is a count, not a chance: the game does not publish each mod's weight.",
    "Removing or replacing a mod (Orb of Annulment, Chaos Orb) now shows how often each mod is the one removed, with and without a side omen, assuming the game picks evenly."
  ] },
  { data: '2026-12-13', titulo: "The bone rolls the tier too", mudancas: [
    "The bone step in Plan now warns that the tier of the desecrated mod is rolled too and can come low. This came from the first craft made with the site: the right mod showed up, at the lowest tier."
  ] },
  { data: '2026-12-13', titulo: "Forgemark recipe", mudancas: [
    "New recipe: swap a bad mod for a fractured one with a Forgemark, the league mechanic. It comes from the game data and two real items; reforging cost nothing in the test.",
    "Paste item links the unreforged mark to this recipe."
  ] },
  { data: '2026-12-13', titulo: "Paste item recognises Forgemarks", mudancas: [
    "An item marked with a Forgemark and not reforged yet is now recognised: the site shows the mark, tells you to reforge before any other currency and does not suggest a Fracturing Orb.",
    "Plan warns that the mark will become a random fractured mod and leaves the mark out of the trade search."
  ] },
  { data: '2026-12-13', titulo: "Expedition Alloys", mudancas: [
    "The 13 Alloys now have a card, with the mod each one guarantees on each item type, and today's price.",
    "New glossary entry: Alloy.",
    "Prices were refreshed in the evening: the Divine Orb rose a lot in Exalted Orbs over the day."
  ] },
  { data: '2026-12-13', titulo: "High-budget recipe, links with notes and findings in the game data", mudancas: [
    "New recipe: two high-tier mods in one go, with a Perfect Exalted Orb and two omens. It is the suggestion for resistances and elemental damage on a high budget.",
    "In Saved, \"Copy link\" sends a plan or item with its name, notes and finished steps. Whoever opens the link sees the content and decides whether to keep it.",
    "Glossary: implicit, Hinekora's Lock and \"one pass\"; where the Artificer's Orb comes from.",
    "From the game data: the basic Forgemark only works up to item level 64, the order for using a Forgemark, ordinary runes on corrupted items, and why an essence is refused on an item that already has the same mod.",
    "Keyboard and screen reader: a shortcut to skip the menu, and focus moves to the content when the screen changes."
  ] },
  { data: '2026-12-13', titulo: "Plan shows the finished steps of a saved plan", mudancas: [
    "When you open a plan that is in Saved, each step has a \"Done\" box, the same one as on the Saved screen.",
    "The save button now shows how many steps are done."
  ] },
  { data: '2026-12-13', titulo: "Wizard with today's cost", mudancas: [
    "Each recipe card shows what one attempt costs at today's prices, and the wizard only recommends what fits the chosen budget.",
    "When no recipe fits, the site says whether that is because they all cost more or all cost less than your budget.",
    "The campaign bone recipe is now labelled as campaign and is no longer the first suggestion for improving a Rare item.",
    "The final gamble also shows the cost of sanctifying.",
    "In Saved, the tick on a finished step follows the step even if the plan changes."
  ] },
  { data: '2026-12-13', titulo: "General sweep: budgets and mobile", mudancas: [
    "Three recipes had a budget label below their actual cost today (catalysts, Perfect Essence and physical weapon) and were adjusted.",
    "On mobile, a long mod label no longer overflows the item card."
  ] },
  { data: '2026-12-13', titulo: "Saved with notes and a shopping list; wand recipe for 1.0", mudancas: [
    "In Saved, each plan now has notes, boxes to tick off finished steps and a shopping list that adds up the plans' currency.",
    "New recipe: wand or staff with spell skill levels through the Perfect Essence of Sorcery. It comes from a single 1.0 guide and has not been tested.",
    "Plan no longer suggests a Greater or Perfect currency above the item's item level, as the game requires.",
    "Glossary: Desecrated mod and Corruption enchantment were added, plus where omens and essences come from."
  ] },
  { data: '2026-12-13', titulo: "Saved: keep plans and items in your browser", mudancas: [
    "New Saved screen, in the menu: your plans and items are kept in this browser, with no account.",
    "In Plan, \"Save this plan\"; in Paste item, \"Save this item\".",
    "You can rename, delete and download a copy to take to another device."
  ] },
  { data: '2026-12-13', titulo: "Consistency review and corrected Vaal Orb outcome list", mudancas: [
    "The list of what the Vaal Orb can do to a Rare item was replaced by the one from the guide updated for 1.0: multiplying the values is a Unique item outcome.",
    "Runes are no longer recommended for rings, amulets and belts, which have no socket.",
    "Texts that contradicted each other were aligned: desecration (one mod at a time, it can be redone), corrupted items, the order of the bone and of quality.",
    "Glossary: Sanctify and Fractured mod were added; bones, quality and the Forgemaster's Bench are more complete."
  ] },
  { data: '2026-12-13', titulo: "Leaner Paste item and corruption enchantment recognized", mudancas: [
    "In Paste item, planning and searching on trade now sit side by side, in two short cards.",
    "The site recognizes the corruption enchantment on the pasted item and only suggests the Orb of Sacrifice when it is of use.",
    "The 78% to 122% range when sanctifying and the lock after it were checked against the game's own text."
  ] },
  { data: '2026-12-13', titulo: "Corruption: what the Vaal Orb can give and what to do after", mudancas: [
    "New recipe: \"Final gamble: sanctify or corrupt\".",
    "In Paste item, the Corrupt option shows the corruption enchantments the base accepts, and there are new options for sanctifying and for the Vaal Infuser.",
    "When you paste a corrupted item, the site now lists the currencies that still work on it. It used to say nothing worked.",
    "Plan ends with the final gamble as an optional step."
  ] },
  { data: '2026-12-13', titulo: "Abyss mods in Plan and trade search in Paste item", mudancas: [
    "In Plan, you can choose an Abyss-only mod; the plan saves the bone for it.",
    "In Paste item, the \"Search similar pieces on trade\" button opens the official search with your item's mods.",
    "The trade link now includes fractured, desecrated and essence mods."
  ] },
  { data: '2026-12-13', titulo: "Trade search at the top of the plan", mudancas: [
    "The \"Open the pre-filled search\" button now shows before the plan's steps, and the link has been checked on the official site."
  ] },
  { data: '2026-12-13', titulo: "Pre-filled trade search, Abyss mods per item and Forgemarks", mudancas: [
    "In Plan, the \"Open the pre-filled search\" button carries the category and the plan's mods to the official trade search. The list for filling it in by hand is still there.",
    "In Paste item, the bone option shows the Abyss-only mods the base accepts, split into prefixes and suffixes.",
    "The glossary explains Forgemark with the game text and gained the Bloodmark entry."
  ] },
  { data: '2026-12-13', titulo: "Bone on a full item: now with the game text", mudancas: [
    "The desecration recipes and the item analysis say what the game says: on a full item, the bone removes a random mod."
  ] },
  { data: '2026-12-13', titulo: "Unique item art and a leaner menu", mudancas: [
    "When you paste a Unique item, the analysis shows its art.",
    "The site checks on its own whether a newer version exists and reloads or tells you.",
    "On narrow screens the menu stays on one line and scrolls sideways.",
    "Paste item and Plan explain the Greater and Perfect versions of the Chaos Orb.",
    "The affix limit and the minimum levels of Greater and Perfect currencies were checked against the game's own data."
  ] },
  { data: '2026-12-13', titulo: "Desired outcome on recipes", mudancas: [
    "Every recipe opens with a \"Desired outcome\" block: the mods you want, when the item is good enough and when to give up on the base.",
    "In the physical weapon recipe, quality moved to the last step, so Whetstones are not spent on discarded bases.",
    "Both changes came from a player's feedback."
  ] },
  { data: '2026-12-13', titulo: "Feedback", mudancas: [
    "Feedback screen in the menu: tell us what is wrong, what was unclear or what is missing."
  ] },
  { data: '2026-12-13', titulo: "Item images and a custom icon", mudancas: [
    "The analysis of a pasted item shows the image of its base prominently.",
    "Cards on the home page, in the wizard and in the recipe list now have pictures: base art and currency icons.",
    "The tier tables in recipes show the base used as reference.",
    "The site has its own icon, in the header and in the browser tab, and a new preview image for shared links.",
    "This what's new page."
  ] },
  { data: '2026-12-13', titulo: "A look closer to Path of Exile 2", mudancas: [
    "Near-black background, bronze frames, small-caps headings and an item card with the game's rarity colors.",
    "Recipe filter by item type and a search box in the glossary.",
    "Search a base by name in Bases and in Plan.",
    "In Paste item, options sit in collapsible groups and the prompt to plan the item is more prominent.",
    "In the planner, a sticky bar shows how many mods are chosen and jumps to the plan."
  ] },
  { data: '2026-12-13', titulo: "Site in Portuguese and English", mudancas: [
    "PT/EN button in the menu. Recipes, glossary and every screen were translated.",
    "Currency, mod and base names stay in English in both languages, as in the game.",
    "The translation was written and reviewed by AI; a native speaker has not checked it yet."
  ] },
  { data: '2026-12-13', titulo: "A more complete planner", mudancas: [
    "Each random-roll step has a \"What if it goes wrong?\" block, with the ways out and the cost of each.",
    "For a pasted item, a table compares fixing the item with starting over on a white base.",
    "Minimum tier per mod, using Greater and Perfect currencies when they make sense.",
    "The rune step lists the runes that work on the item and highlights those that give a mod you asked for.",
    "Search mods by text and a link to share the plan."
  ] },
  { data: '2026-12-13', titulo: "Plan: choose the mods and see the steps", mudancas: [
    "New screen: pick a base or paste an item, check the mods you want and see the sequence of steps and the cost of one pass.",
    "Each step says whether it is guaranteed, a choice, a random roll or a risk. The site does not calculate odds, because the game does not publish them."
  ] },
  { data: '2026-12-13', titulo: "Paste item: everything the item can still take", mudancas: [
    "The analysis lists every option for the item, with the risk and the cost of each at today's prices.",
    "Prefixes and suffixes appear in separate blocks, each with its own color.",
    "The reader was checked against 12 real items and now recognizes an unrevealed desecrated mod, essence mods, catalysts and the plain Ctrl+C format."
  ] },
  { data: '2026-12-13', titulo: "Recipes revised for version 1.0", mudancas: [
    "Five new recipes, including the cheap campaign bone and resistance conversion with Flux.",
    "Fixes to several recipes based on research into 1.0. No recipe has been tested in the game yet.",
    "Rune and essence details on hover, with the effect on each item type."
  ] },
  { data: '2026-12-13', titulo: "First version", mudancas: [
    "A three-question wizard, step-by-step recipes with a checklist, and a glossary.",
    "The Paste item screen, which reads text copied from the game.",
    "The Bases screen, with the mods and tiers of each base by item level.",
    "Currency icons, base images and estimated recipe costs, updated every day."
  ] }
];
