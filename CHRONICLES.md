Chronicle est un site qui propose a son utilisateur de répertorier les évenements de son histoire sur une carte et dans le temps.

Exemple :
Je veux relater des faits historiques, je peux :
- créer des évènements
- créer des personnages
- créer des structures
- créer des groupes de structures (V2)
- créer des structures de structures peu importe (V2)
- importer une carte sur laquelle je place mes éléments

Et le tout est valable pour un moment donné. En bas de la GUI il y a une timeline. Celle-ci permet a l'utilisateur de dérouler la timeline, et ou de la rewind, peu importe.

## Strucure de données

### Map
- id
- nom
- description
- unités
- taille de l'image
- taille de la grille
- idProjet

### Evenement
un évènement possède :
- id
- nom
- datetime de début
- datetime de fin
- parentId (au cas ou l'evenement est compris dans un autre)
- image
- description
- idProjet

### Personnage (ou plutot Acteur)
un personnage possède :
- id
- lastname
- firstname
- pseudo
- title
- fonction
- state (doit être une liste que l'utilisateur peux alimenter)
- image
- description
- idProjet

### Etat
- id
- label
- idProjet

### Position
- id
- position x,y
- timestamp
- personnageId
- idProjet

### Projet
- id
- nom
- dateCreation
- datemodif
- description

## Fonctionnement
Le principe, c'est que l'utilisateur créé un évènement, par exemple une bataille. Dans cette bataille, il y aura plusieurs sous évènements impliquants des personnages. 
Ces personnages peuvent faire partie de structures mais ça sera en V2.
Déjà il faut a l'entrée du logiciel définir une timeline et la granularité de la timeline. Par exemple, est-ce que tout se passe dans l'heure ? Ou bien est-ce que tout se passe sur plusieurs jours, plusieurs années ? 


#### User flow : création d'une timeline
L'utilisateur créé son projet (depuis le menu d'accueil). Une popup lui demande en quelle unité est sa timeline, quand est-ce qu'elle commence (pas obligé de mettre une fin). En bas de la popup, un aperçu de la timeline est simulé pour montrer a l'utilisateur ce qu'il fait.

#### User flow : création d'une map
Après avoir créé la timeline, la modale affiche une deuxième page (en animation slide vers la droite) et propose a l'utilisateur d'importer une map en image. Il demande aussi l'unité de la grille de la map (m, km, miles, etc...), et laisse un paramètre pour déterminer la taille de la grille par rapport a la map, et la taille de l'image. En gros c'est a l'utilisateur de calibrer son image et sa grille. Un apercu en bas de la modale permet de simuler le résultat (on peux se déplacer dans la simulation, dézoomer, etc comme sur la future carte, mais rien d'autre) -> peut-être mutualiser un composant avec un mode lecture seule qui pourrais servir plus tard. Le projet peux alors s'afficher
#### User flow : création d'évent
L'utilisateur clique droit sur la carte, un menu apparait. Lorsque l'utilisateur choisis l'évènement, une petite modale s'affiche pour renseigner le nom et les dates/heure de début et de fin (possibilité de ne pas mettre de fin) et un menu déroulant indique la liste des évènements possibles parent de l'event courant.
A partir de la, l'event sera affiché durant toute sa durée. 

#### User flow : Création de personnage
L'utilisateur créé un personnage dans le menu sur clic droit. Automatiquement le personnage "intervient" (donc apparait) a l'endroit du clic et au moment de la timeline courant. Mais dans les faits, un personnage se déplace et donc c'est seulement sa **`position`** dans l'espace et le temps qui est enregistrée. Le personnage apparait maintenant dans une bibliothèque de personnages.

#### User flow : Lecture de timeline
Etant donné qu'un personnage se déplace, il peux se trouver a deux endroit mais pas au même moment. Il n'y a pas de calcul de temps/vitesse de déplacement, ca n'est pas le but, mais il faut une animation. Par exemple si le personnage se deplace, il faut qu'il y ai une interpolation lineaire de sa position entre le moment et le point A vers le moment et le point B. Lorsque j'appuie donc sur play, ou bien lorsque je manipule manuellement la timeline, les positions doivent être calculées et retranscrites a l'écran.
# Partie Technique
## Technologie
Le logiciel est une page web sous React TS avec vite et bun. 
Pour les données, il faut utiliser IndexDB (V1 locale). Pour l'accès aux données react-queries avec des hooks et des keyFactories. 

## Données
Pour les structures de données et les entités il faut prendre en compte le fait qu'un jour l'indexDB pourra être remplacée par une vraie API. Donc peut-être qu'il faut créer une fake API pour accéder aux données dans les services ( a remettre en question). 

Pour les noms des structures, ne te base pas sur les noms exacts que je t'ai donné, ils sont la pour des indications. Les noms doivent être normés et en anglais. Il manque surement des champs auquels je n'ai pas pensé, ce document est non exhaustif et sers de guide de départ pour la transmission de mes idées.

Tu remarqueras que le champs `idProjet`est redondant. En théorie j'aurais pu le limiter a la Map, mais j'aimerais laisser la possibilité de créer peut être plusieurs map par projet a l'avenir. Cette structure me permet même de partager (transférer/dupliquer) potentiellement plus tard des personnages ou des évents entre projets facilement.
### UI
Pour l'interface je veux utiliser mantine comme libraire de composants, il existe aussi des structures intéressantes sur https://ui.mantine.dev/ qui pourrons servir peut-être

## Ecrans
- Ecrans des différents projets qui est une liste de cartes avec les projets, un apercu de la map s'il y en a une. Et un bouton Add+ quoi pour ajouter un projet
- Ecran timeline : Afficher la map avec la possibilité de se déplacer dedans, et la timeline comme un élément flottant en bas de la page avec des boutons de controles discrets un peu comme une action bar. Il faudrais que je puisse avoir accès a des outils comme la liste des personnages et la liste des events sur une autre action bar sur le coté a gacuhe un peu comme sur photoshop
