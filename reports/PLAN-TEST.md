# Plan de test — vetpriceguide.com (tour du 2026-11-27, après portage de la factory D)

Téléphone 390 × 844, mémoire vide. Choix de l'outil : listes `<select>` (`choisir=#outil-<page>-<champ>=<valeur>`) ;
devis : `taper=#outil-<page>-devis=<montant>` puis `cliquer=[data-calc] button[type=submit]` (« Check my quote »).
Pas de boutons `[data-choix]` sur ce site : l'outil maison n'a aucun choix à 5 options en boutons.

Parcours : `/`, 3 pages de soins, puis un cas par persona sur un téléphone neuf (`--neuf`, dans cet ordre) :
1. Sandra, 47 ans, Kansas City (en-US) : « Cost to spay a dog », poids Large, devis 560 $ → verdict en gros, fourchette dessous, étape suivante.
2. Callum, 24 ans, Manchester (en-GB) : même page, United Kingdom, Large, devis 650 £ → « High / On the high side for a large dog ».
3. Pauline, 61 ans, Brisbane (en-AU) : « Dog euthanasia », « The vet comes to your home » → prix à domicile, totaux avec crémation.

À regarder sur l'écran du haut de chaque cas : valeurs tapées, bon verdict, étape suivante visible, « Details » replié, rien de cassé.
