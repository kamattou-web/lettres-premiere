# Lettres à une lycéenne

Application web libre et gratuite, hors ligne, pour les spécialités **Mathématiques, Physique-chimie et SVT de Première générale**, avec un parcours facultatif **Vers Maths expertes**.

Chaque notion est traitée une seule fois, dans une « lettre » en trois parties (L'essentiel, Approfondir, Niveau bac), dans l'esprit des *Lettres à une princesse d'Allemagne* de Leonhard Euler (1768-1772) : partir d'une vraie question, comprendre le sens, puis s'entraîner au niveau du bac.

- Révisions espacées suggérées (J+1, J+3, J+7, J+14, J+30), jamais imposées.
- Diagnostic des erreurs typiques et exercice coup de pouce.
- « Je l'explique à voix haute », lecture à voix haute, photo des devoirs lue sur l'appareil (Tesseract.js).
- Synchronisation par QR code entre appareils. Aucun compte, aucun serveur : tout reste sur l'appareil.

Programmes : mathématiques, arrêté du 26 février 2026 (BO n° 14 du 2 avril 2026) ; physique-chimie et SVT, BO spécial n° 1 du 22 janvier 2019 ; option Mathématiques expertes, BO spécial n° 8 du 25 juillet 2019.

Moteur dérivé de [Cire · Cycle 3](https://github.com/kamattou-web/cire-cycle3). Licence MIT.

## Fiches de révision et mises à jour
- Une fiche de révision par leçon (bouton « Ma fiche de révision » dans chaque leçon, et « Les fiches de révision » dans chaque matière). Affichage dans l'appli, impression, PDF et Word (.docx) fabriqués sur l'appareil, hors ligne. Option grands caractères.
- Réglages › « Mettre à jour » : cherche la nouvelle version, la télécharge, garde une copie locale des progrès avant de l'installer (3 dernières copies, restaurables). Un bandeau prévient quand une nouvelle version est prête.
- Bibliothèques et polices embarquées : pdfmake (licence MIT, `lib/pdfmake-LICENSE.txt`), Libertinus (SIL Open Font License 1.1, `lib/polices/OFL.txt`), DejaVu Sans en secours pour quelques symboles (`lib/polices/DejaVu-LICENSE.txt`).
