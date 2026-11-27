# Synthèse, tour 4 (2026-11-25)
Notes : 7/8/6, 6/7/6, 6/5/8 → échec (moyennes 6,3 / 6,7 / 6,7). Avant le tour, défaut de données trouvé à la relecture des captures et corrigé : une liste « par poids » (« <25 kg to 60+ kg ») était lue comme une tranche de 25 à 60 kg (Liverpool £235 compté pour un grand chien) ; 24 lignes corrigées dans build-params.py, test ajouté.

- Verdict « very high » contredit par « £235 to £702 » des listes par poids : **corrigé** (au-dessus des prix de la taille mais sous le haut d'une liste par poids → « is high » ; phrase « Not counted: 10 more clinics price by weight without saying what your dog's size costs… »).
- Tableau par poids non monotone, pas de ligne UK : **corrigé** (tableau refait : pour chaque liste par poids, plus petit et plus gros chien de la même clinique ; UK présent ; test « smallest ≤ largest »).
- Intro « A$203 » contre « A$360 to A$450 » à domicile : **corrigé** (l'intro suit le type de clinique et la taille choisis).
- Charity plus cher que private sans explication : **corrigé** (« Here charity prices are not lower than private ones: compare what each includes. »).
- « published: no date shown » : **corrigé** (« no date on the list; we read it on 25 November 2026 »).
- « bitch » dans nos textes : **corrigé** (« female dog ») ; libellés des cliniques gardés tels que publiés.
- Aide « humane societies, SPCAs » hors US : **corrigé** (aide par pays : PDSA, Blue Cross, RSPCA… ; RSPCA, AWL ; SPCA).
- Aide « Pick “The vet comes to your home” » restée après le choix : **corrigé** (masquée).
- « Typical price » / « Usual published price », « the middle of » : **corrigé** (« Typical price » partout ; « Half are lower, half higher, among … »).
- Pays par défaut : **corrigé** (aide « Prices and currency change with the country: check it is yours. »). Pays « non gardé » : déjà gardé (localStorage) ; les captures sont prises chacune sans mémoire, dit dans la consigne.
- « incl. GA » : **corrigé** (« general anaesthetic » à l'affichage). « CIC » : **non retenu** (nom légal du prestataire).
- Orthographe US, pages longues / « five questions » plus haut, tri par région : **non retenu** (hors périmètre de ce tour ; contenu commun aux six pays).
- Domicile + crémation additionnés dans le vérificateur : déjà présent (ligne « With an individual cremation… » suit le type choisi) ; capture 21-suite2 ajoutée pour le montrer.
