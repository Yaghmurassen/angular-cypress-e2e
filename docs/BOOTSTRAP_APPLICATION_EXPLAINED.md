# bootstrapApplication explained

## C'est quoi bootstrapApplication ?

`bootstrapApplication` est la fonction Angular qui demarre ton application et monte le composant racine standalone.

Dans ce projet, `src/main.ts` appelle cette fonction avec:

- composant racine
- configuration app (providers, router, http client, etc.)

## Est-ce lie a Bootstrap (le framework CSS) ?

Non.

- `bootstrapApplication` = mecanisme de demarrage Angular.
- Bootstrap CSS = librairie UI (grille, boutons, etc.).

Le nom "bootstrap" ici signifie "initialiser/demarrer" l'application.

## Et le tag #sym:bootstrapApplication ?

C'est un symbole de navigation/inspection d'IDE (ou d'outil) qui pointe vers l'identifiant TypeScript de la fonction.

- `sym` = symbole de code
- `bootstrapApplication` = nom du symbole

Ce n'est pas une API differente, juste une reference vers la definition TypeScript.

## Pourquoi c'est important en Angular moderne

Depuis les standalone components, `bootstrapApplication` remplace l'ancien bootstrapping via `AppModule` dans beaucoup de projets.

Avantages:

- moins de boilerplate
- configuration plus explicite
- architecture plus simple a lire
