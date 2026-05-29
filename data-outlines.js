// data-outlines.js — Outlines condensés des 7 matières MBE
window.BARBRI_OUTLINES = [
  {
    id: "torts",
    name: "Torts",
    weight: "~14%",
    color: "#B23A48",
    tagline: "La matière la plus intuitive. Penser comme un jury raisonnable.",
    sections: [
      {
        title: "I. Intentional Torts (7 torts classiques)",
        items: [
          { rule: "Battery", details: "Acte volontaire causant un contact nocif ou offensif avec autrui. Pas besoin d'intention de nuire — seulement intention du contact." },
          { rule: "Assault", details: "Acte volontaire créant chez la victime une apprehension raisonnable et imminente d'un contact nocif. Mots seuls ≠ assault sauf si associés à une menace." },
          { rule: "False Imprisonment", details: "Acte volontaire restreignant la victime dans une zone limitée, sans moyen raisonnable de s'échapper. La victime doit en être consciente OU subir un dommage." },
          { rule: "IIED (Intentional Infliction Emotional Distress)", details: "Conduite extreme & outrageous + intention/recklessness + détresse émotionnelle sévère. Standard très élevé." },
          { rule: "Trespass to Land", details: "Entrée volontaire sur la propriété d'autrui. Pas besoin de dommage — la violation suffit." },
          { rule: "Trespass to Chattels", details: "Interférence intentionnelle avec un bien meuble + dommage léger. Si interférence majeure → conversion." },
          { rule: "Conversion", details: "Interférence si substantielle qu'elle justifie payer la valeur entière. Remède : valeur de marché du bien." }
        ]
      },
      {
        title: "II. Defenses to Intentional Torts",
        items: [
          { rule: "Consent", details: "Express ou implied. Limité par sa portée — dépasser la portée = pas de consent." },
          { rule: "Self-defense / Defense of Others", details: "Force raisonnable. Force mortelle seulement si menace mortelle. Pas de retrait obligatoire chez soi (majority rule)." },
          { rule: "Defense of Property", details: "Force raisonnable mais JAMAIS de force mortelle pour protéger un bien (sauf si la personne est aussi en danger)." },
          { rule: "Necessity", details: "Public necessity = complete defense. Private necessity = défense partielle, doit payer le dommage actuel." }
        ]
      },
      {
        title: "III. Negligence — 4 éléments essentiels",
        items: [
          { rule: "1. Duty", details: "Obligation de soin envers les personnes foreseeable. Standard : reasonable person under circumstances. Pro = standard professionnel." },
          { rule: "2. Breach", details: "Failure de respecter le duty. Tests : Hand formula (B<PL), res ipsa loquitur (event normalement n'arrive pas sans negligence)." },
          { rule: "3. Causation", details: "Actual cause (but-for OU substantial factor) + Proximate cause (foreseeability). Eggshell plaintiff rule : prends ta victime telle qu'elle est." },
          { rule: "4. Damages", details: "Dommage actuel requis (pas comme intentional torts). Compensatoires : medical, lost wages, pain & suffering. Punitive si malice/reckless." }
        ]
      },
      {
        title: "IV. Special Negligence Rules",
        items: [
          { rule: "Negligence per se", details: "Violation d'une statute établit breach automatiquement si : (1) victime dans la classe protégée + (2) blessure du type que la statute visait à prévenir." },
          { rule: "Attractive Nuisance", details: "Owner liable envers enfants trespassers si condition dangereuse artificielle, owner sait que les enfants probable y vont, enfants trop jeunes pour comprendre." },
          { rule: "NIED (Negligent Infliction)", details: "Zone of danger rule OU bystander rule (close family member, témoin direct, distress sévère)." }
        ]
      },
      {
        title: "V. Defenses to Negligence",
        items: [
          { rule: "Contributory Negligence (minorité)", details: "Bar total au recovery du plaintiff. Sauf last clear chance doctrine." },
          { rule: "Comparative Negligence (majorité)", details: "Pure : recovery réduit par % de fault. Modified : si plaintiff > 50 % (ou 51%) → no recovery." },
          { rule: "Assumption of Risk", details: "Express (signed waiver) ou implied. Knowledge + voluntary acceptance." }
        ]
      },
      {
        title: "VI. Strict Liability",
        items: [
          { rule: "Abnormally Dangerous Activities", details: "6 facteurs Restatement. Ex : explosifs, animaux sauvages, wild bestiality." },
          { rule: "Animals", details: "Wild animals : strict liability. Domestic : seulement si owner KNEW dangereux propensities." }
        ]
      },
      {
        title: "VII. Products Liability — 5 théories",
        items: [
          { rule: "Strict products liability", details: "Vendeur commercial + produit defective when sold + cause damages. Defects : manufacturing, design, warning." },
          { rule: "Negligence", details: "Standard duty/breach/causation/damages dans le contexte produit." },
          { rule: "Breach of warranty", details: "Express, implied merchantability, implied fitness for particular purpose." },
          { rule: "Misrepresentation", details: "Material fact + reliance + damages." }
        ]
      },
      {
        title: "VIII. Defamation, Privacy, Misrepresentation",
        items: [
          { rule: "Defamation", details: "(1) Defamatory statement of fact, (2) of and concerning plaintiff, (3) publication to 3rd party, (4) damages. Public figure : actual malice required (NYT v Sullivan)." },
          { rule: "4 Privacy Torts", details: "Intrusion, appropriation, false light, public disclosure of private facts." },
          { rule: "Fraud", details: "Misrep + scienter + intent to induce + reliance + damages." }
        ]
      }
    ],
    tips: [
      "Toujours identifier le tort exact avant d'analyser. Battery ≠ Assault, IIED a un standard très haut.",
      "Pour negligence, écris les 4 éléments à chaque fois, même brièvement.",
      "Le plus testé : negligence (causation + damages) et products liability."
    ]
  },
  {
    id: "contracts",
    name: "Contracts & Sales",
    weight: "~14%",
    color: "#1F3A5F",
    tagline: "Première question toujours : UCC Art. 2 ou Common Law ?",
    sections: [
      {
        title: "I. Identifier le bon corps de règles",
        items: [
          { rule: "UCC Art. 2", details: "Sale of GOODS (biens meubles tangibles). Mixed contracts : predominant purpose test." },
          { rule: "Common Law", details: "Services, real estate, employment, intangibles." },
          { rule: "Merchant rules (UCC)", details: "Standards plus élevés si les deux parties sont merchants. Firm offer, battle of forms, additional terms." }
        ]
      },
      {
        title: "II. Formation",
        items: [
          { rule: "Offer", details: "Manifestation d'intent + termes définis + communiqué. Advertisements = invitations sauf si très spécifiques (Lefkowitz)." },
          { rule: "Acceptance", details: "Common law : mirror image rule. UCC : peut accepter avec termes différents (Battle of Forms § 2-207)." },
          { rule: "Consideration", details: "Bargained-for exchange + legal value. Past consideration = pas valid. Promissory estoppel = substitut." },
          { rule: "Mailbox Rule", details: "Acceptance effective à l'envoi (sauf rejet d'abord, alors revocation effective au receipt)." }
        ]
      },
      {
        title: "III. Defenses to Formation",
        items: [
          { rule: "Statute of Frauds (MYLEGS)", details: "Marriage, Year (>1an), Land, Executor, Goods $500+, Suretyship. Writing requis." },
          { rule: "Mistake", details: "Mutual mistake of material fact = rescindable. Unilateral mistake : généralement non, sauf l'autre partie connaissait." },
          { rule: "Misrepresentation / Fraud", details: "Material misrep + reliance = rescission. Fraud in factum vs fraud in inducement." },
          { rule: "Duress / Undue Influence", details: "Pressure illégitime privant de libre choix." },
          { rule: "Unconscionability", details: "Procedural + substantive. Test au moment de la formation." },
          { rule: "Illegality", details: "Contrat illégal = void. Sauf si parties innocent ou divisible." }
        ]
      },
      {
        title: "IV. Parol Evidence Rule",
        items: [
          { rule: "Règle générale", details: "Pas de evidence d'agreements oraux PRÉCÉDENTS le writing si écrit est integration finale." },
          { rule: "Exceptions", details: "Ambiguity, fraud/duress/mistake, condition precedent, supplemental terms si writing pas complete (UCC § 2-202)." }
        ]
      },
      {
        title: "V. Performance, Breach, Remedies",
        items: [
          { rule: "Common Law — Substantial Performance", details: "Performance imparfaite mais essentielle = droit au prix, moins damages." },
          { rule: "UCC — Perfect Tender", details: "Le vendeur doit livrer exactement ce qui a été commandé. Buyer peut rejeter pour any non-conformity (sauf installment contracts)." },
          { rule: "Anticipatory Repudiation", details: "Répudiation claire avant performance = breach immédiat. L'autre partie peut suer maintenant ou attendre." },
          { rule: "Damages — Expectation", details: "Place le plaintiff dans la position s'il y avait performance. Direct + consequential (Hadley v Baxendale : foreseeable)." },
          { rule: "Specific Performance", details: "Disponible pour unique goods + real estate. Pas pour personal services." },
          { rule: "Mitigation", details: "Plaintiff doit raisonnablement minimiser ses damages." }
        ]
      },
      {
        title: "VI. Third-Party Issues",
        items: [
          { rule: "Third-Party Beneficiaries", details: "Intended (peut suer) vs incidental (ne peut pas). Vested quand : sait du contrat + relies / brings suit." },
          { rule: "Assignment / Delegation", details: "Assignment des rights (sauf si personal). Delegation des duties (mais delegator reste liable)." }
        ]
      }
    ],
    tips: [
      "Toujours commencer par la classification UCC vs common law.",
      "Mémorise MYLEGS pour Statute of Frauds.",
      "Damages : start with expectation, then ask if reliance or restitution alternative."
    ]
  },
  {
    id: "crim",
    name: "Criminal Law & Procedure",
    weight: "~14%",
    color: "#7C3A2E",
    tagline: "Crim Law = éléments. Crim Pro = 4e/5e/6e Amendements.",
    sections: [
      {
        title: "I. Homicide (la plus testée)",
        items: [
          { rule: "First Degree Murder", details: "Premeditation + deliberation + specific intent to kill. Ou felony murder pour certains felonies (BARRK : Burglary, Arson, Rape, Robbery, Kidnapping)." },
          { rule: "Second Degree Murder", details: "Default murder. Malice aforethought (intent to kill, intent to do serious bodily harm, depraved heart, felony murder)." },
          { rule: "Voluntary Manslaughter", details: "Intentional killing sous adequate provocation + heat of passion + pas de cooling off period." },
          { rule: "Involuntary Manslaughter", details: "Killing par criminal negligence OU misdemeanor manslaughter." }
        ]
      },
      {
        title: "II. Inchoate Crimes",
        items: [
          { rule: "Attempt", details: "Specific intent to commit crime + substantial step (majority). Mere preparation insuffisant." },
          { rule: "Solicitation", details: "Inciting another to commit crime. Complete à l'acte de soliciting." },
          { rule: "Conspiracy", details: "Agreement + intent + overt act (majority). Pinkerton rule : co-conspirators liable for foreseeable crimes." }
        ]
      },
      {
        title: "III. Crimes contre les personnes & biens",
        items: [
          { rule: "Battery / Assault (criminel)", details: "Battery : unlawful application of force. Assault : attempted battery OU intentional creation of apprehension." },
          { rule: "Larceny", details: "Trespassory taking + carrying away + personal property of another + intent to permanently deprive AT THE TIME." },
          { rule: "Embezzlement", details: "Conversion d'un bien lawfully obtained (custody légitime au départ)." },
          { rule: "False Pretenses", details: "Obtenir TITLE par false representation of material fact + intent to defraud." },
          { rule: "Robbery", details: "Larceny + from person/presence + by force or threat." },
          { rule: "Burglary (common law)", details: "Breaking + entering + dwelling + of another + at night + intent to commit felony inside." }
        ]
      },
      {
        title: "IV. Defenses",
        items: [
          { rule: "Insanity", details: "M'Naghten (right/wrong), MPC (substantial capacity), Irresistible Impulse, Durham." },
          { rule: "Intoxication", details: "Voluntary : negate specific intent only. Involuntary : full defense." },
          { rule: "Self-defense", details: "Force raisonnable. Force mortelle si menace mortelle imminente. Pas de retrait obligatoire (majority chez soi)." },
          { rule: "Necessity / Duress", details: "Necessity : choix entre 2 maux. Duress : menace imminente de mort/serious bodily harm." }
        ]
      },
      {
        title: "V. 4e Amendement — Search & Seizure",
        items: [
          { rule: "État action + REP", details: "Government action + reasonable expectation of privacy (Katz). Pas de REP : open fields, garbage curbside, aerial." },
          { rule: "Warrant requirement", details: "Probable cause + neutral magistrate + particularity. Exceptions ci-dessous." },
          { rule: "Exceptions au warrant", details: "Search incident to lawful arrest (SILA), automobile exception, plain view, consent, stop & frisk (Terry), hot pursuit, exigent circumstances, inventory, special needs." },
          { rule: "Exclusionary Rule", details: "Fruit of the poisonous tree. Exceptions : independent source, inevitable discovery, attenuation, good faith." }
        ]
      },
      {
        title: "VI. 5e Amendement — Self-Incrimination + Miranda",
        items: [
          { rule: "Miranda requirements", details: "Custody + interrogation by govt agent → warnings obligatoires. Waiver doit être knowing/intelligent/voluntary." },
          { rule: "Invocation des droits", details: "Right to remain silent : doit être unequivocal (Berghuis). Right to counsel : invoque, tout interrogation cesse." },
          { rule: "Exception public safety", details: "Quarles : urgent public safety dispense des Miranda warnings." }
        ]
      },
      {
        title: "VII. 6e Amendement — Right to Counsel",
        items: [
          { rule: "Attachment", details: "S'attache au formal charging (indictment, arraignment). Spécifique à l'offense." },
          { rule: "Confrontation Clause", details: "Témoins testimoniaux doivent être confrontables. Crawford rule." },
          { rule: "Right to jury trial", details: "Si offense > 6 mois. Unanimous verdict requis dans criminal cases fédéraux et état (Ramos)." }
        ]
      }
    ],
    tips: [
      "Larceny vs Embezzlement vs False Pretenses : c'est la POSSESSION (vs custody vs title) qui change.",
      "Pour 4e A : toujours analyser (1) REP, (2) warrant?, (3) si non-warrant, quelle exception.",
      "Miranda : custody + interrogation. Routine traffic stop ≠ custody."
    ]
  },
  {
    id: "evidence",
    name: "Evidence",
    weight: "~14%",
    color: "#3E7C47",
    tagline: "Hearsay et ses exceptions. Apprends les numéros FRE par cœur.",
    sections: [
      {
        title: "I. Relevance (FRE 401, 402, 403)",
        items: [
          { rule: "FRE 401 — Relevance", details: "Any tendency to make a fact more or less probable + fact of consequence." },
          { rule: "FRE 403 — Balancing", details: "Even relevant : excluded si probative value substantially outweighed by unfair prejudice, confusion, waste of time." },
          { rule: "FRE 404(a) — Character", details: "Character pas admissible pour prouver action in conformity (sauf D peut ouvrir la porte, P peut alors rebut)." },
          { rule: "FRE 404(b) — Other Acts", details: "Other crimes/wrongs : pas admissible pour propensity. MAIS admissible pour MIMIC : Motive, Intent, Mistake (absence), Identity, Common scheme." }
        ]
      },
      {
        title: "II. Hearsay — FRE 801",
        items: [
          { rule: "Définition", details: "Out-of-court statement offered to prove truth of matter asserted." },
          { rule: "Non-hearsay (statements 801(d))", details: "Prior inconsistent statement under oath, prior consistent (rebut), prior identification, OPPOSING PARTY admission." },
          { rule: "Stratégie", details: "Toujours demander : est-ce offered pour la truth ? Si non (ex : effect on listener, notice, state of mind) → pas hearsay." }
        ]
      },
      {
        title: "III. Exceptions Hearsay — Declarant Available (FRE 803)",
        items: [
          { rule: "803(1) Present Sense Impression", details: "Statement describing event made WHILE perceiving ou immediately after." },
          { rule: "803(2) Excited Utterance", details: "Statement relating startling event under stress of excitement. Plus de latitude temporelle que PSI." },
          { rule: "803(3) Then-Existing State of Mind", details: "Statement de current mental, emotional, physical condition. Pas memory de past." },
          { rule: "803(4) Medical Diagnosis", details: "Statement made for medical diagnosis/treatment. Inclut cause si pertinente au traitement." },
          { rule: "803(5) Recorded Recollection", details: "Witness a oublié, le record était fait/adopté quand frais. Lu en evidence mais pas marqué exhibit." },
          { rule: "803(6) Business Records", details: "Record of regularly conducted activity, made at/near time, by someone with knowledge, kept in regular course." },
          { rule: "803(8) Public Records", details: "Activities of office, observations sous duty (sauf police observations in criminal cases against D), investigations factual findings (civil only)." }
        ]
      },
      {
        title: "IV. Exceptions Hearsay — Declarant Unavailable (FRE 804)",
        items: [
          { rule: "804(b)(1) Former Testimony", details: "Testimony in prior proceeding + partie avait opportunity & motive to develop." },
          { rule: "804(b)(2) Dying Declaration", details: "Statement made under belief of imminent death + concerne la cause. Homicide ou civil only." },
          { rule: "804(b)(3) Statement Against Interest", details: "Statement contrary to declarant's pecuniary/penal/civil interest. Si criminal contre D : corroboration requise." },
          { rule: "804(b)(6) Forfeiture by Wrongdoing", details: "Si partie a wrongfully caused declarant's unavailability." }
        ]
      },
      {
        title: "V. Confrontation Clause (criminal cases)",
        items: [
          { rule: "Crawford rule", details: "Testimonial statements admissibles seulement si : (1) declarant unavailable + (2) prior opportunity to cross-examine." },
          { rule: "Testimonial vs non-testimonial", details: "Testimonial : police interrogation, prelim hearing, grand jury. Non-testimonial : excited utterances, business records, casual statements." }
        ]
      },
      {
        title: "VI. Impeachment",
        items: [
          { rule: "Méthodes", details: "Bias, prior inconsistent statement, prior convictions (FRE 609), bad acts (FRE 608(b)), reputation/opinion truthfulness." },
          { rule: "FRE 609 — Prior Convictions", details: "Felony/crime impliquant dishonesty : automatique. Witness non-D : balancing. D : reverse balancing. >10 ans : rarely admissible." }
        ]
      },
      {
        title: "VII. Privileges",
        items: [
          { rule: "Attorney-Client", details: "Communication + in confidence + for legal advice. Survit la mort. Exception : crime/fraud." },
          { rule: "Spousal", details: "Spousal testimonial (criminal, held by witness spouse) + marital communications (both spouses, survives divorce)." },
          { rule: "5th A privilege", details: "Self-incrimination. Pas pour corp, pas pour records pre-existing (sauf testimonial act of production)." }
        ]
      }
    ],
    tips: [
      "Diagramme hearsay : (1) statement ? (2) by declarant ? (3) out of court ? (4) offered for truth ?",
      "Si non-hearsay : effect on listener, state of mind, verbal acts, prior identification.",
      "Crawford = uniquement en criminal. Civil cases ignorent ça."
    ]
  },
  {
    id: "property",
    name: "Real Property",
    weight: "~14%",
    color: "#704B17",
    tagline: "La plus dense. RAP et recording acts piègent tout le monde.",
    sections: [
      {
        title: "I. Present Estates & Future Interests",
        items: [
          { rule: "Fee Simple Absolute", details: "« To A and his heirs ». Plus grand estate. Pas de future interest." },
          { rule: "Fee Simple Determinable", details: "« To A so long as / while / until ». Auto-reverts. Future interest = Possibility of Reverter (grantor)." },
          { rule: "Fee Simple Subject to Condition Subsequent", details: "« To A, but if / provided that... ». Grantor doit reclaim. Future interest = Right of Re-entry." },
          { rule: "Life Estate", details: "« To A for life ». Future interest : Reversion (grantor) ou Remainder (3rd party)." },
          { rule: "Remainders", details: "Vested (identified person, no condition) vs Contingent (unascertained person OR condition precedent)." }
        ]
      },
      {
        title: "II. Rule Against Perpetuities (RAP)",
        items: [
          { rule: "Règle classique", details: "Interest must vest, if at all, within 21 years after some life in being at creation." },
          { rule: "Approche pratique", details: "(1) Identify the interest. (2) Identify lives in being. (3) Ask : peut-il y avoir VESTING > 21 ans après leur mort ? Si oui → violation." },
          { rule: "Affected", details: "Contingent remainders, executory interests, vested remainders subject to open. PAS affected : reversion, possibility of reverter, right of re-entry, vested remainders." }
        ]
      },
      {
        title: "III. Concurrent Estates",
        items: [
          { rule: "Joint Tenancy", details: "4 unities : Time, Title, Interest, Possession. Right of survivorship. Unilatérale severance possible." },
          { rule: "Tenancy in Common", details: "Pas de survivorship. Inheritable. Each tenant has undivided right to possess whole." },
          { rule: "Tenancy by Entirety", details: "Only spouses (où reconnu). Pas de unilateral severance. Survivorship." }
        ]
      },
      {
        title: "IV. Landlord-Tenant",
        items: [
          { rule: "Types of Tenancies", details: "Term of years, periodic, at will, at sufferance." },
          { rule: "Tenant Duties", details: "Pay rent, avoid waste, return premises." },
          { rule: "Landlord Duties", details: "Deliver possession, implied warranty of habitability (residential), implied covenant of quiet enjoyment." },
          { rule: "Constructive Eviction", details: "LL substantially interferes + T notice + LL fails to act + T quitte premises within reasonable time." }
        ]
      },
      {
        title: "V. Easements",
        items: [
          { rule: "Création", details: "Express (writing), implied (prior use, necessity), prescription (like AP : OCEAN), estoppel." },
          { rule: "Appurtenant vs In Gross", details: "Appurtenant : benefits a specific parcel (dominant), passes with land. In gross : personal (utility companies)." },
          { rule: "Termination", details: "Release, merger, abandonment, prescription, end of necessity, estoppel, destruction, condemnation." }
        ]
      },
      {
        title: "VI. Covenants & Equitable Servitudes",
        items: [
          { rule: "Real Covenants", details: "Pour MONEY damages. WITHN : Writing, Intent, Touch & concern, Horizontal & Vertical privity, Notice." },
          { rule: "Equitable Servitudes", details: "Pour INJUNCTION. WITN : Writing (or implied from common scheme), Intent, Touch & concern, Notice." }
        ]
      },
      {
        title: "VII. Adverse Possession (OCEAN)",
        items: [
          { rule: "Éléments", details: "Open & notorious + Continuous + Exclusive + Actual + Notorious (hostile / under claim of right). Pour le statutory period." }
        ]
      },
      {
        title: "VIII. Recording Acts (le plus piégeant)",
        items: [
          { rule: "Race", details: "First to record wins. Minorité d'États (NC, LA)." },
          { rule: "Notice", details: "Subsequent BFP wins even if doesn't record first. La clé : BFP au moment de l'achat." },
          { rule: "Race-Notice", details: "Subsequent BFP wins only if records FIRST. Majorité d'États." },
          { rule: "BFP (Bona Fide Purchaser)", details: "Purchaser for value + without notice (actual, constructive, inquiry)." }
        ]
      },
      {
        title: "IX. Mortgages",
        items: [
          { rule: "Théories", details: "Lien theory (majority), title theory, intermediate." },
          { rule: "Transferts", details: "Buyer 'subject to' = pas personal liability. Buyer 'assumes' = personal liability." },
          { rule: "Foreclosure", details: "Senior mortgage forecloses → wipes out juniors (mais ils gardent claim contre debtor)." }
        ]
      }
    ],
    tips: [
      "Future interests : dessine un diagramme pour chaque hypo. C'est la seule façon.",
      "RAP : commence toujours par identifier les lives in being.",
      "Recording acts : (1) classify l'acte (race/notice/race-notice), (2) check si chaque taker est BFP."
    ]
  },
  {
    id: "conlaw",
    name: "Constitutional Law",
    weight: "~14%",
    color: "#2E5A88",
    tagline: "Standing, separation of powers, scrutiny levels. Apprends les standards.",
    sections: [
      {
        title: "I. Judicial Power & Justiciability",
        items: [
          { rule: "Standing", details: "(1) Injury in fact (concrete, particularized), (2) Causation (traceable to D), (3) Redressability." },
          { rule: "Ripeness", details: "Pas trop tôt — actual harm or immediate threat." },
          { rule: "Mootness", details: "Pas trop tard — live controversy. Exceptions : capable of repetition, voluntary cessation." },
          { rule: "Political Question", details: "Textually committed à autre branch OR pas de judicially manageable standards." }
        ]
      },
      {
        title: "II. Federal Powers",
        items: [
          { rule: "Commerce Clause", details: "Congress peut réguler : (1) channels, (2) instrumentalities, (3) activities substantially affecting interstate commerce (aggregation OK pour economic)." },
          { rule: "Taxing & Spending", details: "Conditional spending OK si : general welfare, unambiguous conditions, related to federal interest, no independent constitutional bar, no coercion (NFIB v Sebelius)." },
          { rule: "Necessary & Proper", details: "Pas un pouvoir indépendant — augmente les autres pouvoirs enumerated." },
          { rule: "10e Amendement", details: "Anti-commandeering : Feds peuvent pas forcer states à passer/enforce lois (Printz). Mais peuvent inciter (conditional funding)." }
        ]
      },
      {
        title: "III. Separation of Powers",
        items: [
          { rule: "Executive Power", details: "President : commander in chief, treaties (Senate 2/3), executive agreements, appointments, pardons (fed only)." },
          { rule: "Youngstown Framework", details: "(1) Acting with Congress authorization = max power. (2) Silence = zone of twilight. (3) Against Congress will = lowest ebb." },
          { rule: "Legislative Vetoes", details: "Unconstitutional (Chadha) — viole bicameralism + presentment." },
          { rule: "Impoundment", details: "President pas le droit de refuser de spend money already appropriated par Congress." }
        ]
      },
      {
        title: "IV. Dormant Commerce Clause",
        items: [
          { rule: "Règle", details: "States ne peuvent pas discriminate contre OR unduly burden interstate commerce." },
          { rule: "Discriminatory laws", details: "Strict scrutiny : state doit prouver important interest + no less restrictive alternative." },
          { rule: "Facially neutral mais burdens commerce", details: "Pike balancing : burden vs local benefit." },
          { rule: "Exceptions", details: "Market participant doctrine, Congressional consent, traditional state functions." }
        ]
      },
      {
        title: "V. Privileges & Immunities (Art IV § 2)",
        items: [
          { rule: "Règle", details: "Citizens of one state = same fundamental rights as residents in another state (employment, civil rights, access to courts)." },
          { rule: "Application", details: "Test : substantial reason + closely tailored. Corporations & non-citizens pas protégés." }
        ]
      },
      {
        title: "VI. Due Process & Equal Protection — Scrutiny Levels",
        items: [
          { rule: "Strict Scrutiny", details: "Suspect classifications (race, alienage, national origin) + fundamental rights. Test : compelling state interest + narrowly tailored + least restrictive means. Govt rarely wins." },
          { rule: "Intermediate Scrutiny", details: "Quasi-suspect (gender, illegitimacy). Test : important interest + substantially related." },
          { rule: "Rational Basis", details: "Everything else (age, wealth, etc.). Test : legitimate interest + rationally related. Govt almost always wins." }
        ]
      },
      {
        title: "VII. First Amendment — Speech",
        items: [
          { rule: "Content-based regulation", details: "Strict scrutiny." },
          { rule: "Content-neutral regulation", details: "Intermediate : important interest + narrowly tailored + alternative channels." },
          { rule: "Unprotected speech", details: "Incitement (Brandenburg), true threats, fighting words, obscenity (Miller), defamation, child porn." },
          { rule: "Commercial speech", details: "Intermediate scrutiny (Central Hudson)." },
          { rule: "Symbolic speech", details: "Govt may regulate si important interest + unrelated to suppression + narrowly tailored (O'Brien)." }
        ]
      },
      {
        title: "VIII. First Amendment — Religion",
        items: [
          { rule: "Free Exercise", details: "Neutral laws of general applicability OK même si burden religion (Smith). Mais : strict scrutiny if targets religion." },
          { rule: "Establishment Clause", details: "Lemon test (largely replaced) → historical practices + endorsement test. Kennedy v Bremerton : historical analysis dominant maintenant." }
        ]
      }
    ],
    tips: [
      "Question : qui agit (Congress, President, State) ? Quel pouvoir ? Quel droit affecté ?",
      "Toujours identifier le niveau de scrutiny applicable AVANT d'analyser.",
      "Standing en premier — pas de standing, pas de case."
    ]
  },
  {
    id: "civpro",
    name: "Civil Procedure",
    weight: "~14%",
    color: "#5C2E6B",
    tagline: "SMJ, PJ, Erie, joinder. Beaucoup de tests mécaniques.",
    sections: [
      {
        title: "I. Subject Matter Jurisdiction",
        items: [
          { rule: "Federal Question", details: "28 USC § 1331 : claim arising under federal law. Well-pleaded complaint rule — federal issue doit être dans le complaint." },
          { rule: "Diversity Jurisdiction", details: "§ 1332 : complete diversity (pas same state) + amount in controversy > $75,000." },
          { rule: "Supplemental Jurisdiction", details: "§ 1367 : common nucleus of operative fact. Limites pour diversity (§ 1367(b))." },
          { rule: "Removal", details: "§ 1441 : D peut remove dans federal court si fed court would have had original jurisdiction. 30 jours. Pas de removal in diversity si D est citoyen du forum." }
        ]
      },
      {
        title: "II. Personal Jurisdiction",
        items: [
          { rule: "Traditional Bases", details: "Présence in state (when served), domicile, consent." },
          { rule: "Long-arm + Constitutional", details: "État a long-arm + constitutional minimum contacts (International Shoe) + fair play & substantial justice." },
          { rule: "Specific vs General", details: "Specific : claim arises from contacts. General : at home (domicile, état d'incorporation, principal place of business pour corp)." },
          { rule: "Stream of Commerce", details: "Asahi divide → maintenant Nicastro : intentional targeting d'État requis." }
        ]
      },
      {
        title: "III. Venue & Transfer",
        items: [
          { rule: "Venue (§ 1391)", details: "(1) Any D resides if all D in same state, OR (2) substantial part of events, OR (3) catch-all si nothing else applies." },
          { rule: "Transfer (§ 1404)", details: "To any district where could have been brought, for convenience/justice." },
          { rule: "Forum Non Conveniens", details: "Common law dismissal si forum plus adequate ailleurs." }
        ]
      },
      {
        title: "IV. Erie Doctrine",
        items: [
          { rule: "Règle", details: "Federal court in diversity : federal procedure + state substantive law." },
          { rule: "Hanna Test", details: "Si Federal Rule on point : Rule wins (sauf si exceeds Rules Enabling Act)." },
          { rule: "Byrd Balancing", details: "Si no federal rule : (1) outcome determinative ? (2) state interest ? (3) federal interest ? Balance." }
        ]
      },
      {
        title: "V. Pleadings",
        items: [
          { rule: "Complaint — Rule 8(a)", details: "Short & plain statement + jurisdictional ground + relief demanded. Twombly/Iqbal : plausibility standard." },
          { rule: "Rule 12 Motions", details: "12(b)(1) SMJ, 12(b)(2) PJ, 12(b)(3) venue, 12(b)(6) failure to state claim, 12(b)(7) failure to join indispensable party." },
          { rule: "Answer", details: "Admit/deny + affirmative defenses. Waivable defenses (12(b)(2)-(5)) doivent être raised dans answer OR pre-answer motion." }
        ]
      },
      {
        title: "VI. Joinder",
        items: [
          { rule: "Rule 18 — Joinder of Claims", details: "Any claim against opposing party. Permissive." },
          { rule: "Rule 19 — Required Parties", details: "(1) Court can't accord complete relief without them, OR (2) protect their interests. Si indispensable & can't be joined → dismiss." },
          { rule: "Rule 20 — Permissive Joinder", details: "Same transaction/occurrence + common question of law/fact." },
          { rule: "Rule 14 — Impleader", details: "D may bring 3rd party who may be liable to D for all/part of claim against D (indemnity)." },
          { rule: "Rule 24 — Intervention", details: "Of right (interest impaired + not adequately represented) OR permissive." },
          { rule: "Rule 23 — Class Actions", details: "Numerosity + commonality + typicality + adequacy. Plus 23(b)(1)/(2)/(3) requirements." }
        ]
      },
      {
        title: "VII. Discovery",
        items: [
          { rule: "Scope (Rule 26(b))", details: "Anything nonprivileged + relevant + proportional to needs of case." },
          { rule: "Work Product", details: "Prepared in anticipation of litigation. Substantial need exception." },
          { rule: "Privilege", details: "Attorney-client, etc. Can be waived." }
        ]
      },
      {
        title: "VIII. Summary Judgment & Trial",
        items: [
          { rule: "Rule 56 — Summary Judgment", details: "No genuine dispute of material fact + entitled to judgment as matter of law. View evidence in light most favorable to non-movant." },
          { rule: "Rule 50 — JMOL", details: "After party has been fully heard. Reasonable jury could not find for that party." },
          { rule: "Rule 59 — New Trial", details: "Verdict against weight of evidence, excessive damages, error of law, etc." }
        ]
      },
      {
        title: "IX. Preclusion",
        items: [
          { rule: "Claim Preclusion (Res Judicata)", details: "(1) Same parties, (2) same claim (same transaction), (3) final judgment on merits, (4) court of competent jurisdiction." },
          { rule: "Issue Preclusion (Collateral Estoppel)", details: "(1) Same issue, (2) actually litigated, (3) determined by valid final judgment, (4) essential to judgment." }
        ]
      }
    ],
    tips: [
      "Toujours commencer : SMJ → PJ → Venue. Si une de ces 3 échoue, le case est out.",
      "Erie : (1) federal rule on point ? (2) si oui, Hanna. (3) Si non, Byrd balancing.",
      "12(b) motions : (2)(3)(4)(5) waivables → assert ensemble ou perdues."
    ]
  },
  {
    id: "ba",
    name: "Business Associations",
    weight: "MEE",
    color: "#A88936",
    tagline: "Pas au MBE. Mais très probable au MEE — agency, partnership, corp, LLC.",
    sections: [
      {
        title: "I. Agency",
        items: [
          { rule: "Formation", details: "Consent du principal + consent de l'agent + acting on principal's behalf + sous son contrôle. Pas de writing requis (sauf equal dignities rule)." },
          { rule: "Actual authority", details: "Express (donnée par P) ou implied (raisonnablement nécessaire pour exécuter l'express)." },
          { rule: "Apparent authority", details: "P représente à un tiers que A a autorité, le tiers s'y fie raisonnablement. P lié même sans actual authority." },
          { rule: "Ratification", details: "P approuve un acte non autorisé après coup. Conditions : P avait capacité au moment de l'acte + connaissance des faits matériels + ratifie le tout (pas par parts)." },
          { rule: "Fiduciary duties de l'agent", details: "Loyalty (pas de self-dealing, pas de competing), care, obedience, accounting. Breach → disgorgement + damages." },
          { rule: "Responsabilité du principal pour torts de l'agent", details: "Respondeat superior : employer liable pour torts dans le scope of employment. Independent contractors : généralement non, sauf inherently dangerous activity ou non-delegable duty." }
        ]
      },
      {
        title: "II. Partnership (General Partnership / UPA)",
        items: [
          { rule: "Formation", details: "2+ personnes co-owning a business for profit. Pas de writing requis. Test : sharing of profits = presumption of partnership." },
          { rule: "Partners = agents", details: "Chaque partner est agent de la partnership pour acts in ordinary course of business. Apparent authority forte." },
          { rule: "Fiduciary duties", details: "Loyalty (pas de self-dealing, pas d'usurping partnership opportunities, pas de competing) + care (gross negligence standard) + good faith." },
          { rule: "Liability", details: "JOINT AND SEVERAL pour tous obligations. Personal assets at risk. Incoming partner liable seulement avec partnership assets pour pre-existing debts." },
          { rule: "Dissociation vs Dissolution", details: "Dissociation = un partner quitte (partnership peut continuer). Dissolution = wind-up complet. RUPA permet buy-out sans dissolution." },
          { rule: "Profits & losses", details: "Default : equal shares (peu importe contribution). Modifiable par agreement." }
        ]
      },
      {
        title: "III. LLP & LLC",
        items: [
          { rule: "LLP (Limited Liability Partnership)", details: "Partnership + écran de responsabilité pour partners (pas liable pour partner co-partners' negligence ou contracts of partnership)." },
          { rule: "LLC — Formation", details: "Articles of Organization filed + operating agreement (recommandé mais pas requis). Members = owners." },
          { rule: "LLC — Gouvernance", details: "Member-managed (par défaut) OU manager-managed. Operating agreement domine." },
          { rule: "LLC — Limited liability", details: "Members not personally liable pour LLC debts. Mais piercing possible (fraud, alter ego, undercapitalization)." },
          { rule: "LLC — Fiduciary duties", details: "Managers (manager-managed) ou members (member-managed) doivent loyalty + care à la LLC. Operating agreement peut limiter (mais pas éliminer)." }
        ]
      },
      {
        title: "IV. Corporations — Formation & Structure",
        items: [
          { rule: "Formation", details: "Articles of Incorporation filed avec State + payment fees. De jure si tout OK ; de facto si bonne foi + colorable attempt + acting as corp." },
          { rule: "Promoters", details: "Pre-incorporation contracts : promoter personally liable jusqu'à novation par la corp (acceptance + release du promoter)." },
          { rule: "Piercing the corporate veil", details: "Court ignore corporate form si : (1) alter ego/instrumentality, (2) undercapitalization, (3) fraud/inequitable conduct. Plus facile pour torts que contracts." },
          { rule: "Ultra vires", details: "Acts beyond corporate purpose. Modern : limited remedy — shareholders peuvent enjoin, state peut dissolve, corp peut suer officers/directors." }
        ]
      },
      {
        title: "V. Corporations — Shareholders",
        items: [
          { rule: "Voting", details: "1 share = 1 vote par défaut. Quorum : majority of outstanding shares present. Action : majority of votes cast (sauf elections : plurality)." },
          { rule: "Voting agreements & trusts", details: "Pooling agreements (valides, enforceable). Voting trusts (10 ans max, file with corp)." },
          { rule: "Cumulative voting", details: "Pour board elections, si autorisé. Formule : (shares × directors) / (directors + 1) + 1 = shares nécessaires pour élire 1 director." },
          { rule: "Derivative suit", details: "Shareholder sues on behalf of corp pour wrong à la corp. Conditions : (1) standing au moment de l'acte, (2) demand on board (sauf futile), (3) fair representation." },
          { rule: "Direct suit", details: "Shareholder sues pour wrong à elle directement (pas à la corp). Ex : denial of voting rights, refus de paiement de dividende déclaré." },
          { rule: "Inspection rights", details: "Shareholder peut inspecter books & records si proper purpose related to interest as shareholder. Demande écrite + 5 business days notice." }
        ]
      },
      {
        title: "VI. Corporations — Directors & Officers",
        items: [
          { rule: "Business Judgment Rule", details: "Présomption : directors acted (1) en bonne foi, (2) avec care, (3) honestly believed in best interest. Renversable si breach of duty démontré." },
          { rule: "Duty of Care", details: "Reasonable director under similar circumstances. Be informed before deciding. Gross negligence standard (modern)." },
          { rule: "Duty of Loyalty", details: "No self-dealing without disclosure + approval. Conflict transactions : safe harbor if (a) disclosed + approved by disinterested directors, (b) disclosed + approved by shareholders, (c) fair to corp." },
          { rule: "Corporate opportunity doctrine", details: "Director/officer ne peut pas prendre une opportunity qui appartient à la corp sans la lui offrir d'abord. Test : line of business + interest/expectancy." },
          { rule: "Indemnification", details: "Mandatory si director wholly successful. Permissive si acted in good faith + reasonable belief in corp's best interest. Jamais pour deliberate wrongdoing." }
        ]
      },
      {
        title: "VII. Corporations — Fundamental Changes",
        items: [
          { rule: "Mergers, sale of all assets, dissolution", details: "Require : (1) board resolution, (2) shareholder approval (majority de outstanding shares typiquement), (3) filing." },
          { rule: "Dissenters/appraisal rights", details: "Shareholder qui dissent peut demander fair value of shares en cash. Disponible pour : merger, sale of all assets, certains amendments. Strict procedure required." },
          { rule: "Short-form merger", details: "Parent owning 90%+ peut absorber subsidiary sans shareholder vote." }
        ]
      },
      {
        title: "VIII. Securities — 10b-5 & 16(b) (highly-tested)",
        items: [
          { rule: "Rule 10b-5", details: "Anti-fraud. Éléments : (1) misrep/omission of material fact, (2) scienter (intent or recklessness), (3) in connection with purchase/sale, (4) reliance, (5) damages, (6) interstate commerce/national exchange." },
          { rule: "Insider trading", details: "Trading on material non-public information by insider OR tippee (qui sait que tipper a breached duty + tipper benefited). Misappropriation theory aussi." },
          { rule: "Section 16(b)", details: "Short-swing profits. Officer/director/10%+ shareholder doit disgorge profits sur achat+vente (ou vente+achat) dans 6 mois. Strict liability — pas besoin de scienter." }
        ]
      }
    ],
    tips: [
      "Au MEE, la question signale souvent : 'corporation' / 'partnership' / 'LLC' → identifie le bon corps de règles d'abord.",
      "BJR est ton ami : présomption de validité, charge renversée seulement avec preuve.",
      "10b-5 et 16(b) reviennent souvent. Mémorise les éléments par cœur."
    ]
  },
  {
    id: "mee_only",
    name: "MEE-only (survol)",
    weight: "MPT",
    color: "#6B6459",
    tagline: "Retirées du MEE en juillet 2026. Peuvent apparaître au MPT avec ressources fournies — connais juste l'essentiel.",
    sections: [
      {
        title: "I. Conflict of Laws",
        items: [
          { rule: "Tort — approches", details: "(1) Place of injury (1st Restatement, traditional). (2) Most significant relationship (2nd Restatement, majority modern). (3) Governmental interest analysis." },
          { rule: "Contract — approches", details: "(1) Place of contracting (1st). (2) Most significant relationship (2nd, majority). Choice of law clause généralement enforced sauf no relationship + violates public policy." },
          { rule: "Domicile", details: "Physical presence + intent to remain indefinitely. Une seule à la fois. Change par moving + new intent." },
          { rule: "Full Faith & Credit", details: "Final judgment of one state must be recognized par les autres, sauf : no SMJ/PJ ou fraud." }
        ]
      },
      {
        title: "II. Family Law",
        items: [
          { rule: "Marriage — formation", details: "License + ceremony (most states). Common law marriage : reconnue dans ~10 états (cohabitation + intent + holding out)." },
          { rule: "Divorce — grounds", details: "No-fault (irreconcilable differences) disponible partout. Fault grounds (adultery, cruelty, desertion) encore disponibles dans certains états." },
          { rule: "Property division", details: "Community property states (~9) : marital property split 50/50. Equitable distribution states (majority) : just division (pas forcément égal)." },
          { rule: "Alimony", details: "Need + ability to pay. Types : permanent, rehabilitative, lump sum. Modifiable si circumstances changent (sauf lump sum)." },
          { rule: "Child custody — best interests", details: "Multi-factor. Considérations : health, environment, child's preferences (age-dependent), parents' fitness, history of abuse." },
          { rule: "Child support — guidelines", details: "Income shares model (majority) ou percentage of income. Modifiable si substantial change of circumstances." }
        ]
      },
      {
        title: "III. Trusts & Estates",
        items: [
          { rule: "Will — formalities", details: "Writing + testator's signature + 2 witnesses (most states). Holographic will (handwritten, signed) reconnu dans ~25 états sans witnesses." },
          { rule: "Revocation", details: "By subsequent writing (express ou inconsistent) OU physical act (burning, tearing) with intent." },
          { rule: "Intestate succession", details: "No will → state statute. Spouse + descendants prioritaires. Per stirpes vs per capita selon état." },
          { rule: "Trust — éléments", details: "(1) Settlor with intent, (2) ascertainable beneficiaries, (3) trust property (res), (4) trustee (court will appoint if missing), (5) legal purpose." },
          { rule: "Trustee duties", details: "Loyalty + care + impartiality + segregation of trust assets + accounting. No self-dealing." },
          { rule: "RAP for trusts", details: "Future interests must vest within 21 ans + life in being. Modern trend : abolished or modified by USRAP (90 years wait-and-see)." }
        ]
      },
      {
        title: "IV. Secured Transactions (UCC Art. 9)",
        items: [
          { rule: "Attachment — 3 éléments", details: "(1) Value given by secured party, (2) debtor has rights in collateral, (3) security agreement (signed by debtor OR creditor in possession/control)." },
          { rule: "Perfection — méthodes", details: "(1) Filing financing statement (UCC-1) — most general. (2) Possession (for goods, instruments). (3) Control (for deposit accounts, investment property). (4) Automatic (PMSI in consumer goods)." },
          { rule: "PMSI (Purchase Money Security Interest)", details: "Seller financing the goods purchased. Super-priority : perfect within 20 days of debtor's possession → priority over earlier-filed SI." },
          { rule: "Priority — règles", details: "Perfected > unperfected. Among perfected : first to file/perfect wins (whichever first). PMSI special rules." },
          { rule: "Default & remedies", details: "Secured party may repossess (sans breach of peace) + sell (commercially reasonable). Notice à debtor required. Deficiency permitted (sauf consumer goods sous certaines conditions)." }
        ]
      }
    ],
    tips: [
      "Ces 4 matières sont retirées du MEE pour juillet 2026 mais peuvent apparaître au MPT — avec sources fournies.",
      "Ne consacre pas plus de 4 h à chacune. Survole les concepts de base, c'est tout.",
      "Au MPT, suis UNIQUEMENT les sources du dossier — ne cite jamais une règle vue ici sans qu'elle apparaisse dans le file/library."
    ]
  }
,
  {
    id: 'mee_tested',
    name: 'MEE Most-Tested',
    tagline: 'All 84 rules ranked by frequency across 39 UBE-era MEE exams (Jul 2007 \u2013 Jul 2025). Retired subjects excluded. Source: 266 Bar Prep.',
    sections: [
      { title: 'Civil Procedure (82% of MEE exams)', items: [
        { rule: '[36%] Subject Matter Jurisdiction: Diversity of Citizenship', details: 'Diversity is one of two doors into federal subject-matter jurisdiction (the other is federal question). Federal courts have diversity SMJ when (1) the amount in controversy from the plaintiff\'s perspective exceeds $75,000 (more than $75,000.01) and (2) there is complete diversity of citizenship, no plaintiff may be a citizen of the same state as an' },
        { rule: '[18%] Subject Matter Jurisdiction: Federal Question', details: 'Federal question is the second door into federal subject-matter jurisdiction (the first is diversity). Federal courts have FQ jurisdiction over civil actions arising under the Constitution, laws, or treaties of the United States. The plaintiff\'s claim must be explicitly based on a federal law or federal issue, and that federal basis must appear on ' },
        { rule: '[18%] Personal Jurisdiction', details: 'Personal (in personam) jurisdiction is the court\'s power over the defendant herself. The twostep inquiry: (1) does a state statute (typically a long-arm statute) authorize jurisdiction, and (2) does exercising jurisdiction satisfy constitutional due process? When the defendant is in-state, jurisdiction is straightforward, physical presence with val' },
        { rule: '[18%] Venue (Proper Venue & Transfer of Venue)', details: 'Venue identifies the proper federal district court within a state. Three places where venue is proper: (1) any district where any defendant resides (if multiple defendants, any district where any of them resides as long as all defendants reside in the same state); (2) any district where a substantial part of the events or omissions giving rise to t' },
        { rule: '[15%] Subject Matter Jurisdiction: Supplemental Jurisdiction', details: 'Supplemental jurisdiction (28 U.S.C. §1367) lets a federal court hear an additional claim or party that would not by itself satisfy subject-matter jurisdiction, when that additional claim derives from the same common nucleus of operative facts as a claim already in federal court. When the defendant adds a claim or party (counterclaim, crossclaim, i' },
        { rule: '[13%] Erie Doctrine, Substance vs. Procedure', details: 'In diversity cases, a federal court applies state substantive law and federal procedural law. Where a federal directive (the Constitution, a federal statute, or a Federal Rule of Civil Procedure) is on point and valid (statutes and rules must be authorized by Congress and, for FRCP, must really regulate procedure under the Rules Enabling Act), the ' },
        { rule: '[10%] Motion for Summary Judgment (Rule 56)', details: 'Under FRCP 56, the court grants summary judgment when there is no genuine dispute as to any material fact and the movant is entitled to judgment as a matter of law. A \'genuine dispute\' exists when both sides present admissible evidence on the same material point such that a reasonable jury could decide either way; if one side\'s allegations are unre' },
        { rule: '[8%] Removal', details: 'Removal (28 U.S.C. §§1441-1446) is the procedure for moving a civil action from state court to the federal district court embracing that state court. The case is currently in state court but the defendant wants it in federal court. Core test: removal is proper only if the case could have been brought in federal court in the first place, i.e., diver' },
        { rule: '[8%] Permissive Joinder of Parties (Rule 20)', details: 'Under FRCP 20, multiple plaintiffs may join in one action, and the plaintiffs may join multiple defendants, if (1) the right to relief asserted by or against them arises out of the same transaction, occurrence, or series of transactions or occurrences, and (2) any question of law or fact common to all of them will arise in the action. Joinder is op' },
        { rule: '[8%] Appeals: Final Judgment Rule & Exceptions', details: 'Under 28 U.S.C. §1291, federal courts of appeals have jurisdiction only over appeals from final decisions of the district courts, orders that end the litigation on the merits and leave nothing for the court to do but execute the judgment. Notice of appeal must be filed within 30 days of judgment (60 days if the United States is a party). Issues not' },
      ]},
      { title: 'Business Associations (62% of MEE exams)', items: [
        { rule: '[18%] Personal Liability of General Partners & Judgment Enforcement', details: 'General partners are jointly and severally liable for all obligations of the partnership, in both contract and tort (RUPA §306). A creditor must generally first exhaust partnership assets before reaching individual partner assets. Liability turns sharply on the entity form: general partners in a GP have unlimited personal liability; general partner' },
        { rule: '[15%] Fiduciary Duties of Directors: Duty of Care', details: 'Directors and officers owe the corporation a fiduciary duty to act with the care, skill, diligence, and prudence that a reasonable person in a similar position would consider appropriate under the circumstances. The Business Judgment Rule is the baseline standard of review and presumes that directors were disinterested and independent, acted in goo' },
        { rule: '[15%] Creation of a General Partnership', details: 'A general partnership is formed whenever two or more persons associate to carry on a business as co-owners for profit, whether or not they call themselves partners or intend to form a partnership. The two markers are profit-sharing and co-ownership/management. Receipt of a share of the profits raises a rebuttable presumption of partnership. No writ' },
        { rule: '[15%] Authority to Bind the Partnership', details: 'Each partner is an agent of the partnership for the purpose of its business. An act of a partner that apparently carries on the partnership\'s ordinary business, or business of the kind carried on by the partnership, binds the partnership unless the partner lacked actual authority and the third party knew or had been notified of that lack of authori' },
        { rule: '[13%] Fiduciary Duties of Directors: Duty of Loyalty (Conflicting Interest)', details: 'A conflicting-interest (interested-director) transaction is any deal between the corporation and a director, or in which the director has a material financial interest. Such a transaction is voidable unless the interested director establishes one of three safe harbors: (1) approval by a majority of disinterested directors after full disclosure of t' },
        { rule: '[13%] Direct & Derivative Actions', details: 'A direct action is brought by a shareholder to enforce a personal right and any recovery flows to the shareholder. A derivative action is brought by a shareholder on behalf of the corporation to enforce a corporate right (typically a fiduciary-duty claim against directors, officers, or controllers); any recovery belongs to the corporation, not the ' },
        { rule: '[13%] Dissolution of a General Partnership', details: 'Under RUPA, a dissociation does not automatically cause dissolution. A partnership at will dissolves on a partner\'s express will to withdraw. A partnership for a definite term/undertaking dissolves only on expiration, unanimous consent, or specific triggering events. Upon dissolution, the partnership continues only to wind up its business.' },
        { rule: '[10%] Personal Liability & Piercing the Corporate Veil', details: 'Shareholders (and LLC members) enjoy limited liability and are not personally liable for entity obligations beyond their investment. A court may pierce the veil, an exceptional, equitable remedy, where (1) such a unity of interest and ownership exists that the entity has no independent identity (alter ego / instrumentality) and (2) honoring the ent' },
        { rule: '[10%] Duty of Loyalty', details: 'Directors, officers, partners, and controlling shareholders owe a duty of loyalty to the entity and its owners. The duty requires the fiduciary to put the entity\'s interests ahead of personal gain and prohibits self-dealing without proper safeguards, usurping entity opportunities, competing with the entity, and using entity property or confidential' },
      ]},
      { title: 'Contracts (59% of MEE exams)', items: [
        { rule: '[31%] UCC Article 2 Governs Contracts for the Sale of Goods', details: 'UCC Article 2 governs contracts for the sale of goods (tangible, movable items at the time of identification). Common law governs contracts for services, real estate, and intangibles. For mixed contracts, courts apply the predominant-purpose test.' },
        { rule: '[15%] Statute of Frauds: Contracts Requiring a Signed Writing', details: 'Certain categories of contracts must be evidenced by a writing signed by the party to be charged in order to be enforceable. The categories include: contracts in consideration of marriage; contracts not performable within one year of formation; contracts for the sale of an interest in land; promises by executors to pay a decedent\'s debts personally' },
        { rule: '[13%] Mutual Assent: Offer & Acceptance', details: 'A contract requires mutual assent: an offer manifesting present intent to enter a bargain on reasonably definite terms, communicated to the offeree, and an acceptance, a manifestation of assent to those terms in the manner invited. An offer creates in the offeree a power of acceptance and is presumptively revocable by the offeror at any time before' },
        { rule: '[10%] Modification of Contracts: Pre-Existing Duty Rule', details: 'At common law, a modification of an existing contract must be supported by new, separate consideration, a promise to perform a duty already owed (the pre-existing duty rule) is not consideration. Under UCC §2-209, contracts for the sale of goods may be modified without any new consideration so long as the modification is sought in good faith. Modif' },
        { rule: '[10%] Common Law Expectation Damages', details: 'Expectation damages, the default legal remedy for breach, put the non-breaching party in the position they would have occupied had the contract been performed. The basic formula is: contract price (loss in value) + incidental and consequential damages − costs avoided − losses avoided through mitigation. Damages must be reasonably certain in amount ' },
        { rule: '[10%] UCC Buyer\'s Remedies & Damages', details: 'When the seller breaches a contract for the sale of goods, the buyer\'s primary money-damages framework turns on whether the buyer has purchased substitute goods. If yes, damages are calculated under the cover formula (cover price − contract price). If no, damages are calculated under the market formula (market price at the time the buyer learned of' },
        { rule: '[8%] Consideration: Bargained for Exchange & Substitutes', details: 'Consideration is a bargained-for exchange in which each party gives up legal value (a detriment to the promisee or a benefit to the promisor) sought by the other in exchange for its own promise or performance. Adequacy of consideration is generally not policed, even a peppercorn or one dollar can suffice, so long as both sides are giving up somethi' },
        { rule: '[8%] UCC Acceptance of Goods & Revocation of Acceptance', details: 'Under UCC §2-606, a buyer accepts goods by (a) signifying after a reasonable opportunity to inspect that the goods conform or that the buyer will keep them despite nonconformity, (b) failing to make an effective rejection after a reasonable opportunity to inspect, or (c) doing any act inconsistent with the seller\'s ownership (e.g., reselling or alt' },
      ]},
      { title: 'Criminal Law & Procedure (56% of MEE exams)', items: [
        { rule: '[18%] Confessions: 5th Amendment & Miranda Rights', details: 'Under the 5th Amendment, statements obtained during custodial interrogation are inadmissible in the prosecution\'s case-in-chief unless the suspect was warned of (a) the right to remain silent, (b) that anything said can be used against them, (c) the right to counsel, and (d) the right to appointed counsel if indigent. Custody requires arrest-level ' },
        { rule: '[13%] Warrant Requirement for All Searches', details: 'The 4th Amendment generally requires a warrant supported by probable cause and particularity for any search or seizure. Warrantless searches are presumptively unreasonable unless they fall within a recognized exception (consent, search incident to arrest, automobile, plain view, exigent circumstances, stop-and-frisk, special needs).' },
        { rule: '[10%] Theft Crimes & Receiving Stolen Property', details: 'The common-law theft and theft-related crimes, robbery, larceny by trick, false pretenses, embezzlement, receiving stolen property, burglary, and forgery, are all specific-intent crimes. The defendant ends up with the victim\'s property in each; the question is how it was acquired and what was obtained (mere possession vs. legal title). Larceny merg' },
        { rule: '[8%] Elements of a Crime: Mental States', details: 'At common law, crimes are sorted into four mental-state categories: specific intent (the defendant has a conscious objective to bring about the result or an additional special intent beyond the act); general intent (the defendant intended the act itself, no further intent required); malice (reckless disregard of a known or obvious risk, used for co' },
        { rule: '[8%] Murder', details: 'Common-law murder is the unlawful killing of another human being with malice aforethought. There are four ways to commit murder: (1) intent to kill (premeditated, conscious objective); (2) intent to inflict serious bodily harm (the death need not have been the goal); (3) depraved-heart murder (extreme reckless disregard of human life, defendant kne' },
        { rule: '[8%] Manslaughter', details: 'Manslaughter is the unlawful killing of another without malice aforethought, in two forms. voluntary manslaughter is an intentional killing committed in the heat of passion upon adequate provocation, with no reasonable opportunity to cool off. involuntary manslaughter is an unintentional killing caused by criminal negligence (a gross deviation from' },
        { rule: '[8%] 4th Amendment Right: Government Action & Standing', details: 'The 4th Amendment prohibits unreasonable searches and seizures by government actors. A \'search\' occurs only where the defendant has both a subjective expectation of privacy in the place or item and that expectation is one society recognizes as objectively reasonable, or where there is a physical trespass on a constitutionally protected area. Standi' },
        { rule: '[8%] Stop and Frisk (Stop and Inquire)', details: 'Police may briefly stop a person if they have reasonable, articulable suspicion that the person is engaged or about to engage in criminal activity. Police may frisk the outer clothing if they have reasonable suspicion the person is armed and dangerous. The stop must be limited in duration and scope to investigate the suspicion.' },
        { rule: '[8%] Exception to Warrant: Plain View Doctrine', details: 'Police may seize an object without a warrant if (1) they are lawfully present in the place from which the item is observed, (2) the item\'s incriminating character is immediately apparent (probable cause without further search), and (3) they have lawful access to the item.' },
        { rule: '[8%] Exclusionary Rule & Fruit of the Poisonous Tree', details: 'Evidence obtained in violation of the 4th, 5th, or 6th Amendments is generally inadmissible in the prosecution\'s case-in-chief. The fruit-of-the-poisonous-tree doctrine extends suppression to derivative evidence (statements, identifications, physical evidence) traceable to the original violation. The remedy is forfeited, however, where one of the e' },
      ]},
      { title: 'Real Property (56% of MEE exams)', items: [
        { rule: '[13%] General Warranty, Special Warranty, & Quitclaim Deeds', details: 'A deed transfers legal title at closing. A general warranty deed makes six covenants of title, three present and three future, covering defects whenever they arose, even before the grantor took title. A special warranty deed makes the same six covenants but only as to defects arising during the grantor\'s own ownership. A quitclaim deed contains no ' },
        { rule: '[10%] Assignment of a Lease', details: 'Default rule: a leasehold is freely transferable unless the lease expressly restricts it. An assignment transfers the tenant\'s entire remaining lease interest; a sublease transfers only a portion. The assignee stands in privity of estate with the landlord and is liable on covenants that run with the land (most importantly rent). The original tenant' },
        { rule: '[10%] Easements by Grant, Prescription, Implication, & Necessity', details: 'An easement is a non-possessory right to use another\'s land. Easements are created in four ways: (1) express grant or reservation in a writing that satisfies the SoF; (2) prescription, by use that is open and notorious, actual, continuous, and hostile for the statutory period (the same elements as adverse possession except exclusivity is not requir' },
        { rule: '[10%] Chain of Title and Wild Land Records', details: 'A subsequent purchaser is on constructive (record) notice only of properly recorded instruments that fall within the direct chain of title, i.e., recorded instruments that a standard search of the grantor and grantee indices, traced back to the original grantor, would discover. A \'wild deed\' is a recorded instrument that lies outside the chain of t' },
        { rule: '[10%] Bona Fide Purchasers & The Shelter Rule', details: 'A bona fide purchaser is one who (1) pays value and (2) takes without actual, constructive (record), or inquiry notice of a prior unrecorded interest. Under a notice statute, a subsequent BFP prevails over a prior unrecorded interest; under a race-notice statute, the subsequent BFP prevails only if she also records first; under a pure race statute,' },
        { rule: '[8%] Types of Leasehold Interests', details: 'There are four leasehold estates: tenancy for years (fixed term), periodic tenancy (autorenewing), tenancy at will (terminable at any time by either party), and tenancy at sufferance (holdover). Classification controls notice, termination, and remedies, misclassifying the tenancy collapses the rest of the analysis.' },
        { rule: '[8%] Termination of Leases: Surrender', details: 'A lease may be terminated by surrender, the tenant offers to give up the leasehold and the landlord accepts. Once accepted, surrender extinguishes the tenant\'s liability for future rent (subject to any rent already accrued). When a tenant abandons before the end of the term (vacates with no intent to return and defaults on rent), the landlord has t' },
        { rule: '[8%] Adverse Possession', details: 'Title by adverse possession requires possession that is (1) actual, (2) open and notorious, (3) hostile (without the owner\'s permission), (4) exclusive, and (5) continuous for the statutory period (commonly 10-20 years).' },
        { rule: '[8%] Home Builder\'s Implied Warranty', details: 'In most jurisdictions, a builder-vendor of new residential construction impliedly warrants that the structure was built in a workmanlike manner and is suitable (habitable) for residential use. The warranty runs to the original purchaser and, in many jurisdictions, to subsequent purchasers within a reasonable period.' },
      ]},
      { title: 'Agency (51% of MEE exams)', items: [
        { rule: '[26%] Actual Authority', details: 'Actual authority exists when the principal\'s manifestations to the agent reasonably lead the agent to believe the principal wishes the agent to act. Actual authority is not a separate doctrine from \'express\' versus \'implied\', those are the two ways actual authority can arise. Express actual authority comes from specific words, instructions, or perm' },
        { rule: '[26%] Apparent Authority', details: 'Apparent authority exists where a manifestation by the principal, through words, conduct, position, or other indicia, causes a third party to reasonably believe the agent is authorized to act for the principal, and the third party\'s belief is traceable to that principal manifestation. The principal, not the agent, must be the source. Three building' },
        { rule: '[13%] Employee vs. Independent Contractor', details: 'The agency-law distinction between employee (servant) and independent contractor turns on the principal\'s right to control the manner and means of performance. Employees subject the employer to vicarious liability via respondeat superior; independent contractors generally do not.' },
        { rule: '[10%] Creation of Agency Relationship', details: 'An agency relationship is created when (1) a principal manifests assent to have another act on the principal\'s behalf and subject to the principal\'s control, and (2) the agent manifests assent or otherwise consents to act. Agency requires no consideration and need not be in writing, except where the equal-dignity rule applies.' },
        { rule: '[10%] Agent\'s Contractual Liability', details: 'Whether an agent is personally liable on a contract turns on disclosure of the principal at the time of contracting. An agent who acts within authority for a fully disclosed principal (existence and identity known to the third party) is not personally liable. For a partially disclosed principal (existence known but identity not disclosed), the agen' },
        { rule: '[10%] Vicarious Liability of Employer: Respondeat Superior', details: 'Under respondeat superior, an employer is vicariously liable for the torts of an employee committed within the scope of employment. Liability is joint and several with the employee. The doctrine flows from agency principles and applies to servants/employees, not to independent contractors.' },
        { rule: '[8%] Vicarious Liability for Acts of Independent Contractors', details: 'A principal is generally not vicariously liable for the torts of an independent contractor. Liability attaches in narrow exceptions: inherently dangerous activities, non-delegable duties, apparent agency, and direct liability for negligent hiring or supervision.' },
      ]},
      { title: 'Evidence (49% of MEE exams)', items: [
        { rule: '[33%] Hearsay, Multiple Hearsay, & Non-Hearsay', details: 'Hearsay is an out-of-court statement offered to prove the truth of the matter asserted (FRE 801(c)). Hearsay is inadmissible unless an exclusion (FRE 801(d), certain statements defined as \'not hearsay\') or exception (FRE 803, 804, 807) applies. Multiple (totem-pole) hearsay (FRE 805) requires that each layer independently fit an exclusion or except' },
        { rule: '[28%] Probative Value: Relevancy & Rule 403', details: 'Evidence is relevant under FRE 401 if it has any tendency to make a fact of consequence more or less probable. Relevant evidence is admissible (FRE 402) unless excluded by rule. Under FRE 403, the court may exclude relevant evidence if its probative value is substantially outweighed by danger of unfair prejudice, confusion, misleading the jury, und' },
        { rule: '[18%] Character Evidence', details: 'Character evidence, bad acts a defendant did in the past, offered to show the person acted in conformity on this occasion, is generally inadmissible because it is too prejudicial. There are narrow exceptions in civil cases where character is an essential element, in criminal cases where the defendant opens the door, in mimic and sex-offense propens' },
        { rule: '[15%] Hearsay Exclusion: Statements by a Party Opponent', details: 'Under FRE 801(d)(2), a statement is not hearsay if it is offered against an opposing party and was: (A) made by the party in an individual or representative capacity; (B) one the party manifested adoption or belief in its truth; (C) made by an authorized agent; (D) made by the party\'s agent or employee on a matter within the scope of the relationsh' },
        { rule: '[13%] Prior Bad Acts (FRE 404(b))', details: 'Evidence of other crimes, wrongs, or acts is not admissible to prove a propensity to act in conformity, but is admissible for other non-character purposes such as Motive, Intent, absence of Mistake, Identity, or Common scheme or plan. Court may require the proponent to show by a preponderance that the act occurred.' },
        { rule: '[13%] Hearsay Exception: Present Sense Impression (FRE 803(1))', details: 'A statement describing or explaining an event or condition, made while or immediately after the declarant perceived it, is admissible regardless of the declarant\'s availability. The hallmark is contemporaneity, not stress.' },
        { rule: '[10%] Hearsay Exception: Excited Utterance (FRE 803(2))', details: 'A statement relating to a startling event or condition, made while the declarant was under the stress of excitement caused by the event, is admissible regardless of availability.' },
        { rule: '[8%] Impeachment: Specific Instances of Conduct (FRE 608(b))', details: 'Impeachment is about attacking the credibility of the witness on the stand, not about the defendant\'s character for guilt (compare card #14). Two impeachment patterns predominate: (1) regular impeachment, where the cross-examiner contradicts what the witness said or saw (e.g., prior inconsistent statements, bias, sensory or mental defects), and (2)' },
        { rule: '[8%] Refreshing Recollection (FRE 612)', details: 'When a witness on the stand cannot recall something, the examiner may show the witness a writing, photograph, or other item solely to jog the witness\'s memory. The witness then testifies from refreshed memory. The item itself is not evidence and is not read to the jury; only the witness\'s revived testimony is evidence. The adverse party is entitled' },
        { rule: '[8%] Lay Witness Testimony & Opinions (FRE 701)', details: 'A lay witness may testify to opinions or inferences if they are (a) rationally based on the witness\'s perception, (b) helpful to clearly understand testimony or determine a fact in issue, and (c) not based on scientific, technical, or other specialized knowledge within the scope of expert testimony (FRE 702).' },
        { rule: '[8%] Hearsay Exception: Business Records (FRE 803(6))', details: 'Under FRE 803(6), a record of an act, event, condition, opinion, or diagnosis is admissible as a hearsay exception if it was (1) made at or near the time of the matter recorded, (2) by, or from information transmitted by, someone with personal knowledge acting in the regular course of business, (3) the record was kept as a regular practice of that ' },
        { rule: '[8%] Hearsay Exception: Statements for Medical Diagnosis/Treatment (FRE 803(4))', details: 'Statements made for and reasonably pertinent to medical diagnosis or treatment, describing medical history, past or present symptoms or sensations, or their inception or general cause, are admissible regardless of availability.' },
        { rule: '[8%] 6th Amendment Right to Confront Witnesses', details: 'In criminal cases, the 6th Amendment Confrontation Clause bars the admission of testimonial out-of-court statements of an absent witness against the accused, unless the declarant is unavailable and the defendant had a prior opportunity to cross-examine. The classification of a statement as testimonial or nontestimonial generally turns on the primar' },
      ]},
      { title: 'Constitutional Law (46% of MEE exams)', items: [
        { rule: '[8%] State Sovereign Immunity (11th Amendment)', details: 'States are immune from suit by private parties in federal court for damages, and from suit in state court or federal agency proceedings for damages, unless the state consents, Congress validly abrogates immunity under §5 of the 14th Amendment, or the suit fits a recognized exception (e.g., Ex parte Young).' },
        { rule: '[8%] State Immunity from Federal Law (10th Amendment)', details: 'Under the 10th Amendment, powers not delegated to the federal government nor prohibited to the states are reserved to the states. States possess a general police power, authority to legislate for the health, safety, morals, and welfare of their citizens, that the federal government does not possess (there is no federal police power, though Congress' },
        { rule: '[8%] Governmental Action ("State Action")', details: 'Almost every individual-rights claim under the Constitution, equal protection, due process, free speech, religion, requires state action. The government (federal, state, or local) must be the actor. Private parties are generally free under the federal Constitution to do what the government cannot. The state-action requirement is overcome only by (1' },
        { rule: '[8%] Equal Protection Analysis', details: 'An equal-protection question arises whenever the government creates a classification that treats one group differently from another. Treating people differently is not per se unconstitutional, the question is which level of scrutiny applies. Three levels: STRICT scrutiny for race, national origin, and state-law alienage classifications, plus classi' },
        { rule: '[8%] Freedom of Speech: Public Forum & Non-Public Forum', details: 'Free speech is a fundamental right; government may not flatly ban it but may regulate it. The first inquiry is whether the regulation is content-based or content-neutral. content-based regulations (the government shuts the message down, refuses, prohibits, denies the right to speak/march/meet) trigger STRICT scrutiny and are presumptively unconstit' },
      ]},
      { title: 'Torts (41% of MEE exams)', items: [
        { rule: '[23%] Prima Facie Case of Negligence', details: 'A prima facie case of negligence requires (1) duty of care owed by the defendant to the plaintiff, (2) breach of that duty, (3) actual causation (the but-for test, with substantial-factor for concurrent causes) and proximate causation (foreseeability), and (4) damages, actual physical harm. Negligence is one of three distinct theories under the neg' },
        { rule: '[23%] Causation: Actual and Proximate Cause', details: 'Negligence requires both actual and proximate causation. Actual cause (cause-in-fact) is governed by the but-for test: but for the defendant\'s conduct, the harm would not have occurred. Actual cause is rarely contested; the issue almost always turns on proximate cause. Proximate cause is governed by foreseeability: the harm and the plaintiff must b' },
        { rule: '[21%] Employee vs. Independent Contractor (Vicarious Liability)', details: 'An employer is vicariously liable for the torts of employees within the scope of employment, but generally is not vicariously liable for the acts of independent contractors. The key inquiry is the right to control the manner and means of work.' },
        { rule: '[18%] Proximate Cause: Intervening Causes', details: 'Intervening and superseding cause analysis applies only when something else occurs after the defendant\'s original negligent act and contributes to the plaintiff\'s harm, if it is just defendant injured plaintiff with nothing further intervening, this doctrine is inapplicable. An intervening cause is presumed foreseeable, and the defendant remains li' },
        { rule: '[15%] Standard of Care: Reasonable Person Standard', details: 'The reasonable person is an objective standard, a person of ordinary prudence in like circumstances. The defendant\'s individual characteristics are generally irrelevant, except for physical disabilities, superior knowledge/skill, and minority age.' },
        { rule: '[10%] Negligence Per Se', details: 'Negligence per se is its own theory of liability, distinct from ordinary negligence and from res ipsa loquitur. Three elements: (1) the defendant violated a statute or ordinance; (2) the plaintiff is a member of the class of persons the statute was designed to protect; and (3) the harm suffered is the type the statute was designed to prevent. The p' },
        { rule: '[10%] Causation: Eggshell Plaintiff Rule', details: 'A defendant takes the plaintiff as he or she finds them. The defendant is liable for the full extent of the plaintiff\'s injuries, even if the plaintiff\'s pre-existing condition makes those injuries unforeseeably severe.' },
        { rule: '[10%] Vicarious Liability: Where Respondeat Superior Inapplicable', details: 'When respondeat superior does not apply (because the actor is an independent contractor or acted outside the scope of employment), vicarious liability may still attach via inherently dangerous activities, non-delegable duties, apparent agency, joint enterprise, or owner liability under specific statutes (e.g., family-purpose, owner-consent statutes' },
        { rule: '[8%] Affirmative Duty to Act & Rendering Aid', details: 'There is generally NO duty to come to a stranger\'s aid or to rescue. The default rule is that a bystander may walk past a person in peril without legal liability. The duty arises only in narrow, well-defined exceptions: (1) a special relationship between the parties; (2) the defendant created the peril; (3) the defendant voluntarily undertook to re' },
        { rule: '[8%] Standard of Care: Children', details: 'A child\'s conduct is generally measured against a reasonable child of the same age, intelligence, and experience under the circumstances. Children under 5 are typically incapable of negligence as a matter of law. Children engaged in inherently dangerous, adult activities (e.g., driving cars, operating motorized vehicles) are held to the adult reaso' },
        { rule: '[8%] Standard of Care: Land Owner/Possessor\'s Duty to Entrants', details: 'At common law a land possessor\'s duty depends on the entrant\'s status. unknown trespasser, no duty of care. known trespasser, duty to warn of known, non-obvious dangers (the possessor has actual knowledge of both the trespasser and the danger). licensee (social guest, personal visitor), duty to warn of known, non-obvious dangers and to use reasonab' },
        { rule: '[8%] Negligent Infliction of Emotional Distress', details: 'A plaintiff may recover for nied when defendant\'s negligence causes serious emotional distress. The traditional rule requires (1) physical impact (or zone-of-danger placement) and (2) physical manifestation of distress. The bystander theory allows recovery to a close family member who is contemporaneously present at the scene and observes injury to' },
        { rule: '[8%] Strict Products Liability: Manufacturing/Design Defect & Failure to Warn', details: 'A commercial seller is strictly liable for harm caused by a product sold in a defective condition unreasonably dangerous to the user/consumer. Defects include manufacturing defects (product departs from intended design), design defects (risk-utility or consumer-expectation test), and inadequate warnings (failure to warn of non-obvious risks).' },
      ]},
    ]
  }
];
