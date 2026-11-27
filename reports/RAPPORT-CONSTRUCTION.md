# Rapport de construction — vetpriceguide.com (2026-11-25)

- Domaine préféré : **vetpriceguide.com** ; autres : vetfeecheck.com, vetfeelist.com (libres, jamais utilisés, non achetés).
- Pages : 35 construites, 27 indexables (24 pages de soins + accueil + méthode + à propos). 875 prix de 158 sources, 6 pays.
- `npm run check` : sortie 0. 0 page à corriger, 0 paire trop proche, 0 défaut de mise en page (27 pages × 4 largeurs), de contraste ou de saisie ; 73 tests passent (journal vpg-check23.log, version testée au tour 11).
- Volumes KP (nov. 2025–oct. 2026, 6 pays) : 244 128 recherches/mois sur 25 requêtes (reports/kp-pages/).
- Testeurs (clarté / facilité / utilité) : tour 1 6/6/7, 6/6/8, 5/4/6 ; tour 2 7/7/8, 6/7/5, 6/5/7 ; tour 3 7/7/6, 7/7/7, 7/5/8 ; tours 4 à 10 : clarté bloquée à 6–7 (moyenne 6,3–6,7). **Tour 11 (test-naif-2026-11-25k) : 7/8/7, 7/7/7, 7/7/8 → moyennes 7,0 / 7,3 / 7,3. Seuil validé** (`check-test-naif.py --moyenne-min=7 --sans-git` : 0 défaut ; sans `--sans-git`, 1 défaut : projet non suivi par git, empreinte SHA-256 dans version.txt).
- Principales corrections des tours 4 à 11 : faux intervalles de poids dans build-params.py (24 lignes), listes au poids sans prix de taille comptées à leur prix « plus grand chien » dans le verdict ; avec une taille choisie, la carte montre la fourchette réelle de la taille (plus de « typique » de taille trompeur) et la liste détaillée inclut ces listes ; verdict lu contre les cabinets privés quand privé et charité divergent (« Low for a private vet… ») ; ligne « If the vet comes to your home » et totaux avec crémation individuelle et commune ; prestataires nommés avec leur ville ; aide « type de clinique » par pays.

## Reste à faire avant la mise en ligne
1. Carte par taille : bas de fourchette pris sur un prix « plus petit chien » (UK £235 contre « Cheapest provider £296 »). Correctif prêt, non appliqué pour garder la version testée : dans VetTool.tsx, `plage[0]` = moins cher des prix de la taille (`ls`), sinon des listes au poids.
2. Ligne « By kind of clinic » avec une taille : construite sur des prix « from » ou uniques, elle sort plus bas que toutes tailles (privé Large $611–700 contre $700–808). Exclure ces prix du résumé par type quand une taille est choisie, ou masquer la ligne.
3. Retours récurrents non traités : pages longues (replier les autres pays), sigles (SPCA, PDSA, CIC, aquamation), orthographe britannique sur le parcours US, accueil ouvert sur la stérilisation, pas d'étape suivante après « High », bouton « Check my quote » en contour.
4. `git init` + commit de la version testée si l'éditeur veut un check-test-naif sans `--sans-git`.
5. Revérifier les SERP depuis un Chrome géolocalisé par pays.
6. Vérifier à la main les sources bloquées (403) : ndn.org.au ×5, rvc.ac.uk. 113 sources n'affichent pas de date de publication.
7. Copier les icônes dans _trame/icones-propres/. Achat du domaine, DNS et déploiement par l'éditeur.
8. Relire les prix tous les 6 mois.

## Défauts de trame
- new-site.py ajoute une ligne à _trame/icones-drapeau.txt (écriture hors _cfg).
- Les journaux du scratchpad partagé entrent en collision entre agents frères.
- captures.mjs ouvre un contexte neuf : impossible de montrer la mémoire du pays.
- check-test-naif ne vérifie pas la version sans git.
- ~/Documents/GitHub/.playwright.lock est un FICHIER tenu par `lockf` par d'autres agents : le verrou par mkdir d'avec-verrou-playwright.sh attend sans fin (contourné avec `lockf -k -t 3600`).
- check-saisie et check-layout ne choisissent pas de taille : un plantage du vérificateur dès qu'une taille est choisie (TDZ) est passé inaperçu.

# Portage de la factory du 27/11 (2026-11-27)
- `git init` (le site n'était suivi par aucun dépôt) : 15de8b1 = version validée au tour 11 ; 17ffea3 = portage.
- Trame portée par fusion trois voies (base = `_trame` a2b5204 du 15/11, gabarit d'origine du site ; trame = d85355f puis D5 d176c91) : scripts, composants, lib, tests 25/26/26c/27/27b/27c/27d. Conflits résolus à la main : kit.tsx (garde `rappel` et la carte vide du site), BaseLayout (en-tête du site), PageLayout (hero de la trame, sources repliées sous `<section data-chrome>`), Toggle, NumberField (`placeholder`).
- VetTool : verdict sur le devis = réponse en gros (`<Head reponse>`), fourchette en ligne secondaire ; une étape suivante par verdict (lien vers la liste de prix publiée d'un cabinet privé pour « high »), tirée des listes déjà lues ; `rows` = argent (totaux fin de vie, moins cher), le reste (à domicile, par type, plus bas–plus haut, « Based on », note) dans « Details » replié ; mention d'exemple de la trame ; bouton « Check my quote » plein.
- Reproches du tour 11 traités : bas de fourchette par taille (prix de la taille), ligne « By kind of clinic » masquée avec une taille, sigles SPCA/PDSA/CIC dits en mots.
- Pas de texte d'exemple chiffré dans les pages (rien à envelopper dans `<Exemple>`), pas de champ replié ni de date (pas de `decisif` ni `dateExemple`).
- `check:statique` à 0 (5 chapeaux « terme : » récrits pour le nouveau check-motcle ; 1 phrase « Below: … » retirée pour garder le bloc citable dans les 30 premiers %).
- Navigateur + captures : `check-puis-captures.sh` sortie 0 (2 passages : le 1er a montré « $560 is high » pour Sandra, car le verdict « pour un cabinet privé » avait été coupé avec une taille ; rétabli, seule la ligne « By kind of clinic » reste masquée avec une taille). Erreurs JS : 0.
- **Tour 12 (test-naif-2026-11-27-tour12, code 0be5c95) : 7/8/8, 8/8/7, 8/8/8 → 7,7 / 8,0 / 7,7 (tour 11 : 7,0 / 7,3 / 7,3). `check-test-naif.py` : 0 défaut. Validé.** Arrêt après le tour (aucune correction).
- D6 (libellé du repli « Affiner le calcul : N autres données ») non porté : captures déjà dans la file du verrou ; sans effet à l'écran ici (aucun MiniSim).
- Reste à faire (synthèse du tour 12) : tableaux par pays titrés « all sizes, all clinics » ; moins cher et lien de l'étape suivante sans prix « from » quand une taille est choisie ; ligne de rappel « Your quote » pour un verdict ; étape suivante propre à la fin de vie ; « Lowest price we found » ; « any size » sous les totaux avec crémation ; plus les points 3, 5 à 8 de la liste du 25/11.
- Défauts de factory : (1) `_template/src/layouts/PageLayout.astro` pose `<details data-chrome data-sources>`, mais `scripts/check-unique.py` l. 68 ne retire `data-chrome` que sur section/div/aside/nav/form/p/ul/ol : les listes de sources ont compté et fait 14 paires « trop proches » (contourné : `<section data-chrome>` autour) ; (2) `kit.tsx` affiche toujours « The result changes as soon as you type », même dans un outil à bouton (deux testeurs sur trois l'ont relevé) ; (3) la capture « -replis » ouvre les `<select>` en liste déroulante (images en débordement) ; (4) `lot-testeur-K.txt` liste l'accueil avant le cas du testeur (tri par nom), contrairement à ETAT-D4.

# Tour 13 : correction de fond et portage D6-D9 (2026-11-27 soir, BRIEF-CORRECTION-FOND)
- Erreur de fond (synthèse du tour 12) : les chiffres d'un même pays se contredisaient entre le résultat de l'outil (par taille, par type de clinique) et les tableaux par pays (toutes tailles, tous types) : « $359 typique » contre « Largest dog $900 » et « privé $611–700 » ; £235 contre £296 ; et le moins cher comme le lien de l'étape suivante pouvaient tomber sur un prix « from » (« bitch spay (from) », The Veterinary Surgery, York, £296 ; source déjà lue : https://theveterinarysurgery.com/prices, lue le 2026-11-25, ligne « bitch spay (from) »).
- Aucun chiffre changé, aucune donnée ajoutée. Ce qui est écrit maintenant :
  - tableau par pays : colonne « Typical price, all sizes, all clinics » (portée calculée par `portee()` de blocs.ts : tailles, types de clinique) ; « Lowest price we found » au lieu de « Cheapest provider », « from £X » quand la ligne est un prix « from » ou le bas d'une fourchette ; « Based on » garde le nombre de prix ;
  - tableau par type : chaque case dit son nombre de prix (« $611 to $700 (6 prices) »), légende « All sizes. » ;
  - tableau par poids : « Smallest dog / Largest dog (lists by weight only) » ;
  - accueil : légende « Typical price, all sizes and all kinds of clinic » ;
  - outil : étiquette « Price range · Spay · large dog, any clinic · United Kingdom » (taille et type dits), « Private vets usually charge $611 to $700 for a large dog (6 prices) », « By kind of clinic … (N prices) », « Lowest price we found for a large dog: from £296, … », bas de la fourchette « from £296 to £702 » quand c'est un prix « from », chapeau « (large dog, lowest to highest) », totaux fin de vie « , any size » sans taille choisie ;
  - lien de l'étape suivante : un prix réel d'un cabinet privé, sinon une liste au poids (« The Pet Vet (Warrington) (£318 to £375, by weight) »), jamais un prix « from » quand une vraie liste existe.
  - Test : `src/lib/engine/prix.test.ts`, bloc « from prices and what each table covers » (aPartirDe, prixMin, en-têtes et légendes des tableaux, cas UK grand chien).
- Portage D6-D9 : fusion trois voies (base = banc-D 4ba57ee, trame = `_trame` HEAD) de .gitignore, check-trame.py, MiniSim, MiniSimAutonome, kit, exemple-page, libelles-trame, mini-etat, mini-types, tests 27/27b/27c/27d/testeurs-naifs ; aucun conflit ; tests 27e/27f/27g copiés ; `scripts/__pycache__` retiré de git. Pas de contournement à retirer (le test 27 du site était celui de la trame ; pas d'appel conditionnel d'exempleEnLigne).
- D8 à la main : seul verdict du site = verdict sur un devis ; `ton` : normal → favorable, bas → attention, haut / « On the high side » → attention, au-dessus de tout → defavorable. Pas de bouton à valeur d'exemple (listes `<select>`), donc pas de verdict d'exemple montré. Contraste sur le fond réel de la carte (accent-50 à 60 % sur blanc = #f4f8fe) : 6,69 / 6,65 / 7,80.
- « The result changes as soon as you type » retiré de l'outil à bouton : `Shell enDirect={false}` (prop ajoutée dans kit.tsx du site ; défaut de factory : kit.tsx l. 69 pose la ligne sans condition).
- Contrôles : tsc 0, vitest 200/200, build OK, check:statique 0. Commit a25e1e5.
