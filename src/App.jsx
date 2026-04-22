import { useState, useEffect, useRef, useCallback } from "react";

// ─── VERBS ────────────────────────────────────────────────────────────────────
const VERBS = [
  {
    id:"penser", verb:"penser (que)", cat:"💬 Donner son avis", accent:"#E8855A",
    why:"TCF asks 'Qu'est-ce que vous pensez de…?' constantly. First opinion verb to own.",
    levels:[
      { lvl:"A1/A2", sentence:"Je pense que c'est une bonne idée.", translation:"I think it's a good idea.",
        breakdown:["Je pense que","= I think that","c'est une bonne idée","= it's a good idea"],
        tcfQ:"Qu'est-ce que tu penses de ton quartier ?",
        tip:"'Je pense que + c'est + adjective' — the most reusable A1 opinion sentence." },
      { lvl:"B1", sentence:"Je pense que les transports en commun sont essentiels pour réduire la pollution.",
        translation:"I think public transport is essential to reduce pollution.",
        breakdown:["Je pense que","= I think that","les transports en commun","= public transport","sont essentiels pour","= are essential to","réduire la pollution","= reduce pollution"],
        tcfQ:"Pensez-vous que votre ville a de bons transports en commun ?",
        tip:"Add a real TCF topic after 'que'. Transport + environment is a very common combo." },
      { lvl:"B2/C1", sentence:"Je ne pense pas que la voiture individuelle soit une solution durable dans les grandes villes.",
        translation:"I don't think the private car is a sustainable solution in big cities.",
        breakdown:["Je ne pense pas que","= I don't think that → triggers subjunctive","soit","= subjunctive of être","une solution durable","= a sustainable solution","dans les grandes villes","= in big cities"],
        tcfQ:"Pensez-vous que les grandes villes devraient limiter la circulation des voitures ?",
        tip:"Negative 'je ne pense pas que' always triggers the subjunctive — a key B2/C1 grammar marker." },
    ],
    conj:["je pense","tu penses","il pense","nous pensons","vous pensez","ils pensent"],
  },
  {
    id:"trouver", verb:"trouver (que)", cat:"💬 Donner son avis", accent:"#E8855A",
    why:"Natural spoken opinion verb. TCF oral tasks at all levels reward 'Je trouve que…'",
    levels:[
      { lvl:"A1/A2", sentence:"Je trouve ça très bien.", translation:"I find that very good.",
        breakdown:["Je trouve","= I find","ça","= that (spoken)","très bien","= very good"],
        tcfQ:"Tu trouves comment ton travail ou tes études ?",
        tip:"'Je trouve ça + adjective' — quick, natural, works in any spoken answer." },
      { lvl:"B1", sentence:"Je trouve que travailler à distance est plus confortable pour la vie de famille.",
        translation:"I find that working remotely is more comfortable for family life.",
        breakdown:["Je trouve que","= I find that","travailler à distance","= working remotely","est plus confortable","= is more comfortable","pour la vie de famille","= for family life"],
        tcfQ:"Trouvez-vous que le télétravail est bénéfique ?",
        tip:"Upgrade 'ça' to 'que + full clause'. This moves you from A2 to B1 instantly." },
      { lvl:"B2/C1", sentence:"Je trouve que les réseaux sociaux, bien qu'utiles pour communiquer, peuvent nuire à la concentration des jeunes.",
        translation:"I find that social media, although useful for communicating, can harm young people's concentration.",
        breakdown:["bien qu'utiles","= although useful (short subjunctive form)","peuvent nuire à","= can harm","la concentration","= concentration / focus"],
        tcfQ:"Trouvez-vous que les réseaux sociaux ont un impact positif sur les jeunes ?",
        tip:"'Bien qu'utile(s)' without a full clause is an elegant C1 concession." },
    ],
    conj:["je trouve","tu trouves","il trouve","nous trouvons","vous trouvez","ils trouvent"],
  },
  {
    id:"préférer", verb:"préférer", cat:"💬 Donner son avis", accent:"#E8855A",
    why:"TCF speaking literally asks 'Préférez-vous… ou… ?' — you must answer fluently.",
    levels:[
      { lvl:"A1/A2", sentence:"Je préfère habiter en ville.", translation:"I prefer living in the city.",
        breakdown:["Je préfère","= I prefer","habiter","= to live","en ville","= in the city"],
        tcfQ:"Tu préfères la ville ou la campagne ?",
        tip:"'Je préfère + infinitif' — direct and clean. Essential for A1/A2 TCF speaking." },
      { lvl:"B1", sentence:"Je préfère travailler en équipe parce que c'est plus motivant et on apprend des autres.",
        translation:"I prefer working in a team because it's more motivating and you learn from others.",
        breakdown:["travailler en équipe","= working in a team","parce que c'est plus motivant","= because it's more motivating","on apprend des autres","= you learn from others"],
        tcfQ:"Préférez-vous travailler seul ou en équipe ? Pourquoi ?",
        tip:"Always add 'parce que' + reason at B1. TCF examiners need to hear justification." },
      { lvl:"B2/C1", sentence:"Je préférerais que les entreprises offrent plus de flexibilité à leurs employés, car cela améliore à la fois la productivité et le bien-être.",
        translation:"I would prefer that companies offer more flexibility to their employees, as it improves both productivity and well-being.",
        breakdown:["je préférerais que","= I would prefer that → triggers subjunctive","offrent","= subjunctive of offrir","à la fois... et","= both... and","le bien-être","= well-being"],
        tcfQ:"Comment préféreriez-vous organiser votre vie professionnelle à l'avenir ?",
        tip:"'Je préférerais que + subjonctif' is polished B2. 'À la fois... et' doubles your argument." },
    ],
    conj:["je préfère","tu préfères","il préfère","nous préférons","vous préférez","ils préfèrent"],
  },
  {
    id:"habiter", verb:"habiter", cat:"🏙 Décrire sa vie", accent:"#5AA8E8",
    why:"TCF speaking Task 1 almost always asks about where you live. Your most-used verb.",
    levels:[
      { lvl:"A1/A2", sentence:"J'habite dans un appartement en ville.", translation:"I live in an apartment in the city.",
        breakdown:["J'habite","= I live","dans un appartement","= in an apartment","en ville","= in the city"],
        tcfQ:"Où est-ce que tu habites ? Tu aimes ton quartier ?",
        tip:"'J'habite dans + lieu' — the most basic TCF answer. Know this completely." },
      { lvl:"B1", sentence:"J'habite dans un quartier calme en banlieue depuis cinq ans, et je trouve que c'est pratique pour les transports.",
        translation:"I've been living in a quiet neighbourhood in the suburbs for five years, and I find it's convenient for transport.",
        breakdown:["dans un quartier calme","= in a quiet neighbourhood","en banlieue","= in the suburbs","depuis cinq ans","= for five years (use present tense!)","pratique pour les transports","= convenient for transport"],
        tcfQ:"Décrivez votre quartier. Qu'est-ce que vous aimez ou n'aimez pas ?",
        tip:"'Depuis + present tense' — never use passé composé here. Very common TCF error." },
      { lvl:"B2/C1", sentence:"J'habite en banlieue, ce qui m'oblige à prendre les transports en commun chaque jour, mais cela me permet aussi de décompresser entre le travail et la maison.",
        translation:"I live in the suburbs, which means I have to take public transport every day, but it also lets me decompress between work and home.",
        breakdown:["ce qui m'oblige à","= which forces me to (relative clause)","décompresser","= to decompress / unwind","mais cela me permet aussi de","= but it also allows me to"],
        tcfQ:"Quels sont les avantages et les inconvénients de vivre en banlieue ?",
        tip:"'Ce qui + verb' links two ideas as one sentence — a B2 structure that avoids short repetitive sentences." },
    ],
    conj:["j'habite","tu habites","il habite","nous habitons","vous habitez","ils habitent"],
  },
  {
    id:"travailler", verb:"travailler", cat:"🏙 Décrire sa vie", accent:"#5AA8E8",
    why:"Work is a guaranteed TCF topic — your job, schedule, or ideal work life.",
    levels:[
      { lvl:"A1/A2", sentence:"Je travaille dans un bureau du lundi au vendredi.", translation:"I work in an office from Monday to Friday.",
        breakdown:["Je travaille","= I work","dans un bureau","= in an office","du lundi au vendredi","= from Monday to Friday"],
        tcfQ:"Qu'est-ce que tu fais dans la vie ? Tu travailles ou tu étudies ?",
        tip:"'Je travaille dans + place' + days = a complete A1 answer about work." },
      { lvl:"B1", sentence:"Je travaille depuis trois ans dans une petite entreprise, et j'apprécie beaucoup l'ambiance de l'équipe.",
        translation:"I've been working for three years at a small company, and I really appreciate the team atmosphere.",
        breakdown:["depuis trois ans","= for three years (present tense!)","une petite entreprise","= a small company","j'apprécie","= I appreciate (stronger than j'aime bien)","l'ambiance de l'équipe","= the team atmosphere"],
        tcfQ:"Pouvez-vous décrire votre travail actuel ou vos études ?",
        tip:"'J'apprécie' sounds more natural at B1 than 'j'aime bien'. Small upgrade, visible impression." },
      { lvl:"B2/C1", sentence:"Travailler à distance m'a permis de mieux gérer mon temps, même si cela demande une grande discipline personnelle.",
        translation:"Working remotely has allowed me to manage my time better, even if it requires a lot of personal discipline.",
        breakdown:["Travailler à distance","= Working remotely (infinitive as subject)","m'a permis de","= has allowed me to","mieux gérer mon temps","= better manage my time","même si cela demande","= even if it requires"],
        tcfQ:"Quels sont les avantages et les inconvénients du télétravail ?",
        tip:"Starting with an infinitive as subject avoids starting every sentence with 'Je' — a B2/C1 writing technique." },
    ],
    conj:["je travaille","tu travailles","il travaille","nous travaillons","vous travaillez","ils travaillent"],
  },
  {
    id:"expliquer", verb:"expliquer", cat:"🏙 Décrire sa vie", accent:"#5AA8E8",
    why:"TCF tasks say 'Expliquez pourquoi…' directly — you need to use this verb actively.",
    levels:[
      { lvl:"A1/A2", sentence:"Je vais expliquer pourquoi j'aime le sport.", translation:"I'm going to explain why I like sport.",
        breakdown:["Je vais expliquer","= I'm going to explain (futur proche)","pourquoi","= why","j'aime le sport","= I like sport"],
        tcfQ:"Explique pourquoi tu apprends le français.",
        tip:"'Je vais expliquer pourquoi…' is a great opening line for any TCF speaking response." },
      { lvl:"B1", sentence:"Je vais expliquer les raisons pour lesquelles je préfère vivre en ville plutôt qu'à la campagne.",
        translation:"I'm going to explain the reasons why I prefer living in the city rather than the countryside.",
        breakdown:["les raisons pour lesquelles","= the reasons why (relative pronoun)","plutôt que","= rather than","à la campagne","= in the countryside"],
        tcfQ:"Expliquez pourquoi vous avez choisi d'apprendre le français.",
        tip:"'Les raisons pour lesquelles' sounds immediately B1. Learn it as one ready-made chunk." },
      { lvl:"B2/C1", sentence:"Il est difficile d'expliquer ce phénomène par une seule cause ; il résulte plutôt d'une combinaison de facteurs économiques et sociaux.",
        translation:"It's difficult to explain this phenomenon through a single cause; it results from a combination of economic and social factors.",
        breakdown:["Il est difficile de + infinitif","= It's difficult to… (impersonal structure)","par une seule cause","= through a single cause","une combinaison de facteurs","= a combination of factors"],
        tcfQ:"Expliquez les causes du réchauffement climatique et leurs conséquences.",
        tip:"'Il est difficile d'expliquer' uses impersonal 'il' — a B2/C1 written register move." },
    ],
    conj:["j'explique","tu expliques","il explique","nous expliquons","vous expliquez","ils expliquent"],
  },
  {
    id:"permettre", verb:"permettre (de)", cat:"🔗 Cause & Effet", accent:"#9B7FD4",
    why:"Links an action to its benefit. One of the most flexible and TCF-friendly structures.",
    levels:[
      { lvl:"A1/A2", sentence:"Le vélo permet de faire du sport en ville.", translation:"The bike allows you to exercise in the city.",
        breakdown:["Le vélo","= the bike","permet de","= allows / makes it possible to","faire du sport","= do sport","en ville","= in the city"],
        tcfQ:"Selon toi, qu'est-ce que le sport permet de faire ?",
        tip:"'[Noun] permet de + infinitif' — plug in any topic noun and any activity verb." },
      { lvl:"B1", sentence:"Internet permet aux étudiants d'accéder à des ressources pédagogiques gratuitement.",
        translation:"The internet allows students to access educational resources for free.",
        breakdown:["permet à + person","= allows [someone] to","aux étudiants","= to students","d'accéder à","= to access","gratuitement","= for free"],
        tcfQ:"En quoi Internet est-il utile pour les études ?",
        tip:"'Permettre à quelqu'un de faire' — adding the beneficiary upgrades this to B1." },
      { lvl:"B2/C1", sentence:"Le développement des énergies renouvelables a permis à de nombreux pays de réduire leur dépendance aux combustibles fossiles.",
        translation:"The development of renewable energy has allowed many countries to reduce their dependence on fossil fuels.",
        breakdown:["a permis à de nombreux pays","= has allowed many countries (passé composé)","de réduire","= to reduce","leur dépendance à","= their dependence on","les combustibles fossiles","= fossil fuels"],
        tcfQ:"En quoi les nouvelles technologies contribuent-elles à la protection de l'environnement ?",
        tip:"'A permis à [subject] de [action]' in passé composé is a sophisticated cause-effect sentence." },
    ],
    conj:["je permets","tu permets","il permet","nous permettons","vous permettez","ils permettent"],
  },
  {
    id:"aider", verb:"aider (à)", cat:"🔗 Cause & Effet", accent:"#9B7FD4",
    why:"Simple and TCF-friendly. Used for environment, health, and education topics at every level.",
    levels:[
      { lvl:"A1/A2", sentence:"Le sport aide à rester en bonne santé.", translation:"Sport helps you stay healthy.",
        breakdown:["Le sport","= sport","aide à","= helps to","rester en bonne santé","= stay in good health"],
        tcfQ:"Comment est-ce que le sport aide dans la vie quotidienne ?",
        tip:"'[Noun] aide à + infinitif' — simpler than 'permettre', completely natural at A1/A2." },
      { lvl:"B1", sentence:"Les associations locales aident les personnes en difficulté à trouver un emploi ou un logement.",
        translation:"Local associations help people in difficulty find a job or housing.",
        breakdown:["les associations locales","= local charities / associations","les personnes en difficulté","= people in difficulty","à trouver un emploi","= to find a job","ou un logement","= or housing"],
        tcfQ:"Comment les associations peuvent-elles aider dans votre ville ?",
        tip:"'Aider [quelqu'un] à [faire]' — three-part structure: helper + person + goal." },
      { lvl:"B2/C1", sentence:"Des politiques éducatives bien conçues peuvent aider à réduire les inégalités sociales dès le plus jeune âge.",
        translation:"Well-designed educational policies can help reduce social inequalities from a very young age.",
        breakdown:["des politiques bien conçues","= well-designed policies","peuvent aider à réduire","= can help reduce","les inégalités sociales","= social inequalities","dès le plus jeune âge","= from the earliest age"],
        tcfQ:"Comment l'éducation peut-elle aider à réduire les inégalités ?",
        tip:"'Dès le plus jeune âge' is a fixed C1 expression. Fits education, health, and habit topics." },
    ],
    conj:["j'aide","tu aides","il aide","nous aidons","vous aidez","ils aident"],
  },
  {
    id:"changer", verb:"changer", cat:"🔗 Cause & Effet", accent:"#9B7FD4",
    why:"TCF constantly asks about change — habits, technology, society, environment.",
    levels:[
      { lvl:"A1/A2", sentence:"La technologie change notre vie.", translation:"Technology changes our life.",
        breakdown:["La technologie","= technology","change","= changes","notre vie","= our life"],
        tcfQ:"Est-ce que la technologie a changé ta vie ? Comment ?",
        tip:"Simple subject + changer + object. Add 'beaucoup' or 'un peu' to adjust intensity." },
      { lvl:"B1", sentence:"Les habitudes alimentaires ont beaucoup changé ces dernières années à cause des réseaux sociaux.",
        translation:"Eating habits have changed a lot in recent years because of social media.",
        breakdown:["les habitudes alimentaires","= eating habits","ont beaucoup changé","= have changed a lot (passé composé)","ces dernières années","= in recent years","à cause de","= because of"],
        tcfQ:"En quoi les habitudes de vie ont-elles changé avec Internet ?",
        tip:"'Ces dernières années' is a set phrase that places your argument in time." },
      { lvl:"B2/C1", sentence:"Le mode de travail a profondément changé depuis la pandémie, remettant en question des modèles organisationnels établis depuis des décennies.",
        translation:"The way we work has changed profoundly since the pandemic, calling into question organisational models established for decades.",
        breakdown:["a profondément changé","= has changed profoundly","depuis la pandémie","= since the pandemic","remettant en question","= calling into question (present participle)","établis depuis des décennies","= established for decades"],
        tcfQ:"Comment le monde du travail a-t-il changé ces dernières années ?",
        tip:"Present participle ('remettant en question') links two ideas without 'et' or 'qui' — clean B2/C1 writing." },
    ],
    conj:["je change","tu changes","il change","nous changeons","vous changez","ils changent"],
  },
  {
    id:"proposer", verb:"proposer (de)", cat:"💡 Proposer", accent:"#E8BA5A",
    why:"TCF writing Task 2 often says 'Proposez des solutions'. You need this verb and its structures.",
    levels:[
      { lvl:"A1/A2", sentence:"Je propose de faire plus de sport.", translation:"I suggest doing more sport.",
        breakdown:["Je propose de","= I suggest / I propose to","faire plus de sport","= do more sport"],
        tcfQ:"Qu'est-ce que tu proposes pour avoir une vie plus saine ?",
        tip:"'Je propose de + infinitif' — the clearest way to make a suggestion." },
      { lvl:"B1", sentence:"Je propose de créer plus de pistes cyclables en ville pour encourager les gens à utiliser le vélo.",
        translation:"I suggest creating more cycle paths in the city to encourage people to use bikes.",
        breakdown:["créer des pistes cyclables","= create cycle paths","pour encourager","= in order to encourage","les gens à utiliser","= people to use"],
        tcfQ:"Proposez une solution pour réduire la pollution dans votre ville.",
        tip:"Add 'pour + infinitif' after your proposal to explain the purpose. This is the B1 formula." },
      { lvl:"B2/C1", sentence:"Je propose que le gouvernement investisse davantage dans les transports publics, car c'est le seul moyen de réduire efficacement la dépendance à la voiture.",
        translation:"I propose that the government invest more in public transport, as it is the only effective means of reducing car dependency.",
        breakdown:["je propose que","= I propose that → triggers subjunctive","investisse","= subjunctive of investir","davantage dans","= more in","le seul moyen de","= the only means of"],
        tcfQ:"Proposez des mesures concrètes pour améliorer les transports dans votre ville.",
        tip:"'Je propose que + subjonctif' is a key B2/C1 writing structure. 'Le seul moyen de' is a C1 chunk." },
    ],
    conj:["je propose","tu proposes","il propose","nous proposons","vous proposez","ils proposent"],
  },
  {
    id:"falloir", verb:"il faut (que)", cat:"💡 Proposer", accent:"#E8BA5A",
    why:"The most natural French way to say something is necessary. TCF speakers use this constantly.",
    levels:[
      { lvl:"A1/A2", sentence:"Il faut faire du sport pour être en bonne santé.", translation:"You need to do sport to be healthy.",
        breakdown:["Il faut","= it's necessary / you need to","faire du sport","= do sport","pour être en bonne santé","= to be in good health"],
        tcfQ:"Qu'est-ce qu'il faut faire pour apprendre une langue ?",
        tip:"'Il faut + infinitif' — impersonal, applies to everyone. The most natural French obligation." },
      { lvl:"B1", sentence:"Il faut réduire notre consommation d'énergie si on veut protéger l'environnement.",
        translation:"We need to reduce our energy consumption if we want to protect the environment.",
        breakdown:["réduire notre consommation","= reduce our consumption","d'énergie","= of energy","si on veut","= if we want to","protéger l'environnement","= protect the environment"],
        tcfQ:"Que faut-il faire pour protéger l'environnement au quotidien ?",
        tip:"'Si on veut + infinitif' adds a condition to your argument — a simple but effective B1 connector." },
      { lvl:"B2/C1", sentence:"Il faudrait que les entreprises adoptent des pratiques plus responsables, notamment en matière de gestion des déchets.",
        translation:"Companies would need to adopt more responsible practices, particularly regarding waste management.",
        breakdown:["il faudrait que","= it would be necessary that → triggers subjunctive","adoptent","= subjunctive of adopter","notamment en matière de","= particularly regarding","la gestion des déchets","= waste management"],
        tcfQ:"Que faudrait-il faire pour rendre les entreprises plus responsables sur le plan environnemental ?",
        tip:"'Il faudrait que + subjonctif' is the polite/conditional form. 'Notamment en matière de' narrows your argument professionally." },
    ],
    conj:["il faut","—","—","—","—","—"],
  },
  {
    id:"comparer", verb:"comparer", cat:"⚖️ Comparer", accent:"#6BAF8A",
    why:"TCF speaking Task 2 is often a direct comparison. You need structure, not just a list.",
    levels:[
      { lvl:"A1/A2", sentence:"Je compare les deux options.", translation:"I compare the two options.",
        breakdown:["Je compare","= I compare","les deux options","= the two options"],
        tcfQ:"Tu peux comparer ta ville actuelle avec une autre ville que tu connais ?",
        tip:"Simple 'comparer + two nouns'. Get the word into your mouth before building structure." },
      { lvl:"B1", sentence:"Si on compare la vie en ville et la vie à la campagne, on remarque que les rythmes de vie sont très différents.",
        translation:"If we compare city life and country life, we notice that the rhythms of life are very different.",
        breakdown:["Si on compare A et B","= If we compare A and B","on remarque que","= we notice that","les rythmes de vie","= the rhythms of life","sont très différents","= are very different"],
        tcfQ:"Comparez la vie en ville et la vie à la campagne.",
        tip:"'Si on compare A et B, on remarque que…' — a complete, reusable B1 comparison structure." },
      { lvl:"B2/C1", sentence:"Par rapport à la génération précédente, les jeunes d'aujourd'hui ont accès à plus d'opportunités professionnelles, mais font face à une plus grande instabilité économique.",
        translation:"Compared to the previous generation, today's young people have access to more opportunities, but face greater economic instability.",
        breakdown:["par rapport à","= compared to / in relation to","la génération précédente","= the previous generation","ont accès à","= have access to","font face à","= face / deal with","une plus grande instabilité","= greater instability"],
        tcfQ:"Comparez les opportunités des jeunes aujourd'hui avec celles des générations précédentes.",
        tip:"'Par rapport à' is the B2/C1 upgrade from 'comparé à'. 'Font face à' is essential for challenges." },
    ],
    conj:["je compare","tu compares","il compare","nous comparons","vous comparez","ils comparent"],
  },
  {
    id:"admettre", verb:"admettre (que)", cat:"🎭 Concéder", accent:"#E87FAA",
    why:"TCF examiners reward balanced arguments. 'J'admets que… mais…' shows both sides clearly.",
    levels:[
      { lvl:"A1/A2", sentence:"J'admets que c'est difficile.", translation:"I admit that it's difficult.",
        breakdown:["J'admets que","= I admit that","c'est difficile","= it's difficult"],
        tcfQ:"Tu admets que le français est difficile à apprendre ?",
        tip:"Same structure as 'je pense que' but adds an honest, agreeable tone. Easy to use at A1/A2." },
      { lvl:"B1", sentence:"J'admets que la voiture est pratique, mais je pense qu'on devrait utiliser les transports en commun plus souvent.",
        translation:"I admit that the car is convenient, but I think we should use public transport more often.",
        breakdown:["j'admets que... mais","= I admit that... but (concede then counter)","on devrait","= we should (conditionnel)","plus souvent","= more often"],
        tcfQ:"Admettez-vous que la voiture reste nécessaire dans certaines situations ?",
        tip:"'J'admets que... mais je pense que...' — the concede-then-counter structure. This alone frames a full TCF answer." },
      { lvl:"B2/C1", sentence:"J'admets que la mondialisation a favorisé la croissance économique ; cependant, elle a également accentué les inégalités entre les pays riches et les pays en développement.",
        translation:"I admit that globalisation has boosted economic growth; however, it has also deepened inequalities between rich and developing countries.",
        breakdown:["a favorisé la croissance","= has boosted growth","; cependant,","= ; however, (formal pivot — semicolon is intentional)","a également accentué","= has also deepened","les pays en développement","= developing countries"],
        tcfQ:"Admettez-vous que la mondialisation a eu des effets positifs sur l'économie mondiale ?",
        tip:"Semicolon + 'cependant' is a B2/C1 written punctuation move. It signals a sharp pivot — examiners notice it." },
    ],
    conj:["j'admets","tu admets","il admet","nous admettons","vous admettez","ils admettent"],
  },
];

// ─── EXPRESSIONS ──────────────────────────────────────────────────────────────
// Separate from verbs — tracked independently by SRS.
// Each expression has: id, expr, meaning, pairsWith (verb ids), unlockAfter (verb id + minLvl),
// and the same 3-level progression.
const EXPRS = [
  {
    id:"ca-depend", expr:"Ça dépend (de)…", meaning:"It depends (on)…",
    accent:"#7EC8C8",
    pairsWith:["comparer","préférer"],
    unlockAfter:{ verbId:"préférer", minLvl:0 }, // unlocks when préférer A1/A2 is seen once
    why:"TCF will ask you to compare or choose. 'Ça dépend' buys you time and sounds natural — not evasive.",
    levels:[
      { lvl:"A1/A2", sentence:"Ça dépend. J'aime la ville, mais la campagne est plus calme.",
        translation:"It depends. I like the city, but the countryside is calmer.",
        breakdown:["Ça dépend.","= It depends. (used alone as a pause)","J'aime la ville","= I like the city","mais... est plus calme","= but... is calmer"],
        tcfQ:"Tu préfères habiter en ville ou à la campagne ?",
        tip:"Use 'Ça dépend.' as a one-second pause before your answer. It's natural, not a dodge." },
      { lvl:"B1", sentence:"Ça dépend de la situation. Si on a des enfants, la banlieue est souvent préférable.",
        translation:"It depends on the situation. If you have children, the suburbs are often preferable.",
        breakdown:["Ça dépend de","= It depends on","la situation","= the situation","Si on a des enfants","= If you have children","est souvent préférable","= is often preferable"],
        tcfQ:"Pensez-vous que le télétravail convient à tout le monde ?",
        tip:"'Ça dépend de + noun' — naming what it depends on shows structured thinking at B1." },
      { lvl:"B2/C1", sentence:"Ça dépend essentiellement du contexte économique et des politiques mises en place par les gouvernements locaux.",
        translation:"It depends essentially on the economic context and the policies put in place by local governments.",
        breakdown:["ça dépend essentiellement de","= it depends essentially on","le contexte économique","= the economic context","les politiques mises en place","= the policies put in place","par les gouvernements locaux","= by local governments"],
        tcfQ:"La mondialisation est-elle bénéfique pour tous les pays ?",
        tip:"'Ça dépend essentiellement de' + a noun phrase is a confident, analytical opener at B2/C1." },
    ],
  },
  {
    id:"en-fait", expr:"En fait…", meaning:"Actually… / In fact…",
    accent:"#7EC8C8",
    pairsWith:["admettre","trouver"],
    unlockAfter:{ verbId:"trouver", minLvl:0 },
    why:"'En fait' lets you correct, clarify or surprise the listener — exactly what TCF examiners look for in natural speech.",
    levels:[
      { lvl:"A1/A2", sentence:"En fait, j'aime beaucoup mon quartier.", translation:"Actually, I really like my neighbourhood.",
        breakdown:["En fait,","= Actually / In fact (spoken opener)","j'aime beaucoup","= I really like","mon quartier","= my neighbourhood"],
        tcfQ:"Est-ce que tu aimes ton quartier ?",
        tip:"'En fait' at the start of a sentence adds a natural conversational rhythm. Use it when adding information." },
      { lvl:"B1", sentence:"J'ai dit que le télétravail est bien, mais en fait, ça peut être difficile pour la vie sociale.",
        translation:"I said that remote work is good, but actually, it can be difficult for social life.",
        breakdown:["J'ai dit que","= I said that","mais en fait,","= but actually (pivoting or correcting)","ça peut être difficile","= it can be difficult","pour la vie sociale","= for social life"],
        tcfQ:"Vous avez dit que le télétravail a des avantages — y a-t-il aussi des inconvénients ?",
        tip:"'Mais en fait' is perfect after you've stated one side — it signals you're adding nuance, which is exactly B1 balance." },
      { lvl:"B2/C1", sentence:"On pense souvent que la technologie simplifie la vie, mais en fait, elle crée aussi de nouvelles sources de stress et d'inégalités.",
        translation:"People often think technology simplifies life, but in fact, it also creates new sources of stress and inequality.",
        breakdown:["On pense souvent que","= People often think that (impersonal)","mais en fait,","= but in fact (sharp pivot)","elle crée aussi","= it also creates","de nouvelles sources de","= new sources of","stress et d'inégalités","= stress and inequality"],
        tcfQ:"La technologie améliore-t-elle vraiment notre qualité de vie ?",
        tip:"'On pense souvent que… mais en fait…' is a classic B2/C1 argument opener — you set up a common idea then challenge it." },
    ],
  },
  {
    id:"cest-a-dire", expr:"C'est-à-dire que…", meaning:"That is to say… / Meaning…",
    accent:"#7EC8C8",
    pairsWith:["expliquer","trouver"],
    unlockAfter:{ verbId:"expliquer", minLvl:1 }, // needs B1 expliquer first
    why:"When you say something in TCF and the examiner asks 'Vous pouvez préciser ?', this is your bridge. It shows you can clarify without losing your train of thought.",
    levels:[
      { lvl:"A1/A2", sentence:"C'est pratique. C'est-à-dire que c'est facile à utiliser.", translation:"It's practical. That is to say, it's easy to use.",
        breakdown:["C'est pratique.","= It's practical.","C'est-à-dire que","= That is to say / Meaning","c'est facile à utiliser","= it's easy to use"],
        tcfQ:"Tu peux expliquer ce que tu veux dire par 'pratique' ?",
        tip:"Use 'C'est-à-dire que' to add a simple definition after any adjective. It's a natural clarification tool." },
      { lvl:"B1", sentence:"Je préfère le travail en équipe, c'est-à-dire que j'aime collaborer et partager les idées avec mes collègues.",
        translation:"I prefer team work, that is to say I like to collaborate and share ideas with my colleagues.",
        breakdown:["c'est-à-dire que","= that is to say (expanding your previous idea)","j'aime collaborer","= I like to collaborate","partager les idées","= share ideas","avec mes collègues","= with my colleagues"],
        tcfQ:"Pouvez-vous préciser ce que vous entendez par 'travail d'équipe' ?",
        tip:"At B1, use 'c'est-à-dire que' to expand your first sentence — it doubles your answer without starting over." },
      { lvl:"B2/C1", sentence:"La transition écologique implique des changements profonds dans nos modes de vie, c'est-à-dire que nous devons repenser notre rapport à la consommation et aux transports.",
        translation:"The ecological transition involves profound changes in our ways of life, meaning we need to rethink our relationship to consumption and transport.",
        breakdown:["implique des changements profonds","= involves profound changes","dans nos modes de vie","= in our ways of life","c'est-à-dire que","= meaning / that is to say","repenser notre rapport à","= rethink our relationship to","la consommation","= consumption"],
        tcfQ:"Qu'entendez-vous par 'transition écologique' ?",
        tip:"At B2/C1, 'c'est-à-dire que' follows a complex noun phrase to unpack it — this is exactly the register TCF writing tasks reward." },
    ],
  },
  {
    id:"ce-qui-me-plait", expr:"Ce qui me plaît, c'est que…", meaning:"What I like is that…",
    accent:"#7EC8C8",
    pairsWith:["trouver","habiter","travailler"],
    unlockAfter:{ verbId:"trouver", minLvl:1 }, // needs B1 trouver first
    why:"A relative clause that leads with what matters to you. Sounds immediately more fluent than 'J'aime bien parce que…'",
    levels:[
      { lvl:"A1/A2", sentence:"Ce qui me plaît, c'est le calme du quartier.", translation:"What I like is the calm of the neighbourhood.",
        breakdown:["Ce qui me plaît,","= What I like (relative clause as subject)","c'est","= is","le calme du quartier","= the calm of the neighbourhood"],
        tcfQ:"Qu'est-ce que tu aimes dans ton quartier ?",
        tip:"'Ce qui me plaît, c'est + noun' — swaps 'j'aime' for a relative clause. Simple to use, sounds more fluent." },
      { lvl:"B1", sentence:"Ce qui me plaît dans le télétravail, c'est que j'ai plus de temps pour ma famille.",
        translation:"What I like about remote work is that I have more time for my family.",
        breakdown:["Ce qui me plaît dans","= What I like about","le télétravail","= remote work","c'est que","= is that","j'ai plus de temps pour","= I have more time for"],
        tcfQ:"Qu'est-ce que vous appréciez le plus dans votre mode de travail actuel ?",
        tip:"'Ce qui me plaît dans X, c'est que…' — adds a topic ('dans le télétravail') to make it specific. Natural B1 structure." },
      { lvl:"B2/C1", sentence:"Ce qui me plaît dans les grandes villes, c'est qu'elles offrent une diversité culturelle et économique qu'on ne trouve pas ailleurs.",
        translation:"What I like about big cities is that they offer a cultural and economic diversity you don't find elsewhere.",
        breakdown:["ce qu'elles offrent","= what they offer","une diversité culturelle et économique","= a cultural and economic diversity","qu'on ne trouve pas ailleurs","= that you don't find elsewhere"],
        tcfQ:"Quels sont les attraits de la vie en grande ville ?",
        tip:"At B2/C1, extend the 'c'est que' clause with a relative clause ('qu'on ne trouve pas'). This creates a layered sentence that shows real fluency." },
    ],
  },
  {
    id:"dune-part", expr:"D'une part… d'autre part…", meaning:"On one hand… on the other hand…",
    accent:"#7EC8C8",
    pairsWith:["comparer","admettre"],
    unlockAfter:{ verbId:"comparer", minLvl:1 }, // needs B1 comparer first
    why:"The clearest two-sided structure in French. TCF writing and speaking tasks that ask you to 'présenter les avantages et les inconvénients' are built for this.",
    levels:[
      { lvl:"A1/A2", sentence:"D'une part, la ville est pratique. D'autre part, elle est bruyante.",
        translation:"On one hand, the city is practical. On the other hand, it is noisy.",
        breakdown:["D'une part,","= On one hand,","la ville est pratique","= the city is practical","D'autre part,","= On the other hand,","elle est bruyante","= it is noisy"],
        tcfQ:"Quels sont les avantages et les inconvénients de la vie en ville ?",
        tip:"Two short sentences. That's it. 'D'une part… d'autre part…' gives you an instant structure for any pros/cons question." },
      { lvl:"B1", sentence:"D'une part, le télétravail permet de gagner du temps. D'autre part, il peut créer un sentiment d'isolement.",
        translation:"On one hand, remote work saves time. On the other hand, it can create a feeling of isolation.",
        breakdown:["permet de gagner du temps","= saves time / allows you to save time","d'autre part","= on the other hand","un sentiment d'isolement","= a feeling of isolation"],
        tcfQ:"Présentez les avantages et les inconvénients du télétravail.",
        tip:"'Un sentiment d'isolement' is a key B1 chunk for technology and work topics. Learn it alongside this structure." },
      { lvl:"B2/C1", sentence:"D'une part, la mondialisation a favorisé les échanges économiques et culturels entre les pays. D'autre part, elle a contribué à l'homogénéisation des cultures et à la précarisation de certains secteurs.",
        translation:"On one hand, globalisation has fostered economic and cultural exchanges between countries. On the other hand, it has contributed to the homogenisation of cultures and the precariousness of certain sectors.",
        breakdown:["a favorisé les échanges","= has fostered / favoured exchanges","l'homogénéisation des cultures","= the homogenisation of cultures","la précarisation","= the precariousness / making precarious","de certains secteurs","= of certain sectors"],
        tcfQ:"Présentez les effets positifs et négatifs de la mondialisation.",
        tip:"At B2/C1, each 'd'une part / d'autre part' gets a full subordinate clause. The vocabulary ('homogénéisation', 'précarisation') is what TCF writing examiners are looking for." },
    ],
  },
  {
    id:"au-fond", expr:"Au fond…", meaning:"At the end of the day… / Deep down…",
    accent:"#7EC8C8",
    pairsWith:["admettre","penser"],
    unlockAfter:{ verbId:"admettre", minLvl:1 }, // needs B1 admettre first
    why:"'Au fond' signals you're wrapping up with your true position. TCF oral examiners specifically listen for conclusion markers — this one sounds natural and confident.",
    levels:[
      { lvl:"A1/A2", sentence:"Au fond, je préfère la campagne.", translation:"At the end of the day, I prefer the countryside.",
        breakdown:["Au fond,","= At the end of the day / Deep down","je préfère","= I prefer","la campagne","= the countryside"],
        tcfQ:"Après avoir comparé la ville et la campagne, quelle est ta préférence ?",
        tip:"'Au fond' + your simple preference = a clean closing sentence. Use it to end any spoken answer." },
      { lvl:"B1", sentence:"Au fond, je pense que les avantages du télétravail sont plus importants que les inconvénients.",
        translation:"At the end of the day, I think the advantages of remote work outweigh the disadvantages.",
        breakdown:["Au fond,","= At the end of the day","je pense que","= I think that","sont plus importants que","= are more important than / outweigh","les inconvénients","= the disadvantages"],
        tcfQ:"En conclusion, quelle est votre position sur le télétravail ?",
        tip:"'Au fond, je pense que…' — this two-part opener wraps up a TCF spoken answer cleanly. Combine it with any opinion verb." },
      { lvl:"B2/C1", sentence:"Au fond, la question n'est pas de savoir si la technologie est bonne ou mauvaise, mais de comprendre comment nous choisissons de l'utiliser.",
        translation:"At the end of the day, the question is not whether technology is good or bad, but understanding how we choose to use it.",
        breakdown:["la question n'est pas de savoir si","= the question is not whether","mais de comprendre","= but to understand / but about understanding","comment nous choisissons de","= how we choose to"],
        tcfQ:"En conclusion, comment évaluez-vous l'impact de la technologie sur la société ?",
        tip:"'La question n'est pas de savoir si… mais de…' is a B2/C1 rhetorical reframe — it repositions the whole debate. Powerful closing move." },
    ],
  },
];

// ─── SRS ─────────────────────────────────────────────────────────────────────
function sm2(card, quality) {
  let { ease=2.5, interval=0, reps=0 } = card;
  const q = quality===0?1:quality===1?3:5;
  if (q<3) { reps=0; interval=1; }
  else { reps+=1; interval=reps===1?1:reps===2?3:Math.round(interval*ease); }
  ease = Math.max(1.3, ease+0.1-(5-q)*(0.08+(5-q)*0.02));
  return { ease, interval, reps, nextReview: Date.now()+interval*86400000 };
}
function isDue(c) { return !c.nextReview||Date.now()>=c.nextReview; }
function vcid(id,lvl){ return `v_${id}_${lvl}`; }
function ecid(id,lvl){ return `e_${id}_${lvl}`; }

// ─── STORAGE ─────────────────────────────────────────────────────────────────
const STORE="tcf-srs-v4";
const KEY_STORE="tcf-el-key";
async function loadProg(){ try{ const r=await window.storage.get(STORE); return r?JSON.parse(r.value):{}; }catch{ return {}; } }
async function saveProg(d){ try{ await window.storage.set(STORE,JSON.stringify(d)); }catch{} }
async function loadKey(){ try{ const r=await window.storage.get(KEY_STORE); return r?r.value:""; }catch{ return ""; } }
async function saveKey(k){ try{ await window.storage.set(KEY_STORE,k); }catch{} }

// ─── SPEECH ──────────────────────────────────────────────────────────────────
// ElevenLabs voice ID for Charlotte — calm, clear, French-accented
const EL_VOICE_ID = "TGAegA0zNRi8I6nUdq3i";
const EL_MODEL    = "eleven_turbo_v2_5";

// Fallback: browser Web Speech API
function speakBrowser(text){
  if(!window.speechSynthesis)return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang="fr-FR"; u.rate=0.84; u.pitch=1.0;
  const fr=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith("fr")&&!v.name.includes("Google"))
         ||window.speechSynthesis.getVoices().find(v=>v.lang.startsWith("fr"));
  if(fr)u.voice=fr;
  window.speechSynthesis.speak(u);
}

// Main speak — tries ElevenLabs first, falls back silently to browser TTS
async function speak(text, apiKey, setAudioState){
  if(!apiKey){ speakBrowser(text); return; }
  try{
    setAudioState&&setAudioState("loading");
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${EL_VOICE_ID}/stream`,{
      method:"POST",
      headers:{ "xi-api-key": apiKey, "Content-Type":"application/json" },
      body: JSON.stringify({
        text,
        model_id: EL_MODEL,
        voice_settings:{ stability:0.5, similarity_boost:0.8, style:0.2, use_speaker_boost:true }
      })
    });
    if(!res.ok){
      const errText = await res.text();
      console.error("ElevenLabs error:", res.status, errText);
      speakBrowser(text); setAudioState&&setAudioState("idle"); return;
    }
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.onended = ()=>{ URL.revokeObjectURL(url); setAudioState&&setAudioState("idle"); };
    audio.onerror = (e)=>{ console.error("Audio playback error:", e); speakBrowser(text); setAudioState&&setAudioState("idle"); };
    setAudioState&&setAudioState("playing");
    audio.play();
  }catch(e){
    console.error("ElevenLabs fetch failed:", e);
    speakBrowser(text);
    setAudioState&&setAudioState("idle");
  }
}

const BG="#0D0F14",SURF="#161921",SURF2="#1C2030";
const LVL_C=["#6BAF8A","#E8BA5A","#E87FAA"],LVL_L=["A1/A2","B1","B2/C1"];
const EXPR_ACCENT="#7EC8C8";

export default function App(){
  const [prog,setProg]=useState(null);
  const [apiKey,setApiKey]=useState("");
  const [keyInput,setKeyInput]=useState("");
  const [keySaved,setKeySaved]=useState(false);
  const [audioState,setAudioState]=useState("idle"); // idle | loading | playing
  const [screen,setScreen]=useState("home");
  const [queue,setQueue]=useState([]);
  const [qIdx,setQIdx]=useState(0);
  const [revealed,setRevealed]=useState(false);
  const [showBD,setShowBD]=useState(false);
  const [showConj,setShowConj]=useState(false);
  const [listening,setListening]=useState(false);
  const [transcript,setTranscript]=useState("");
  const [stats,setStats]=useState({easy:0,hard:0,again:0});
  const [done,setDone]=useState(false);
  const recRef=useRef(null);

  useEffect(()=>{
    loadProg().then(p=>setProg(p));
    loadKey().then(k=>{ setApiKey(k); setKeyInput(k); });
    if(window.speechSynthesis){window.speechSynthesis.getVoices();window.speechSynthesis.onvoiceschanged=()=>{};}
  },[]);

  const handleSpeak=(text)=>speak(text,apiKey,setAudioState);

  async function handleSaveKey(){
    const trimmed=keyInput.trim();
    setApiKey(trimmed);
    await saveKey(trimmed);
    setKeySaved(true);
    setTimeout(()=>setKeySaved(false),2200);
  }

  // Max unlocked level for a verb
  function vMaxLvl(verbId,p){
    for(let l=2;l>=0;l--){ const c=p[vcid(verbId,l)]; if(c&&c.reps>=3)return Math.min(2,l+1); }
    return 0;
  }

  // Whether an expression is unlocked: its trigger verb must have been seen (reps>=1) at minLvl
  function exprUnlocked(expr,p){
    const { verbId, minLvl }=expr.unlockAfter;
    const c=p[vcid(verbId,minLvl)];
    return c&&c.reps>=1;
  }

  // Max unlocked level for an expression
  function eMaxLvl(expr,p){
    if(!exprUnlocked(expr,p))return -1; // locked entirely
    for(let l=2;l>=0;l--){ const c=p[ecid(expr.id,l)]; if(c&&c.reps>=3)return Math.min(2,l+1); }
    return 0;
  }

  function buildQ(p){
    const cards=[];
    // Verb cards
    for(const v of VERBS){
      const ml=vMaxLvl(v.id,p);
      for(let l=0;l<=ml;l++){
        const id=vcid(v.id,l);
        const c=p[id]||{ease:2.5,interval:0,reps:0,nextReview:0};
        if(isDue(c))cards.push({type:"verb",verbId:v.id,lvl:l,id,...c});
      }
    }
    // Expression cards
    for(const e of EXPRS){
      const ml=eMaxLvl(e,p);
      if(ml<0)continue; // locked
      for(let l=0;l<=ml;l++){
        const id=ecid(e.id,l);
        const c=p[id]||{ease:2.5,interval:0,reps:0,nextReview:0};
        if(isDue(c))cards.push({type:"expr",exprId:e.id,lvl:l,id,...c});
      }
    }
    return cards.sort(()=>Math.random()-0.5);
  }

  function startStudy(){
    const q=buildQ(prog);
    setQueue(q);setQIdx(0);setRevealed(false);setShowBD(false);setShowConj(false);
    setTranscript("");setStats({easy:0,hard:0,again:0});setDone(false);setScreen("study");
  }

  async function answer(quality){
    const cur=queue[qIdx];
    const upd=sm2(cur,quality);
    const np={...prog,[cur.id]:{...cur,...upd}};
    setProg(np); await saveProg(np);
    setStats(s=>({...s,easy:s.easy+(quality===2?1:0),hard:s.hard+(quality===1?1:0),again:s.again+(quality===0?1:0)}));
    if(quality===0){setQueue(q=>[...q,cur]);}
    else if(qIdx+1>=queue.length){setDone(true);return;}
    setQIdx(i=>i+1);setRevealed(false);setShowBD(false);setShowConj(false);setTranscript("");
    if(listening){recRef.current?.stop();setListening(false);}
  }

  const startListen=useCallback(()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){setTranscript("Microphone non disponible.");return;}
    const rec=new SR(); rec.lang="fr-FR";rec.continuous=false;rec.interimResults=true;
    rec.onresult=e=>setTranscript(Array.from(e.results).map(r=>r[0].transcript).join(""));
    rec.onend=()=>setListening(false); rec.onerror=()=>setListening(false);
    recRef.current=rec; rec.start(); setListening(true); setTranscript("");
  },[]);
  const stopListen=useCallback(()=>{recRef.current?.stop();setListening(false);},[]);

  if(prog===null)return <div style={{background:BG,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:"#555",fontFamily:"monospace"}}>Chargement…</div>;

  // ── HOME ─────────────────────────────────────────────────────────────────
  if(screen==="home"){
    let vTotal=0,vMastered=0; let eTotal=0,eMastered=0,eLocked=0;
    for(const v of VERBS){ const ml=vMaxLvl(v.id,prog); for(let l=0;l<=2;l++){ vTotal++; const c=prog[vcid(v.id,l)]; if(c&&c.reps>=3)vMastered++; } }
    for(const e of EXPRS){ const ml=eMaxLvl(e,prog); for(let l=0;l<=2;l++){ eTotal++; if(ml<0){eLocked++;continue;} const c=prog[ecid(e.id,l)]; if(c&&c.reps>=3)eMastered++; } }
    const due=buildQ(prog).length;
    const pct=Math.round(((vMastered+eMastered)/(vTotal+eTotal))*100);
    return(
      <div style={{background:BG,minHeight:"100vh",color:"#E4E0D8",fontFamily:"'Georgia',serif",paddingBottom:"48px"}}>
        <div style={{padding:"44px 22px 18px",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:"10px",letterSpacing:"4px",color:"#555",fontFamily:"monospace",marginBottom:"6px"}}>TCF · EXPRESSION ORALE & ÉCRITE</div>
            <div style={{fontSize:"28px",fontWeight:"bold"}}>Verbes & Expressions</div>
            <div style={{fontSize:"13px",color:"#555",marginTop:"3px"}}>{VERBS.length} verbes · {EXPRS.length} expressions · A1 → B2/C1</div>
          </div>
          <button onClick={()=>setScreen("settings")} style={{background:"none",border:"none",color:apiKey?"#6BAF8A":"#555",fontSize:"20px",cursor:"pointer",paddingTop:"44px"}} title="Paramètres audio">
            {apiKey?"🔊":"⚙️"}
          </button>
        </div>

        {/* Progress summary */}
        <div style={{margin:"0 16px 16px",background:SURF,borderRadius:"16px",padding:"20px",display:"flex",gap:"18px",alignItems:"center"}}>
          <div style={{position:"relative",width:"64px",height:"64px",flexShrink:0}}>
            <svg width="64" height="64" style={{transform:"rotate(-90deg)"}}>
              <circle cx="32" cy="32" r="26" fill="none" stroke="#1C2030" strokeWidth="5"/>
              <circle cx="32" cy="32" r="26" fill="none" stroke="#9B7FD4" strokeWidth="5"
                strokeDasharray={`${2*Math.PI*26}`} strokeDashoffset={`${2*Math.PI*26*(1-pct/100)}`} strokeLinecap="round"/>
            </svg>
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"bold",fontFamily:"monospace"}}>{pct}%</div>
          </div>
          <div style={{flex:1}}>
            <div style={{display:"flex",gap:"16px",marginBottom:"6px"}}>
              <div style={{fontSize:"12px",color:"#888"}}>Verbes <span style={{color:"#E4E0D8",fontWeight:"bold"}}>{vMastered}/{vTotal}</span></div>
              <div style={{fontSize:"12px",color:"#888"}}>Expressions <span style={{color:EXPR_ACCENT,fontWeight:"bold"}}>{eMastered}/{eTotal-eLocked}</span></div>
            </div>
            <div style={{fontSize:"12px",color:"#555",marginBottom:"8px"}}>{eLocked} expression{eLocked!==1?"s":""} encore verrouillée{eLocked!==1?"s":""}</div>
            <div style={{fontSize:"13px",color:due>0?"#E8855A":"#6BAF8A",fontFamily:"monospace"}}>{due>0?`${due} carte${due>1?"s":""} à réviser`:"✓ Tout à jour"}</div>
          </div>
        </div>

        {/* Study button */}
        <div style={{padding:"0 16px 16px"}}>
          <button onClick={startStudy} disabled={due===0}
            style={{width:"100%",background:due>0?"#9B7FD4":SURF2,border:"none",borderRadius:"14px",padding:"17px",color:due>0?"#fff":"#444",fontSize:"16px",fontWeight:"bold",fontFamily:"'Georgia',serif",cursor:due>0?"pointer":"default"}}>
            {due>0?`Étudier maintenant (${due})`:"Revenez plus tard ✓"}
          </button>
        </div>

        {/* Verb cards list */}
        <div style={{padding:"0 16px"}}>
          <div style={{fontSize:"10px",letterSpacing:"3px",color:"#444",fontFamily:"monospace",marginBottom:"10px",paddingLeft:"2px"}}>VERBES</div>
          {VERBS.map(verb=>{
            const ml=vMaxLvl(verb.id,prog);
            return(
              <div key={verb.id} style={{background:SURF,borderRadius:"12px",padding:"13px 15px",marginBottom:"7px",borderLeft:`3px solid ${verb.accent}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{fontSize:"15px",fontWeight:"bold"}}>{verb.verb}</div>
                  <div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",marginLeft:"8px",flexShrink:0}}>{verb.cat}</div>
                </div>
                <div style={{display:"flex",gap:"4px",marginTop:"7px"}}>
                  {LVL_L.map((l,i)=>{ const c=prog[vcid(verb.id,i)]; const m=c&&c.reps>=3; const a=i===ml&&!m; const lk=i>ml;
                    return <div key={l} style={{flex:1,textAlign:"center",padding:"4px 2px",borderRadius:"6px",fontSize:"9px",fontFamily:"monospace",background:m?`${verb.accent}2A`:a?`${verb.accent}14`:"#111",color:m?verb.accent:a?"#777":"#2A2A2A",border:a?`1px solid ${verb.accent}33`:"1px solid transparent"}}>
                      {lk?"🔒":m?"✓":"·"} {l}</div>; })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Expression cards list */}
        <div style={{padding:"12px 16px 0"}}>
          <div style={{fontSize:"10px",letterSpacing:"3px",color:"#444",fontFamily:"monospace",marginBottom:"10px",paddingLeft:"2px"}}>EXPRESSIONS</div>
          {EXPRS.map(expr=>{
            const ml=eMaxLvl(expr,prog);
            const locked=ml<0;
            const pairsVerbs=VERBS.filter(v=>expr.pairsWith.includes(v.id)).map(v=>v.verb).join(", ");
            return(
              <div key={expr.id} style={{background:SURF,borderRadius:"12px",padding:"13px 15px",marginBottom:"7px",borderLeft:`3px solid ${locked?"#2A2D3A":EXPR_ACCENT}`,opacity:locked?0.5:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{fontSize:"15px",fontWeight:"bold",color:locked?"#555":EXPR_ACCENT}}>{expr.expr}</div>
                  {locked&&<div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",flexShrink:0}}>🔒 verrouillée</div>}
                </div>
                <div style={{fontSize:"11px",color:"#555",marginTop:"3px"}}>{expr.meaning}</div>
                <div style={{fontSize:"10px",color:"#3A3D4A",marginTop:"4px",fontFamily:"monospace"}}>paire avec : {pairsVerbs}</div>
                {!locked&&(
                  <div style={{display:"flex",gap:"4px",marginTop:"7px"}}>
                    {LVL_L.map((l,i)=>{ const c=prog[ecid(expr.id,i)]; const m=c&&c.reps>=3; const a=i===ml&&!m; const lk=i>ml;
                      return <div key={l} style={{flex:1,textAlign:"center",padding:"4px 2px",borderRadius:"6px",fontSize:"9px",fontFamily:"monospace",background:m?`${EXPR_ACCENT}2A`:a?`${EXPR_ACCENT}14`:"#111",color:m?EXPR_ACCENT:a?"#777":"#2A2A2A",border:a?`1px solid ${EXPR_ACCENT}33`:"1px solid transparent"}}>
                        {lk?"🔒":m?"✓":"·"} {l}</div>; })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── SETTINGS ─────────────────────────────────────────────────────────────
  if(screen==="settings")return(
    <div style={{background:BG,minHeight:"100vh",color:"#E4E0D8",fontFamily:"'Georgia',serif"}}>
      <div style={{padding:"18px 18px 0",display:"flex",alignItems:"center",gap:"12px"}}>
        <button onClick={()=>setScreen("home")} style={{background:"none",border:"none",color:"#555",fontSize:"20px",cursor:"pointer",padding:"4px"}}>←</button>
        <div style={{fontSize:"16px",fontWeight:"bold"}}>Paramètres audio</div>
      </div>

      <div style={{padding:"28px 20px",display:"flex",flexDirection:"column",gap:"16px"}}>

        {/* Status banner */}
        <div style={{background:apiKey?`#6BAF8A18`:`#E8855A18`,border:`1px solid ${apiKey?"#6BAF8A44":"#E8855A44"}`,borderRadius:"12px",padding:"14px 16px",display:"flex",gap:"12px",alignItems:"center"}}>
          <div style={{fontSize:"20px"}}>{apiKey?"🔊":"⚙️"}</div>
          <div>
            <div style={{fontSize:"13px",fontWeight:"bold",color:apiKey?"#6BAF8A":"#E8855A"}}>
              {apiKey?"ElevenLabs connecté · voix Charlotte":"Voix navigateur active (robotique)"}
            </div>
            <div style={{fontSize:"11px",color:"#666",marginTop:"2px"}}>
              {apiKey?"Audio naturel activé pour tous les boutons 🔊":"Ajoutez votre clé ElevenLabs pour un audio naturel"}
            </div>
          </div>
        </div>

        {/* Key input */}
        <div style={{background:SURF,borderRadius:"14px",padding:"20px"}}>
          <div style={{fontSize:"11px",color:"#555",fontFamily:"monospace",letterSpacing:"2px",marginBottom:"12px"}}>CLÉ API ELEVENLABS</div>
          <input
            type="password"
            value={keyInput}
            onChange={e=>setKeyInput(e.target.value)}
            placeholder="Collez votre clé ici…"
            style={{width:"100%",background:SURF2,border:"1px solid #2A2D3A",borderRadius:"10px",padding:"12px 14px",color:"#E4E0D8",fontSize:"14px",fontFamily:"monospace",boxSizing:"border-box",outline:"none"}}
          />
          <div style={{fontSize:"11px",color:"#444",marginTop:"8px",lineHeight:1.5}}>
            Votre clé est stockée uniquement sur cet appareil et envoyée directement à ElevenLabs. Elle n'est jamais partagée.
          </div>
          <button onClick={handleSaveKey}
            style={{width:"100%",marginTop:"14px",background:keySaved?"#6BAF8A":"#9B7FD4",border:"none",borderRadius:"10px",padding:"14px",color:"#fff",fontSize:"14px",fontWeight:"bold",fontFamily:"'Georgia',serif",cursor:"pointer",transition:"background 0.3s"}}>
            {keySaved?"✓ Clé enregistrée":"Enregistrer la clé"}
          </button>
          {apiKey&&(
            <button onClick={async()=>{ setApiKey(""); setKeyInput(""); await saveKey(""); }}
              style={{width:"100%",marginTop:"8px",background:"none",border:"1px solid #2A2D3A",borderRadius:"10px",padding:"12px",color:"#555",fontSize:"13px",fontFamily:"monospace",cursor:"pointer"}}>
              Supprimer la clé
            </button>
          )}
        </div>

        {/* Test button */}
        <div style={{background:SURF,borderRadius:"14px",padding:"18px"}}>
          <div style={{fontSize:"11px",color:"#555",fontFamily:"monospace",letterSpacing:"2px",marginBottom:"10px"}}>TESTER L'AUDIO</div>
          <button onClick={()=>handleSpeak("Bonjour, je m'appelle Charlotte. Je vais vous aider à préparer votre TCF.")}
            disabled={audioState==="loading"}
            style={{width:"100%",background:audioState==="loading"?SURF2:audioState==="playing"?`#6BAF8A22`:SURF2,border:`1px solid ${audioState==="playing"?"#6BAF8A":"#2A2D3A"}`,borderRadius:"10px",padding:"13px",color:audioState==="playing"?"#6BAF8A":"#888",fontSize:"13px",fontFamily:"monospace",cursor:"pointer",transition:"all 0.2s"}}>
            {audioState==="loading"?"⏳ Chargement…":audioState==="playing"?"▶ En lecture…":"🔊 Tester la voix française"}
          </button>
          <div style={{fontSize:"11px",color:"#444",marginTop:"8px",fontStyle:"italic"}}>
            {apiKey?"Voix : Charlotte (ElevenLabs · multilingue v2)":"Voix : navigateur (fallback)"}
          </div>
        </div>

        {/* ElevenLabs link */}
        <div style={{fontSize:"11px",color:"#3A4050",textAlign:"center",lineHeight:1.6}}>
          Clé disponible sur elevenlabs.io → Profile → API Keys{"\n"}
          Tier gratuit : 10 000 caractères / mois
        </div>
      </div>
    </div>
  );

  // ── DONE ─────────────────────────────────────────────────────────────────
  if(screen==="study"&&done)return(
    <div style={{background:BG,minHeight:"100vh",color:"#E4E0D8",fontFamily:"'Georgia',serif",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"32px"}}>
      <div style={{fontSize:"44px",marginBottom:"14px"}}>🌙</div>
      <div style={{fontSize:"22px",fontWeight:"bold",marginBottom:"6px"}}>Session terminée</div>
      <div style={{fontSize:"13px",color:"#555",marginBottom:"30px",textAlign:"center"}}>Bonne nuit. Les cartes se souviendront de vous.</div>
      <div style={{display:"flex",gap:"28px",marginBottom:"36px"}}>
        {[["✓",stats.easy,"#6BAF8A","Facile"],["~",stats.hard,"#E8BA5A","Difficile"],["↺",stats.again,"#E8855A","À revoir"]].map(([icon,count,color,label])=>(
          <div key={label} style={{textAlign:"center"}}>
            <div style={{fontSize:"26px",fontWeight:"bold",color}}>{count}</div>
            <div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",marginTop:"2px"}}>{label}</div>
          </div>
        ))}
      </div>
      <button onClick={()=>setScreen("home")} style={{background:SURF,border:"1px solid #2A2D3A",borderRadius:"12px",color:"#777",padding:"13px 30px",fontSize:"14px",fontFamily:"'Georgia',serif",cursor:"pointer"}}>Retour à l'accueil</button>
    </div>
  );

  // ── STUDY ────────────────────────────────────────────────────────────────
  if(screen==="study"){
    if(qIdx>=queue.length){setDone(true);return null;}
    const cur=queue[qIdx];
    const isExpr=cur.type==="expr";
    const item=isExpr?EXPRS.find(e=>e.id===cur.exprId):VERBS.find(v=>v.id===cur.verbId);
    const ld=item.levels[cur.lvl];
    const accent=isExpr?EXPR_ACCENT:item.accent;
    const lc=LVL_C[cur.lvl], ll=LVL_L[cur.lvl];

    // "pairs with" label for expressions
    const pairsLabel=isExpr?VERBS.filter(v=>item.pairsWith.includes(v.id)).map(v=>v.verb).join(" · "):null;

    return(
      <div style={{background:BG,minHeight:"100vh",color:"#E4E0D8",fontFamily:"'Georgia',serif",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"18px 18px 0",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <button onClick={()=>setScreen("home")} style={{background:"none",border:"none",color:"#555",fontSize:"20px",cursor:"pointer",padding:"4px"}}>←</button>
          <div style={{display:"flex",gap:"8px",alignItems:"center"}}>
            {isExpr&&<div style={{fontSize:"9px",fontFamily:"monospace",background:`${EXPR_ACCENT}22`,color:EXPR_ACCENT,border:`1px solid ${EXPR_ACCENT}44`,borderRadius:"10px",padding:"3px 8px"}}>EXPRESSION</div>}
            <div style={{fontSize:"10px",fontFamily:"monospace",background:`${lc}22`,color:lc,border:`1px solid ${lc}44`,borderRadius:"10px",padding:"3px 9px"}}>{ll}</div>
            <div style={{fontSize:"11px",color:"#444",fontFamily:"monospace"}}>{Math.min(qIdx+1,queue.length)}/{queue.length}</div>
          </div>
          <div style={{width:32}}/>
        </div>

        <div style={{margin:"10px 18px 0",height:"2px",background:"#1A1D28",borderRadius:"2px"}}>
          <div style={{height:"100%",width:`${(Math.min(qIdx+1,queue.length)/queue.length)*100}%`,background:accent,borderRadius:"2px",transition:"width 0.4s"}}/>
        </div>

        <div style={{flex:1,overflowY:"auto",padding:"14px 16px 8px",display:"flex",flexDirection:"column",gap:"10px"}}>

          {/* Item header */}
          <div style={{background:SURF,borderRadius:"14px",padding:"20px",borderLeft:`4px solid ${accent}`}}>
            <div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",letterSpacing:"2px",marginBottom:"5px"}}>
              {isExpr?"✨ EXPRESSION UTILE":item.cat}
            </div>
            <div style={{fontSize:"24px",fontWeight:"bold",color:isExpr?EXPR_ACCENT:"#E4E0D8"}}>{isExpr?item.expr:item.verb}</div>
            {isExpr&&<div style={{fontSize:"13px",color:"#777",marginTop:"3px",fontStyle:"italic"}}>{item.meaning}</div>}
            <div style={{fontSize:"11px",color:"#555",marginTop:"6px",lineHeight:1.5}}>{item.why}</div>
            {isExpr&&pairsLabel&&(
              <div style={{marginTop:"8px",fontSize:"10px",fontFamily:"monospace",color:"#3A4050"}}>
                🔗 paire avec : <span style={{color:"#555"}}>{pairsLabel}</span>
              </div>
            )}
            <button onClick={()=>handleSpeak(isExpr?item.expr:item.verb)} disabled={audioState==="loading"}
              style={{marginTop:"10px",background:"none",border:"1px solid #252830",borderRadius:"8px",color:audioState==="loading"?"#333":"#555",padding:"6px 12px",fontSize:"11px",fontFamily:"monospace",cursor:"pointer"}}>
              {audioState==="loading"?"⏳…":"🔊 prononcer"}
            </button>
          </div>

          {/* TCF Question */}
          <div style={{background:SURF2,borderRadius:"14px",padding:"17px"}}>
            <div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",letterSpacing:"2px",marginBottom:"8px"}}>QUESTION TCF · {ll}</div>
            <div style={{fontSize:"15px",lineHeight:1.65,color:"#C0BDB5"}}>{ld.tcfQ}</div>
            <button onClick={()=>handleSpeak(ld.tcfQ)} disabled={audioState==="loading"}
              style={{marginTop:"10px",background:"none",border:"1px solid #252830",borderRadius:"8px",color:audioState==="loading"?"#333":"#555",padding:"6px 12px",fontSize:"11px",fontFamily:"monospace",cursor:"pointer"}}>
              {audioState==="loading"?"⏳…":"🔊 écouter"}
            </button>
          </div>

          {/* Mic */}
          <div style={{background:SURF,borderRadius:"14px",padding:"15px"}}>
            <div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",letterSpacing:"2px",marginBottom:"9px"}}>VOTRE RÉPONSE</div>
            <button onClick={listening?stopListen:startListen}
              style={{width:"100%",background:listening?`${accent}18`:SURF2,border:`1.5px solid ${listening?accent:"#252830"}`,borderRadius:"10px",color:listening?accent:"#555",padding:"12px",fontSize:"13px",fontFamily:"monospace",cursor:"pointer",transition:"all 0.2s"}}>
              {listening?"⏹ Arrêter":"🎙 Parler en français"}
            </button>
            {transcript
              ?<div style={{marginTop:"9px",fontSize:"13px",color:"#E4E0D8",lineHeight:1.6,padding:"10px",background:SURF2,borderRadius:"8px"}}>{transcript}</div>
              :<div style={{marginTop:"7px",fontSize:"11px",color:"#383C4A",fontStyle:"italic"}}>Répondez en utilisant « {isExpr?item.expr:item.verb} »…</div>}
          </div>

          {/* Reveal */}
          {!revealed?(
            <button onClick={()=>setRevealed(true)}
              style={{background:accent,border:"none",borderRadius:"14px",color:isExpr?"#0D0F14":"#fff",padding:"16px",fontSize:"15px",fontWeight:"bold",fontFamily:"'Georgia',serif",cursor:"pointer"}}>
              Voir la réponse
            </button>
          ):(
            <>
              {/* Example */}
              <div style={{background:`${accent}14`,border:`1px solid ${accent}33`,borderRadius:"14px",padding:"18px"}}>
                <div style={{fontSize:"10px",color:accent,fontFamily:"monospace",letterSpacing:"2px",marginBottom:"7px"}}>EXEMPLE · {ll}</div>
                <div style={{fontSize:"15px",lineHeight:1.7}}>{ld.sentence}</div>
                <div style={{fontSize:"12px",color:"#777",fontStyle:"italic",marginTop:"5px"}}>{ld.translation}</div>
                <button onClick={()=>handleSpeak(ld.sentence)} disabled={audioState==="loading"}
                  style={{marginTop:"10px",background:"none",border:`1px solid ${accent}44`,borderRadius:"8px",color:audioState==="loading"?"#444":accent,padding:"7px 13px",fontSize:"11px",fontFamily:"monospace",cursor:"pointer"}}>
                  {audioState==="loading"?"⏳…":"🔊 écouter l'exemple"}
                </button>
              </div>

              {/* Breakdown */}
              <button onClick={()=>setShowBD(s=>!s)} style={{background:SURF,border:"1px solid #252830",borderRadius:"10px",color:"#666",padding:"12px",fontSize:"12px",fontFamily:"monospace",cursor:"pointer"}}>
                {showBD?"▲ Masquer le découpage":"▼ Découpage de la phrase"}
              </button>
              {showBD&&(
                <div style={{background:SURF,borderRadius:"12px",padding:"15px"}}>
                  <div style={{fontSize:"10px",color:"#555",fontFamily:"monospace",letterSpacing:"2px",marginBottom:"10px"}}>STRUCTURE</div>
                  {ld.breakdown.reduce((acc,item2,i)=>{if(i%2===0)acc.push([item2,ld.breakdown[i+1]]);return acc;},[]).map(([fr,en],i)=>(
                    <div key={i} style={{display:"flex",gap:"10px",padding:"7px 0",borderBottom:"1px solid #1C2030"}}>
                      <div style={{fontFamily:"monospace",fontSize:"12px",color:accent,flex:1}}>{fr}</div>
                      <div style={{fontSize:"12px",color:"#666",flex:1}}>{en}</div>
                    </div>
                  ))}
                  <div style={{marginTop:"10px",fontSize:"12px",color:"#888",fontStyle:"italic",lineHeight:1.5}}>💡 {ld.tip}</div>
                </div>
              )}

              {/* Conjugations — verbs only */}
              {!isExpr&&(
                <>
                  <button onClick={()=>setShowConj(s=>!s)} style={{background:SURF,border:"1px solid #252830",borderRadius:"10px",color:"#666",padding:"12px",fontSize:"12px",fontFamily:"monospace",cursor:"pointer"}}>
                    {showConj?"▲ Masquer les conjugaisons":"▼ Conjugaisons (présent)"}
                  </button>
                  {showConj&&(
                    <div style={{background:SURF,borderRadius:"12px",padding:"14px 16px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5px 12px"}}>
                      {item.conj.map((c2,i)=>(
                        <div key={i} style={{fontFamily:"monospace",fontSize:"13px",color:i<3?"#C0BDB5":"#666",padding:"4px 0",borderBottom:"1px solid #1A1D28"}}>{c2}</div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* SRS buttons */}
              <div style={{fontSize:"10px",color:"#444",fontFamily:"monospace",textAlign:"center",letterSpacing:"2px",paddingTop:"4px"}}>COMMENT ÉTAIT-CE ?</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"8px",paddingBottom:"24px"}}>
                {[["↺","À revoir",0,"#E8855A"],["~","Difficile",1,"#E8BA5A"],["✓","Facile",2,"#6BAF8A"]].map(([icon,label,q,color])=>(
                  <button key={label} onClick={()=>answer(q)} style={{background:`${color}18`,border:`1.5px solid ${color}44`,borderRadius:"12px",color,padding:"14px 6px",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px"}}>
                    <div style={{fontSize:"20px"}}>{icon}</div>
                    <div style={{fontSize:"10px",fontFamily:"monospace"}}>{label}</div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
  return null;
}
