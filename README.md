# Le bon réflexe

Site statique en français pour orienter les personnes qui utilisent un ordinateur prêté par une région ou un établissement.

## Utilisation

Ouvrez `index.html` dans un navigateur ou servez le dossier avec un serveur HTTP statique, par exemple :

```sh
python3 -m http.server 8000
```

Le parcours part du blocage affiché à l’écran (compte Windows, BitLocker, mot de passe BIOS, appareil géré par Autopilot, réinstallation) et détaille les méthodes de déverrouillage correspondantes, avec les cas où seule l’organisation propriétaire de l’appareil peut agir.

Le contenu des méthodes se modifie dans `guides`, en haut de `app.js`.
