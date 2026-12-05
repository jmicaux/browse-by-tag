# browse-by-tag : conception courte (V1, les tags)

## Intention
Depuis un tag vu sur Netflix (ex. « Boucle temporelle »), arriver en un clic aux titres liés.

## Constat
Les tags de la carte au survol sont du texte simple, sans identifiant, absents de « À propos ». Les genres de la fiche sont déjà cliquables.

## Objectif
- Chaque tag de la carte ouvre `/search?q=<tag>`. Le reste de la carte ouvre toujours le titre.

## Limite
C'est une recherche Netflix, pas la liste officielle du tag : elle peut mêler des titres proches ou en oublier.

## Hors périmètre
Croisement de tags, grille maison, identifiants de catégorie, données internes, stockage.

## Contraintes
- Userscript Tampermonkey, Firefox Developer Edition. Aucune dépendance, `@grant none`.
- La carte est un lien : un lien imbriqué étant invalide, le tag reçoit `role="link"` et le clavier. Compromis assumé (élément interactif dans un lien).
- L'accès clavier à la carte elle-même dépend de Netflix.
- En cas d'échec, la page reste intacte.

## Approches
1. Recherche Netflix par le libellé : simple, approximative. **Choisie.**
2. Page de catégorie : exacte, mais aucun identifiant trouvé.
3. Index local des titres croisés : partiel, demande un stockage.
