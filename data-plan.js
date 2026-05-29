// data-plan.js — 10-week planning
window.BARBRI_PLAN = {
  examDate: "2026-07-28",
  startDate: "2026-05-20",
  weeks: [
    {
      num: 1,
      label: "Week 1",
      dates: "Wed 20 – Sun 24 May",
      phase: "Launch",
      phaseColor: "var(--c-very-light)",
      theme: "Lancement smoothly : Torts + first reflexes. Short week (5 jours), no stress.",
      lectures: "Intro Barbri + Torts (full lecture ~4h) + Contracts intro (~2h)",
      mbeTarget: "100 questions (50 Torts + 50 diagnostic mixed)",
      essays: "None — focus on absorption + diagnostic",
      days: [
        { d: "Wed 20 May", h: "5h", task: "Setup Barbri, lance le PSP, Welcome video + intro MBE. Torts part 1 (negligence)." },
        { d: "Thu 21 May", h: "7h", task: "Torts part 2 (intentional torts) + part 3 (strict liability/products). Outline in parallel." },
        { d: "Fri 22 May", h: "7h", task: "Finish Torts + 25 MBE questions Torts (in-depth error analysis)." },
        { d: "Sat 23 May", h: "7h", task: "Contracts part 1 (formation, UCC vs common law). 25 MBE Torts additional." },
        { d: "Sun 24 May", h: "5h", task: "Diagnostic MBE 50 questions mixed (timed). Analysis + planning W2. Rest in the evening." }
      ],
      watch: "Don't panic if you score 60 % au diagnostic. The average at the start is ~40 %. Progress comes with volume."
    },
    {
      num: 2,
      label: "Week 2",
      dates: "Mon 25 – Sun 31 May",
      phase: "Learning",
      phaseColor: "var(--c-very-light)",
      theme: "First full week. Barbri pace. First MEE essay.",
      lectures: "Contracts complete + Criminal Law/Procedure + starting Evidence",
      mbeTarget: "200 questions (50 Contracts + 50 Crim + 100 mixed)",
      essays: "1 MEE essay submitted (probably Contracts) — use Essay Architect first",
      days: [
        { d: "Mon 25 May (Memorial Day)", h: "6h", task: "Contracts part 2 (defenses, parol evidence, third parties). Outline in parallel." },
        { d: "Tue 26 May", h: "7h", task: "Contracts part 3 (breach, remedies). 30 MBE Contracts." },
        { d: "Wed 27 May", h: "7h", task: "Criminal Law (homicide, inchoate, defenses). 20 MBE Contracts + 20 Crim." },
        { d: "Thu 28 May", h: "7h", task: "Criminal Procedure (4e/5e/6e Amendements, Miranda). 30 MBE Crim Law/Pro." },
        { d: "Fri 29 May", h: "7h", task: "Evidence part 1 (relevance, character, hearsay intro). 25 MBE mixed." },
        { d: "Sat 30 May", h: "7h", task: "1er essay MEE Contracts en conditions (30 min). Auto-correction + soumets pour grading. 25 MBE." },
        { d: "Sun 31 May", h: "5h", task: "Review erreurs week. Dashboard analytics. Plan S3. Coaching call si dispo." }
      ],
      watch: "If you haven't booked your first Barbri Premium coaching call, do it today. Good slots fill up fast."
    },
    {
      num: 3,
      label: "Week 3",
      dates: "Mon 1 – Sun 7 Jun",
      phase: "Learning",
      phaseColor: "var(--c-very-light)",
      theme: "La grosse semaine : Real Property + Con Law. Property est notoirement la plus difficile.",
      lectures: "Evidence (finish) + Real Property complete + Con Law (starting)",
      mbeTarget: "250 questions (50 Evidence + 100 Property + 50 Con Law + 50 mixed)",
      essays: "2 essays MEE rendus (Evidence + Crim Pro)",
      days: [
        { d: "Mon 1 Jun", h: "7h", task: "Evidence part 2 (hearsay exceptions FRE 803/804). 30 MBE Evidence." },
        { d: "Tue 2 Jun", h: "7h", task: "Evidence part 3 (impeachment, privileges) + 1 essay Evidence (30 min). 20 MBE." },
        { d: "Wed 3 Jun", h: "7h", task: "Real Property part 1 (estates, future interests, RAP). Dense — take handwritten notes." },
        { d: "Thu 4 Jun", h: "7h", task: "Real Property part 2 (landlord-tenant, easements, covenants). 30 MBE Property." },
        { d: "Fri 5 Jun", h: "7h", task: "Real Property part 3 (recording acts, mortgages). 30 MBE Property." },
        { d: "Sat 6 Jun", h: "7h", task: "Con Law part 1 (justiciability, federal powers). 1 essay Crim Pro." },
        { d: "Sun 7 Jun", h: "5h", task: "Weekly review. 50 MBE mixed (timed, simulated 1h40 session)." }
      ],
      watch: "Real Property is the most-missed MBE subject. If you're below 50%, plan a Property catch-up in W6."
    },
    {
      num: 4,
      label: "Week 4",
      dates: "Mon 8 – Sun 14 Jun",
      phase: "Learning",
      phaseColor: "var(--c-very-light)",
      theme: "Last week of 'learning' the major MBE subjects. You're closing out all 7.",
      lectures: "Con Law (finish) + Civ Pro complete + Business Associations",
      mbeTarget: "300 questions (50 Con Law + 100 Civ Pro + 50 BA + 100 mixed)",
      essays: "2 essays MEE rendus (Property + Con Law)",
      days: [
        { d: "Mon 8 Jun", h: "7h", task: "Con Law part 2 (DPC, EPC, levels of scrutiny). 30 MBE Con Law." },
        { d: "Tue 9 Jun", h: "7h", task: "Con Law part 3 (First Amendment). 1 essay Property. 20 MBE." },
        { d: "Wed 10 Jun", h: "7h", task: "Civ Pro part 1 (SMJ, PJ, venue, Erie). 30 MBE Civ Pro." },
        { d: "Thu 11 Jun", h: "7h", task: "Civ Pro part 2 (pleadings, joinder, class actions). 30 MBE." },
        { d: "Fri 12 Jun", h: "7h", task: "Civ Pro part 3 (discovery, MSJ, preclusion). 1 essay Con Law." },
        { d: "Sat 13 Jun", h: "7h", task: "Business Associations (agency, partnership, corp, LLC). 25 MBE BA + 25 mixed." },
        { d: "Sun 14 Jun", h: "5h", task: "Mid-point assessment Barbri. Review complete dashboard. 60 MBE cumulatives." }
      ],
      watch: "You just finished all 7 MBE subjects. Psychological milestone reached. The real work: PRACTICE."
    },
    {
      num: 5,
      label: "Week 5",
      dates: "Mon 15 – Sun 21 Jun",
      phase: "Transition",
      phaseColor: "var(--c-light-blue)",
      theme: "Transition: lighter MEE-only subjects + serious MPT start. First mini MBE simulation.",
      lectures: "Conflict of Laws + Family Law + Trusts & Estates + Secured Trans (tous en overview) + MPT intensive",
      mbeTarget: "200 questions mixed",
      essays: "1 essay MEE + 2 MPT rendus (memo + brief)",
      days: [
        { d: "Mon 15 Jun", h: "6h", task: "Conflict of Laws (3h overview) + Family Law (3h overview). Removed from MEE — no dedicated essay." },
        { d: "Tue 16 Jun", h: "6h", task: "Trusts & Estates (3h) + Secured Transactions (3h). 30 MBE mixed." },
        { d: "Wed 17 Jun", h: "7h", task: "MPT lecture + 1er MPT en conditions (1h30). Auto-correction." },
        { d: "Thu 18 Jun", h: "7h", task: "2e MPT en conditions. Soumets les 2 pour grading. 30 MBE." },
        { d: "Fri 19 Jun", h: "7h", task: "Mini MBE simulation 100 questions (half of a real day). In-depth analysis." },
        { d: "Sat 20 Jun", h: "7h", task: "1 essay MEE (sujet au hasard, reale pioche). 40 MBE Property + Civ Pro." },
        { d: "Sun 21 Jun", h: "5h", task: "Coaching call #2. PSP readjustment for W6-W10 based on weaknesses." }
      ],
      watch: "If your MBE is below 55% on Friday's sim, reprioritize: more MBE, less passive reading."
    },
    {
      num: 6,
      label: "Week 6",
      dates: "Mon 22 – Sun 28 Jun",
      phase: "Mixed Practice",
      phaseColor: "var(--c-light-green)",
      theme: "Start of mixed practice. No more new videos. Massive practice.",
      lectures: "No new videos. Rapid Review Torts (1h) + Contracts (1h).",
      mbeTarget: "350 questions (50/jour, mixed sets)",
      essays: "3 essays MEE rendus (Torts, Contracts, Evidence)",
      days: [
        { d: "Mon 22 Jun", h: "6h", task: "Rapid Review Torts. 50 MBE mixed. 1 essay Torts." },
        { d: "Tue 23 Jun", h: "7h", task: "50 MBE mixed (timed). Revue erreurs Torts. CMR Torts lecture." },
        { d: "Wed 24 Jun", h: "7h", task: "Rapid Review Contracts. 50 MBE mixed. 1 essay Contracts." },
        { d: "Thu 25 Jun", h: "7h", task: "50 MBE. CMR Contracts lecture. Soumets l'essay pour grading." },
        { d: "Fri 26 Jun", h: "7h", task: "50 MBE mixed (at exam time: 9am-12pm). 1 essay Evidence." },
        { d: "Sat 27 Jun", h: "6h", task: "50 MBE. CMR Evidence. 1 MPT pour Mayntenir le rythme." },
        { d: "Sun 28 Jun", h: "5h", task: "Analyse week. 50 MBE cumulatives. Rest in the evening — important." }
      ],
      watch: "Beaucoup ressentent un creux en W6 : impression de stagner. Normal. Le cerveau consolide. Continue."
    },
    {
      num: 7,
      label: "Week 7",
      dates: "Mon 29 Jun – Sun 5 Jul",
      phase: "Mixed Practice",
      phaseColor: "var(--c-light-green)",
      theme: "Practice pure. Semaine intense. Vise 55-60 % au MBE en fin de week.",
      lectures: "CMR Crim Law/Pro + CMR Evidence + CMR Con Law",
      mbeTarget: "350 questions",
      essays: "3 essays MEE rendus (Crim Pro, Con Law, BA)",
      days: [
        { d: "Mon 29 Jun", h: "7h", task: "CMR Crim Law/Pro. 50 MBE Crim. 1 essay Crim Pro." },
        { d: "Tue 30 Jun", h: "7h", task: "50 MBE mixed. CMR Con Law. 1 essay Con Law." },
        { d: "Wed 1 Jul", h: "7h", task: "50 MBE. Direct Refresh activated on your weak points." },
        { d: "Thu 2 Jul", h: "7h", task: "50 MBE. CMR Evidence. 1 essay BA." },
        { d: "Fri 3 Jul", h: "6h", task: "50 MBE timed. Intensive review of recurring errors." },
        { d: "Sat 4 Jul (Independence Day)", h: "5h", task: "Light day: 50 MBE in the morning. Afternoon rest (OK)." },
        { d: "Sun 5 Jul", h: "5h", task: "50 cumulative MBE. Mental prep for the big W8 simulation." }
      ],
      watch: "On Jul 4, slow down. A 50% day is better than a 100% day followed by a crash."
    },
    {
      num: 8,
      label: "Week 8",
      dates: "Mon 6 – Sun 12 Jul",
      phase: "Simulated",
      phaseColor: "var(--c-light-green)",
      theme: "The big Barbri simulation. Real conditions. Wed+Thu just like the exam.",
      lectures: "CMR Property + CMR Civ Pro + CMR BA",
      mbeTarget: "Simulation = 200 MBE. Outside sim: 100 practice MBE.",
      essays: "Simulation includes 6 MEE + 2 MPT",
      days: [
        { d: "Mon 6 Jul", h: "7h", task: "CMR Property (2h). 50 MBE Property. 1 essay Property." },
        { d: "Tue 7 Jul", h: "7h", task: "CMR Civ Pro. 50 MBE Civ Pro. 1 essay Civ Pro." },
        { d: "Wed 8 Jul", h: "8h", task: "SIMULATION DAY 1 — Morning: 6 MEE (3h). Afternoon: 2 MPT (3h). Strict conditions." },
        { d: "Thu 9 Jul", h: "8h", task: "SIMULATION DAY 2 — Morning: 100 MBE (3h). Afternoon: 100 MBE (3h). EXHAUSTING — that's the point." },
        { d: "Fri 10 Jul", h: "4h", task: "Recovery. Simulation analysis. Precise identification of gaps." },
        { d: "Sat 11 Jul", h: "6h", task: "CMR BA. 50 MBE targeted on your 2 worst subjects from the sim." },
        { d: "Sun 12 Jul", h: "5h", task: "Coaching call #3: sim debrief. Final attack plan." }
      ],
      watch: "Sim MBE score below 60%? Don't panic — the real average at this stage is ~58%. You'll gain 8-12 pts."
    },
    {
      num: 9,
      label: "Week 9",
      dates: "Mon 13 – Sun 19 Jul",
      phase: "Final Review",
      phaseColor: "var(--c-light-gold)",
      theme: "Final review. Direct Refresh at full blast. 2nd read of the CMR. No new material.",
      lectures: "CMR 2e lecture (toutes subjects, ~30 min/subject)",
      mbeTarget: "300 questions via targeted Direct Refresh",
      essays: "Highly-tested MEE : 4 essays sur les sujets les plus probables",
      days: [
        { d: "Mon 13 Jul", h: "7h", task: "CMR Torts + Contracts. 50 MBE Direct Refresh. 1 essay." },
        { d: "Tue 14 Jul", h: "7h", task: "CMR Crim + Evidence. 50 MBE. 1 essay." },
        { d: "Wed 15 Jul", h: "7h", task: "CMR Con Law + Civ Pro. 50 MBE. 1 essay." },
        { d: "Thu 16 Jul", h: "7h", task: "CMR Property + BA. 50 MBE. 1 essay." },
        { d: "Fri 17 Jul", h: "6h", task: "MBE 50 mixed timed + 2e MPT de finition." },
        { d: "Sat 18 Jul", h: "6h", task: "Memorization day: key charts (RAP, hearsay exceptions, Miranda). 50 MBE." },
        { d: "Sun 19 Jul", h: "5h", task: "Review CMR le plus faible. 30 MBE light. Rest in the evening." }
      ],
      watch: "À ce stade, ne lis PLUS les gros outlines. Que le CMR. Le cerveau consolide, pas d'ingestion neuve."
    },
    {
      num: 10,
      label: "Week 10",
      dates: "Mon 20 – Mon 27 Jul",
      phase: "Taper",
      phaseColor: "var(--c-light-gold)",
      theme: "Taper week. Volume down, intensity maintained. Sleep is non-negotiable.",
      lectures: "CMR 3e lecture (ultra-rapide). Black letter law flash cards.",
      mbeTarget: "150 MBE max (en baisse progressive)",
      essays: "No graded essays. Review of past Barbri-graded essays.",
      days: [
        { d: "Mon 20 Jul", h: "6h", task: "BLL : Torts + Contracts (flash + CMR). 40 MBE." },
        { d: "Tue 21 Jul", h: "6h", task: "BLL: Crim + Evidence. 40 MBE. Check logistics (location, parking, ID)." },
        { d: "Wed 22 Jul", h: "6h", task: "BLL : Con Law + Civ Pro. 30 MBE. Imprime admission ticket." },
        { d: "Thu 23 Jul", h: "5h", task: "BLL : Property + BA. 25 MBE. Test ExamSoft sur laptop." },
        { d: "Fri 24 Jul", h: "4h", task: "Quick CMR rotation. 15 light MBE. Afternoon rest." },
        { d: "Sat 25 Jul", h: "3h", task: "Passive CMR reading on weak subjects. NO timed practice. Lights out 10pm." },
        { d: "Sun 26 Jul", h: "2h", task: "CMR overview in the morning. Walk. Material prep. Lights out 10pm." },
        { d: "Mon 27 Jul", h: "0h", task: "TOTAL REST. No studying. Walk, light meal, lights out 10pm." }
      ],
      watch: "The classic trap: pushing too hard. Don't. The exam comes down to sleep + hydration + confidence."
    }
  ]
};
