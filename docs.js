var docs = [
  {
    "title": "404.html",
    "path": "404.html",
    "url": "/android/404.html",
    "content": "404.html 404 - Page introuvable X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X 🛑 404 +---+---+---+---+---+ | X | X | X | X | X | +---+---+---+---+---+ | X | | | | | +---+---+---+---+---+ | X | | X | X | X | +---+---+---+---+---+ | X | | | | X | +---+---+---+---+---+ | X | X | X | X | X | +---+---+---+---+---+ La page demandée n'existe pas. Accueil Outils HTML"
  },
  {
    "title": "404.html",
    "path": "404.html",
    "url": "/404.html",
    "content": "404.html Redirection… Redirection vers le portfolio… Si la redirection automatique ne fonctionne pas, cliquez ici : https://gabrielriviere999-commits.github.io/portfolio"
  },
  {
    "title": "404.html",
    "path": "404.html",
    "url": "/outils/404.html",
    "content": "404.html 404 - Page introuvable X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X 🛑 404 +---+---+---+---+---+ | X | X | X | X | X | +---+---+---+---+---+ | X | | | | | +---+---+---+---+---+ | X | | X | X | X | +---+---+---+---+---+ | X | | | | X | +---+---+---+---+---+ | X | X | X | X | X | +---+---+---+---+---+ La page demandée n'existe pas. Accueil Outils HTML"
  },
  {
    "title": "404.html",
    "path": "404.html",
    "url": "/portfolio/404.html",
    "content": "404.html 404 - Page introuvable X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X X 🛑 404 +---+---+---+---+---+ | X | X | X | X | X | +---+---+---+---+---+ | X | | | | | +---+---+---+---+---+ | X | | X | X | X | +---+---+---+---+---+ | X | | | | X | +---+---+---+---+---+ | X | X | X | X | X | +---+---+---+---+---+ La page demandée n'existe pas. Accueil Outils HTML"
  },
  {
    "title": "ActionsImage.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/ActionsImage.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/ActionsImage.java",
    "content": "ActionsImage.java"
  },
  {
    "title": "active-directory.txt",
    "path": "bts/active-directory.txt",
    "url": "/portfolio/bts/active-directory.txt",
    "content": "active-directory.txt # ACTIVE DIRECTORY Windows Server 2025 # 1. INSTALLATION DU CONTRÔLEUR DE DOMAINE ## 1.1 Environnement Serveur : Windows Server 2025 x64 Machine virtuelle : proxmox-peda → nas-MV Nom du domaine : groupe4.lan Compte administrateur : * Utilisateur : Administrateur * Mot de passe : Groupe4Win2025 --- ## 1.2 Installation des rôles 1. Ouvrir le Gestionnaire de serveur 2. Cliquer sur Ajouter des rôles et fonctionnalités 3. Type d'installation : → Installation basée sur un rôle ou une fonctionnalité 4. Sélectionner : → Un serveur du pool de serveurs 5. Cocher les rôles : * Services de domaine Active Directory * Serveur DNS 6. Installer --- ## 1.3 Promotion en contrôleur de domaine 1. Cliquer sur le drapeau (notification) 2. Sélectionner : Promouvoir ce serveur en contrôleur de domaine 3. Choisir : → Ajouter une nouvelle forêt 4. Nom du domaine racine : groupe4.lan 5. Mot de passe DSRM : groupe4@2025 6. Installer puis redémarrer Le serveur devient contrôleur de domaine. --- # 2. CRÉATION DES OBJETS ACTIVE DIRECTORY ## 2.1 Création d'une Unité d'Organisation (OU) 1. Ouvrir : Outils → Utilisateurs et ordinateurs Active Directory 2. Clic droit sur groupe4.lan 3. Nouveau → Unité d'organisation 4. Nom : Machines --- ## 2.2 Création des comptes utilisateurs Outils → Utilisateurs et ordinateurs Active Directory Dossier : Users Créer : Utilisateur 1 * Nom : machine1 * Identifiant : machine1@groupe4.lan * Mot de passe : Windows2025 Utilisateur 2 * Nom : machine2 * Identifiant : machine2@groupe4.lan * Mot de passe : Windows2025 Déplacer les utilisateurs dans l'OU \"Machines\". --- # 3. INTÉGRATION DES MACHINES CLIENTES AU DOMAINE Configuration réseau : Accès par pont DNS du serveur : 172.17.4.2 --- ## 3.1 Machine 1 Nom ordinateur : machine1 1. Win + R → sysdm.cpl 2. Modifier 3. Domaine : groupe4.lan 4. Identifiant : machine1@groupe4.lan 5. Mot de passe : Windows2025 6. Redémarrer Vérification : systeminfo | findstr /B /C:\"Domain\" nslookup groupe4.lan --- ## 3.2 Machine 2 Nom ordinateur : machine2 Procédure identique à Machine 1. --- # 4. CONFIGURATION LDAPS (Windows Server 2025) Windows Server 2025 n'autorise plus LDAP simple par défaut. Configuration obligatoire de LDAPS (port 636). --- ## 4.1 Génération d'un certificat autosigné Créer le script : Install-LDAPS-Certificate.ps1 # Configuration $serverFQDN = \"$env:COMPUTERNAME.$((Get-WmiObject Win32_ComputerSystem).Domain)\" $certFriendlyName = \"Certificat LDAPS\" $certPath = \"C:\\Temp\\ldaps.cer\" # Créer le dossier temporaire si nécessaire if (-not (Test-Path \"C:\\Temp\")) { New-Item -Path \"C:\\Temp\" -ItemType Directory -Force } # Générer le certificat autosigné $cert = New-SelfSignedCertificate ` -DnsName $serverFQDN ` -CertStoreLocation \"cert:\\LocalMachine\\My\" ` -KeyExportPolicy Exportable ` -KeySpec KeyExchange ` -KeyLength 2048 ` -NotAfter (Get-Date).AddYears(5) ` -FriendlyName $certFriendlyName # Exporter le certificat vers un fichier .cer Export-Certificate -Cert $cert -FilePath $certPath -Force # Importer dans le magasin racine de confiance Import-Certificate -FilePath $certPath -CertStoreLocation \"Cert:\\LocalMachine\\Root\" # Redémarrer le service Active Directory pour prendre en compte le certificat Restart-Service NTDS Write-Host \"✅ Certificat LDAPS généré et installé avec succès pour $serverFQDN\" Exécuter en PowerShell administrateur. --- ## 4.2 Vérification LDAPS 1. Lancer ldp.exe 2. Connect → localhost 3. Port : 636 4. Cocher SSL Si connexion réussie → LDAPS actif. --- # 5. PROFILS ITINÉRANTS ## 5.1 Création du dossier partagé Créer dossier : D:\\Profils Partager en : Profils$ Permissions partage : * Utilisateurs du domaine → Contrôle total Permissions NTFS : * Utilisateurs du domaine → Contrôle total * Supprimer héritage si nécessaire --- ## 5.2 Configuration du profil dans AD Dans Active Directory → Propriétés utilisateur → Onglet Profil Chemin du profil : \\\\NomDuServeur\\Profils$\\%username% Exemple : \\\\WIN-D4T9CNOIUBE\\Profils$\\%username% --- ## 5.3 Test Connexion avec : machine1@groupe4.lan Mot de passe : Windows2025 Le dossier utilisateur est créé automatiquement. --- # 6. REDIRECTION DE DOSSIERS ## 6.1 Création du dossier Créer dossier : D:\\Redirection Partager en : Redirection$ Permissions partage : * Utilisateurs du domaine → Contrôle total Permissions NTFS : * Utilisateurs du domaine → Modification --- ## 6.2 Création de la GPO 1. Outils → Gestion des stratégies de groupe 2. Clic droit sur OU Machines 3. Créer un objet GPO et le lier ici 4. Nom : GPO - Profils itinérants --- ## 6.3 Configuration redirection Modifier la GPO : Configuration utilisateur → Paramètres Windows → Redirection de dossiers Exemple pour Bureau : Chemin : \\\\WIN-D4T9CNOIUBE\\Redirection$\\%username%\\Bureau Options : * Créer automatiquement le dossier * Déplacer le contenu existant --- ## 6.4 Paramètres supplémentaires recommandés Configuration ordinateur → Modèles d'administration → Système → Profils utilisateur Activer : * Ne pas créer de profil local * Supprimer le profil local à la fermeture de session --- ## 6.5 Vérification Sur client : gpresult /r Vérifier que la GPO est appliquée. --- # 7. TEST FINAL * Connexion sur machine1 et machine2 * Vérifier création du profil dans Profils$ * Vérifier redirection Bureau * Vérifier LDAPS (port 636) * Vérifier présence des machines dans Active Directory"
  },
  {
    "title": "activer-python-pour-geany.txt",
    "path": "astuces/linux/activer-python-pour-geany.txt",
    "url": "/portfolio/astuces/linux/activer-python-pour-geany.txt",
    "content": "activer-python-pour-geany.txt Si l'exécution de code python dans geany ne fonctionne pas : sudo apt update sudo apt install python-is-python3"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/Arbo/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/Arbo/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/EditeurDeTexte/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/EditeurDeTexte/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/ExtracteurCouleurs/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/ExtracteurTexte/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/ExtracteurTexte/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/Indexeur/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/Indexeur/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/RechercheApplis/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/RechercheApplis/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/ServeurHTTP/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "activity_main.xml",
    "path": "sources/tableauascii/app/src/main/res/layout/activity_main.xml",
    "url": "/android/sources/tableauascii/app/src/main/res/layout/activity_main.xml",
    "content": "activity_main.xml"
  },
  {
    "title": "AffichageImage360.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/AffichageImage360.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/AffichageImage360.java",
    "content": "AffichageImage360.java"
  },
  {
    "title": "AfficheurPdf.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/AfficheurPdf.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/AfficheurPdf.java",
    "content": "AfficheurPdf.java"
  },
  {
    "title": "AfficheurTexte.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/AfficheurTexte.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/AfficheurTexte.java",
    "content": "AfficheurTexte.java"
  },
  {
    "title": "ajouter-envoyer-vers-bluetooth-sur-linux-mint.txt",
    "path": "astuces/linux/ajouter-envoyer-vers-bluetooth-sur-linux-mint.txt",
    "url": "/portfolio/astuces/linux/ajouter-envoyer-vers-bluetooth-sur-linux-mint.txt",
    "content": "ajouter-envoyer-vers-bluetooth-sur-linux-mint.txt Le paquet nemo-actions n'est plus fourni via les dépôts Mint/Ubuntu 22.04. Mais les actions personnalisées Nemo existent toujours — il faut simplement les créer manuellement. --- ## Solution garantie (sans paquet à installer) Nous allons créer une action Nemo à la main. C'est propre, officiel, et 100 % compatible avec Nemo sur Linux Mint 21.3. --- ## 1. Créer le dossier des actions Nemo mkdir -p ~/.local/share/nemo/actions --- ## 2. Créer l'action \"Envoyer par Bluetooth\" Ouvre un éditeur de texte : nano ~/.local/share/nemo/actions/envoyer-bluetooth.nemo_action Colle exactement ceci : [Nemo Action] Name=Envoyer par Bluetooth Comment=Envoyer le(s) fichier(s) sélectionné(s) via Bluetooth Exec=blueman-sendto %F Icon=bluetooth Selection=any Extensions=any; Sauvegarde : Ctrl X Y Entrée --- ## 3. Redémarrer Nemo nemo -q Puis rouvre l'explorateur de fichiers. --- ## Résultat - Sélectionne un ou plusieurs fichiers - Clic droit → \"Envoyer par Bluetooth\" - La fenêtre Blueman s'ouvre Note importante Cette méthode ajoute l'action au menu contextuel, mais pas dans la barre d'outils (limitation actuelle de Nemo sans extensions C). --- ## Vérification rapide Assure-toi que Blueman est bien installé : which blueman-sendto Si rien ne s'affiche : sudo apt install blueman --- ## Bonus : bouton \"presque comme un vrai\" Si tu veux un accès encore plus rapide : ajoute un raccourci clavier vers : blueman-sendto %F --- ## En résumé - nemo-actions supprimé → normal - actions Nemo toujours supportées - méthode manuelle = solution officielle - fonctionne sur Mint 21.3"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/Arbo/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/Arbo/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/Calendrier/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/Calendrier/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/Clavier/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/Clavier/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/ClavierBluetooth/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/ClavierBluetooth/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/EditeurDeTexte/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/EditeurDeTexte/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/ExtracteurCouleurs/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/ExtracteurTexte/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/ExtracteurTexte/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/Indexeur/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/Indexeur/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/PanneauWidget/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/PanneauWidget/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/RechercheApplis/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/RechercheApplis/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/SaveFile/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/SaveFile/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/SelecteurDeCouleur/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/ServeurHTTP/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/ServeurHTTP/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/VisionneuseImages/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "AndroidManifest.xml",
    "path": "sources/tableauascii/app/src/main/AndroidManifest.xml",
    "url": "/android/sources/tableauascii/app/src/main/AndroidManifest.xml",
    "content": "AndroidManifest.xml"
  },
  {
    "title": "arbo-ascii-html.html",
    "path": "arbo-ascii-html.html",
    "url": "/outils/arbo-ascii-html.html",
    "content": "arbo-ascii-html.html Arborescence ASCII & HTML Arborescence ASCII & HTML Arborescence Renommer racine + Dossier + Fichier ← Remonter ? Aide Arborescence • Renommer racine : Changer le nom du dossier qui est tout en haut. • + Dossier : Ajouter un dossier. • + Fichier : Ajouter un fichier. • ← Remonter : Se déplacer en arrière dans l'arborescence. • Dossier courant : Affiche le chemin courant. Cliquer sur un dossier/ pour y aller. • [C] : Ajouter un commentaire à droite du dossier/ ou fichier , laisser vide pour n'en mettre aucun. • [R] : Renommer le dossier/ ou fichier . • [X] : Supprimer le dossier/ ou fichier . • Copier texte : Copier le texte brut sans couleurs de l'arborescence dans le presse-papiers. • Copier HTML couleur : Copier le code HTML avec couleurs de l'arborescence dans le presse-papiers. • Afficher texte : Afficher le texte brut sans couleurs de l'arborescence en dessous du bouton. • Afficher HTML couleur : Afficher le code HTML avec couleurs de l'arborescence en dessous du bouton. Texte • Importer l'arborescence : Afficher l'arborescence à partir du texte obtenu avec cet outil ou le script Python make-arbo.py , l'application Android Arbo , la page Arborescence ZIP . • Importer (commande tree) : Afficher l'arborescence à partir du texte obtenu avec la commande tree. • Sélecteur de fichiers : Choisir un fichier depuis l'appareil à mettre dans le champ de texte. Note : En important l'arborescence de la commande tree, les fichiers sans extensions (sans .txt, .jpg etc...) sont reconnus comme des dossiers. Dossier courant : Copier texte Copier HTML couleur Afficher texte Afficher HTML couleur Fermer Couleurs Fond : Dossiers : Fichiers : ASCII : Commentaires : Exporter Importer Valeurs par défaut Valider l'import Copier Texte Importer l'arborescence Importer (commande tree)"
  },
  {
    "title": "arbo-zip.html",
    "path": "arbo-zip.html",
    "url": "/outils/arbo-zip.html",
    "content": "arbo-zip.html Arborescence ZIP Arborescence ZIP Importer un ZIP Fermer Copier Couleurs Fond : Texte : Dossiers : Fichiers : ASCII : Exporter Importer Valeurs par défaut Valider l'import Copier Bibliothèque ZIP https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js - MIT or GPLv3 - Stuart Knightley Code HTML Copier"
  },
  {
    "title": "arbo.apk",
    "path": "applications/arbo.apk",
    "url": "/android/applications/arbo.apk",
    "content": "arbo.apk"
  },
  {
    "title": "arbo.html",
    "path": "arbo.html",
    "url": "/android/arbo.html",
    "content": "arbo.html Arborescence Dossiers : 225, Fichiers : 329 android/ ├── applications/ │ ├── actions-clavier-gaming/ │ │ ├── minecraft.json [↓] │ │ ├── overcooked.json [↓] │ │ └── voidtrain.json [↓] │ ├── server-wifi-clavier/ │ │ ├── color-palette.css [↓] │ │ ├── color-palette.js [↓] │ │ ├── index.html [↓] │ │ ├── server-wifi-clavier.bat [↓] │ │ ├── server-wifi-clavier.bat - Raccourci.lnk [↓] │ │ └── server-wifi-clavier.py [↓] │ ├── arbo.apk [↓] │ ├── arbo.jpg [↓] │ ├── calendrier.apk [↓] │ ├── clavier-avance.apk [↓] │ ├── clavier-bluetooth.apk [↓] │ ├── clavier-bluetooth.jpg [↓] │ ├── editeur-de-texte.apk [↓] │ ├── editeur-de-texte.jpg [↓] │ ├── enregistrer.apk [↓] │ ├── extracteur-couleur.apk [↓] │ ├── extracteur-couleur.jpg [↓] │ ├── extracteur-texte.apk [↓] │ ├── extracteur-texte.jpg [↓] │ ├── indexeur.apk [↓] │ ├── indexeur.jpg [↓] │ ├── panneau-widgets.apk [↓] │ ├── recherche-applis.apk [↓] │ ├── selecteur-couleur.apk [↓] │ ├── selecteur-couleur.jpg [↓] │ ├── serveur-http-android4.apk [↓] │ ├── serveur-http.apk [↓] │ ├── serveur-http.jpg [↓] │ ├── tableau-ascii.apk [↓] │ ├── tableau-ascii.jpg [↓] │ ├── usage-action-clavier-bluetooth.html [↓] │ └── visionneuse-images.apk [↓] ├── sources/ │ ├── Arbo/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── arbo/ │ │ │ │ │ └── MainActivity.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── cursor_blue.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── Calendrier/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── calendrier/ │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ └── QuickTile.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ └── bg_translucent.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── Clavier/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── clavier/ │ │ │ │ │ ├── ChoisirFichierActivity.java [↓] │ │ │ │ │ ├── ClavierConfig.java [↓] │ │ │ │ │ ├── ClavierLayout.java [↓] │ │ │ │ │ ├── ClavierService.java [↓] │ │ │ │ │ ├── DiagrammeBatons.java [↓] │ │ │ │ │ ├── Emojis.java [↓] │ │ │ │ │ ├── Outil.java [↓] │ │ │ │ │ ├── OutilHost.java [↓] │ │ │ │ │ ├── Parametres.java [↓] │ │ │ │ │ ├── PressePapiers.java [↓] │ │ │ │ │ ├── ResultatDicteeReceiver.java [↓] │ │ │ │ │ ├── TableauCSV.java [↓] │ │ │ │ │ └── Transformations.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── values/ │ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ │ └── xml/ │ │ │ │ │ └── method.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── ClavierBluetooth/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── clavierbluetooth/ │ │ │ │ │ ├── BluetoothHidService.java [↓] │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ └── WifiClient.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── cursor_blue.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── EditeurDeTexte/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── editeurtexte/ │ │ │ │ │ ├── BubbleActivity.java [↓] │ │ │ │ │ ├── BubbleHelper.java [↓] │ │ │ │ │ ├── BubbleLauncherActivity.java [↓] │ │ │ │ │ ├── BubbleReceiver.java [↓] │ │ │ │ │ ├── Dessin.java [↓] │ │ │ │ │ ├── DiagrammeBatons.java [↓] │ │ │ │ │ ├── ExplorateurFichiers.java [↓] │ │ │ │ │ ├── GestionFichiers.java [↓] │ │ │ │ │ ├── GestionLignes.java [↓] │ │ │ │ │ ├── GestionnaireOnglets.java [↓] │ │ │ │ │ ├── JoystickView.java [↓] │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ ├── Onglet.java [↓] │ │ │ │ │ ├── OptionsStyle.java [↓] │ │ │ │ │ ├── QuickTile.java [↓] │ │ │ │ │ ├── QuickTileNormal.java [↓] │ │ │ │ │ ├── Recherche.java [↓] │ │ │ │ │ └── TableauCsv.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ ├── cursor_blue.xml [↓] │ │ │ │ │ │ └── ic_txt.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── ExtracteurCouleurs/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── extracteurcouleurs/ │ │ │ │ │ ├── CaptureService.java [↓] │ │ │ │ │ ├── ColorPickerView.java [↓] │ │ │ │ │ ├── ColorTileService.java [↓] │ │ │ │ │ └── MainActivity.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── ic_pipette.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── ExtracteurTexte/ │ │ ├── app/ │ │ │ ├── libs/ │ │ │ │ └── tess-two.jar [↓] │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── assets/ │ │ │ │ │ └── tessdata/ │ │ │ │ │ └── fra.traineddata [↓] │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── extracteurtexte/ │ │ │ │ │ ├── CaptureService.java [↓] │ │ │ │ │ ├── ColorTileService.java [↓] │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ └── TextSelectionView.java [↓] │ │ │ │ ├── jniLibs/ │ │ │ │ │ ├── arm64-v8a/ │ │ │ │ │ │ ├── libjpgt.so [↓] │ │ │ │ │ │ ├── liblept.so [↓] │ │ │ │ │ │ ├── libpngt.so [↓] │ │ │ │ │ │ └── libtess.so [↓] │ │ │ │ │ ├── armeabi-v7a/ │ │ │ │ │ │ ├── libjpgt.so [↓] │ │ │ │ │ │ ├── liblept.so [↓] │ │ │ │ │ │ ├── libpngt.so [↓] │ │ │ │ │ │ └── libtess.so [↓] │ │ │ │ │ ├── x86/ │ │ │ │ │ │ ├── libjpgt.so [↓] │ │ │ │ │ │ ├── liblept.so [↓] │ │ │ │ │ │ ├── libpngt.so [↓] │ │ │ │ │ │ └── libtess.so [↓] │ │ │ │ │ └── x86_64/ │ │ │ │ │ ├── libjpgt.so [↓] │ │ │ │ │ ├── liblept.so [↓] │ │ │ │ │ ├── libpngt.so [↓] │ │ │ │ │ └── libtess.so [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── ic_ocr.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── Indexeur/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── indexeur/ │ │ │ │ │ ├── Document.java [↓] │ │ │ │ │ └── MainActivity.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── cursor_blue.xml [↓] │ │ │ │ │ ├── drawable-hdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── PanneauWidget/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── panneauwidget/ │ │ │ │ │ ├── BubbleActivity.java [↓] │ │ │ │ │ ├── BubbleHelper.java [↓] │ │ │ │ │ ├── BubbleLauncherActivity.java [↓] │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ ├── QuickTile.java [↓] │ │ │ │ │ └── QuickTileNormal.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ └── bg_translucent.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── RechercheApplis/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── rechercheapplis/ │ │ │ │ │ └── MainActivity.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── cursor_blue.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ ├── activity_main.xml [↓] │ │ │ │ │ │ └── item_application.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── SaveFile/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── savefile/ │ │ │ │ │ └── MainActivity.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ └── cursor_blue.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── SelecteurDeCouleur/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── selecteurdecouleur/ │ │ │ │ │ ├── ColorPickerView.java [↓] │ │ │ │ │ ├── ColorTileService.java [↓] │ │ │ │ │ └── MainActivity.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── cursor_blue.xml [↓] │ │ │ │ │ │ └── ic_diez.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── ServeurHTTP/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── serveurhttp/ │ │ │ │ │ ├── CopyUrlReceiver.java [↓] │ │ │ │ │ ├── FileServer.java [↓] │ │ │ │ │ ├── IHTTPSession.java [↓] │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ ├── NanoHTTPD.java [↓] │ │ │ │ │ ├── OpenAppTile.java [↓] │ │ │ │ │ ├── Response.java [↓] │ │ │ │ │ ├── ServerService.java [↓] │ │ │ │ │ ├── ServerState.java [↓] │ │ │ │ │ └── ServerTile.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ ├── cursor_blue.xml [↓] │ │ │ │ │ │ ├── ic_copy.png [↓] │ │ │ │ │ │ ├── ic_http.png [↓] │ │ │ │ │ │ └── ic_server.xml [↓] │ │ │ │ │ ├── drawable-hdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-mdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-xhdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-xxhdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── ServeurHTTPandroid4/ │ │ └── ServeurHTTP/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── serveurhttp/ │ │ │ │ │ ├── CopyUrlReceiver.java [↓] │ │ │ │ │ ├── FileServer.java [↓] │ │ │ │ │ ├── IHTTPSession.java [↓] │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ ├── NanoHTTPD.java [↓] │ │ │ │ │ ├── OpenAppTile.java [↓] │ │ │ │ │ ├── Response.java [↓] │ │ │ │ │ ├── ServerService.java [↓] │ │ │ │ │ ├── ServerState.java [↓] │ │ │ │ │ └── ServerTile.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ │ ├── ic_http.png [↓] │ │ │ │ │ │ └── ic_server.xml [↓] │ │ │ │ │ ├── drawable-hdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-mdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-xhdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── drawable-xxhdpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ ├── tableauascii/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── tableauascii/ │ │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ │ └── QuickTile.java [↓] │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── border.xml [↓] │ │ │ │ │ │ ├── cursor_blue.xml [↓] │ │ │ │ │ │ └── ic_ascii.xml [↓] │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── AndroidManifest.xml [↓] │ │ │ ├── build.gradle [↓] │ │ │ └── proguard-rules.pro [↓] │ │ ├── build.gradle [↓] │ │ └── settings.gradle [↓] │ └── VisionneuseImages/ │ ├── app/ │ │ ├── src/ │ │ │ └── main/ │ │ │ ├── java/ │ │ │ │ └── com/ │ │ │ │ └── gabriel/ │ │ │ │ └── visionneuseimages/ │ │ │ │ ├── ActionsImage.java [↓] │ │ │ │ ├── AffichageImage360.java [↓] │ │ │ │ ├── AfficheurPdf.java [↓] │ │ │ │ ├── AfficheurTexte.java [↓] │ │ │ │ ├── BarreVignettes.java [↓] │ │ │ │ ├── BubbleActivity.java [↓] │ │ │ │ ├── BubbleHelper.java [↓] │ │ │ │ ├── BubbleLauncherActivity.java [↓] │ │ │ │ ├── BubbleReceiver.java [↓] │ │ │ │ ├── DescriptionsMetadonnees.java [↓] │ │ │ │ ├── ExplorateurFichiers.java [↓] │ │ │ │ ├── GestionnaireFormats.java [↓] │ │ │ │ ├── ImageViewZoom.java [↓] │ │ │ │ ├── MainActivity.java [↓] │ │ │ │ ├── PartageFichiersProvider.java [↓] │ │ │ │ ├── QuickTile.java [↓] │ │ │ │ └── QuickTileNormal.java [↓] │ │ │ ├── res/ │ │ │ │ ├── drawable/ │ │ │ │ │ ├── bg_translucent.xml [↓] │ │ │ │ │ ├── cursor_blue.xml [↓] │ │ │ │ │ └── ic_audio.xml [↓] │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ └── ic_launcher.png [↓] │ │ │ │ ├── layout/ │ │ │ │ │ └── activity_main.xml [↓] │ │ │ │ ├── values/ │ │ │ │ │ ├── strings.xml [↓] │ │ │ │ │ └── styles.xml [↓] │ │ │ │ └── xml/ │ │ │ │ └── file_paths.xml [↓] │ │ │ └── AndroidManifest.xml [↓] │ │ ├── build.gradle [↓] │ │ └── proguard-rules.pro [↓] │ ├── build.gradle [↓] │ └── settings.gradle [↓] ├── termux/ │ ├── inverser-casse-android.py [↓] │ ├── majuscule-android.py [↓] │ ├── minuscule-android.py [↓] │ ├── preparer-termux.txt [↓] │ └── tableau-clipboard-android.py [↓] ├── userscripts/ │ └── importer-dossier-extraire-zip.js [↓] ├── 404.html [↓] ├── favicon.png [↓] ├── LICENSE [↓] ├── make-arbo.py [↓] └── README.md [↓] [Copier] android/ ├── applications/ │ ├── actions-clavier-gaming/ │ │ ├── minecraft.json │ │ ├── overcooked.json │ │ └── voidtrain.json │ ├── server-wifi-clavier/ │ │ ├── color-palette.css │ │ ├── color-palette.js │ │ ├── index.html │ │ ├── server-wifi-clavier.bat │ │ ├── server-wifi-clavier.bat - Raccourci.lnk │ │ └── server-wifi-clavier.py │ ├── arbo.apk │ ├── arbo.jpg │ ├── calendrier.apk │ ├── clavier-avance.apk │ ├── clavier-bluetooth.apk │ ├── clavier-bluetooth.jpg │ ├── editeur-de-texte.apk │ ├── editeur-de-texte.jpg │ ├── enregistrer.apk │ ├── extracteur-couleur.apk │ ├── extracteur-couleur.jpg │ ├── extracteur-texte.apk │ ├── extracteur-texte.jpg │ ├── indexeur.apk │ ├── indexeur.jpg │ ├── panneau-widgets.apk │ ├── recherche-applis.apk │ ├── selecteur-couleur.apk │ ├── selecteur-couleur.jpg │ ├── serveur-http-android4.apk │ ├── serveur-http.apk │ ├── serveur-http.jpg │ ├── tableau-ascii.apk │ ├── tableau-ascii.jpg │ ├── usage-action-clavier-bluetooth.html │ └── visionneuse-images.apk ├── sources/ │ ├── Arbo/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── arbo/ │ │ │ │ │ └── MainActivity.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── cursor_blue.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── Calendrier/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── calendrier/ │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ └── QuickTile.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ └── bg_translucent.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── Clavier/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── clavier/ │ │ │ │ │ ├── ChoisirFichierActivity.java │ │ │ │ │ ├── ClavierConfig.java │ │ │ │ │ ├── ClavierLayout.java │ │ │ │ │ ├── ClavierService.java │ │ │ │ │ ├── DiagrammeBatons.java │ │ │ │ │ ├── Emojis.java │ │ │ │ │ ├── Outil.java │ │ │ │ │ ├── OutilHost.java │ │ │ │ │ ├── Parametres.java │ │ │ │ │ ├── PressePapiers.java │ │ │ │ │ ├── ResultatDicteeReceiver.java │ │ │ │ │ ├── TableauCSV.java │ │ │ │ │ └── Transformations.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── values/ │ │ │ │ │ │ └── styles.xml │ │ │ │ │ └── xml/ │ │ │ │ │ └── method.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── ClavierBluetooth/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── clavierbluetooth/ │ │ │ │ │ ├── BluetoothHidService.java │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ └── WifiClient.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── cursor_blue.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── EditeurDeTexte/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── editeurtexte/ │ │ │ │ │ ├── BubbleActivity.java │ │ │ │ │ ├── BubbleHelper.java │ │ │ │ │ ├── BubbleLauncherActivity.java │ │ │ │ │ ├── BubbleReceiver.java │ │ │ │ │ ├── Dessin.java │ │ │ │ │ ├── DiagrammeBatons.java │ │ │ │ │ ├── ExplorateurFichiers.java │ │ │ │ │ ├── GestionFichiers.java │ │ │ │ │ ├── GestionLignes.java │ │ │ │ │ ├── GestionnaireOnglets.java │ │ │ │ │ ├── JoystickView.java │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ ├── Onglet.java │ │ │ │ │ ├── OptionsStyle.java │ │ │ │ │ ├── QuickTile.java │ │ │ │ │ ├── QuickTileNormal.java │ │ │ │ │ ├── Recherche.java │ │ │ │ │ └── TableauCsv.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ ├── cursor_blue.xml │ │ │ │ │ │ └── ic_txt.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── ExtracteurCouleurs/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── extracteurcouleurs/ │ │ │ │ │ ├── CaptureService.java │ │ │ │ │ ├── ColorPickerView.java │ │ │ │ │ ├── ColorTileService.java │ │ │ │ │ └── MainActivity.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── ic_pipette.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── ExtracteurTexte/ │ │ ├── app/ │ │ │ ├── libs/ │ │ │ │ └── tess-two.jar │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── assets/ │ │ │ │ │ └── tessdata/ │ │ │ │ │ └── fra.traineddata │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── extracteurtexte/ │ │ │ │ │ ├── CaptureService.java │ │ │ │ │ ├── ColorTileService.java │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ └── TextSelectionView.java │ │ │ │ ├── jniLibs/ │ │ │ │ │ ├── arm64-v8a/ │ │ │ │ │ │ ├── libjpgt.so │ │ │ │ │ │ ├── liblept.so │ │ │ │ │ │ ├── libpngt.so │ │ │ │ │ │ └── libtess.so │ │ │ │ │ ├── armeabi-v7a/ │ │ │ │ │ │ ├── libjpgt.so │ │ │ │ │ │ ├── liblept.so │ │ │ │ │ │ ├── libpngt.so │ │ │ │ │ │ └── libtess.so │ │ │ │ │ ├── x86/ │ │ │ │ │ │ ├── libjpgt.so │ │ │ │ │ │ ├── liblept.so │ │ │ │ │ │ ├── libpngt.so │ │ │ │ │ │ └── libtess.so │ │ │ │ │ └── x86_64/ │ │ │ │ │ ├── libjpgt.so │ │ │ │ │ ├── liblept.so │ │ │ │ │ ├── libpngt.so │ │ │ │ │ └── libtess.so │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── ic_ocr.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── Indexeur/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── indexeur/ │ │ │ │ │ ├── Document.java │ │ │ │ │ └── MainActivity.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── cursor_blue.xml │ │ │ │ │ ├── drawable-hdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── PanneauWidget/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── panneauwidget/ │ │ │ │ │ ├── BubbleActivity.java │ │ │ │ │ ├── BubbleHelper.java │ │ │ │ │ ├── BubbleLauncherActivity.java │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ ├── QuickTile.java │ │ │ │ │ └── QuickTileNormal.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ └── bg_translucent.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── RechercheApplis/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── rechercheapplis/ │ │ │ │ │ └── MainActivity.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── cursor_blue.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ ├── activity_main.xml │ │ │ │ │ │ └── item_application.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── SaveFile/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── savefile/ │ │ │ │ │ └── MainActivity.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ └── cursor_blue.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── SelecteurDeCouleur/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── selecteurdecouleur/ │ │ │ │ │ ├── ColorPickerView.java │ │ │ │ │ ├── ColorTileService.java │ │ │ │ │ └── MainActivity.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── cursor_blue.xml │ │ │ │ │ │ └── ic_diez.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── ServeurHTTP/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── serveurhttp/ │ │ │ │ │ ├── CopyUrlReceiver.java │ │ │ │ │ ├── FileServer.java │ │ │ │ │ ├── IHTTPSession.java │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ ├── NanoHTTPD.java │ │ │ │ │ ├── OpenAppTile.java │ │ │ │ │ ├── Response.java │ │ │ │ │ ├── ServerService.java │ │ │ │ │ ├── ServerState.java │ │ │ │ │ └── ServerTile.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ ├── cursor_blue.xml │ │ │ │ │ │ ├── ic_copy.png │ │ │ │ │ │ ├── ic_http.png │ │ │ │ │ │ └── ic_server.xml │ │ │ │ │ ├── drawable-hdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-mdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-xhdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-xxhdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── ServeurHTTPandroid4/ │ │ └── ServeurHTTP/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── serveurhttp/ │ │ │ │ │ ├── CopyUrlReceiver.java │ │ │ │ │ ├── FileServer.java │ │ │ │ │ ├── IHTTPSession.java │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ ├── NanoHTTPD.java │ │ │ │ │ ├── OpenAppTile.java │ │ │ │ │ ├── Response.java │ │ │ │ │ ├── ServerService.java │ │ │ │ │ ├── ServerState.java │ │ │ │ │ └── ServerTile.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ │ ├── ic_http.png │ │ │ │ │ │ └── ic_server.xml │ │ │ │ │ ├── drawable-hdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-mdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-xhdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── drawable-xxhdpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ ├── tableauascii/ │ │ ├── app/ │ │ │ ├── src/ │ │ │ │ └── main/ │ │ │ │ ├── java/ │ │ │ │ │ └── com/ │ │ │ │ │ └── gabriel/ │ │ │ │ │ └── tableauascii/ │ │ │ │ │ ├── MainActivity.java │ │ │ │ │ └── QuickTile.java │ │ │ │ ├── res/ │ │ │ │ │ ├── drawable/ │ │ │ │ │ │ ├── border.xml │ │ │ │ │ │ ├── cursor_blue.xml │ │ │ │ │ │ └── ic_ascii.xml │ │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ │ └── ic_launcher.png │ │ │ │ │ ├── layout/ │ │ │ │ │ │ └── activity_main.xml │ │ │ │ │ └── values/ │ │ │ │ │ └── styles.xml │ │ │ │ └── AndroidManifest.xml │ │ │ ├── build.gradle │ │ │ └── proguard-rules.pro │ │ ├── build.gradle │ │ └── settings.gradle │ └── VisionneuseImages/ │ ├── app/ │ │ ├── src/ │ │ │ └── main/ │ │ │ ├── java/ │ │ │ │ └── com/ │ │ │ │ └── gabriel/ │ │ │ │ └── visionneuseimages/ │ │ │ │ ├── ActionsImage.java │ │ │ │ ├── AffichageImage360.java │ │ │ │ ├── AfficheurPdf.java │ │ │ │ ├── AfficheurTexte.java │ │ │ │ ├── BarreVignettes.java │ │ │ │ ├── BubbleActivity.java │ │ │ │ ├── BubbleHelper.java │ │ │ │ ├── BubbleLauncherActivity.java │ │ │ │ ├── BubbleReceiver.java │ │ │ │ ├── DescriptionsMetadonnees.java │ │ │ │ ├── ExplorateurFichiers.java │ │ │ │ ├── GestionnaireFormats.java │ │ │ │ ├── ImageViewZoom.java │ │ │ │ ├── MainActivity.java │ │ │ │ ├── PartageFichiersProvider.java │ │ │ │ ├── QuickTile.java │ │ │ │ └── QuickTileNormal.java │ │ │ ├── res/ │ │ │ │ ├── drawable/ │ │ │ │ │ ├── bg_translucent.xml │ │ │ │ │ ├── cursor_blue.xml │ │ │ │ │ └── ic_audio.xml │ │ │ │ ├── drawable-nodpi/ │ │ │ │ │ └── ic_launcher.png │ │ │ │ ├── layout/ │ │ │ │ │ └── activity_main.xml │ │ │ │ ├── values/ │ │ │ │ │ ├── strings.xml │ │ │ │ │ └── styles.xml │ │ │ │ └── xml/ │ │ │ │ └── file_paths.xml │ │ │ └── AndroidManifest.xml │ │ ├── build.gradle │ │ └── proguard-rules.pro │ ├── build.gradle │ └── settings.gradle ├── termux/ │ ├── inverser-casse-android.py │ ├── majuscule-android.py │ ├── minuscule-android.py │ ├── preparer-termux.txt │ └── tableau-clipboard-android.py ├── userscripts/ │ └── importer-dossier-extraire-zip.js ├── 404.html ├── favicon.png ├── LICENSE ├── make-arbo.py └── README.md"
  },
  {
    "title": "arbo.html",
    "path": "arbo.html",
    "url": "/ocr/arbo.html",
    "content": "arbo.html Arborescence Dossiers : 4, Fichiers : 11 ocr/ ├── libs/ │ └── tesseract/ │ ├── core/ │ │ ├── tesseract-core-lstm.wasm.js [↓] │ │ ├── tesseract-core-simd-lstm.wasm.js [↓] │ │ ├── tesseract-core-simd.wasm.js [↓] │ │ └── tesseract-core.wasm.js [↓] │ ├── tesseract.min.js [↓] │ └── worker.min.js [↓] ├── tessdata/ │ ├── eng.traineddata.gz [↓] │ └── fra.traineddata.gz [↓] ├── index.html [↓] ├── install_tesseract.py [↓] └── make-arbo.py [↓] [Copier] ocr/ ├── libs/ │ └── tesseract/ │ ├── core/ │ │ ├── tesseract-core-lstm.wasm.js │ │ ├── tesseract-core-simd-lstm.wasm.js │ │ ├── tesseract-core-simd.wasm.js │ │ └── tesseract-core.wasm.js │ ├── tesseract.min.js │ └── worker.min.js ├── tessdata/ │ ├── eng.traineddata.gz │ └── fra.traineddata.gz ├── index.html ├── install_tesseract.py └── make-arbo.py"
  },
  {
    "title": "arbo.html",
    "path": "arbo.html",
    "url": "/outils/arbo.html",
    "content": "arbo.html Arborescence Dossiers : 6, Fichiers : 53 outils/ ├── extensions/ │ └── dessin-png/ │ ├── regle.css [↓] │ └── regle.js [↓] ├── libs/ │ ├── codes-qr-barres/ │ │ ├── JsBarcode.all.min.js [↓] │ │ ├── qrcode.js [↓] │ │ ├── zxing-browser.min.js [↓] │ │ └── zxing-es5.min.js [↓] │ ├── creer-gif/ │ │ └── omggif.js [↓] │ ├── visionneuse3d/ │ │ ├── GLTFLoader.js [↓] │ │ ├── OBJLoader.js [↓] │ │ ├── OrbitControls.js [↓] │ │ ├── STLLoader.js [↓] │ │ └── three.min.js [↓] │ └── jszip.min.js [↓] ├── 404.html [↓] ├── arbo-ascii-html.html [↓] ├── arbo-zip.html [↓] ├── camembert-svg.html [↓] ├── codes-qr-barres.html [↓] ├── color-palette.css [↓] ├── color-palette.js [↓] ├── constructeur-photo360-minecraft.html [↓] ├── convertisseur-unites.html [↓] ├── creer-gif.html [↓] ├── dessin-ascii.html [↓] ├── dessin-png.html [↓] ├── diagramme-batons.html [↓] ├── diff.html [↓] ├── docs.js [↓] ├── document-html.html [↓] ├── extracteur-couleur.html [↓] ├── favicon.png [↓] ├── frise-chrono-ascii.html [↓] ├── index.html [↓] ├── LICENSE [↓] ├── make-arbo.py [↓] ├── make-search-index.html [↓] ├── make-search-index.py [↓] ├── markdown.html [↓] ├── multitouch.js [↓] ├── organigramme-html.html [↓] ├── outils.css [↓] ├── outils.js [↓] ├── popup.js [↓] ├── redimensionner-images.html [↓] ├── remplacer-texte.html [↓] ├── search.html [↓] ├── selecteur-couleur.html [↓] ├── skin-minecraft.html [↓] ├── tableau-csv.html [↓] ├── tableau-html.html [↓] ├── tester-polices.html [↓] ├── visionneuse-photo360.html [↓] └── visionneuse3d.html [↓] [Copier] outils/ ├── extensions/ │ └── dessin-png/ │ ├── regle.css │ └── regle.js ├── libs/ │ ├── codes-qr-barres/ │ │ ├── JsBarcode.all.min.js │ │ ├── qrcode.js │ │ ├── zxing-browser.min.js │ │ └── zxing-es5.min.js │ ├── creer-gif/ │ │ └── omggif.js │ ├── visionneuse3d/ │ │ ├── GLTFLoader.js │ │ ├── OBJLoader.js │ │ ├── OrbitControls.js │ │ ├── STLLoader.js │ │ └── three.min.js │ └── jszip.min.js ├── 404.html ├── arbo-ascii-html.html ├── arbo-zip.html ├── camembert-svg.html ├── codes-qr-barres.html ├── color-palette.css ├── color-palette.js ├── constructeur-photo360-minecraft.html ├── convertisseur-unites.html ├── creer-gif.html ├── dessin-ascii.html ├── dessin-png.html ├── diagramme-batons.html ├── diff.html ├── docs.js ├── document-html.html ├── extracteur-couleur.html ├── favicon.png ├── frise-chrono-ascii.html ├── index.html ├── LICENSE ├── make-arbo.py ├── make-search-index.html ├── make-search-index.py ├── markdown.html ├── multitouch.js ├── organigramme-html.html ├── outils.css ├── outils.js ├── popup.js ├── redimensionner-images.html ├── remplacer-texte.html ├── search.html ├── selecteur-couleur.html ├── skin-minecraft.html ├── tableau-csv.html ├── tableau-html.html ├── tester-polices.html ├── visionneuse-photo360.html └── visionneuse3d.html"
  },
  {
    "title": "arbo.html",
    "path": "arbo.html",
    "url": "/portfolio/arbo.html",
    "content": "arbo.html Arborescence Dossiers : 11, Fichiers : 81 portfolio/ ├── accueil/ │ └── cv-riviere-gabriel.html [↓] ├── astuces/ │ ├── autres-os/ │ │ ├── macos/ │ │ │ ├── inverser-casse-macos.py [↓] │ │ │ ├── majuscule-macos.py [↓] │ │ │ ├── minuscule-macos.py [↓] │ │ │ └── tableau-clipboard-macos.py [↓] │ │ └── windows/ │ │ ├── inverser-casse-windows.py [↓] │ │ ├── majuscule-windows.py [↓] │ │ ├── minuscule-windows.py [↓] │ │ └── tableau-clipboard-windows.py [↓] │ └── linux/ │ ├── scripts/ │ │ ├── change-rotation.zip [↓] │ │ ├── coller-tapper-clipboard.sh [↓] │ │ ├── inverser-casse-linux.py [↓] │ │ ├── majuscule-linux.py [↓] │ │ ├── minuscule-linux.py [↓] │ │ ├── ocr-batch.sh [↓] │ │ ├── ocr-capture.sh [↓] │ │ ├── opaque.sh [↓] │ │ ├── tableau-clipboard-linux.py [↓] │ │ └── transparence20.sh [↓] │ ├── activer-python-pour-geany.txt [↓] │ ├── ajouter-envoyer-vers-bluetooth-sur-linux-mint.txt [↓] │ ├── coller-du-texte-dans-des-vm.txt [↓] │ ├── configurer-samba.txt [↓] │ ├── correction-probleme-fichiers-coupes.txt [↓] │ ├── demarrer-serveur-python-local.txt [↓] │ ├── installer-goldendict.txt [↓] │ ├── installer-mxlinux-en-dualboot.txt [↓] │ ├── installer-ocr-capture.txt [↓] │ ├── installer-ocr-converter.txt [↓] │ ├── installer-recoll.txt [↓] │ ├── installer-steam-sur-linux.txt [↓] │ ├── multitache.txt [↓] │ ├── nettoyer-linux.txt [↓] │ └── quelques-applications-linux.txt [↓] ├── bts/ │ ├── haproxy/ │ │ ├── haproxy-web1-et-web2.html [↓] │ │ └── installer-galera-avec-mariadb.txt [↓] │ ├── veille-technologique/ │ │ ├── google-alertes.jpg [↓] │ │ └── veille-technologique-les-logiciels-libres-pour-linux.html [↓] │ ├── active-directory.txt [↓] │ ├── document.css [↓] │ ├── fog-proxmox.html [↓] │ ├── installer-glpi.txt [↓] │ ├── installer-serveur-ftp.txt [↓] │ ├── installer-serveur-web.txt [↓] │ ├── installer-vnc-debian-guacamole.txt [↓] │ ├── installer-zabbix.txt [↓] │ ├── mots-de-passes.txt [↓] │ ├── routeur-et-switch.txt [↓] │ ├── routeur.jpg [↓] │ ├── routeur.txt [↓] │ ├── schema-infrastructure.png [↓] │ ├── switch.jpg [↓] │ ├── switch.txt [↓] │ ├── tableau-ip.txt [↓] │ └── tableau-synthese-e5-2025.html [↓] ├── stage-bts2/ │ ├── checklist-permissions-tomcat9.txt [↓] │ ├── guacamole-config-ens18.txt [↓] │ ├── guacamole-ssh-sftp-rdp.txt [↓] │ ├── guacamole.txt [↓] │ ├── installer-guacamole-avec-jdbc.txt [↓] │ ├── installer-guacamole-sans-jdbc.txt [↓] │ ├── installer-recording-storage.txt [↓] │ ├── installer-totp.txt [↓] │ ├── installer-wazuh.txt [↓] │ ├── maj-guacamole-avec-jdbc-vers-1.6.0.txt [↓] │ └── wazuh.txt [↓] ├── 404.html [↓] ├── astuces.html [↓] ├── bts.html [↓] ├── docs.js [↓] ├── favicon.png [↓] ├── index.html [↓] ├── LICENSE [↓] ├── logo.svg [↓] ├── make-arbo.py [↓] ├── make-search-index.py [↓] ├── portfolio.css [↓] ├── portfolio.js [↓] ├── README.md [↓] ├── search.html [↓] └── stages.html [↓] [Copier] portfolio/ ├── accueil/ │ └── cv-riviere-gabriel.html ├── astuces/ │ ├── autres-os/ │ │ ├── macos/ │ │ │ ├── inverser-casse-macos.py │ │ │ ├── majuscule-macos.py │ │ │ ├── minuscule-macos.py │ │ │ └── tableau-clipboard-macos.py │ │ └── windows/ │ │ ├── inverser-casse-windows.py │ │ ├── majuscule-windows.py │ │ ├── minuscule-windows.py │ │ └── tableau-clipboard-windows.py │ └── linux/ │ ├── scripts/ │ │ ├── change-rotation.zip │ │ ├── coller-tapper-clipboard.sh │ │ ├── inverser-casse-linux.py │ │ ├── majuscule-linux.py │ │ ├── minuscule-linux.py │ │ ├── ocr-batch.sh │ │ ├── ocr-capture.sh │ │ ├── opaque.sh │ │ ├── tableau-clipboard-linux.py │ │ └── transparence20.sh │ ├── activer-python-pour-geany.txt │ ├── ajouter-envoyer-vers-bluetooth-sur-linux-mint.txt │ ├── coller-du-texte-dans-des-vm.txt │ ├── configurer-samba.txt │ ├── correction-probleme-fichiers-coupes.txt │ ├── demarrer-serveur-python-local.txt │ ├── installer-goldendict.txt │ ├── installer-mxlinux-en-dualboot.txt │ ├── installer-ocr-capture.txt │ ├── installer-ocr-converter.txt │ ├── installer-recoll.txt │ ├── installer-steam-sur-linux.txt │ ├── multitache.txt │ ├── nettoyer-linux.txt │ └── quelques-applications-linux.txt ├── bts/ │ ├── haproxy/ │ │ ├── haproxy-web1-et-web2.html │ │ └── installer-galera-avec-mariadb.txt │ ├── veille-technologique/ │ │ ├── google-alertes.jpg │ │ └── veille-technologique-les-logiciels-libres-pour-linux.html │ ├── active-directory.txt │ ├── document.css │ ├── fog-proxmox.html │ ├── installer-glpi.txt │ ├── installer-serveur-ftp.txt │ ├── installer-serveur-web.txt │ ├── installer-vnc-debian-guacamole.txt │ ├── installer-zabbix.txt │ ├── mots-de-passes.txt │ ├── routeur-et-switch.txt │ ├── routeur.jpg │ ├── routeur.txt │ ├── schema-infrastructure.png │ ├── switch.jpg │ ├── switch.txt │ ├── tableau-ip.txt │ └── tableau-synthese-e5-2025.html ├── stage-bts2/ │ ├── checklist-permissions-tomcat9.txt │ ├── guacamole-config-ens18.txt │ ├── guacamole-ssh-sftp-rdp.txt │ ├── guacamole.txt │ ├── installer-guacamole-avec-jdbc.txt │ ├── installer-guacamole-sans-jdbc.txt │ ├── installer-recording-storage.txt │ ├── installer-totp.txt │ ├── installer-wazuh.txt │ ├── maj-guacamole-avec-jdbc-vers-1.6.0.txt │ └── wazuh.txt ├── 404.html ├── astuces.html ├── bts.html ├── docs.js ├── favicon.png ├── index.html ├── LICENSE ├── logo.svg ├── make-arbo.py ├── make-search-index.py ├── portfolio.css ├── portfolio.js ├── README.md ├── search.html └── stages.html"
  },
  {
    "title": "arbo.jpg",
    "path": "applications/arbo.jpg",
    "url": "/android/applications/arbo.jpg",
    "content": "arbo.jpg"
  },
  {
    "title": "astuces.html",
    "path": "astuces.html",
    "url": "/portfolio/astuces.html",
    "content": "astuces.html Astuces ≡ Accueil BTS Stages Astuces Astuces Cette page rassemble des documentations, outils utilisables directement dans le navigateur, scripts, et applications. Si ce travail vous est utile, vous pouvez le soutenir grâce à un don volontaire. Cela m'aide à continuer à tester, améliorer et ajouter d'autres ressources. 💙 Faire un don via PayPal Linux - Choisir une slide - > □ ↓ Télécharger Scripts Linux... Scripts Linux ocr-batch.sh ocr-capture.sh coller-tapper-clipboard.sh tableau-clipboard-linux.py minuscule-linux.py majuscule-linux.py inverser-casse-linux.py transparence20.sh opaque.sh change-rotation.zip Android - Choisir une slide - > □ ↓ Description Tableau ASCII Éditeur de texte Extraction Code Couleur Sélecteur Couleur OCR Écran Serveur HTTP Clavier Bluetooth Indexeur Arbo Arborescence Android... Autre OS... Windows tableau-clipboard-windows.py minuscule-windows.py majuscule-windows.py inverser-casse-windows.py macOS tableau-clipboard-macos.py minuscule-macos.py majuscule-macos.py inverser-casse-macos.py Outils HTML"
  },
  {
    "title": "BarreVignettes.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BarreVignettes.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BarreVignettes.java",
    "content": "BarreVignettes.java"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/Arbo/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/Arbo/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/Calendrier/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/Calendrier/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/ClavierBluetooth/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/ClavierBluetooth/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/EditeurDeTexte/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/EditeurDeTexte/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/ExtracteurCouleurs/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/ExtracteurTexte/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/ExtracteurTexte/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/Indexeur/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/Indexeur/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/PanneauWidget/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/PanneauWidget/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/RechercheApplis/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/RechercheApplis/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/SaveFile/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/SaveFile/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "bg_translucent.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/drawable/bg_translucent.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/drawable/bg_translucent.xml",
    "content": "bg_translucent.xml"
  },
  {
    "title": "BluetoothHidService.java",
    "path": "sources/ClavierBluetooth/app/src/main/java/com/gabriel/clavierbluetooth/BluetoothHidService.java",
    "url": "/android/sources/ClavierBluetooth/app/src/main/java/com/gabriel/clavierbluetooth/BluetoothHidService.java",
    "content": "BluetoothHidService.java"
  },
  {
    "title": "border.xml",
    "path": "sources/tableauascii/app/src/main/res/drawable/border.xml",
    "url": "/android/sources/tableauascii/app/src/main/res/drawable/border.xml",
    "content": "border.xml"
  },
  {
    "title": "bts.html",
    "path": "bts.html",
    "url": "/portfolio/bts.html",
    "content": "bts.html BTS ≡ Accueil BTS Stages Astuces BTS Tableau de synthèse Télécharger tableau-synthese-e5-2025.html Veille technologique Infrastructure - Choisir une slide - > □ ↓ HAProxy - Choisir une slide - > □ ↓"
  },
  {
    "title": "BubbleActivity.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleActivity.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleActivity.java",
    "content": "BubbleActivity.java"
  },
  {
    "title": "BubbleActivity.java",
    "path": "sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/BubbleActivity.java",
    "url": "/android/sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/BubbleActivity.java",
    "content": "BubbleActivity.java"
  },
  {
    "title": "BubbleActivity.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleActivity.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleActivity.java",
    "content": "BubbleActivity.java"
  },
  {
    "title": "BubbleHelper.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleHelper.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleHelper.java",
    "content": "BubbleHelper.java"
  },
  {
    "title": "BubbleHelper.java",
    "path": "sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/BubbleHelper.java",
    "url": "/android/sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/BubbleHelper.java",
    "content": "BubbleHelper.java"
  },
  {
    "title": "BubbleHelper.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleHelper.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleHelper.java",
    "content": "BubbleHelper.java"
  },
  {
    "title": "BubbleLauncherActivity.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleLauncherActivity.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleLauncherActivity.java",
    "content": "BubbleLauncherActivity.java"
  },
  {
    "title": "BubbleLauncherActivity.java",
    "path": "sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/BubbleLauncherActivity.java",
    "url": "/android/sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/BubbleLauncherActivity.java",
    "content": "BubbleLauncherActivity.java"
  },
  {
    "title": "BubbleLauncherActivity.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleLauncherActivity.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleLauncherActivity.java",
    "content": "BubbleLauncherActivity.java"
  },
  {
    "title": "BubbleReceiver.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleReceiver.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/BubbleReceiver.java",
    "content": "BubbleReceiver.java"
  },
  {
    "title": "BubbleReceiver.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleReceiver.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/BubbleReceiver.java",
    "content": "BubbleReceiver.java"
  },
  {
    "title": "build.gradle",
    "path": "sources/Arbo/app/build.gradle",
    "url": "/android/sources/Arbo/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Arbo/build.gradle",
    "url": "/android/sources/Arbo/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Calendrier/app/build.gradle",
    "url": "/android/sources/Calendrier/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Calendrier/build.gradle",
    "url": "/android/sources/Calendrier/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Clavier/app/build.gradle",
    "url": "/android/sources/Clavier/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Clavier/build.gradle",
    "url": "/android/sources/Clavier/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ClavierBluetooth/app/build.gradle",
    "url": "/android/sources/ClavierBluetooth/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ClavierBluetooth/build.gradle",
    "url": "/android/sources/ClavierBluetooth/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/EditeurDeTexte/app/build.gradle",
    "url": "/android/sources/EditeurDeTexte/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/EditeurDeTexte/build.gradle",
    "url": "/android/sources/EditeurDeTexte/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ExtracteurCouleurs/app/build.gradle",
    "url": "/android/sources/ExtracteurCouleurs/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ExtracteurCouleurs/build.gradle",
    "url": "/android/sources/ExtracteurCouleurs/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ExtracteurTexte/app/build.gradle",
    "url": "/android/sources/ExtracteurTexte/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ExtracteurTexte/build.gradle",
    "url": "/android/sources/ExtracteurTexte/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Indexeur/app/build.gradle",
    "url": "/android/sources/Indexeur/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/Indexeur/build.gradle",
    "url": "/android/sources/Indexeur/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/PanneauWidget/app/build.gradle",
    "url": "/android/sources/PanneauWidget/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/PanneauWidget/build.gradle",
    "url": "/android/sources/PanneauWidget/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/RechercheApplis/app/build.gradle",
    "url": "/android/sources/RechercheApplis/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/RechercheApplis/build.gradle",
    "url": "/android/sources/RechercheApplis/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/SaveFile/app/build.gradle",
    "url": "/android/sources/SaveFile/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/SaveFile/build.gradle",
    "url": "/android/sources/SaveFile/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/SelecteurDeCouleur/app/build.gradle",
    "url": "/android/sources/SelecteurDeCouleur/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/SelecteurDeCouleur/build.gradle",
    "url": "/android/sources/SelecteurDeCouleur/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ServeurHTTP/app/build.gradle",
    "url": "/android/sources/ServeurHTTP/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ServeurHTTP/build.gradle",
    "url": "/android/sources/ServeurHTTP/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/build.gradle",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/build.gradle",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/VisionneuseImages/app/build.gradle",
    "url": "/android/sources/VisionneuseImages/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/VisionneuseImages/build.gradle",
    "url": "/android/sources/VisionneuseImages/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/tableauascii/app/build.gradle",
    "url": "/android/sources/tableauascii/app/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "build.gradle",
    "path": "sources/tableauascii/build.gradle",
    "url": "/android/sources/tableauascii/build.gradle",
    "content": "build.gradle"
  },
  {
    "title": "calendrier.apk",
    "path": "applications/calendrier.apk",
    "url": "/android/applications/calendrier.apk",
    "content": "calendrier.apk"
  },
  {
    "title": "camembert-svg.html",
    "path": "camembert-svg.html",
    "url": "/outils/camembert-svg.html",
    "content": "camembert-svg.html Camembert SVG Diagramme circulaire (camembert) SVG Fermer Parts Libellé Val % Couleur Ajouter une part Valider Taille du camembert : Aperçu Code SVG A (33.3%) B (33.3%) C (33.3%) A - 33.3% B - 33.3% C - 33.3% Mettre à jour le camembert Copier"
  },
  {
    "title": "camping_cilaos_20230210_061857.jpg",
    "path": "la_reunion/camping_cilaos_20230210_061857.jpg",
    "url": "/photos360/la_reunion/camping_cilaos_20230210_061857.jpg",
    "content": "camping_cilaos_20230210_061857.jpg"
  },
  {
    "title": "camping_cilaos_20230210_091203.jpg",
    "path": "la_reunion/camping_cilaos_20230210_091203.jpg",
    "url": "/photos360/la_reunion/camping_cilaos_20230210_091203.jpg",
    "content": "camping_cilaos_20230210_091203.jpg"
  },
  {
    "title": "CaptureService.java",
    "path": "sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/CaptureService.java",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/CaptureService.java",
    "content": "CaptureService.java"
  },
  {
    "title": "CaptureService.java",
    "path": "sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/CaptureService.java",
    "url": "/android/sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/CaptureService.java",
    "content": "CaptureService.java"
  },
  {
    "title": "change-rotation.zip",
    "path": "astuces/linux/scripts/change-rotation.zip",
    "url": "/portfolio/astuces/linux/scripts/change-rotation.zip",
    "content": "change-rotation.zip"
  },
  {
    "title": "checklist-permissions-tomcat9.txt",
    "path": "stage-bts2/checklist-permissions-tomcat9.txt",
    "url": "/portfolio/stage-bts2/checklist-permissions-tomcat9.txt",
    "content": "checklist-permissions-tomcat9.txt Checklist permissions Tomcat9 # 1. Donner les droits complets à www-data sur tout Tomcat sudo chown -R www-data:www-data /opt/tomcat9 # 2. Rendre les scripts exécutables sudo chmod +x /opt/tomcat9/bin/*.sh # 3. Créer et donner les droits sur le fichier PID sudo touch /opt/tomcat9/tomcat.pid sudo chown www-data:www-data /opt/tomcat9/tomcat.pid # 4. Créer et donner les droits sur le fichier de log catalina.out sudo touch /opt/tomcat9/logs/catalina.out sudo chown www-data:www-data /opt/tomcat9/logs/catalina.out # 5. Vérifier les répertoires nécessaires sudo chown -R www-data:www-data /opt/tomcat9/logs /opt/tomcat9/temp /opt/tomcat9/work /opt/tomcat9/webapps /opt/tomcat9/conf /opt/tomcat9/lib # 6. Ajuster les permissions pour lecture/écriture sudo chmod -R 770 /opt/tomcat9/logs /opt/tomcat9/temp /opt/tomcat9/work /opt/tomcat9/webapps sudo chmod -R 750 /opt/tomcat9/conf /opt/tomcat9/lib sudo systemctl daemon-reload sudo systemctl restart tomcat9 sudo systemctl status tomcat9 --no-pager"
  },
  {
    "title": "ChoisirFichierActivity.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/ChoisirFichierActivity.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/ChoisirFichierActivity.java",
    "content": "ChoisirFichierActivity.java"
  },
  {
    "title": "clavier-avance.apk",
    "path": "applications/clavier-avance.apk",
    "url": "/android/applications/clavier-avance.apk",
    "content": "clavier-avance.apk"
  },
  {
    "title": "clavier-bluetooth.apk",
    "path": "applications/clavier-bluetooth.apk",
    "url": "/android/applications/clavier-bluetooth.apk",
    "content": "clavier-bluetooth.apk"
  },
  {
    "title": "clavier-bluetooth.jpg",
    "path": "applications/clavier-bluetooth.jpg",
    "url": "/android/applications/clavier-bluetooth.jpg",
    "content": "clavier-bluetooth.jpg"
  },
  {
    "title": "ClavierConfig.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/ClavierConfig.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/ClavierConfig.java",
    "content": "ClavierConfig.java"
  },
  {
    "title": "ClavierLayout.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/ClavierLayout.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/ClavierLayout.java",
    "content": "ClavierLayout.java"
  },
  {
    "title": "ClavierService.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/ClavierService.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/ClavierService.java",
    "content": "ClavierService.java"
  },
  {
    "title": "codes-qr-barres.html",
    "path": "codes-qr-barres.html",
    "url": "/outils/codes-qr-barres.html",
    "content": "codes-qr-barres.html QR & Code-barres Générateur & Lecteur de Codes (QR & Code-barres) Fermer Générer un code QR Code Code 128 EAN-13 EAN-8 UPC-A Code 39 ITF-14 Couleur du code : Couleur du fond : Générer Résolution d'export (PNG et JPG) px Télécharger PNG Télécharger JPG Télécharger SVG Décoder (fichier) Copier Décoder (caméra) Copier Scanner Changer de caméra Torche Stop Bibliothèques utilisées https://kazuhikoarase.github.io/qrcode-generator/js/dist/qrcode.js - MIT - Kazuhiko Arase https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js - MIT - lindell.me https://unpkg.com/@zxing/library@0.18.6/umd/index.min.js - Apache 2.0 - ZXing Team https://unpkg.com/@zxing/browser@0.2.0/umd/zxing-browser.min.js - Apache 2.0 - ZXing Team"
  },
  {
    "title": "coller-du-texte-dans-des-vm.txt",
    "path": "astuces/linux/coller-du-texte-dans-des-vm.txt",
    "url": "/portfolio/astuces/linux/coller-du-texte-dans-des-vm.txt",
    "content": "coller-du-texte-dans-des-vm.txt Pour coller du texte dans une VM, il faut le coller en utilisant une méthode de frappe simulée. Installer xdotool Installer xclip ou xsel Créer un fichier coller-tapper-clipboard.sh Coller le contenu de ce script ou le télécharger dans Script. Ouvrir un terminal : chmod +x coller-tapper-clipboard.sh On peut ajouter ce fichier à la barre des tâches et/ou un raccourci clavier. Il faut copier le texte voulu dans le presse papier, puis exécuter le fichier et enfin cliquer dans la VM et le texte est tappé automatiquement. Si vous attendez 5 secondes après avoir exécuté le script mais sans avoir cliqué dans la fenêtre, vous quittez le script. Note : vers certaines VM comme Windows ou des linux sans interface graphique, (n'utilisant pas X11), des caractères comme < et > peuvent poser problèmes, il faut les remplacer par d'autres caractères (ex : GGG et DDD) avant de copier, puis après avoir collé il faut les remplacer par les caractères voulus (< et >). xfce4-popup-clipman est la commande pour ouvrir le menu du presse papiers (clipman). Vous pouvez l'associer à un raccourci clavier comme Win + V"
  },
  {
    "title": "coller-tapper-clipboard.sh",
    "path": "astuces/linux/scripts/coller-tapper-clipboard.sh",
    "url": "/portfolio/astuces/linux/scripts/coller-tapper-clipboard.sh",
    "content": "coller-tapper-clipboard.sh"
  },
  {
    "title": "color-palette.css",
    "path": "applications/server-wifi-clavier/color-palette.css",
    "url": "/android/applications/server-wifi-clavier/color-palette.css",
    "content": "color-palette.css"
  },
  {
    "title": "color-palette.css",
    "path": "color-palette.css",
    "url": "/outils/color-palette.css",
    "content": "color-palette.css"
  },
  {
    "title": "color-palette.js",
    "path": "applications/server-wifi-clavier/color-palette.js",
    "url": "/android/applications/server-wifi-clavier/color-palette.js",
    "content": "color-palette.js"
  },
  {
    "title": "color-palette.js",
    "path": "color-palette.js",
    "url": "/outils/color-palette.js",
    "content": "color-palette.js"
  },
  {
    "title": "ColorPickerView.java",
    "path": "sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/ColorPickerView.java",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/ColorPickerView.java",
    "content": "ColorPickerView.java"
  },
  {
    "title": "ColorPickerView.java",
    "path": "sources/SelecteurDeCouleur/app/src/main/java/com/gabriel/selecteurdecouleur/ColorPickerView.java",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/java/com/gabriel/selecteurdecouleur/ColorPickerView.java",
    "content": "ColorPickerView.java"
  },
  {
    "title": "ColorTileService.java",
    "path": "sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/ColorTileService.java",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/ColorTileService.java",
    "content": "ColorTileService.java"
  },
  {
    "title": "ColorTileService.java",
    "path": "sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/ColorTileService.java",
    "url": "/android/sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/ColorTileService.java",
    "content": "ColorTileService.java"
  },
  {
    "title": "ColorTileService.java",
    "path": "sources/SelecteurDeCouleur/app/src/main/java/com/gabriel/selecteurdecouleur/ColorTileService.java",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/java/com/gabriel/selecteurdecouleur/ColorTileService.java",
    "content": "ColorTileService.java"
  },
  {
    "title": "configurer-samba.txt",
    "path": "astuces/linux/configurer-samba.txt",
    "url": "/portfolio/astuces/linux/configurer-samba.txt",
    "content": "configurer-samba.txt Configuration d'un partage Samba sur MX Linux 1. Installer Samba (si ce n'est pas déjà fait) sudo apt update sudo apt install samba 2. Créer le dossier à partager mkdir -p /home/mxlinux/partage chmod 777 /home/mxlinux/partage 3. Modifier le fichier de configuration Samba Ouvre le fichier : sudo nano /etc/samba/smb.conf Ajoute ou remplace le contenu par : [global] workgroup = WORKGROUP server string = MX Linux Samba Server netbios name = MXLINUX usershare path = /var/lib/samba/usershares usershare max shares = 100 usershare allow guests = yes usershare owner only = false name resolve order = bcast host local master = yes preferred master = yes os level = 255 map to guest = Bad User [monpartage] comment = Dossier partagé path = /home/mxlinux/partage browseable = yes writable = yes guest ok = yes create mask = 0777 directory mask = 0777 Enregistre avec Ctrl + O, puis quitte avec Ctrl + X. 4. Redémarrer Samba sudo service smbd restart 5. Ouvrir les ports du pare-feu (si UFW est actif) sudo ufw allow 137,138/udp sudo ufw allow 139,445/tcp Créer un utilisateur Samba (optionnel mais recommandé) Si tu veux un accès sécurisé avec identifiants : sudo smbpasswd -a mxlinux → Tu définis un mot de passe Samba pour l'utilisateur mxlinux. Accéder au partage depuis MiXplorer (Android) Paramètres à entrer : Champ : Valeur à entrer Server : Adresse IP de ton PC MX Linux Port : 445 User : mxlinux ou guest Password : Mot de passe Samba ou vide si invité Path : monpartage Résolution des problèmes - Lecture seule : vérifie writable = yes et les permissions du dossier (chmod 777) - Demande de mot de passe : utilise map to guest = Bad User et guest ok = yes - Deux partages visibles : supprime les doublons avec net usershare delete partage - Pas visible sur le réseau : vérifie browseable = yes et que le pare-feu autorise Samba"
  },
  {
    "title": "constructeur-photo360-minecraft.html",
    "path": "constructeur-photo360-minecraft.html",
    "url": "/outils/constructeur-photo360-minecraft.html",
    "content": "constructeur-photo360-minecraft.html Constructeur photo 360° Minecraft Constructeur photo 360° Minecraft Principe : les 6 captures Minecraft (faites avec F2) sont transformées en faces d'un cube, puis le cube est converti en panorama équirectangulaire 360°. Pour chaque capture, le programme utilise automatiquement le carré central de l'image. Exemple avec une capture 1920 x 1080 : seule la zone centrale 1080 x 1080 est utilisée. Instructions : le FOV Minecraft doit être réglé à 90° et l'interface Minecraft doit être cachée avec F1 . Le plus simple est de capturer dans l'ordre (Nord, Est, Sud, Ouest, haut, bas), avant de capturer le haut et le bas, il faut se tourner vers le Nord car sinon, l'orientation sera inversée et il faudra changer Orientation des captures . NORD EST SUD OUEST HAUT BAS Résolution : 1024 x 512 2048 x 1024 4096 x 2048 8192 x 4096 Format : PNG JPEG Qualité JPEG : 65 % 70 % 80 % 90 % 95 % 100 % Orientation des captures : Haut : 0° 90° 180° 270° Bas : 0° 90° 180° 270° Construire la photo 360° Réinitialiser En attente... Télécharger la photo 360° | Ouvrir dans visionneuse 360°"
  },
  {
    "title": "convertisseur-unites.html",
    "path": "convertisseur-unites.html",
    "url": "/outils/convertisseur-unites.html",
    "content": "convertisseur-unites.html Convertisseur d'unités Convertisseur d'unités Catégorie : - Valeur à convertir : Rechercher \"De\" : - Rechercher \"Vers\" : - Inverser De ↔ Vers Résultat : - Copier"
  },
  {
    "title": "CopyUrlReceiver.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/CopyUrlReceiver.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/CopyUrlReceiver.java",
    "content": "CopyUrlReceiver.java"
  },
  {
    "title": "CopyUrlReceiver.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/CopyUrlReceiver.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/CopyUrlReceiver.java",
    "content": "CopyUrlReceiver.java"
  },
  {
    "title": "correction-probleme-fichiers-coupes.txt",
    "path": "astuces/linux/correction-probleme-fichiers-coupes.txt",
    "url": "/portfolio/astuces/linux/correction-probleme-fichiers-coupes.txt",
    "content": "correction-probleme-fichiers-coupes.txt Sur linux, il peut arriver que des photos et autres soient coupés sur des stockages exfat, fat32 et peut-étre d'autres. Les NTFS ne semblent pas impactés. Pour limiter le problème, il faut installer gnome-disk-utility. Cliquer sur le disque en question, puis la partition. Cliquer sur les rouages Options de partition supplémentaires. Cliquer sur Modifier les options de montage... Éteindre l'interrupteur Réglages par défaut de la session utilisateur. Et mettre ces options : nosuid,nodev,nofail,noauto,x-gvfs-show,uid=1000,gid=1000,umask=022,sync Attention au nom et à UUID Point de montage : /media/mxlinux/YOSHI S'identifier comme : UUID=3864-6162 Maintenant il faut démonter la clé, la débrancher, la rebrancher et remonter. Et lorsque vous copierez des fichiers, il y aura parfois des erreurs comme erreur d'entrée/sortie. Il faudra cliquer sur Réessayer puis Appliquer l'action à tous les fichiers et dossiers et Remplacer."
  },
  {
    "title": "creer-gif.html",
    "path": "creer-gif.html",
    "url": "/outils/creer-gif.html",
    "content": "creer-gif.html Créer GIF Créer GIF Effacer tout Ajouter des images : | Ouvrir un GIF : Prévisualisation ▶ Lire ■ Arrêter Aucune image chargée. Images de l'animation Ajoute des images pour commencer. Options Durée de chaque image : ms Créer et télécharger le GIF En attente. L'export utilise une palette de 256 couleurs (format GIF). Selon les images, certaines nuances peuvent être simplifiées. Bibliothèque GIF https://github.com/deanm/omggif/blob/master/omggif.js"
  },
  {
    "title": "cryptomeria_la_nouvelle_20231207_153847.jpg",
    "path": "la_reunion/cryptomeria_la_nouvelle_20231207_153847.jpg",
    "url": "/photos360/la_reunion/cryptomeria_la_nouvelle_20231207_153847.jpg",
    "content": "cryptomeria_la_nouvelle_20231207_153847.jpg"
  },
  {
    "title": "cryptomeria_la_nouvelle_20231208_092010.jpg",
    "path": "la_reunion/cryptomeria_la_nouvelle_20231208_092010.jpg",
    "url": "/photos360/la_reunion/cryptomeria_la_nouvelle_20231208_092010.jpg",
    "content": "cryptomeria_la_nouvelle_20231208_092010.jpg"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/Arbo/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/Arbo/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/ClavierBluetooth/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/ClavierBluetooth/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/EditeurDeTexte/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/EditeurDeTexte/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/Indexeur/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/Indexeur/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/RechercheApplis/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/RechercheApplis/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/SaveFile/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/SaveFile/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/SelecteurDeCouleur/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cursor_blue.xml",
    "path": "sources/tableauascii/app/src/main/res/drawable/cursor_blue.xml",
    "url": "/android/sources/tableauascii/app/src/main/res/drawable/cursor_blue.xml",
    "content": "cursor_blue.xml"
  },
  {
    "title": "cv-riviere-gabriel.html",
    "path": "accueil/cv-riviere-gabriel.html",
    "url": "/portfolio/accueil/cv-riviere-gabriel.html",
    "content": "cv-riviere-gabriel.html CV - Rivière Gabriel Rivière Gabriel CONTACTS Mail : gabriel.riviere999@gmail.com Saint-Philippe 97442, La Réunion Portfolio : https://gabrielriviere999-commits.github.io/portfolio COMPÉTENCES Traitement de fichiers Édition de photos Dépannage de systèmes d'exploitation HTML, CSS, JS, SQL, Python, Android Réseaux et systèmes : switchs et routeurs Cisco, outils Linux, Active Directory ACTIVITÉS Mécanique vélo et trottinette Photographies Jeux vidéo EXPÉRIENCES PROFESSIONNELLES Collège Bory de Saint-Vincent Ferme équestre de Saint-Philippe (14/12/2020 au 18/12/2020) Bac Pro Optique Lunetterie Muta Optique Saint-Joseph (25/01/2022 au 12/02/2022) Muta Optique Saint-Joseph (13/06/2022 au 02/07/2022) Optique 2000 Saint-Joseph (21/11/2022 au 17/12/2022) Optique de Bourbon Saint-Joseph (10/04/2023 au 06/05/2023) Optique de Bourbon Saint-Joseph (11/09/2023 au 07/10/2023) Optique de Bourbon Saint-Joseph (29/01/2024 au 24/02/2024) BTS SIO SISR Mairie de Saint-Philippe - Stage 1ère année (02/06/2025 au 27/06/2025) Mairie de Saint-Joseph - Stage 2ème année (14/01/2026 au 24/02/2026) FORMATIONS Collège Bory de Saint-Vincent (2017-2021) ASSR² Diplôme national du brevet Lycée de Vincendo (2021-2024) Attestation de réussite intermédiaire en baccalauréat professionnel optique lunetterie (BPOL) SST : Sauveteur secouriste du travail Diplôme du baccalauréat professionnel Lycée Pierre Poivre (2024-2026) Diplôme du BTS SIO CERTIFICATIONS PIX Vérification : https://app.pix.fr/verification-certificat Lycée de Vincendo : P-MRJDQ9TB Lycée Pierre Poivre : P-JHD88DCY"
  },
  {
    "title": "demarrer-serveur-python-local.txt",
    "path": "astuces/linux/demarrer-serveur-python-local.txt",
    "url": "/portfolio/astuces/linux/demarrer-serveur-python-local.txt",
    "content": "demarrer-serveur-python-local.txt Démarrer un serveur python local Sur la machine hôte : cd L'emplacement souhaité ou clic droit ouvrir dans un terminal sudo ufw allow 8000/tcp ip a python3 -m http.server 8000 --bind 0.0.0.0 Sur la machine cliente : http://ADRESSE_IP:8000"
  },
  {
    "title": "DescriptionsMetadonnees.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/DescriptionsMetadonnees.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/DescriptionsMetadonnees.java",
    "content": "DescriptionsMetadonnees.java"
  },
  {
    "title": "dessin-ascii.html",
    "path": "dessin-ascii.html",
    "url": "/outils/dessin-ascii.html",
    "content": "dessin-ascii.html Dessin ASCII l : 0, h : 0 | Édition ← → ↑ ↓ − + | Fichier Fichier Copier Partager Fermer Options Options Zone de dessin Taille du texte − + Reset Couleur Scroll auto Loupe Calque Retirer Position ← → ↑ ↓ Reset Taille − + Reset Fermer ? Aide • Copier : tout le texte de la zone de dessin vers le presse-papiers. • Sélecteur de fichiers : le texte d'un fichier dans la zone de dessin, l'ancien texte est supprimé. • Options : zone de dessin (zoom, couleur du texte, calque, loupe.) • Caractère personnalisé pour tracé libre, ligne, rectangle, ellipse, remplir : champ vide = caractère par défaut, espace = gomme. • Rectangle : modèles au choix. Sélection • Déplacer/Dupliquer : changer de place un rectangle de caractères en sélectionnant puis en glissant. • Copier : sélectionner un rectangle de caractères le copie dans le presse-papiers. • Invers H ou V : sélectionner un rectangle de caractères inverse leur position de façon horizontale ou verticale sur eux-mêmes, si la case miroir est cochée, ils se retrouvent copiés en symétrie à droite / bas de l'axe ou à gauche / haut si Gauche / haut est cochée. • Texte libre : ajouter du texte n'importe où sur la zone de dessin sans décaler les autres caractères. • Édition texte : mode édition normale. • Remplir : remplir d'un caractère l'intérieur d'une forme ou caractères identiques. • Gomme : comme tracé libre avec espace. • Annuler / Rétablir : n'importe quelle opération, cliquer 1 fois sur annuler après avoir annulé texte libre, et 2 fois après avoir OK texte libre pour l'annuler. | Tracer Forme Forme Ligne Flèche Rectangle Classique +-| Pointillé .: Arrondi .-| Ondulé ¤~¦ Fancy /=\\| Ellipse Fermer Sélection Sélection Déplacer Dupliquer Copier Miroir Gauche / haut Invers H Invers V Fermer | Texte libre Édition | Remplir | Gomme Annuler Rétablir OK Annuler"
  },
  {
    "title": "dessin-png.html",
    "path": "dessin-png.html",
    "url": "/outils/dessin-png.html",
    "content": "dessin-png.html Dessin Fermer Fichier Fichier Image globale Exporter PNG base64 Importer PNG base64 Télécharger PNG Télécharger JPG Partager PNG Partager JPG Ajouter image Fermer | Pinceau Pinceau Couleur Pipette Taille 3 − + Couleur Gomme Arc-en-ciel Pointillés : 2 − + Fermer Tracer Forme Forme _ → ↔ ▭ □ △ ⬭ ○ ⬠ Polygone : 5 − + ☆ Étoile : 5 − + Fermer Sélection Sélection Rectangle Carré Ovale Rond Libre Déplacer Dupliquer Copier / miroir Gauche / haut Pivoter Invers H Invers V Fermer | Texte Sans-serif Serif Monospace Arial Verdana Georgia Courier New Times New Roman | Remplir | Annuler Rétablir | Options Options Loupe Règle Scroll auto Zoom 100% − + Grille Grille Transparence Résolution l : h : OK Fermer ? Aide Pinceau Couleur Taille Arc-en-ciel Pointillés Gomme Tracer V V V V V Formes V V V V V Texte V V V X V Sélection V X X X X Remplir V X X X V • Texte : ajouter du texte sur le dessin, il peut ensuite être déplacé, redimensionné, pivoté. Sélection • Déplacer / Dupliquer : changer de place un morceau de dessin en sélectionnant puis en glissant. • Pivoter : tourner un morceau de dessin en sélectionnant puis en glissant, cocher Copier / miroir pour superposer le dessin pivoté. • Invers H ou V : sélectionner un morceau de dessin inverse sa position de façon horizontale ou verticale, si la case miroir est cochée, il se retrouve copié en symétrie à droite / bas de l'axe ou à gauche/haut si Gauche / haut est cochée. • Sélecteur de fichiers : ajouter une image sur le dessin, elle peut ensuite être déplacée, redimensionnée, pivotée, cliquer sur le bouton de l'outil pour y revenir sinon le mode texte est utilisé. • Options : zone de dessin (zoom, loupe, couleur de l'affichage de la transparence, résolution du dessin.) • Sélecteur de fichiers : Charger une image pour commencer un nouveau dessin. OK Annuler × ° 0° ← → ↑ ↓ − + l : 0, h : 0 | Édition"
  },
  {
    "title": "Dessin.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/Dessin.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/Dessin.java",
    "content": "Dessin.java"
  },
  {
    "title": "diagramme-batons.html",
    "path": "diagramme-batons.html",
    "url": "/outils/diagramme-batons.html",
    "content": "diagramme-batons.html Diagramme en bâtons ASCII Diagramme en bâtons ASCII Données : libellé;valeur A;3 B;7 C;5 D;10 Mettre à jour texte Copier Options Largeur max des barres : Caractère de remplissage : Caractère de fond : Séparateur libellé : Normaliser Exporter Importer Valeurs par défaut Valider l'import Copier Aperçu / texte Mettre à jour données Copier"
  },
  {
    "title": "DiagrammeBatons.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/DiagrammeBatons.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/DiagrammeBatons.java",
    "content": "DiagrammeBatons.java"
  },
  {
    "title": "DiagrammeBatons.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/DiagrammeBatons.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/DiagrammeBatons.java",
    "content": "DiagrammeBatons.java"
  },
  {
    "title": "diff.html",
    "path": "diff.html",
    "url": "/outils/diff.html",
    "content": "diff.html Diff (comparer texte) Diff (comparer texte) Texte A (original) Effacer tout Texte B (modifié) Effacer tout Comparer"
  },
  {
    "title": "document-html.html",
    "path": "document-html.html",
    "url": "/outils/document-html.html",
    "content": "document-html.html Document HTML Document HTML Prévisualisation Page h1 h2 h3 Saut de page | Code block Blue block Note | ul ol | Lien | Gras Italique Souligné Barré Surligné Rouge Vert Bleu | Gauche Centre Droite Code HTML Mettre à jour Copier le code Prêt."
  },
  {
    "title": "document.css",
    "path": "bts/document.css",
    "url": "/portfolio/bts/document.css",
    "content": "document.css"
  },
  {
    "title": "Document.java",
    "path": "sources/Indexeur/app/src/main/java/com/gabriel/indexeur/Document.java",
    "url": "/android/sources/Indexeur/app/src/main/java/com/gabriel/indexeur/Document.java",
    "content": "Document.java"
  },
  {
    "title": "editeur-de-texte.apk",
    "path": "applications/editeur-de-texte.apk",
    "url": "/android/applications/editeur-de-texte.apk",
    "content": "editeur-de-texte.apk"
  },
  {
    "title": "editeur-de-texte.jpg",
    "path": "applications/editeur-de-texte.jpg",
    "url": "/android/applications/editeur-de-texte.jpg",
    "content": "editeur-de-texte.jpg"
  },
  {
    "title": "Emojis.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/Emojis.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/Emojis.java",
    "content": "Emojis.java"
  },
  {
    "title": "emojis.json",
    "path": "applications/emojis.json",
    "url": "/android/applications/emojis.json",
    "content": "emojis.json"
  },
  {
    "title": "eng.traineddata.gz",
    "path": "tessdata/eng.traineddata.gz",
    "url": "/ocr/tessdata/eng.traineddata.gz",
    "content": "eng.traineddata.gz"
  },
  {
    "title": "enregistrer.apk",
    "path": "applications/enregistrer.apk",
    "url": "/android/applications/enregistrer.apk",
    "content": "enregistrer.apk"
  },
  {
    "title": "ExplorateurFichiers.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/ExplorateurFichiers.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/ExplorateurFichiers.java",
    "content": "ExplorateurFichiers.java"
  },
  {
    "title": "ExplorateurFichiers.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/ExplorateurFichiers.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/ExplorateurFichiers.java",
    "content": "ExplorateurFichiers.java"
  },
  {
    "title": "extracteur-couleur.apk",
    "path": "applications/extracteur-couleur.apk",
    "url": "/android/applications/extracteur-couleur.apk",
    "content": "extracteur-couleur.apk"
  },
  {
    "title": "extracteur-couleur.html",
    "path": "extracteur-couleur.html",
    "url": "/outils/extracteur-couleur.html",
    "content": "extracteur-couleur.html Extracteur couleur Extracteur couleur ← → ↑ ↓ HEX : - Copier RGB : - Copier HSL : - Copier HSV : - Copier"
  },
  {
    "title": "extracteur-couleur.jpg",
    "path": "applications/extracteur-couleur.jpg",
    "url": "/android/applications/extracteur-couleur.jpg",
    "content": "extracteur-couleur.jpg"
  },
  {
    "title": "extracteur-texte.apk",
    "path": "applications/extracteur-texte.apk",
    "url": "/android/applications/extracteur-texte.apk",
    "content": "extracteur-texte.apk"
  },
  {
    "title": "extracteur-texte.jpg",
    "path": "applications/extracteur-texte.jpg",
    "url": "/android/applications/extracteur-texte.jpg",
    "content": "extracteur-texte.jpg"
  },
  {
    "title": "favicon.png",
    "path": "favicon.png",
    "url": "/android/favicon.png",
    "content": "favicon.png"
  },
  {
    "title": "favicon.png",
    "path": "favicon.png",
    "url": "/favicon.png",
    "content": "favicon.png"
  },
  {
    "title": "favicon.png",
    "path": "favicon.png",
    "url": "/outils/favicon.png",
    "content": "favicon.png"
  },
  {
    "title": "favicon.png",
    "path": "favicon.png",
    "url": "/portfolio/favicon.png",
    "content": "favicon.png"
  },
  {
    "title": "file_paths.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/xml/file_paths.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/xml/file_paths.xml",
    "content": "file_paths.xml"
  },
  {
    "title": "FileServer.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/FileServer.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/FileServer.java",
    "content": "FileServer.java"
  },
  {
    "title": "FileServer.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/FileServer.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/FileServer.java",
    "content": "FileServer.java"
  },
  {
    "title": "fog-proxmox.html",
    "path": "bts/fog-proxmox.html",
    "url": "/portfolio/bts/fog-proxmox.html",
    "content": "fog-proxmox.html FOG + Proxmox FOG + Proxmox Architecture cible Serveur FOG : Debian 12 - IP 172.17.4.16 DHCP : assuré par le routeur (pas par le serveur FOG) Méthode PXE : proxyDHCP via dnsmasq sur le serveur FOG VM clients : Proxmox (BIOS legacy / SeaBIOS) Partie 1 - Installation du serveur FOG 1.1 Configuration IP statique Le serveur FOG doit avoir une IP fixe pour que les clients PXE puissent toujours le joindre. sudo nano /etc/network/interfaces Contenu à adapter selon votre réseau : auto eth0 iface eth0 inet static address 172.17.4.16 netmask 255.255.254.0 gateway 172.17.4.254 dns-nameservers 172.17.4.2 Redémarrer le réseau : sudo systemctl restart networking Vérifier : ip a ping -c 2 8.8.8.8 1.2 Installation de FOG apt update apt install -y git cd /root git clone https://github.com/FOGProject/fogproject.git cd fogproject/bin sudo ./installfog.sh 1.3 Réponses à donner au script d'installation Écran 1 - Choix de la distribution Question Réponse What version of Linux would you like to run the installation for? 2 (Debian Based Linux) What type of installation would you like to do? n (Normal Server) Would you like to change the default network interface from eth0 ? y What network interface would you like to use? eth0 Écran 2 - Configuration DHCP Question Réponse Would you like to setup a router address for the DHCP server ? n Would you like DHCP to handle DNS ? n Would you like to use the FOG server for DHCP service ? n Would you like to install the additional language packs ? n Important : réponses n aux 3 questions DHCP car c'est votre routeur qui gère le DHCP, pas FOG. Écran 3 - HTTPS et hostname Question Réponse Would you like to enable secure HTTPS on your FOG server ? n Would you like to change it? (hostname) n Are you sure you wish to continue? y 1.4 Finalisation de la base de données À la fin de l'installation, le script affiche : You still need to install/update your database schema. http://10.0.9.9/fog/management Press [Enter] key when database is updated/installed. Avant d'appuyer sur Entrée dans la console : 1. Ouvrir un navigateur 2. Aller sur : http://IP_DU_SERVEUR_FOG/fog/management 3. Cliquer sur le bouton bleu Install/Update Now 4. Attendre la fin de la mise à jour de la base 5. Retourner dans la console et appuyer sur Entrée 1.5 Premier accès à l'interface FOG URL : http://172.17.4.16/fog/management Identifiants : Identifiant : fog Mot de passe : password Recommandation : le mot de passe par défaut est changeme à la première connexion, à modifier en password (Users → fog → Change Password). Partie 2 - Configuration proxyDHCP Cette étape est indispensable car le DHCP est géré par le routeur. dnsmasq en mode proxyDHCP permet à FOG de répondre uniquement aux requêtes PXE sans interférer avec le DHCP principal. 2.1 Fichier /etc/dnsmasq.d/ltsp.conf sudo apt update sudo apt install dnsmasq sudo nano /etc/dnsmasq.d/ltsp.conf # ProxyDHCP pour FOG - coexiste avec le DHCP du routeur log-dhcp # Mode proxy sur le réseau 172.17.4.0/24 dhcp-range=172.17.4.0,proxy,255.255.255.0 # Détection BIOS / UEFI dhcp-match=set:bios,option:client-arch,0 dhcp-boot=tag:bios,undionly.kpxe,,172.17.4.16 dhcp-match=set:efi32,option:client-arch,6 dhcp-boot=tag:efi32,i386-efi/ipxe.efi,,172.17.4.16 dhcp-match=set:efibc,option:client-arch,7 dhcp-boot=tag:efibc,ipxe.efi,,172.17.4.16 dhcp-match=set:efi64,option:client-arch,9 dhcp-boot=tag:efi64,ipxe.efi,,172.17.4.16 # Menu PXE pxe-service=tag:bios,X86PC,\"FOG PXE Boot (BIOS)\",undionly.kpxe,172.17.4.16 pxe-service=tag:efi64,X86-64_EFI,\"FOG PXE Boot (UEFI)\",ipxe.efi,172.17.4.16 Important : ne pas mettre port=0 pour garder la fonction DNS de dnsmasq active. 2.2 Redémarrer dnsmasq sudo dnsmasq --test sudo systemctl restart dnsmasq sudo ss -tulpn | grep -E ':53|:67|:69' Les 3 ports doivent être ouverts : 53 (DNS), 67 (proxyDHCP), 69 (TFTP). Partie 3 - Paramètres VM Proxmox Paramètre Valeur BIOS SeaBIOS (legacy Machine q35 Disque 20 Go minimum Carte réseau Intel E1000 Bridge même que FOG (vmbr2 avec tag 24) Ordre de boot net0 en premier Partie 4 - Workflow FOG 4.1 Préparer la VM master Installer Debian 12 (partitionnement : tout dans une seule partition, pas de LVM/LUKS) Réseau en DHCP (jamais en IP fixe) Installer et conblue-blockr tout ce qu'on veut dans les clones 4.2 Enregistrer la VM dans FOG Démarrer la VM en PXE Menu FOG → Quick Registration and Inventory La VM apparaît dans FOG → menu Hosts 4.3 Créer l'image Dans l'interface web FOG : Menu Images → Create New Image Nom : masterdeb Operating System : Linux Image Type : Single Disk - Resizable Partition : Everything 4.4 Associer image au host Dans l'interface web FOG : Hosts → cliquer sur le host Host Image = masterdeb Host Bios Exit Type = SANBOOT Update 4.5 Généraliser la VM master Créer le script /root/generalize.sh sur la VM master : sudo nano /root/generalize.sh #!/bin/bash echo \"=== Suppression des cles SSH host ===\" rm -v /etc/ssh/ssh_host_* echo \"=== Reinitialisation du machine-id ===\" truncate -s 0 /etc/machine-id rm -f /var/lib/dbus/machine-id ln -s /etc/machine-id /var/lib/dbus/machine-id echo \"=== Nettoyage des logs ===\" journalctl --rotate journalctl --vacuum-time=1s echo \"=== Nettoyage apt ===\" apt clean apt autoremove -y echo \"=== Vidage de /tmp ===\" rm -rf /tmp/* echo \"=== Extinction ===\" sleep 5 shutdown -h now Rendre exécutable : sudo chmod +x /root/generalize.sh 4.6 Généraliser la VM master Dans FOG : Hosts → host master → Basic Tasks → Capture Décocher Wake on lan Schedule instant → Task Sur la VM master : sudo /root/generalize.sh La VM s'éteint. La redémarrer (avec net0 en premier) → capture automatique. Durée : 1545 min. 4.7 Déployer sur une nouvelle VM Créer une VM Proxmox vide (mêmes caractéristiques, disque ≥ master) Démarrer en PXE → Quick Registration Dans FOG : associer masterdeb à ce nouveau host Basic Tasks → Deploy → Task Redémarrer la VM → déploiement automatique Partie 5 - Vérifications post-déploiement Sur le clone après premier boot : cat /etc/machine-id # doit differer du master ls -la /etc/ssh/ssh_host_* # doit avoir la date du jour hostname # a changer si identique au master sudo hostnamectl set-hostname clone01 sudo reboot Partie 6 - Dépannage La VM ne boot pas en PXE Vérifier : net0 en premier dans l'ordre de boot Proxmox VM sur le même bridge/VLAN que le serveur FOG Logs : sudo journalctl -u dnsmasq -f pendant le boot Menu iPXE s'affiche mais pas de tâche Vérifier dans FOG → Tasks que la tâche est Queued Vérifier que Bios Exit Type = SANBOOT Capture/Deploy échoue Vérifier espace disque sur FOG : df -h /images Logs : sudo journalctl -u tftpd-hpa -f Vérifier les ports ouverts sur FOG : sudo ss -tulpn | grep -E ':53|:67|:69' Fichiers importants Chemin Contenu /etc/network/interfaces Config réseau du serveur FOG /etc/dnsmasq.d/ltsp.conf Config proxyDHCP /images/masterdeb/ Images capturées /var/log/fog/ Logs FOG /root/generalize.sh Script de généralisation (sur la VM master) URLs et identifiants Ressource Valeur Interface web FOG http://172.17.4.16/fog/management Identifiant par défaut fog Mot de passe password"
  },
  {
    "title": "fra.traineddata",
    "path": "sources/ExtracteurTexte/app/src/main/assets/tessdata/fra.traineddata",
    "url": "/android/sources/ExtracteurTexte/app/src/main/assets/tessdata/fra.traineddata",
    "content": "fra.traineddata"
  },
  {
    "title": "fra.traineddata.gz",
    "path": "tessdata/fra.traineddata.gz",
    "url": "/ocr/tessdata/fra.traineddata.gz",
    "content": "fra.traineddata.gz"
  },
  {
    "title": "frise-chrono-ascii.html",
    "path": "frise-chrono-ascii.html",
    "url": "/outils/frise-chrono-ascii.html",
    "content": "frise-chrono-ascii.html Frise Chronologique ASCII Frise chronologique ASCII Évènements Ajouter au début Ajouter à la fin Aperçu / texte Mettre à jour évènements Copier"
  },
  {
    "title": "GestionFichiers.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/GestionFichiers.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/GestionFichiers.java",
    "content": "GestionFichiers.java"
  },
  {
    "title": "GestionLignes.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/GestionLignes.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/GestionLignes.java",
    "content": "GestionLignes.java"
  },
  {
    "title": "GestionnaireFormats.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/GestionnaireFormats.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/GestionnaireFormats.java",
    "content": "GestionnaireFormats.java"
  },
  {
    "title": "GestionnaireOnglets.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/GestionnaireOnglets.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/GestionnaireOnglets.java",
    "content": "GestionnaireOnglets.java"
  },
  {
    "title": "GLTFLoader.js",
    "path": "libs/visionneuse3d/GLTFLoader.js",
    "url": "/outils/libs/visionneuse3d/GLTFLoader.js",
    "content": "GLTFLoader.js"
  },
  {
    "title": "google-alertes.jpg",
    "path": "bts/veille-technologique/google-alertes.jpg",
    "url": "/portfolio/bts/veille-technologique/google-alertes.jpg",
    "content": "google-alertes.jpg"
  },
  {
    "title": "grand_brule_20210430_120657.jpg",
    "path": "la_reunion/grand_brule_20210430_120657.jpg",
    "url": "/photos360/la_reunion/grand_brule_20210430_120657.jpg",
    "content": "grand_brule_20210430_120657.jpg"
  },
  {
    "title": "grand_brule_20221104_172848.jpg",
    "path": "la_reunion/grand_brule_20221104_172848.jpg",
    "url": "/photos360/la_reunion/grand_brule_20221104_172848.jpg",
    "content": "grand_brule_20221104_172848.jpg"
  },
  {
    "title": "grand_brule_20260605_104934.jpg",
    "path": "la_reunion/grand_brule_20260605_104934.jpg",
    "url": "/photos360/la_reunion/grand_brule_20260605_104934.jpg",
    "content": "grand_brule_20260605_104934.jpg"
  },
  {
    "title": "grand_brule_20260605_110135.jpg",
    "path": "la_reunion/grand_brule_20260605_110135.jpg",
    "url": "/photos360/la_reunion/grand_brule_20260605_110135.jpg",
    "content": "grand_brule_20260605_110135.jpg"
  },
  {
    "title": "guacamole-config-ens18.txt",
    "path": "stage-bts2/guacamole-config-ens18.txt",
    "url": "/portfolio/stage-bts2/guacamole-config-ens18.txt",
    "content": "guacamole-config-ens18.txt sudo nano /etc/netplan/50-cloud-init.yaml network: version: 2 ethernets: ens18: dhcp4: false dhcp6: false addresses: [Adresse IP de guacamole/masque] routes: - to: 0.0.0.0/0 via: passerelle metric: 100 nameservers: addresses: - 8.8.8.8 - 1.1.1.1"
  },
  {
    "title": "guacamole-ssh-sftp-rdp.txt",
    "path": "stage-bts2/guacamole-ssh-sftp-rdp.txt",
    "url": "/portfolio/stage-bts2/guacamole-ssh-sftp-rdp.txt",
    "content": "guacamole-ssh-sftp-rdp.txt SSH + SFTP + RDP avec Apache Guacamole 1) Préparer le serveur (installation d'OpenSSH) sudo apt update sudo apt install openssh-server -y --> Cela installe le serveur SSH avec support SFTP intégré. --- 2) Configurer la connexion SSH dans Guacamole Dans l'interface web Guacamole : - Aller dans : Paramètres → Connexions → Nouvelle connexion - Protocole : SSH - Hôte : IP du serveur distant - Port : 22 - Nom d'utilisateur / mot de passe : identifiants du serveur --- 3) Activer SFTP Dans l'onglet Fichiers de la connexion SSH : - Activer le transfert de fichiers --- 4) Vérifier la connexion SFTP Dans un terminal : sftp user@ip_du_serveur Dans un explorateur de fichiers : sftp://user@ip_du_serveur --> Remplacez 'user' et 'ip_du_serveur' par vos identifiants. --> Vous devez pouvoir vous connecter et naviguer dans les fichiers. --- 5) Configurer une connexion RDP 1. Installation de xrdp sudo apt update sudo apt install xrdp -y 2. Activer et démarrer le service xrdp sudo systemctl enable xrdp sudo systemctl start xrdp 3. Vérifier que le service fonctionne systemctl status xrdp --no-pager Le service doit être en état : active (running) 4. Ouvrir le port RDP (3389) dans le pare-feu (si UFW est actif) sudo ufw allow 3389/tcp 5. Installer un environnement graphique léger (XFCE) Si votre système n'a pas d'environnement graphique ou si vous souhaitez un bureau plus léger : sudo apt install xfce4 -y 6. Dans l'interface web Guacamole : - Protocole : RDP - Hôte : IP du serveur Debian/Ubuntu - Port : 3389 - Nom d'utilisateur / mot de passe : identifiants du système Onglet Enregistrement : - Chemin : /var/lib/guacamole/recordings - Nom : debian13 ou ubuntu24 - Créer automatiquement le chemin - Inclure les événements clavier - Ne pas exclure les graphiques/flux --- 6) Vérification des enregistrements RDP sudo ls -l /var/lib/guacamole/recordings --> Vous devriez voir un fichier .gz Dans Guacamole → Historique : --> Une icône ▶️ apparaît pour rejouer la session."
  },
  {
    "title": "guacamole.txt",
    "path": "stage-bts2/guacamole.txt",
    "url": "/portfolio/stage-bts2/guacamole.txt",
    "content": "guacamole.txt Apache Guacamole est open source et est une application de bureau à distance, bastion de connexion. Elle ne nécessite pas de logiciel client, tout se passe sur le navigateur avec l'interface web HTML5 intuitive. Les protocoles supportés par Guacamole : +-------+--------------+---------------------------------------------+-------------------------------------------------+ | Proto | Nom complet | Utilité principale | Cas d'usage typique | | cole | | | | +-------+--------------+---------------------------------------------+-------------------------------------------------+ | RDP | Remote | Permet de se connecter à un bureau Windows | Administration de serveurs Windows, télétravail | | | Desktop | distant avec interface graphique complète. | sur un poste Windows, accès aux applications | | | Protocol | | graphiques. | +-------+--------------+---------------------------------------------+-------------------------------------------------+ | VNC | Virtual | Fournit un accès graphique générique à un | Contrôle à distance de postes Linux, macOS ou | | | Network | bureau distant, indépendant du système | autres systèmes avec interface graphique. | | | Computing | d'exploitation. | | +-------+--------------+---------------------------------------------+-------------------------------------------------+ | SSH | Secure Shell | Connexion sécurisée en ligne de commande | Administration de serveurs Linux/Unix, | | | | (terminal) à un serveur ou poste distant. | exécution de commandes, transfert sécurisé de | | | | | fichiers. | +-------+--------------+---------------------------------------------+-------------------------------------------------+ +-------+---------------------------------------------+---------------------------------------------+---------------------------------------------------+ | Proto | Performance | Sécurité | Compatibilité | | cole | | | | +-------+---------------------------------------------+---------------------------------------------+---------------------------------------------------+ | RDP | - Très performant sur Windows grâce à la | - Supporte le chiffrement TLS. | - Natif sur Windows. | | | compression et optimisation graphique. | - Vulnérable si mal configuré (exploits | - Clients disponibles pour Linux/macOS mais moins | | | - Bonne fluidité même sur connexions lentes.| connus sur anciennes versions). | intégrés. | +-------+---------------------------------------------+---------------------------------------------+---------------------------------------------------+ | VNC | - Moins performant que RDP (transmet des | - Sécurité limitée par défaut (souvent sans | - Très universel : fonctionne sur Windows, Linux, | | | images brutes du bureau). | chiffrement). | macOS, et systèmes embarqués. | | | - Peut être lent sur connexions faibles. | - Peut être renforcé via tunnels SSH ou VPN.| - Large choix d'implémentations (RealVNC, | | | | | TightVNC, TigerVNC). | +-------+---------------------------------------------+---------------------------------------------+---------------------------------------------------+ | SSH | - Très léger et rapide (texte uniquement). | - Très sécurisé : chiffrement fort, | - Compatible avec tous les systèmes Unix/Linux. | | | - Idéal pour administration système. | authentification par clés publiques, | - Clients disponibles sur Windows et macOS. | | | | support MFA. | - Utilisé aussi pour tunnels et transferts (SCP, | | | | - Standard de facto pour accès distant | SFTP). | | | | sécurisé. | | | | | | | +-------+---------------------------------------------+---------------------------------------------+---------------------------------------------------+ Guacamole est équipé de mécanismes d'authenfification robustes (SSO, OTP), qui permettent de sécuriser les connexions à distance. L'authentification à deux facteurs est disponible. Guacamole peut être intégré à des outils de gestion tels que LDAP (Lightweight Directory Access Protocol) ou Microsoft Active Directory pour simplifier la gestion des utilisateurs et des accès. --- Un bastion est une solution d'intermédiation entre les utilisateurs (internes ou externes) et les systèmes critiques, les administrateurs, sous-traitants, prestataires ou techniciens doivent passer par lui pour accéder aux ressources. Il protège un réseau ou serveur en complément d'une solution de sécurité informatique globale, incluant firewall, SOC, EDR/XDR et MFA informatique. +-------+-----------------------+------------------------------------------------------+--------------------------------+---------------------------------+ | Terme | Nom complet | Définition | Utilité principale | Exemple d'usage | | | | | | | +-------+-----------------------+------------------------------------------------------+--------------------------------+---------------------------------+ | Fire | Pare-feu | Système de sécurité réseau qui filtre le trafic | Empêche les connexions non | Bloquer l'accès d'une adresse | | wall | | entrant et sortant selon des règles prédéfinies. | autorisées et protège contre | IP suspecte à un serveur. | | | | | les attaques externes. | | +-------+-----------------------+------------------------------------------------------+--------------------------------+---------------------------------+ | SOC | Security Operations | Équipe et infrastructure dédiées à la surveillance, | Supervision continue de la | Une banque surveille en temps | | | Center | détection et réponse aux incidents de sécurité. | sécurité informatique d'une | réel ses systèmes pour détecter | | | | | organisation. | des intrusions. | +-------+-----------------------+------------------------------------------------------+--------------------------------+---------------------------------+ | EDR/ | Endpoint Detection & | Outils de sécurité qui analysent et répondent aux | Détection avancée des | Bloquer un ransomware détecté | | XDR | Response / Extended | menaces sur les terminaux (EDR) et de manière | comportements suspects et | sur un poste de travail et | | | Detection & Response | élargie sur plusieurs vecteurs (XDR). | réponse automatisée aux | analyser sa propagation. | | | | | attaques. | | +-------+-----------------------+------------------------------------------------------+--------------------------------+---------------------------------+ | MFA | Multi-Factor | Méthode d'authentification qui combine plusieurs | Renforce la sécurité des accès | Connexion à une messagerie | | | Authentication | facteurs (mot de passe, SMS, biométrie, etc.). | en réduisant le risque lié au | nécessitant un mot de passe + | | | | | vol de mots de passe. | code SMS. | +-------+-----------------------+------------------------------------------------------+--------------------------------+---------------------------------+ +-------+--------------------------------------------------+-----------------------------------------------------------------------+ | Terme | Avantages | Limites | +-------+--------------------------------------------------+-----------------------------------------------------------------------+ | Fire | - Filtrage efficace du trafic réseau | - Ne protège pas contre les menaces internes | | wall | - Protection de base contre les intrusions | - Inefficace face aux attaques sophistiquées (malwares déjà présents) | | | - Facile à configurer pour des règles simples | - Peut ralentir le trafic si mal configuré | +-------+--------------------------------------------------+-----------------------------------------------------------------------+ | SOC | - Surveillance continue 24/7 | - Coût élevé (infrastructure + personnel) | | | - Détection rapide des incidents | - Complexité organisationnelle | | | - Expertise humaine et outils avancés combinés | - Peut générer trop d'alertes (fatigue des analystes) | +-------+--------------------------------------------------+-----------------------------------------------------------------------+ | EDR/ | - Détection comportementale avancée | - Nécessite une bonne intégration avec les autres outils | | XDR | - Détection comportementale avancée | - Risque de faux positifs qui perturbent les utilisateurs | | | - Réponse automatisée aux menaces | | | | - Visibilité sur les terminaux et, pour XDR, | | | | sur plusieurs vecteurs (réseau, cloud, email…) | | +-------+--------------------------------------------------+-----------------------------------------------------------------------+ | MFA | - Renforce fortement la sécurité des accès | - Peut être contraignant (temps supplémentaire à la connexion) | | | - Réduit le risque lié au vol de mots de passe | - Si un facteur est compromis (ex. phishing de SMS), la sécurité est | | | - Facile à mettre en place pour les utilisateurs | réduite | | | | - Nécessite une bonne adoption par les utilisateurs | +-------+--------------------------------------------------+-----------------------------------------------------------------------+"
  },
  {
    "title": "haproxy-web1-et-web2.html",
    "path": "bts/haproxy/haproxy-web1-et-web2.html",
    "url": "/portfolio/bts/haproxy/haproxy-web1-et-web2.html",
    "content": "haproxy-web1-et-web2.html Documentation HAProxy web1 et web2 avec MySQL Documentation HAProxy web1 et web2 avec MySQL Haute disponibilité Objectif : Serveur disponible à tout moment « ou presque ». PCA : plan de continuité d'activité. Infrastructure virtuelle 3 machines virtuelles. Machine HAProxy Username : vboxuser Password : changeme Nom de la machine sudo nano /etc/hostname La nommer haproxyweb . Ne pas installer LAMP sur cette machine. Configuration réseau HAProxy (Netplan) ls /etc/netplan sudo nano /etc/netplan/50-cloud-init.yaml network: version: 2 ethernets: ens18: dhcp4: false dhcp6: false addresses: [172.17.4.12/24] #IP haproxyweb réseau internet routes: - to: 0.0.0.0/0 via: 172.17.4.254 #passerelle metric: 100 nameservers: addresses: - 8.8.8.8 - 1.1.1.1 ens19: addresses: [172.17.4.13/24] #IP haproxyweb réseau interne dhcp4: false dhcp6: false sudo netplan try sudo netplan apply Installation et configuration de HAProxy sudo apt install haproxy Modifier le fichier de configuration : sudo nano /etc/haproxy/haproxy.cfg Ajouter les lignes suivantes : frontend http_front bind *:80 stats uri /stats default_backend http_back backend http_back balance leastconn cookie SERVERID insert indirect nocache server web1 172.17.4.14:80 cookie web1 check server web2 172.17.4.15:80 cookie web2 check Enregistrer avec Ctrl+X , puis Y , puis Entrée. Tests de connectivité depuis HAProxy ping 172.17.4.14 ping 172.17.4.15 ping google.com Machine web1 Username : vboxuser Password : changeme Nom de la machine sudo nano /etc/hostname Mettre : web1 . Installation du serveur LAMP sudo apt install lamp-server^ Configuration réseau web1 (Netplan) ls /etc/netplan sudo nano /etc/netplan/50-cloud-init.yaml network: version: 2 ethernets: ens18: addresses: [172.17.4.14/24] dhcp4: false dhcp6: false sudo netplan try sudo netplan apply Modification de la page d'accueil web1 sudo nano /var/www/html/index.html &lt;!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Transitional//EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\"&gt; &lt;html xmlns=\"http://www.w3.org/1999/xhtml\"&gt; &lt;!-- Modified from the Debian original for Ubuntu Last updated: 2022-03-22 See: https://launchpad.net/bugs/1966004 --&gt; &lt;head&gt; &lt;meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\" /&gt; &lt;title&gt;Bienvenue&lt;/title&gt; &lt;/head&gt; &lt;body&gt; Bienvenue sur web1 &lt;/body&gt; &lt;style type=\"text/css\" media=\"screen\"&gt; * { margin: 0px 0px 0px 0px; padding: 0px 0px 0px 0px; } body, html { padding: 3px 3px 3px 3px; background-color: #D8DBE2; font-family: Ubuntu, Verdana, sans-serif; font-size: 11pt; text-align: center; } div.main_page { position: relative; display: table; width: 800px; margin-bottom: 3px; margin-left: auto; margin-right: auto; padding: 0px 0px 0px 0px; border-width: 2px; border-color: #212738; border-style: solid; background-color: #FFFFFF; } &lt;/style&gt; &lt;/html&gt; Passerelle par défaut web1 sudo nano /etc/netplan/00-installer-config.yaml sudo chmod 600 /etc/netplan/00-installer-config.yaml network: version: 2 ethernets: ens18: addresses: - 172.17.4.14/24 routes: - to: 0.0.0.0/0 via: 172.17.4.13 nameservers: addresses: - 8.8.8.8 - 1.1.1.1 sudo netplan try sudo netplan apply Tests web1 Commande Résultat attendu ping 172.17.4.13 # ping haproxyweb ping 172.17.4.15 # ping web2 Machine web2 Username : vboxuser Password : changeme Nom de la machine sudo nano /etc/hostname Mettre : web2 . Installation du serveur LAMP sudo apt install lamp-server^ Configuration réseau web2 (Netplan) ls /etc/netplan sudo nano /etc/netplan/50-cloud-init.yaml network: version: 2 ethernets: ens18: addresses: [172.17.4.15/24] dhcp4: false dhcp6: false sudo netplan try sudo netplan apply Modification de la page d'accueil web2 sudo nano /var/www/html/index.html &lt;!DOCTYPE html PUBLIC \"-//W3C//DTD XHTML 1.0 Transitional//EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\"&gt; &lt;html xmlns=\"http://www.w3.org/1999/xhtml\"&gt; &lt;!-- Modified from the Debian original for Ubuntu Last updated: 2022-03-22 See: https://launchpad.net/bugs/1966004 --&gt; &lt;head&gt; &lt;meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\" /&gt; &lt;title&gt;Bienvenue&lt;/title&gt; &lt;/head&gt; &lt;body&gt; Bienvenue sur web2 &lt;/body&gt; &lt;style type=\"text/css\" media=\"screen\"&gt; * { margin: 0px 0px 0px 0px; padding: 0px 0px 0px 0px; } body, html { padding: 3px 3px 3px 3px; background-color: #D8DBE2; font-family: Ubuntu, Verdana, sans-serif; font-size: 11pt; text-align: center; } div.main_page { position: relative; display: table; width: 800px; margin-bottom: 3px; margin-left: auto; margin-right: auto; padding: 0px 0px 0px 0px; border-width: 2px; border-color: #212738; border-style: solid; background-color: #FFFFFF; } &lt;/style&gt; &lt;/html&gt; Passerelle par défaut web2 sudo nano /etc/netplan/00-installer-config.yaml sudo chmod 600 /etc/netplan/00-installer-config.yaml network: version: 2 ethernets: ens18: addresses: - 172.17.4.15/24 routes: - to: 0.0.0.0/0 via: 172.17.4.13 nameservers: addresses: - 8.8.8.8 - 1.1.1.1 sudo netplan try sudo netplan apply Tests web2 Test : ping 172.17.4.13 # ping haproxyweb ping 172.17.4.14 # ping web1 Accès à internet pour web1 et web2 Route par défaut sur web1 et web2 sudo ip route add default via 172.17.4.13 ip route Il doit y avoir : default via 172.17.4.13 dev ens18 Configuration du routage et du NAT sur HAProxy Activer le routage IPv4 : sudo nano /etc/sysctl.conf Décommenter la ligne : net.ipv4.ip_forward=1 Configuration du NAT avec iptables sudo iptables -t nat -L -n -v Il doit y avoir une règle de type : MASQUERADE all -- 172.17.4.0/24 anywhere Sinon, ajouter la règle : sudo iptables -t nat -A POSTROUTING -s 172.17.4.0/24 -o ens18 -j MASQUERADE Vérifier la valeur de ip_forward : sudo sysctl net.ipv4.ip_forward Il doit être à 1, sinon : sudo sysctl -w net.ipv4.ip_forward=1 Rendre la configuration iptables persistante : sudo apt install iptables-persistent sudo netfilter-persistent save Test final : ping google.com Accès à HAProxy depuis la machine physique Sur HAProxy, l'interface ens18 est configurée en inet . Depuis un navigateur de la machine physique : http://172.17.4.12 http://172.17.4.12/stats La première URL permet d'accéder au service web équilibré, la seconde à la page de statistiques HAProxy ( stats uri /stats ). Note : Utiliser systemd-networkd pour debian car il n'utilise pas netplan sudo systemctl enable systemd-networkd --now sudo systemctl enable systemd-resolved --now sudo nano /etc/systemd/network/10-ethernet.network [Match] Name=l'interface [Network] Address=IP/masque Gateway=IP DNS=1.1.1.1 8.8.8.8 sudo systemctl restart systemd-networkd"
  },
  {
    "title": "ic_ascii.xml",
    "path": "sources/tableauascii/app/src/main/res/drawable/ic_ascii.xml",
    "url": "/android/sources/tableauascii/app/src/main/res/drawable/ic_ascii.xml",
    "content": "ic_ascii.xml"
  },
  {
    "title": "ic_audio.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/drawable/ic_audio.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/drawable/ic_audio.xml",
    "content": "ic_audio.xml"
  },
  {
    "title": "ic_copy.png",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable/ic_copy.png",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable/ic_copy.png",
    "content": "ic_copy.png"
  },
  {
    "title": "ic_diez.xml",
    "path": "sources/SelecteurDeCouleur/app/src/main/res/drawable/ic_diez.xml",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/res/drawable/ic_diez.xml",
    "content": "ic_diez.xml"
  },
  {
    "title": "ic_http.png",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable/ic_http.png",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable/ic_http.png",
    "content": "ic_http.png"
  },
  {
    "title": "ic_http.png",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable/ic_http.png",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable/ic_http.png",
    "content": "ic_http.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/Arbo/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/Arbo/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/Calendrier/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/Calendrier/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/Clavier/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/Clavier/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ClavierBluetooth/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/ClavierBluetooth/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/EditeurDeTexte/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/EditeurDeTexte/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ExtracteurCouleurs/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ExtracteurTexte/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/ExtracteurTexte/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/Indexeur/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/Indexeur/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/PanneauWidget/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/PanneauWidget/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/RechercheApplis/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/RechercheApplis/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/SaveFile/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/SaveFile/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/SelecteurDeCouleur/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable-hdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable-hdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable-mdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable-mdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable-xhdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable-xhdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable-xxhdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable-xxhdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-hdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-hdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-mdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-mdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-xhdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-xhdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-xxhdpi/ic_launcher.png",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable-xxhdpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/VisionneuseImages/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_launcher.png",
    "path": "sources/tableauascii/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "url": "/android/sources/tableauascii/app/src/main/res/drawable-nodpi/ic_launcher.png",
    "content": "ic_launcher.png"
  },
  {
    "title": "ic_ocr.xml",
    "path": "sources/ExtracteurTexte/app/src/main/res/drawable/ic_ocr.xml",
    "url": "/android/sources/ExtracteurTexte/app/src/main/res/drawable/ic_ocr.xml",
    "content": "ic_ocr.xml"
  },
  {
    "title": "ic_pipette.xml",
    "path": "sources/ExtracteurCouleurs/app/src/main/res/drawable/ic_pipette.xml",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/res/drawable/ic_pipette.xml",
    "content": "ic_pipette.xml"
  },
  {
    "title": "ic_server.xml",
    "path": "sources/ServeurHTTP/app/src/main/res/drawable/ic_server.xml",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/drawable/ic_server.xml",
    "content": "ic_server.xml"
  },
  {
    "title": "ic_server.xml",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable/ic_server.xml",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/drawable/ic_server.xml",
    "content": "ic_server.xml"
  },
  {
    "title": "ic_txt.xml",
    "path": "sources/EditeurDeTexte/app/src/main/res/drawable/ic_txt.xml",
    "url": "/android/sources/EditeurDeTexte/app/src/main/res/drawable/ic_txt.xml",
    "content": "ic_txt.xml"
  },
  {
    "title": "IHTTPSession.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/IHTTPSession.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/IHTTPSession.java",
    "content": "IHTTPSession.java"
  },
  {
    "title": "IHTTPSession.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/IHTTPSession.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/IHTTPSession.java",
    "content": "IHTTPSession.java"
  },
  {
    "title": "ImageViewZoom.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/ImageViewZoom.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/ImageViewZoom.java",
    "content": "ImageViewZoom.java"
  },
  {
    "title": "importer-dossier-extraire-zip.js",
    "path": "userscripts/importer-dossier-extraire-zip.js",
    "url": "/android/userscripts/importer-dossier-extraire-zip.js",
    "content": "importer-dossier-extraire-zip.js"
  },
  {
    "title": "index.html",
    "path": "applications/server-wifi-clavier/index.html",
    "url": "/android/applications/server-wifi-clavier/index.html",
    "content": "index.html Clavier Wi-Fi 🔒↕ Fermer ⌨ Clavier Wi-Fi Déconnecté Connecter Déconnecter Le serveur Python doit être lancé sur le PC. Port TCP : 9798 • Passerelle web : 9800 Relâcher toutes les touches Envoyer Délai avant envoi (2 secondes) AZERTY QWERTY GAMING Pavé tactile Clic molette Clic gauche Clic droit Joysticks --> Z/W Q/A S D ▲ ◀ ▼ ▶ Actions --> Raccourcis numériques --> Modifier les actions Personnaliser les actions Nom : texte descriptif. Touche : libellé affiché. Usage HID : code numérique USB de la touche (ex. 40 pour Entrée, 44 pour Espace). 1 max par ligne 2 max par ligne 3 max par ligne 4 max par ligne 5 max par ligne 6 max par ligne 7 max par ligne 8 max par ligne 9 max par ligne 10 max par ligne 11 max par ligne 12 max par ligne 13 max par ligne 14 max par ligne 15 max par ligne 16 max max par ligne 17 max par ligne 18 max par ligne 19 max par ligne 20 max par ligne Nom Touche Usage HID Couleur hexadécimale Enregistrer Annuler Ajouter une action Importer / exporter les actions (JSON) Seules les actions personnalisées de la section « Actions » sont modifiables et exportées. Les raccourcis numériques et les deux joysticks sont indépendants et ne sont jamais inclus dans ce JSON. Exporter JSON Importer JSON"
  },
  {
    "title": "index.html",
    "path": "index.html",
    "url": "/ocr/index.html",
    "content": "index.html OCR Extracteur texte OCR Image Reset Zoom : − + 100% ← → ↑ ↓ Langue : Français Anglais Espagnol Allemand Italien Portugais Tout le texte Copier Tesseract.js non initialisé. Texte reconnu Texte reconnu Copier Fermer"
  },
  {
    "title": "index.html",
    "path": "index.html",
    "url": "/outils/index.html",
    "content": "index.html Outils Outils Remonter vers astuces.html 💙 Faire un don via PayPal Tout HTML Texte Image Minecraft Utilisant bibliothèque(s) Tableau CSV +---+---+ | 1 | 2 | +---+---+ | a | b | +---+---+ • Générer un tableau à partir de texte séparé par des ; et inversement. • La police d'affichage doit être à chasse fixe comme monospace pour éviter les décalages. Tableau HTML Cellule 1,1 Cellule 1,2 Cellule 1,3 Cellule 2,1 Cellule 2,2 Cellule 2,3 Cellule 3,1 Cellule 3,2 Cellule 3,3 • Créer un tableau graphiquement pour afficher son code HTML et inversement. • Le tableau HTML exporté par LibreOffice Calc peut être nettoyé des classes LibreOffice, balises et attributs inutiles, bordures inline, styles vides. Arborescence ASCII & HTML racine/ ├── Dossier 1/ ← Premier dossier │ └── Fichier └── Dossier 2/ └── Fichier • Modéliser une structure de dossiers et fichiers avec commentaires. • Elle peut être copiée en texte brut ou en code HTML avec couleurs préservées. Arborescence ZIP (ASCII & HTML) Dossiers : 2, Fichiers : 2 racine/ ├── Dossier 1/ │ └── Fichier.txt [↓] └── Dossier 2/ └── Fichier.txt [↓] • Générer une structure de dossiers et fichiers au format HTML à partir d'un fichier ZIP contenant tous les dossiers et fichiers. • La nom de la racine est le nom sans extension du fichier ZIP. • Chaque fichier est un lien vers celui-ci et à droite il y a une flèche pour le télécharger. • En bas de la page générée se trouve un bouton et un champ texte pour copier l'arborescence au format texte. Organigramme HTML CEO CTO Dev 1 Dev 2 CFO Comptable • Schématiser un organigramme d'entreprise au format HTML. Diagramme circulaire (camembert) SVG A (33.3%) B (33.3%) C (33.3%) A - 33.3% B - 33.3% C - 33.3% • Schématiser un diagramme circulaire (camembert) au format SVG. Diagramme en bâtons ASCII A ........ 3 B .................. 7 C ............. 5 D ......................... 10 • Schématiser un diagramme en bâtons au format texte. • La police d'affichage doit être à chasse fixe comme monospace pour éviter les décalages avec certains caractères. Frise chronologique ASCII |\\ ------------------------------------------- \\ Windows | IOS | Android } ------------------------------------------- / |/ 20/11/1985 29/06/2007 23/09/2008 20/11/1985 : Date de sortie de Windows. 29/06/2007 : Date de sortie d'IOS. 23/09/2008 : Date de sortie d'Android. • Schématiser une frise chronologique au format texte. • La police d'affichage doit être à chasse fixe comme monospace pour éviter les décalages. Dessin ASCII * * ** ooooooooooo ** ** ooo * ooo ** oo* * *oo oo ** oo*oo ** oo oo ** * ** oo oo o ** * ** o oo ***oo***********************oo*** oo o ** * ** o oo oo ** * ** oo oo ** oo*oo ** oo oo* * *oo ** ooo * ooo ** ** ooooooooooo ** * * • Dessiner librement avec des caractères simples pour coller dans un fichier texte. • La police d'affichage doit être à chasse fixe comme monospace pour éviter les décalages. Dessin PNG • Simple outil de dessin PNG. Redimensionner images • Formats : JPG, PNG, WEBP. • Conservation des métadonnées uniquement dans le même format source et cible. Créer GIF • Créer un GIF (image animée) à partir de plusieurs images. Document HTML Titre principal Section 1 Texte d'introduction... • Rédiger une documentation au format HTML. Markdown # H1 ``` code ``` ## H2 • Créer un fichier Markdown (.md). Remplacer texte [chercher] → [remplacer] • Remplacer des caractères ou chaînes de caractères par d'autres. • Options : basculer en minuscule/majuscule, sans accents, espaces en _, remplacer guillemets, ajouter/supprimer texte en début/fin de ligne. • Source : champ de texte ou fichiers multiples. Générateur d'index de recherche Q • Générer un index de recherche (docs.js) à partir d'un fichier ZIP contenant tous les dossiers et fichiers. Diff (comparer texte) 1 Texte inchangé - 2 Texte A + 2 Texte B • Comparer 2 fichiers texte. Tester polices i i i i i i i i i i i i • Tester l'affichage du texte pour différentes polices. Sélecteur couleur • Choisir une couleur et la copier au format HEX, RGB, HSL, HSV. • L'option alpha (transparence) peut être activée. • Le code couleur peut être tappé dans le champ correspondant pour vérifier la couleur. Extracteur couleur • Extraire le code couleur au format HEX, RGB, HSL, HSV sur une image. Extracteur texte OCR OCR • Extraire le texte sur une image. Générateur & Lecteur de QR Code & Code-barres • Générer un QR Code ou Code-barres et changer sa couleur et son fond. • Décoder un QR Code ou Code-barres à partir d'une image ou de la caméra. Visionneuse photo 360° • Afficher une photo sphère dans le navigateur. • Rendu Canvas 2D ou WebGL. Constructeur photo 360° Minecraft • Créer une photo 360° d'un emplacement de Minecraft à partir de 6 captures d'écran. Visionneuse 3D • Afficher une image 3D dans le navigateur. • Rendu WebGL Skin Minecraft • Éditeur de skin Minecraft. • Rendu Canvas 2D. Convertisseur d'unités Catégorie : - Valeur à convertir : 1 Rechercher \"De\" : - Rechercher \"Vers\" : - Inverser De et Vers"
  },
  {
    "title": "index.html",
    "path": "index.html",
    "url": "/portfolio/index.html",
    "content": "index.html Accueil ≡ Accueil BTS Stages Astuces Accueil Portfolio de Rivière Gabriel Ouvrir le CV Carte du site Portfolio/ ├── Accueil/ │ └── CV ├── BTS/ │ ├── Tableau de synthèse │ ├── Veille technologique │ └── Documentations de l'infrastructure ├── Stages/ │ ├── Activités faites en stages │ └── Documentations du stage de BTS2 └── Astuces/ ├── Lien pour soutenir le site via PayPal ├── Documentations et scripts pour s'initier à Linux ├── Applications pour Android └── Outils ← (HTML, CSS, JS)"
  },
  {
    "title": "indexeur.apk",
    "path": "applications/indexeur.apk",
    "url": "/android/applications/indexeur.apk",
    "content": "indexeur.apk"
  },
  {
    "title": "indexeur.jpg",
    "path": "applications/indexeur.jpg",
    "url": "/android/applications/indexeur.jpg",
    "content": "indexeur.jpg"
  },
  {
    "title": "install_tesseract.py",
    "path": "install_tesseract.py",
    "url": "/ocr/install_tesseract.py",
    "content": "install_tesseract.py"
  },
  {
    "title": "installer-galera-avec-mariadb.txt",
    "path": "bts/haproxy/installer-galera-avec-mariadb.txt",
    "url": "/portfolio/bts/haproxy/installer-galera-avec-mariadb.txt",
    "content": "installer-galera-avec-mariadb.txt # Documentation Cluster Galera MariaDB web1 et web2 --- Chaque cluster assure : - Réplication synchrone - Haute disponibilité --- # 1. Adressage réseau utilisé ## Cluster web - web1 : 172.17.4.14 - web2 : 172.17.4.15 - haproxyweb : 172.17.4.13 --- # 2. Préparation des machines MariaDB est déjà installé via LAMP. Ajouter uniquement Galera : sudo apt update sudo apt install galera-4 -y Vérification : ls /usr/lib/galera/libgalera_smm.so --- # 3. Configuration du cluster Éditer sur web1 et web2 : sudo nano /etc/mysql/mariadb.conf.d/60-galera.cnf ## 3.1 Configuration commune web [galera] wsrep_on=ON wsrep_provider=/usr/lib/galera/libgalera_smm.so wsrep_cluster_name=\"galera_web\" wsrep_cluster_address=\"gcomm://172.17.4.14,172.17.4.15\" binlog_format=ROW default_storage_engine=InnoDB innodb_autoinc_lock_mode=2 wsrep_sst_method=rsync ## 3.2 Configuration spécifique web ### web1 wsrep_node_name=\"web1\" wsrep_node_address=\"172.17.4.14\" ### web2 wsrep_node_name=\"web2\" wsrep_node_address=\"172.17.4.15\" --- # 4. Démarrage du cluster Avant tout bootstrap, arrêter MariaDB : sudo systemctl stop mariadb ## 4.1 Bootstrap sur web1 sudo galera_new_cluster ## 4.2 Démarrage web2 sudo systemctl start mariadb ⚠️ Ne jamais utiliser : systemctl restart mariadb pour démarrer le cluster. Si mariadb ne démarre pas : Sur web1 : sudo nano /var/lib/mysql/grastate.dat mettre safe_to_bootstrap: 0 à 1 Après avoir bootstrap et démarré : mysql -u root -p -e \"SHOW STATUS LIKE 'wsrep_cluster_size';\" le nombre de noeuds doit d'afficher. --- # 5. Test du cluster mysql -u root -p Sur web1 : CREATE DATABASE test_web; Sur web2 : SHOW DATABASES LIKE 'test_web'; --- # 6. Vérifications générales Sur chaque noeud : SHOW VARIABLES LIKE 'wsrep_on'; SHOW STATUS LIKE 'wsrep_cluster_size'; SHOW STATUS LIKE 'wsrep_cluster_status'; SHOW STATUS LIKE 'wsrep_local_state_comment'; SHOW STATUS LIKE 'wsrep_ready'; Valeurs attendues : - wsrep_on = ON - wsrep_cluster_size = 2 - wsrep_cluster_status = Primary - wsrep_local_state_comment = Synced - wsrep_ready = ON --- # 7. Firewall (si UFW activé) sudo ufw allow 3306/tcp sudo ufw allow 4567/tcp sudo ufw allow 4568/tcp sudo ufw allow 4444/tcp --- # 8. Logs utiles journalctl -u mariadb -n 100 --- # 9. Bonnes pratiques - Toujours démarrer un seul noeud à la fois - Toujours booter le cluster via 'galera_new_cluster' - Sauvegardes régulières (Galera ≠ backup) - Surveiller 'wsrep_cluster_size' - Ne jamais mélanger plusieurs services dans un même cluster ⚠️ Cluster 2 noeuds = risque de split-brain → Ajouter un 3eme noeud ou un arbitrateur (garbd) recommandé."
  },
  {
    "title": "installer-glpi.txt",
    "path": "bts/installer-glpi.txt",
    "url": "/portfolio/bts/installer-glpi.txt",
    "content": "installer-glpi.txt # INSTALLATION GLPI 1) Informations de base - Votre nom : GabrielWissam - Nom du serveur : glpigabrielwissam - Nom d'utilisateur Ubuntu : vboxuser - Mot de passe : changeme - Nom de domaine final : glpigabrielwissam.btssio.lan 2) Mise à jour du système sudo apt update sudo apt upgrade 3) Installation de LAMP Installer le serveur LAMP : sudo apt install lamp-server^ sudo apt install glpi 4) Création de la base de données MySQL Entrer dans MySQL : sudo mysql -u root -p Dans MySQL : CREATE DATABASE glpi CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci; CREATE USER 'glpigw'@'localhost' IDENTIFIED BY 'GabrielWissamSQLGLPI'; GRANT ALL PRIVILEGES ON glpi.* TO 'glpigw'@'localhost'; FLUSH PRIVILEGES; EXIT; 5) Installation des extensions PHP nécessaires à GLPI sudo apt-get install php-xml php-common php-json php-mysql php-mbstring php-curl php-gd php-intl php-zip php-bz2 php-imap php-apcu 6) Téléchargement et installation de GLPI cd /tmpwgethttps://github.com/glpi-project/glpi/releases/download/10.0.20/glpi-10.0.20.tgz sudo tar -xzvf glpi-10.0.20.tgz -C /var/www/ Donner les droits à Apache : sudo chown www-data /var/www/glpi/ -R 7) Déplacement des dossiers de configuration GLPI Créer les répertoires : sudo mkdir /etc/glpi sudo chown www-data /etc/glpi/ Déplacer config : sudo mv /var/www/glpi/config /etc/glpi Déplacer files vers /var/lib/glpi : sudo mkdir /var/lib/glpi sudo chown www-data /var/lib/glpi/ sudo mv /var/www/glpi/files /var/lib/glpi Créer le dossier logs : sudo mkdir /var/log/glpi sudo chown www-data /var/log/glpi 8) Création des fichiers de configuration GLPI Fichier : /var/www/glpi/inc/downstream.php <?php define('GLPI_CONFIG_DIR', '/etc/glpi/'); if (file_exists(GLPI_CONFIG_DIR . '/local_define.php')) { require_once GLPI_CONFIG_DIR . '/local_define.php'; } Fichier : /etc/glpi/local_define.php <?php define('GLPI_VAR_DIR', '/var/lib/glpi/files'); define('GLPI_LOG_DIR', '/var/log/glpi'); 9) Configuration du VirtualHost Apache Créer le fichier : sudo nano /etc/apache2/sites-available/support.it-connect.tech.conf Contenu : <VirtualHost *:80> ServerName support.it-connect.tech DocumentRoot /var/www/glpi/public <Directory /var/www/glpi/public> Require all granted RewriteEngine On RewriteCond %{REQUEST_FILENAME} !-f RewriteRule ^(.*)$ index.php [QSA,L] </Directory> </VirtualHost> Activer le site : sudo a2ensite support.it-connect.tech.conf sudo a2dissite 000-default.conf sudo a2enmod rewrite sudo systemctl restart apache2 10) Installation et configuration de PHP-FPM sudo apt-get install php8.3-fpm sudo a2enmod proxy_fcgi setenvif sudo a2enconf php8.3-fpm sudo systemctl reload apache2 Activer httponly dans PHP : sudo nano /etc/php/8.3/fpm/php.ini Chercher : session.cookie_httponly = On* Redémarrer : sudo systemctl restart php8.3-fpm.service Modifier le VirtualHost Ajouter avant </VirtualHost> : <FilesMatch \\.php$> SetHandler \"proxy:unix:/run/php/php8.3-fpm.sock|fcgi://localhost/\" </FilesMatch> Redémarrer Apache : sudo systemctl restart apache2 11) Installation GLPI via interface web Accéder : 172.17.4.10 1. Continuer → Installer 2. Vérification des extensions : OK 3. Installer LDAP si nécessaire : sudo apt install php8.3-ldap sudo systemctl restart apache2 4. Base SQL : - Serveur : localhost - Utilisateur : glpigw - Mot de passe : GabrielWissamSQLGLPI - Base : glpi 5. Connexion au compte par défaut : - Utilisateur : glpi - Mot de passe : glpi 6. Modifier les comptes : choisir post-only, tech, normal - Nouveau mot de passe : GlpiGroupe4 Supprimer le fichier d'installation : sudo rm /var/www/glpi/install/install.php 12) Utilisation : création d'un ticket 1. Sélectionner un ticket 2. Aller dans Actions → Ajouter un nouveau suivi 3. Valider 13) Installation de l'agent GLPI sur Ubuntu/Debian 1. Télécharger le script installateur officiel Le projet GLPI fournit un installateur Perl compatible Debian/Ubuntu. wget https://github.com/glpi-project/glpi-agent/releases/download/1.7/glpi-agent-1.7-linux-installer.pl chmod +x glpi-agent-1.7-linux-installer.pl Pour obtenir la dernière version disponible, consultez la page des releases : https://github.com/glpi-project/glpi-agent/releases 2. Lancer l'installation Exécutez le script : sudo ./glpi-agent-1.7-linux-installer.pl L'installateur : - installe les dépendances nécessaires, - configure le service systemd, - vous demande l'URL du serveur GLPI (pour l'inventaire automatique). 3. Configurer l'URL du serveur GLPI Si vous ne l'avez pas renseignée pendant l'installation, éditez le fichier de configuration : sudo nano /etc/glpi-agent/conf.d/server.conf Ajoutez : server = http://ADRESSE_DE_VOTRE_GLPI/front/inventory.php 4. Démarrer et activer l'agent sudo systemctl enable glpi-agent sudo systemctl start glpi-agent sudo systemctl status glpi-agent 5. Forcer un inventaire immédiat (optionnel) sudo glpi-agent 6. Pour désinstaller glpi-agent sudo apt remove --purge glpi-agent sudo systemctl stop glpi-agent sudo systemctl disable glpi-agent sudo rm -rf /etc/glpi-agent sudo rm -rf /var/lib/glpi-agent sudo rm -rf /var/log/glpi-agent which glpi-agent systemctl list-unit-files | grep glpi"
  },
  {
    "title": "installer-goldendict.txt",
    "path": "astuces/linux/installer-goldendict.txt",
    "url": "/portfolio/astuces/linux/installer-goldendict.txt",
    "content": "installer-goldendict.txt ## 1. Installer GoldenDict (lecteur de dictionnaire hors ligne) sudo apt update sudo apt install goldendict * Lance-le via le menu ou avec la commande : goldendict --- ## 2. Installer un dictionnaire français complet ### a) Créer le dossier pour les dictionnaires mkdir -p ~/dicos/fr_dict ### b) Télécharger le dictionnaire Va sur : https://www.reader-dict.com/download/fr Télécharge \"StarDict Full version\" dict-fr-fr.zip dans ton dossier Téléchargements ### c) Décompresser le dictionnaire cd ~/dicos/fr_dict unzip ~/Téléchargements/dict-fr-fr.zip * Après décompression, tu devrais voir plusieurs fichiers : dict-fr-fr.idx dict-fr-fr.dict.dz dict-fr-fr.ifo --- ## 3. Ajouter le dictionnaire à GoldenDict 1. Ouvre GoldenDict → Édition → Dictionnaires → Ajouter... → Dossier 2. Sélectionne le dossier : ~/dicos/fr_dict 3. GoldenDict indexera automatiquement les fichiers 4. Assure-toi que le dictionnaire est coché dans la liste des dictionnaires actifs --- ## 4. Ajouter un dictionnaire Français ↔ Anglais (optionnel) Pour avoir la traduction hors ligne : 1. Télécharge FreeDict Français → Anglais : https://freedict.org/en/download/ 2. Décompresse-le dans un dossier, par exemple : mkdir -p ~/dicos/fra-eng tar xvjf freedict-fra-eng-*.tar.bz2 -C ~/dicos/fra-eng 3. Ajoute le dossier dans GoldenDict (Édition → Dictionnaires → Ajouter → Dossier) 4. Répète la même opération pour Anglais → Français si nécessaire --- ## 5. Configurer pour une utilisation 100 % hors ligne Cliquer sur l'icône du dictionnaire située à droite de la barre d'outils --- ## 6. Tester Tape un mot français dans GoldenDict Il devrait chercher dans dict-fr-fr Pour traduire, tape un mot français et il utilisera le dictionnaire FreeDict Français ↔ Anglais --- ## 7. Astuce pratique Tu peux organiser tous tes dictionnaires dans ~/dicos/ : ~/dicos/fr_dict/ # dict-fr-fr ~/dicos/fra-eng/ # FreeDict FR→EN ~/dicos/eng-fra/ # FreeDict EN→FR Ainsi, GoldenDict les reconnaîtra tous facilement --- Résultat final : Dictionnaire français moderne complet (~2 M mots) Traduction français ↔ anglais hors ligne Recherche 100 % locale Pas besoin d'internet pour chercher des mots"
  },
  {
    "title": "installer-guacamole-avec-jdbc.txt",
    "path": "stage-bts2/installer-guacamole-avec-jdbc.txt",
    "url": "/portfolio/stage-bts2/installer-guacamole-avec-jdbc.txt",
    "content": "installer-guacamole-avec-jdbc.txt # Documentation : Installation et Configuration d'Apache Guacamole avec JDBC sur Ubuntu 24.04 LTS ## 0. Nettoyage [1] Arrêter les services sudo systemctl stop tomcat9 tomcat10 guacd [2] Supprimer Tomcat et Guacamole sudo apt purge tomcat* guacd -y sudo apt autoremove -y sudo rm -rf /opt/tomcat9 /opt/tomcat sudo rm -rf /etc/guacamole sudo rm -rf /var/lib/tomcat*/webapps/guacamole* sudo rm -rf /usr/share/tomcat*/webapps/guacamole* sudo rm -rf /etc/tomcat*/Catalina/localhost/guacamole.xml [3] Supprimer services systemd sudo rm -f /etc/systemd/system/tomcat9.service sudo rm -f /etc/systemd/system/guacd.service sudo rm -rf /etc/systemd/system/tomcat9.service.d sudo systemctl daemon-reexec [4] Supprimer MySQL sudo apt purge mysql-server* -y sudo apt autoremove -y # Si tu veux aussi supprimer la base : sudo mysql DROP DATABASE guacamole_db; DROP USER 'guacamole_user'@'localhost'; EXIT; [5] Supprimer Java (optionnel si tu veux repartir de zéro) sudo apt purge openjdk-17-jre* openjdk-21-jre* -y sudo apt autoremove -y [6] Supprimer dépendances Guacamole sudo apt purge build-essential libcairo2-dev libjpeg-turbo8-dev libpng-dev \\ libossp-uuid-dev libavcodec-dev libavutil-dev libswscale-dev freerdp2-dev \\ libpango1.0-dev libssh2-1-dev libtelnet-dev libvncserver-dev libpulse-dev \\ libssl-dev libvorbis-dev libwebp-dev -y sudo apt autoremove -y [7] Nettoyer caches sudo apt clean [8] Vérifier qu'il ne reste rien dpkg -l | grep tomcat dpkg -l | grep guacamole dpkg -l | grep mysql dpkg -l | grep openjdk → Aucun paquet en état \"ii\" ne doit apparaitre. → Si \"rc\" reste, purge manuelle : sudo dpkg --purge <nom_du_paquet> [9] Vérifier processus ps aux | grep tomcat ps aux | grep guacd → Aucun processus actif ne doit apparaitre. [10] Logs et PID résiduels sudo rm -rf /opt/tomcat9/logs/* sudo rm -f /opt/tomcat9/tomcat.pid [11] Répertoires de configuration MariaDB/MySQL sudo rm -rf /etc/mysql /var/lib/mysql [12] Vérification des utilisateurs système getent passwd guacd getent passwd tomcat et supprimer si nécessaire avec sudo userdel -r guacd --- ## 1. Installer Tomcat 9 manuellement cd /tmp wget https://archive.apache.org/dist/tomcat/tomcat-9/v9.0.82/bin/apache-tomcat-9.0.82.tar.gz tar -xvzf apache-tomcat-9.0.82.tar.gz sudo mv apache-tomcat-9.0.82 /opt/tomcat9 sudo ln -s /opt/tomcat9 /opt/tomcat ### Créer le service systemd : sudo nano /etc/systemd/system/tomcat9.service [Unit] Description=Apache Tomcat 9 After=network.target [Service] Type=forking Environment=JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64 Environment=CATALINA_HOME=/opt/tomcat9 Environment=CATALINA_BASE=/opt/tomcat9 Environment=CATALINA_PID=/opt/tomcat9/tomcat.pid ExecStart=/opt/tomcat9/bin/startup.sh ExecStop=/opt/tomcat9/bin/shutdown.sh User=www-data Group=www-data Restart=always [Install] WantedBy=multi-user.target ### Activer le service : sudo chown -R www-data:www-data /opt/tomcat9 sudo chmod -R 755 /opt/tomcat9 sudo systemctl daemon-reexec sudo systemctl enable tomcat9 sudo systemctl start tomcat9 --- ## 2. Installer les dépendances Guacamole Server sudo apt update sudo apt install build-essential libcairo2-dev libjpeg-turbo8-dev libpng-dev \\ libossp-uuid-dev libavcodec-dev libavutil-dev libswscale-dev freerdp2-dev \\ libpango1.0-dev libssh2-1-dev libtelnet-dev libvncserver-dev libpulse-dev \\ libssl-dev libvorbis-dev libwebp-dev openjdk-17-jdk -y ## 3. Compiler et installer Guacamole Server cd /tmp wget https://downloads.apache.org/guacamole/1.5.5/source/guacamole-server-1.5.5.tar.gz tar -xvzf guacamole-server-1.5.5.tar.gz cd guacamole-server-1.5.5 ./configure make sudo make install sudo ldconfig ### Créer le service systemd pour guacd : sudo nano /etc/systemd/system/guacd.service [Unit] Description=Guacamole proxy daemon (guacd) After=network.target [Service] ExecStart=/usr/local/sbin/guacd -f Restart=always User=guacd Group=guacd [Install] WantedBy=multi-user.target ### Activer le service : sudo useradd -r -s /bin/false guacd # si l'utilisateur n'existe pas sudo systemctl daemon-reexec sudo systemctl enable guacd sudo systemctl start guacd --- ## 4. Déploiement du client Guacamole 1. Supprimer les anciens fichiers : sudo rm -rf /opt/tomcat9/webapps/guacamole* 2. Télécharger le .war : cd /tmp wget https://downloads.apache.org/guacamole/1.5.5/binary/guacamole-1.5.5.war 3. Copier dans Tomcat : sudo cp /tmp/guacamole-1.5.5.war /opt/tomcat9/webapps/guacamole.war 4. Redémarrer Tomcat : sudo systemctl restart tomcat9 👉 Vérifier que le dossier /opt/tomcat9/webapps/guacamole/ est créé et que l'interface est accessible via : http://<IP_SERVEUR>:8080/guacamole/ --- ## 5. Installation de MariaDB sudo apt install mariadb-server sudo systemctl enable --now mariadb sudo mysql_secure_installation ### Création de la base et de l'utilisateur CREATE DATABASE guacadb; CREATE USER 'guaca_nachos'@'localhost' IDENTIFIED BY 'TonMotDePasse'; GRANT SELECT,INSERT,UPDATE,DELETE ON guacadb.* TO 'guaca_nachos'@'localhost'; FLUSH PRIVILEGES; --- ## 6. Extension JDBC et Connecteur MySQL ### Créer les dossiers : sudo mkdir -p /etc/guacamole/extensions sudo mkdir -p /etc/guacamole/lib ### Télécharger et installer l'extension JDBC : cd /tmp wget https://downloads.apache.org/guacamole/1.5.5/binary/guacamole-auth-jdbc-1.5.5.tar.gz tar -xzf guacamole-auth-jdbc-1.5.5.tar.gz sudo cp guacamole-auth-jdbc-1.5.5/mysql/guacamole-auth-jdbc-mysql-1.5.5.jar /etc/guacamole/extensions/ ### Télécharger et installer le connecteur MySQL : cd /tmp wget https://dev.mysql.com/get/Downloads/Connector-J/mysql-connector-j-9.1.0.tar.gz tar -xzf mysql-connector-j-9.1.0.tar.gz sudo cp mysql-connector-j-9.1.0/mysql-connector-j-9.1.0.jar /etc/guacamole/lib/ --- ## 7. Import du schéma SQL cd /tmp/guacamole-auth-jdbc-1.5.5/mysql/schema/ cat *.sql | sudo mysql guacadb 👉 Vérification : USE guacadb; SHOW TABLES; Tu dois voir 23 tables (guacamole_user, guacamole_connection, etc.). --- ## 8. Configuration de Guacamole sudo nano /etc/guacamole/guacamole.properties mysql-hostname: 127.0.0.1 mysql-port: 3306 mysql-database: guacadb mysql-username: guaca_nachos mysql-password: TonMotDePasse ### Définir GUACAMOLE_HOME sudo mkdir -p /etc/systemd/system/tomcat9.service.d sudo nano /etc/systemd/system/tomcat9.service.d/guacamole.conf [Service] Environment=GUACAMOLE_HOME=/etc/guacamole --- ## 9. Redémarrage des services sudo systemctl daemon-reexec sudo systemctl restart tomcat9 sudo systemctl restart guacd mariadb --- ## 10. Connexion par défaut Accéder à : http://<IP_SERVEUR>:8080/guacamole/ Identifiants initiaux : - Login : guacadmin - Mot de passe : guacadmin ⚠️ Change immédiatement ce mot de passe après la première connexion. --- ## 11. Étapes post-installation - Créer tes propres utilisateurs. - Ajouter des connexions RDP/SSH/VNC via l'interface web. - (Optionnel) Configurer un reverse proxy Nginx/Apache pour HTTPS."
  },
  {
    "title": "installer-guacamole-sans-jdbc.txt",
    "path": "stage-bts2/installer-guacamole-sans-jdbc.txt",
    "url": "/portfolio/stage-bts2/installer-guacamole-sans-jdbc.txt",
    "content": "installer-guacamole-sans-jdbc.txt # Documentation : Installation et Configuration d'Apache Guacamole sans JDBC sur Ubuntu 24.04 LTS ## 0. Nettoyage [1] Arrêter les services sudo systemctl stop tomcat9 tomcat10 guacd [2] Supprimer Tomcat et Guacamole sudo apt purge tomcat* guacd -y sudo apt autoremove -y sudo rm -rf /opt/tomcat9 /opt/tomcat sudo rm -rf /etc/guacamole sudo rm -rf /var/lib/tomcat*/webapps/guacamole* sudo rm -rf /usr/share/tomcat*/webapps/guacamole* sudo rm -rf /etc/tomcat*/Catalina/localhost/guacamole.xml [3] Supprimer services systemd sudo rm -f /etc/systemd/system/tomcat9.service sudo rm -f /etc/systemd/system/guacd.service sudo rm -rf /etc/systemd/system/tomcat9.service.d sudo systemctl daemon-reexec [4] Supprimer MySQL sudo apt purge mysql-server* -y sudo apt autoremove -y # Si tu veux aussi supprimer la base : sudo mysql DROP DATABASE guacamole_db; DROP USER 'guacamole_user'@'localhost'; EXIT; [5] Supprimer Java (optionnel si tu veux repartir de zéro) sudo apt purge openjdk-17-jre* openjdk-21-jre* -y sudo apt autoremove -y [6] Supprimer dépendances Guacamole sudo apt purge build-essential libcairo2-dev libjpeg-turbo8-dev libpng-dev \\ libossp-uuid-dev libavcodec-dev libavutil-dev libswscale-dev freerdp2-dev \\ libpango1.0-dev libssh2-1-dev libtelnet-dev libvncserver-dev libpulse-dev \\ libssl-dev libvorbis-dev libwebp-dev -y sudo apt autoremove -y [7] Nettoyer caches sudo apt clean [8] Vérifier qu'il ne reste rien dpkg -l | grep tomcat dpkg -l | grep guacamole dpkg -l | grep mysql dpkg -l | grep openjdk → Aucun paquet en état \"ii\" ne doit apparaitre. → Si \"rc\" reste, purge manuelle : sudo dpkg --purge <nom_du_paquet> [9] Vérifier processus ps aux | grep tomcat ps aux | grep guacd → Aucun processus actif ne doit apparaitre. [10] Logs et PID résiduels sudo rm -rf /opt/tomcat9/logs/* sudo rm -f /opt/tomcat9/tomcat.pid [11] Répertoires de configuration MariaDB/MySQL sudo rm -rf /etc/mysql /var/lib/mysql [12] Vérification des utilisateurs système getent passwd guacd getent passwd tomcat et supprimer si nécessaire avec sudo userdel -r guacd --- ## 1. Installer les dépendances sudo apt update sudo apt install build-essential libcairo2-dev libjpeg-turbo8-dev libpng-dev \\ libossp-uuid-dev libavcodec-dev libavutil-dev libswscale-dev freerdp2-dev \\ libpango1.0-dev libssh2-1-dev libtelnet-dev libvncserver-dev libpulse-dev \\ libssl-dev libvorbis-dev libwebp-dev openjdk-17-jdk -y ⚠️ Ne pas installer Tomcat10 → on utilisera Tomcat9. --- ## 2. Installer Tomcat 9 manuellement cd /tmp wget https://archive.apache.org/dist/tomcat/tomcat-9/v9.0.82/bin/apache-tomcat-9.0.82.tar.gz tar -xvzf apache-tomcat-9.0.82.tar.gz sudo mv apache-tomcat-9.0.82 /opt/tomcat9 sudo ln -s /opt/tomcat9 /opt/tomcat --- ## 3. Créer un service systemd pour Tomcat9 sudo nano /etc/systemd/system/tomcat9.service Contenu : [Unit] Description=Apache Tomcat 9 After=network.target [Service] Type=forking Environment=JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64 Environment=CATALINA_HOME=/opt/tomcat9 Environment=CATALINA_BASE=/opt/tomcat9 Environment=CATALINA_PID=/opt/tomcat9/tomcat.pid ExecStart=/opt/tomcat9/bin/startup.sh ExecStop=/opt/tomcat9/bin/shutdown.sh User=www-data Group=www-data Restart=always [Install] WantedBy=multi-user.target ⚠️ Vérifie que 'JAVA_HOME' correspond bien à ton installation ('ls /usr/lib/jvm/' → 'java-17-openjdk-amd64'). Applique les droits : sudo chown -R www-data:www-data /opt/tomcat9 sudo chmod -R 755 /opt/tomcat9 Recharge systemd : sudo systemctl daemon-reexec sudo systemctl enable tomcat9 sudo systemctl start tomcat9 Vérifie avec : ps aux | grep tomcat Tu dois voir '-Dcatalina.base=/opt/tomcat9' et '-Dcatalina.home=/opt/tomcat9'. --- ## 4. Installer Guacamole Server cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/source/guacamole-server-1.6.0.tar.gz tar -xvzf guacamole-server-1.6.0.tar.gz cd guacamole-server-1.6.0 ./configure make sudo make install sudo ldconfig Créer un service systemd pour 'guacd' : sudo nano /etc/systemd/system/guacd.service [Unit] Description=Guacamole proxy daemon (guacd) After=network.target [Service] ExecStart=/usr/local/sbin/guacd -f Restart=always User=guacd Group=guacd [Install] WantedBy=multi-user.target si l'utilisateur guacd n'existe pas : sudo useradd -r -s /bin/false guacd sudo systemctl daemon-reexec sudo systemctl enable guacd sudo systemctl start guacd systemctl status guacd --- ## 5. Installer le client web cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/binary/guacamole-1.6.0.war sudo mv guacamole-1.6.0.war /opt/tomcat9/webapps/guacamole.war sudo systemctl restart tomcat9 Vérifie : ls /opt/tomcat9/webapps/ Tu dois voir : guacamole.war guacamole/ ROOT --- ## 6. Configurer Guacamole sudo mkdir -p /etc/guacamole/extensions /etc/guacamole/lib sudo nano /etc/guacamole/guacamole.properties guacd-hostname: localhost guacd-port: 4822 Définir la variable d'environnement : sudo mkdir -p /etc/systemd/system/tomcat9.service.d sudo nano /etc/systemd/system/tomcat9.service.d/guacamole.conf Contenu : [Service] Environment=GUACAMOLE_HOME=/etc/guacamole --- ## 7. Lancer Guacamole sudo systemctl daemon-reexec sudo systemctl enable guacd sudo systemctl start guacd sudo systemctl restart tomcat9 --- ## 8. Comptes sans JDBC sudo nano /etc/guacamole/user-mapping.xml <user-mapping> <authorize username=\"compteA\" password=\"compteA\" admin=\"true\"> <connection name=\"Guacamole SSH\"> <protocol>ssh</protocol> <param name=\"hostname\">127.0.0.1</param> <param name=\"port\">22</param> <param name=\"username\">guacamole</param> </connection> </authorize> <authorize username=\"compteB\" password=\"compteB\" admin=\"true\"> <connection name=\"Guacamole SSH\"> <protocol>ssh</protocol> <param name=\"hostname\">127.0.0.1</param> <param name=\"port\">22</param> <param name=\"username\">guacamole</param> </connection> </authorize> <authorize username=\"compteA2\" password=\"compteA\" admin=\"true\"> <connection name=\"Debian SSH\"> <protocol>ssh</protocol> <param name=\"hostname\">Adresse IP de la machine Debian</param> <param name=\"port\">22</param> <param name=\"username\">compteA</param> </connection> </authorize> <authorize username=\"compteB2\" password=\"compteB\" admin=\"true\"> <connection name=\"Debian SSH\"> <protocol>ssh</protocol> <param name=\"hostname\">Adresse IP de la machine Debian</param> <param name=\"port\">22</param> <param name=\"username\">compteB</param> </connection> </authorize> </user-mapping> --- Accès : http://<IP_SERVEUR>:8080/guacamole/ Sans JDBC : Pour la machine guacamole : compteA/compteA ou compteB/compteB puis le mot de passe de la machine guacamole. Pour la machine Debian : compteA2/compteA ou compteB2/compteB puis le mot de passe de la machine Debian. --- ## ✅ Résumé corrigé - Guacamole 1.6.0 n'est pas compatible avec Tomcat10 → utiliser Tomcat9. - Ton erreur 404 venait du fait que Tomcat utilisait encore '/opt/tomcat3'. - Corrige le service systemd pour pointer vers '/opt/tomcat9'. - Vérifie que 'ps aux | grep tomcat' montre bien '-Dcatalina.base=/opt/tomcat9'. - Ensuite, le '.war' sera déployé et '/guacamole/' accessible."
  },
  {
    "title": "installer-mxlinux-en-dualboot.txt",
    "path": "astuces/linux/installer-mxlinux-en-dualboot.txt",
    "url": "/portfolio/astuces/linux/installer-mxlinux-en-dualboot.txt",
    "content": "installer-mxlinux-en-dualboot.txt Voici une documentation complète pour t'aider à créer une partition de 50 Go sur Windows, même si l'outil de gestion des disques ne te propose qu'un espace réduit. Elle inclut les étapes pour désactiver les fichiers système qui bloquent la réduction du volume, sans installer de logiciel tiers. Créer une nouvelle partition de 50 Go sur un disque Windows, malgré une limitation apparente à 4 Go dans l'outil de gestion des disques. Étapes détaillées : 1. Vérifier l'espace libre - Ouvre l'Explorateur de fichiers → clic droit sur le disque C: → Propriétés. - Vérifie que tu as bien au moins 50 Go d'espace libre. 2. Désactiver les fichiers système bloquants Certains fichiers système ne peuvent pas être déplacés facilement, ce qui empêche Windows de réduire le volume. a. Désactiver la veille prolongée (fichier hiberfil.sys) - Ouvre Invite de commandes en tant qu'administrateur. - Tape : powercfg -h off - Cela supprime le fichier hiberfil.sys, souvent très volumineux. b. Désactiver la restauration du système - Ouvre Panneau de configuration → Système → Protection du système. - Sélectionne le disque C: → clique sur Configurer. - Coche Désactiver la protection du système → Appliquer. c. Désactiver le fichier d'échange (mémoire virtuelle) - Ouvre Paramètres système avancés → onglet Avancé → section Performances → Paramètres. - Onglet Avancé → Mémoire virtuelle → Modifier. - Décoche Gestion automatique → sélectionne le disque C: → coche Aucun fichier d'échange → Définir → OK. Redémarre ton PC après ces modifications pour libérer l'espace contigu. 3. Réduire le volume avec \"Gestion des disques\" - Appuie sur Win + X → Gestion des disques. - Clic droit sur le disque C: → Réduire le volume. - Windows te proposera la taille maximale possible. Tu devrais maintenant pouvoir réduire jusqu'à 50 Go. - Une fois réduit, tu verras un espace non alloué. - Clic droit dessus → Nouveau volume simple → suis l'assistant pour créer ta partition. 4. Réactiver les fonctions système (optionnel mais recommandé) a. Veille prolongée powercfg -h on b. Restauration du système - Retourne dans Protection du système → Configurer → coche Activer la protection du système. c. Fichier d'échange - Retourne dans Mémoire virtuelle → coche Gestion automatique → OK. Astuce bonus : Défragmentation - Tape Défragmenter dans le menu Démarrer. - Lance l'outil sur le disque C: → clique sur Optimiser. Cela aide à regrouper les fichiers et libérer de l'espace contigu. Résultat attendu : Tu devrais maintenant pouvoir créer une partition de 50 Go sans installer de logiciel tiers. ## Installation de MX Linux en dual-boot avec Windows (UEFI) ### Objectif Installer MX Linux sur une partition dédiée, en mode UEFI, sans écraser Windows Boot Manager, afin de pouvoir choisir le système à démarrer via le BIOS/UEFI. ### Prérequis Un PC avec Windows déjà installé en mode UEFI - Une partition libre ou non allouée d'au moins 20-60 Go - Une clé USB bootable avec MX Linux - Le BIOS configuré en mode UEFI (pas Legacy/CSM) ### Étapes détaillées #### 1. Créer une partition pour MX Linux Depuis Windows : - Ouvre le Gestionnaire de disques - Réduis la partition Windows pour libérer de l'espace (ex. 60 Go) - Laisse cet espace non alloué (ne le formate pas) #### 2. Démarrer sur la clé USB MX Linux Redémarre le PC - Accède au menu de démarrage (souvent F12, F10 ou ESC) - Choisis la clé USB en mode UEFI #### 3. Lancer l'installation personnalisée Depuis le bureau MX Linux live, lance \"Installer MX Linux\" - Choisis \"Installation personnalisée (Custom Install)\" #### 4. Préparer les partitions Dans l'installateur ou via GParted : Partition racine / : - Sélectionne la partition de 60 Go - Formate-la en ext4 - Point de montage : / - Coche \"Aligner sur MiB\" et \"Partition primaire\" si proposé Partition EFI (ESP) : - Repère la partition FAT32 de 100 Mo (souvent /dev/mmcblk0p1) - Ne la formate pas - Monte-la sur /boot/efi - Coche \"Preserve FAT32\" si proposé #### 5. Configurer GRUB Quand l'installateur demande où installer GRUB : - Choisis la partition Linux (ex. /dev/mmcblk0pX) - Ne choisis pas /dev/mmcblk0 (le disque entier) ### Après l'installation #### 6. Redémarrer et accéder au BIOS/UEFI Appuie sur la touche de boot (F12, ESC, etc.) - Tu verras deux entrées : - Windows Boot Manager - MX Linux (GRUB) #### 7. Choisir le système à démarrer Tu peux démarrer manuellement l'un ou l'autre - Ou changer l'ordre de démarrage dans le BIOS Si Windows n'apparait pas dans le menu GRUB : sudo nano /etc/default/grub décommenter GRUB_DISABLE_OS_PROBER=false sudo update-grub"
  },
  {
    "title": "installer-ocr-capture.txt",
    "path": "astuces/linux/installer-ocr-capture.txt",
    "url": "/portfolio/astuces/linux/installer-ocr-capture.txt",
    "content": "installer-ocr-capture.txt OCR d'écran avec Flameshot et Tesseract sur MX Linux Prérequis : sudo apt update sudo apt install flameshot tesseract-ocr tesseract-ocr-fra xclip - flameshot : outil de capture d'écran interactif - tesseract-ocr : moteur de reconnaissance de texte - tesseract-ocr-fra : pack de langue française - xclip : pour copier le texte dans le presse-papiers Création du script OCR 1. Ouvre un terminal 2. Télécharger le script dans Script → ocr-capture.sh 3. Rends le script exécutable : chmod +x ~/ocr-capture.sh Utilisation du script Lance : ~/ocr-capture.sh - Une interface de sélection s'ouvre (Flameshot) - Tu sélectionnes une zone de l'écran - Le texte est extrait et copié automatiquement dans ton presse-papiers - Tu peux ensuite le coller avec Ctrl + V Ajouter un raccourci clavier 1. Ouvre Paramètres > Clavier > Raccourcis personnalisés 2. Clique sur Ajouter 3. Remplis : Nom : OCR Capture Commande : /home/nom_utilisateur/ocr-capture.sh Raccourci : par exemple Win + O Résultat Tu disposes maintenant d'un outil OCR rapide, fluide et précis : - OCR en français ou autre langue (modifie -l fra si besoin) - Fonctionne hors ligne - Très léger et personnalisable"
  },
  {
    "title": "installer-ocr-converter.txt",
    "path": "astuces/linux/installer-ocr-converter.txt",
    "url": "/portfolio/astuces/linux/installer-ocr-converter.txt",
    "content": "installer-ocr-converter.txt Convertisseur PDF en PDF à texte (OCR) en utilisant le moteur Tesseract via OCRmyPDF, sans interface graphique. Prérequis : sudo apt update sudo apt install ocrmypdf tesseract-ocr tesseract-ocr-fra - ocrmypdf : outil principal pour appliquer l'OCR - tesseract-ocr : moteur de reconnaissance optique - tesseract-ocr-fra : langue française pour Tesseract Télécharger le script dans Script → ocr-batch.sh --- Fonctionnement 1. Le script vérifie et crée les dossiers nécessaires. 2. Il parcourt tous les fichiers .pdf dans pdf_input. 3. Pour chaque fichier, il applique l'OCR avec les options suivantes : --force-ocr : force l'OCR même si le PDF contient déjà du texte --rotate-pages : corrige l'orientation des pages --deskew : redresse les pages inclinées -l fra : utilise la langue française 4. Les fichiers convertis sont enregistrés dans pdf_output Utilisation 1. Place tes fichiers PDF dans pdf_input 2. Rends-le script exécutable : chmod +x ocr-batch.sh 3. Lance-le : ./ocr-batch.sh Résultat Tu obtiendras dans pdf_output des fichiers PDF avec une couche texte OCR, consultables et sélectionnables. --- Tu peux ajouter ton script ocr-batch.sh au menu des applications de MX Linux en créant un fichier .desktop Ajouter un script Bash au menu des applications MX Linux 1. Crée un fichier .desktop Ouvre un terminal et tape : nano ~/.local/share/applications/ocr-batch.desktop Colle ce contenu : [Desktop Entry] Type=Application Name=OCR Batch PDF Comment=Convertit tous les PDF du dossier en PDF texte OCR Exec=/home/nom_utilisateur/ocr-batch.sh Icon=accessories-text-editor Terminal=true Categories=Utility; Remplace /home/nom_utilisateur/ocr-batch.sh par ton chemin 2. Rends le script exécutable chmod +x /home/nom_utilisateur/ocr-batch.sh 3. Vérifie dans le menu - Ouvre le menu MX Linux - Cherche OCR Batch PDF - Clique dessus → ton script devrait s'exécuter dans un terminal Astuce : changer l'icône Tu peux remplacer Icon=accessories-text-editor par une autre icône disponible dans ton système, comme : Icon=utilities-terminal Icon=document-send Ou le chemin vers une icône personnalisée : Icon=/home/nom_utilisateur/ocr/icon.png"
  },
  {
    "title": "installer-recoll.txt",
    "path": "astuces/linux/installer-recoll.txt",
    "url": "/portfolio/astuces/linux/installer-recoll.txt",
    "content": "installer-recoll.txt Installer Recoll (Recherche de documents par leurs contenus) sudo apt update sudo apt install recoll Formats déjà inclus : .txt, .html/.htm, .xml, .mail/.eml, .mbox +--------------------+---------------------+----------------------------------+ | Format à installer | Outil recommandé | Commande d'installation | +--------------------+---------------------+----------------------------------+ | .pdf | pdftotext (poppler) | sudo apt install poppler-utils | +--------------------+---------------------+----------------------------------+ | .doc/.docx | antiword, catdoc | sudo apt install antiword catdoc | +--------------------+---------------------+----------------------------------+ | .odt | odt2txt, unoconv | sudo apt install odt2txt | +--------------------+---------------------+----------------------------------+ | .xls/.xlsx | xls2csv, xlsx2csv | sudo apt install catdoc | +--------------------+---------------------+----------------------------------+ | .ppy/.pptx | catppt, pptx2txt | sudo apt install catdoc | +--------------------+---------------------+----------------------------------+ | .epub | ebook-tools | sudo apt install ebook-tools | +--------------------+---------------------+----------------------------------+ | .rtf | unrtf | sudo apt install unrtf | +--------------------+---------------------+----------------------------------+ Préférences > Indexation > Traitement des types MIME"
  },
  {
    "title": "installer-recording-storage.txt",
    "path": "stage-bts2/installer-recording-storage.txt",
    "url": "/portfolio/stage-bts2/installer-recording-storage.txt",
    "content": "installer-recording-storage.txt # 1. Télécharger et installer l'extension Recording Storage cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/binary/guacamole-history-recording-storage-1.6.0.tar.gz tar -xvzf guacamole-history-recording-storage-1.6.0.tar.gz sudo cp guacamole-history-recording-storage-1.6.0/*.jar /etc/guacamole/extensions/ # 2. Créer le répertoire de stockage des enregistrements sudo mkdir -p /var/lib/guacamole/recordings sudo chown -R www-data:www-data /var/lib/guacamole/recordings sudo chmod -R 770 /var/lib/guacamole/recordings # 3. Ajouter la configuration dans guacamole.properties sudo nano /etc/guacamole/guacamole.properties # Recording Storage Extension recording-search-path: /var/lib/guacamole/recordings # 4. Redémarrer les services sudo systemctl restart guacd sudo systemctl restart tomcat9 # 5. Vérifier que Tomcat et Guacamole tournent systemctl status guacd --no-pager systemctl status tomcat9 --no-pager Changer de propriétaire : sudo chown guacd:tomcat /var/lib/guacamole/recordings Donner les droits : sudo chmod 2750 /var/lib/guacamole/recordings Chemin de l'enregistrement: ${HISTORY_PATH}/${HISTORY_UUID} Nom de l'enregistrement: Cocher seulement Créer automatiquement le chemin d'enregistrement L'extension .jar est installée dans /etc/guacamole/extensions/. Les enregistrements seront stockés dans /var/lib/guacamole/recordings. Guacamole redémarre et tu peux rejouer les sessions directement depuis l'historique. L'extension ne peut enregistrer que des flux graphiques (RDP, VNC). Il n'est pas possible d'enregistrer une session sans interface graphique."
  },
  {
    "title": "installer-serveur-ftp.txt",
    "path": "bts/installer-serveur-ftp.txt",
    "url": "/portfolio/bts/installer-serveur-ftp.txt",
    "content": "installer-serveur-ftp.txt Installer un serveur FTP : sudo apt update && sudo apt upgrade -y sudo apt install vsftpd -y sudo systemctl enable --now vsftpd Sauvegarder la configuration : sudo cp /etc/vsftpd.conf /etc/vsftpd.conf.bak Modifier la configuration : sudo nano /etc/vsftpd.conf Ajouter ou modifier les lignes suivantes : anonymous_enable=NO # désactive l'accès anonyme local_enable=YES # autorise les utilisateurs locaux write_enable=YES # permet l'upload et la modification de fichiers chroot_local_user=YES # enferme chaque utilisateur dans son dossier personnel pasv_enable=YES # active le mode passif (important derrière un pare-feu) pasv_min_port=30000 pasv_max_port=31000 Création d'utilisateurs FTP : sudo adduser ftpuser1 Si le pare-feu UFW est utilisé : sudo ufw allow 21/tcp sudo ufw allow 30000:31000/tcp Corriger les permisions du dossier personnel : sudo chown root:root /home/ftpuser1 sudo chmod 755 /home/ftpuser1 Créer un dossier où l'utilisateur pourra écrire : sudo mkdir /home/ftpuser1/ftp sudo chown ftpuser1:ftpuser1 /home/ftpuser1/ftp Redémarrer le service : sudo systemctl restart vsftpd Pour se connecter : ftp ftpuser1@adresseip"
  },
  {
    "title": "installer-serveur-web.txt",
    "path": "bts/installer-serveur-web.txt",
    "url": "/portfolio/bts/installer-serveur-web.txt",
    "content": "installer-serveur-web.txt Installation de base d'un serveur web sous Debian avec Apache, PHP, MySQL, BIND9, Postfix et VSFTPD sous Debian. II. Installation de base II-B. Préparer son serveur Avant d'installer quoi que ce soit, il est important de mettre à jour le serveur pour disposer des dernières versions des paquets et correctifs de sécurité. 1. Se connecter en root sur le serveur. 2. Mettre à jour les listes de paquets et mettre à jour les logiciels installés : apt-get update apt-get upgrade 3. Après chaque installation ou reconfiguration de service, redémarrer le service pour appliquer les changements. II-C. Installer Apache 2 (serveur web) Apache est l'un des serveurs HTTP les plus utilisés. Il permet de servir des pages web statiques et dynamiques. 1. Installer Apache 2 : apt-get install apache2 2. Tester l'installation en ouvrant dans un navigateur : http://IP_DU_SERVEUR/ 3. Supprimer la redirection par défaut (facultatif) pour accéder directement à la racine du serveur : nano /etc/apache2/sites-available/000-default.conf # Supprimer ou commenter la ligne suivante : # RedirectMatch ^/$ /apache2-default/ II-D. Installer PHP 5 PHP permet d'afficher des pages web dynamiques. 1. Installer PHP 5 : apt-get install php5 2. Si le paquet n'est pas trouvé, ajouter le dépôt DotDeb : nano /etc/apt/sources.list # Ajouter la ligne suivante : deb http://packages.dotdeb.org stable all 3. Mettre à jour la liste des paquets et réinstaller PHP 5 : apt-get update apt-get install php8.2 II-E. Installer MySQL (base de données) PHP est souvent utilisé avec une base de données MySQL pour stocker les données. 1. Installer MySQL-server : apt update apt install mariadb-server 2. Définir le mot de passe root de mariadb (exemple : mysql). ALTER USER 'root'@'localhost' IDENTIFIED BY 'changeme'; FLUSH PRIVILEGES; 3. Vérifier que mariabd fonctionne : mysql -p # entrer le mot de passe > exit; 4. Installer les extensions PHP pour MySQL : apt-get install php5-mysql 5. Installer PhpMyAdmin, interface web pour gérer MySQL : apt-get install phpmyadmin - Choisir Apache2 comme serveur à configurer. - Redémarrer Apache si nécessaire. - Accéder à PhpMyAdmin : http://IP_DU_SERVEUR/phpmyadmin 6. Donner les bons droits à 'phpmyadmin'@'localhost' : CREATE USER 'phpmyadmin'@'localhost' IDENTIFIED BY 'changeme'; GRANT ALL PRIVILEGES ON *.* TO 'phpmyadmin'@'localhost' WITH GRANT OPTION; FLUSH PRIVILEGES; II-F. Installer BIND9 (serveur DNS) BIND9 permet de traduire un nom de domaine en adresse IP, rendant le serveur accessible via un nom plutôt que l'IP. apt-get install bind9 - La configuration des zones DNS se fait via les fichiers de configuration de BIND. II-G. Installer le serveur mail (Postfix) Un serveur mail est utile pour envoyer des notifications système et gérer les emails liés aux sites hébergés. 1. Ajouter le dépôt Postfix : nano /etc/apt/sources.list # Ajouter la ligne : deb http://debian.home-dn.net/sarge postfix-vda/ 2. Mettre à jour les paquets : apt-get update 3. Installer Postfix avec support MySQL : apt-get install postfix postfix-mysql - Choix de distribution : pas de configuration (configuration manuelle possible après installation). II-H. Installer un serveur FTP sécurisé (VSFTPD) VSFTPD permet de transférer des fichiers sur le serveur de façon sécurisée. apt-get install vsftpd - Une fois installé, le serveur FTP permet aux utilisateurs de déposer ou récupérer des fichiers depuis le serveur."
  },
  {
    "title": "installer-steam-sur-linux.txt",
    "path": "astuces/linux/installer-steam-sur-linux.txt",
    "url": "/portfolio/astuces/linux/installer-steam-sur-linux.txt",
    "content": "installer-steam-sur-linux.txt INSTALLATION DE STEAM SUR MX LINUX 1) Activer l'architecture 32 bits sudo dpkg --add-architecture i386 sudo apt update 2) Installer les bibliothèques graphiques 32 bits sudo apt install libgl1-mesa-dri:i386 libgl1-mesa-glx:i386 3) Méthode A (recommandée) : Installer Steam depuis les dépôts MX/Debian sudo apt update sudo apt install steam → Lancer Steam depuis le menu. → Steam téléchargera automatiquement la version complète. 4) Méthode B (alternative) : Installer le .deb officiel de Valve Télécharger le fichier : https://repo.steampowered.com/steam/archive/stable/steam-launcher_latest-stable_all.deb Installer le fichier téléchargé : sudo apt install ./steam-launcher_latest-stable_all.deb → Lancer Steam depuis le menu. → Steam téléchargera automatiquement la version complète. 5) Activer Proton si pas activé (pour les jeux Windows) Dans Steam : - Ouvrir Paramètres - Aller dans \"Compatibilité\" - Cocher \"Activer Steam Play pour tous les titres\" - Choisir \"Proton Experimental\" ou \"Proton 8\" 6) (Optionnel) Installer GameMode pour de meilleures performances sudo apt install gamemode 7) Modifier les options de montage dans gnome-disk-utility Pour que l'utilisation de disque NTFS/exFAT externe fonctionne Remplacer nosuid,nodev,nofail,noauto,x-gvfs-show par nosuid,nodev,nofail,x-gvfs-show,uid=1000,gid=1000,umask=000"
  },
  {
    "title": "installer-totp.txt",
    "path": "stage-bts2/installer-totp.txt",
    "url": "/portfolio/stage-bts2/installer-totp.txt",
    "content": "installer-totp.txt # 1) Télécharger et installer l'extension TOTP cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/binary/guacamole-auth-totp-1.6.0.tar.gz tar -xvzf guacamole-auth-totp-1.6.0.tar.gz sudo cp guacamole-auth-totp-1.6.0/guacamole-auth-totp-1.6.0.jar /etc/guacamole/extensions/ # 2) Vérifier et corriger guacamole.properties sudo nano /etc/guacamole/guacamole.properties # --- Configuration JDBC MySQL --- mysql-hostname: 127.0.0.1 mysql-port: 3306 mysql-database: guacadb mysql-username: guaca_nachos mysql-password: TonMotDePasse # --- Extension TOTP --- totp-keys: jdbc totp-mode: sha1 totp-period: 30 totp-window: 3 # --- Enregistrements de sessions (Recording Storage) --- recording-search-path: /var/lib/guacamole/recordings # --- Partage de fichiers (File Sharing) --- file-browser-root: /var/lib/guacamole/files # --- Paramètres généraux --- guacamole-default-language: fr guacamole-max-upload-size: 104857600 # 3) Vérifier les permissions sur Tomcat sudo chown -R www-data:www-data /opt/tomcat9 # 4) Redémarrer les services (pas de schéma SQL à importer) sudo systemctl daemon-reload sudo systemctl restart guacd sudo systemctl restart tomcat9 ## Correction du problème d'heure # 5) Mettre la timezone système sur La Réunion sudo timedatectl set-timezone Indian/Reunion # 6) Activer la synchro NTP et resynchroniser sudo timedatectl set-ntp true sudo systemctl restart systemd-timesyncd timedatectl status # 7) Aligner l'horloge matérielle (RTC) sur l'heure système et garder le RTC en UTC sudo timedatectl set-local-rtc 0 sudo apt update && sudo apt install util-linux Commande hwclock ne fonctionne pas pour les VM sudo hwclock --systohc --utc sudo hwclock --verbose Faire à la place : sudo timedatectl set-timezone Indian/Reunion sudo timedatectl set-ntp true sudo systemctl restart systemd-timesyncd date # 8) Éditer le service Tomcat pour forcer la timezone JVM sudo nano /etc/systemd/system/tomcat9.service # Dans [Service] ajouter : Environment=\"JAVA_OPTS=-Duser.timezone=Indian/Reunion\" # 9) Éditer guacamole.properties pour élargir la fenêtre TOTP sudo nano /etc/guacamole/guacamole.properties # Ajouter ou modifier : totp-keys: jdbc totp-mode: time-based totp-period: 30 totp-window: 3 # 10) Recharger et redémarrer les services sudo systemctl daemon-reload sudo systemctl restart guacd sudo systemctl restart tomcat9 # 11) Vérifications rapides timedatectl status sudo -u www-data date sudo tail -n 50 /opt/tomcat9/logs/catalina.out ## Régénération du QR code pour ton utilisateur (ex: guacadmin) # 12) Connecte-toi à MySQL mysql -u root -p guacadb # 13) Vérifier l'ID de l'utilisateur SELECT u.user_id, e.name AS username FROM guacamole_user u JOIN guacamole_entity e ON u.entity_id = e.entity_id WHERE e.name = 'guacadmin'; exit sudo mysql -u root -p guacadb CREATE TABLE guacamole_user_totp_key ( user_id INT NOT NULL, secret_key VARBINARY(64) NOT NULL, date_created DATETIME NOT NULL, PRIMARY KEY (user_id), FOREIGN KEY (user_id) REFERENCES guacamole_user(user_id) ON DELETE CASCADE ); SHOW TABLES LIKE 'guacamole_user_totp_key'; # 14) Supprimer l'ancienne clé TOTP DELETE FROM guacamole_user_totp_key WHERE user_id = 1; -- ⚠️ Remplace \"1\" par l'ID exact trouvé à l'étape précédente # 15) Vérifier que la clé est bien supprimée SELECT * FROM guacamole_user_totp_key WHERE user_id = 1;"
  },
  {
    "title": "installer-vnc-debian-guacamole.txt",
    "path": "bts/installer-vnc-debian-guacamole.txt",
    "url": "/portfolio/bts/installer-vnc-debian-guacamole.txt",
    "content": "installer-vnc-debian-guacamole.txt # Documentation : Accès graphique Debian via Guacamole + VNC (x11vnc) + Proxmox Cette documentation explique comment configurer un accès graphique à une machine Debian (VM Proxmox/VirtualBox) via Guacamole, en utilisant x11vnc pour partager une session graphique Xorg. Elle couvre : - Installation d'un environnement graphique - Installation et configuration de x11vnc - Lancement manuel et automatique - Configuration Guacamole - Cas avec ou sans bureau local - Compatibilité Proxmox - Dépannage --- # 1. Installation d'un environnement graphique Debian ## 1.1. Installation recommandée (fonctionne dans Proxmox ET Guacamole) XFCE + LightDM + Xorg + drivers VMware sudo apt update sudo apt install xfce4 lightdm lightdm-gtk-greeter sudo dpkg-reconfigure lightdm # choisir lightdm Installer les drivers vidéo compatibles Proxmox : sudo apt install xserver-xorg-video-vmware xserver-xorg-video-fbdev xserver-xorg-video-vesa Puis : sudo reboot Après reboot, le bureau doit apparaître dans Proxmox. --- ## 1.2. Cas \"serveur sans bureau\" (Xorg virtuel) sudo apt update sudo apt install xserver-xorg xserver-xorg-video-dummy --- # 2. Installation de x11vnc sudo apt install x11vnc --- # 3. Création du mot de passe VNC x11vnc -storepasswd Fichier créé : ~/.vnc/passwd --- # 4. Lancer x11vnc ## 4.1. Si un bureau Xorg existe (LightDM + XFCE) x11vnc -display :0 -forever -auth guess -rfbauth ~/.vnc/passwd Si '-auth guess' échoue : x11vnc -display :0 -forever -auth /root/.Xauthority -rfbauth ~/.vnc/passwd --- ## 4.2. Si aucun bureau n'existe (Xorg virtuel) Créer la config dummy : sudo mkdir -p /etc/X11/xorg.conf.d sudo nano /etc/X11/xorg.conf.d/10-dummy.conf Contenu : Section \"Device\" Identifier \"DummyDevice\" Driver \"dummy\" VideoRam 256000 EndSection Section \"Monitor\" Identifier \"DummyMonitor\" HorizSync 30-70 VertRefresh 50-75 EndSection Section \"Screen\" Identifier \"DummyScreen\" Device \"DummyDevice\" Monitor \"DummyMonitor\" SubSection \"Display\" Depth 24 Modes \"1920x1080\" EndSubSection EndSection Lancer Xorg virtuel : sudo Xorg :0 Puis : x11vnc -display :0 -forever -auth /root/.Xauthority -rfbauth ~/.vnc/passwd --- # 5. Configuration Guacamole (VNC) - Protocole : VNC - Host : IP de la VM Debian - Port : 5900 - Password : celui créé avec 'x11vnc -storepasswd' - Color depth : 24 bits - Ignore certificate : oui --- # 6. Lancer x11vnc automatiquement au démarrage Créer le service : sudo nano /etc/systemd/system/x11vnc.service Contenu : [Unit] Description=Start x11vnc at startup After=multi-user.target [Service] Type=simple User=vboxuser ExecStart=/usr/bin/x11vnc -display :0 -forever -auth /root/.Xauthority -rfbauth /home/vboxuser/.vnc/passwd # Redémarrer en cas de plantage Restart=always RestartSec=2 [Install] WantedBy=multi-user.target Activer : sudo systemctl enable x11vnc sudo systemctl start x11vnc --- # 7. Configuration Proxmox (IMPORTANT) Dans Hardware → Display : - Display : Default - Graphic card : VMware compatible C'est la seule combinaison stable pour : - LightDM - XFCE - Xorg - x11vnc - Proxmox console - Guacamole --- # 8. Dépannage ## Problème : écran noir dans Proxmox Cause : Xorg ne démarre pas. Solution : sudo apt install --reinstall xserver-xorg-core xserver-xorg-video-all xserver-xorg-input-all sudo apt install xserver-xorg-video-vmware xserver-xorg-video-fbdev xserver-xorg-video-vesa sudo reboot Supprimer toute config Xorg cassée : sudo rm -f /etc/X11/xorg.conf sudo rm -f /etc/X11/xorg.conf.d/*.conf --- ## Problème : Guacamole → \"serveur distant inaccessible\" Cause : pas de DISPLAY :0 ou mauvais fichier Xauthority. Solution : ps aux | grep Xorg Puis utiliser le chemin exact dans : x11vnc -display :0 -forever -auth /chemin/Xauthority -rfbauth ~/.vnc/passwd --- ## Problème : TigerVNC / vncserver plante Cause : conflit avec Xorg existant. Solution : utiliser x11vnc. --- # 9. Résultat final Avec cette configuration : - Bureau graphique visible dans Proxmox - Bureau graphique visible dans Guacamole - x11vnc partage DISPLAY :0 - Aucun écran noir - Aucun conflit Wayland/GDM3 - Fonctionne sur toutes les VM Proxmox"
  },
  {
    "title": "installer-wazuh.txt",
    "path": "stage-bts2/installer-wazuh.txt",
    "url": "/portfolio/stage-bts2/installer-wazuh.txt",
    "content": "installer-wazuh.txt # Documentation d'installation Wazuh 4.14 Installation All‑in‑One sur Ubuntu 24.04 # 1. Préparation du système Mettre à jour la machine sudo apt update && sudo apt upgrade -y # 2. Télécharger le script officiel Wazuh et installer curl -sO https://packages.wazuh.com/4.14/wazuh-install.sh && sudo bash ./wazuh-install.sh -a Comme certaines versions d'Ubuntu ne sont pas officiellement supportées, on ignore la vérification et on force une installation propre. Signification : • -i → ignore-check (ignore la vérification du système) • -o → overwrite (écrase toute ancienne installation) • -a → all-in-one (indexer + manager + dashboard) # 3. Fin de l'installation Le script installe automatiquement : • Wazuh Indexer • Wazuh Manager • Wazuh Dashboard • Les certificats • Les services systemd À la fin, il affiche : User : admin Password : <mot_de_passe_généré> → Conserver ce mot de passe, il sert pour la connexion au Dashboard. # 4. Accéder au Dashboard Wazuh Ouvrir un navigateur et accéder à : https://<ADRESSE_IP_DU_SERVEUR> ou https://<ADRESSE_IP_DU_SERVEUR>:443 Ignorer l'avertissement SSL (certificat auto-signé). Identifiants : • Utilisateur : admin • Mot de passe : <mot_de_passe_généré> # 5. Vérifier les services sudo systemctl status wazuh-manager sudo systemctl status wazuh-indexer sudo systemctl status wazuh-dashboard Les trois doivent être active (running). # 6. Ajouter un agent (exemple Linux) Sur la machine cliente : curl -sO https://packages.wazuh.com/4.7/wazuh-agent-4.7.5.deb sudo dpkg -i wazuh-agent-4.7.5.deb Configurer l'adresse du manager : sudo nano /var/ossec/etc/ossec.conf Modifier : <address>MANAGER_IP</address> Par : <address><ADRESSE_IP_DU_SERVEUR></address> Aller à <vulnerability-detector>, remplacer <enabled>no<enabled> par<enabled>yes<enabled> Puis activer l'agent : sudo systemctl enable wazuh-agent sudo systemctl start wazuh-agent # 7. Valider l'agent dans le Dashboard Dans l'interface : Agents → Pending → Accept # 8. Résumé rapide +-------+------------------------------------+ | Étape | Action | +-------+------------------------------------+ | 1 | Mise à jour | +-------+------------------------------------+ | 2 | Télécharger le script et installer | +-------+------------------------------------+ | 3 | Récupérer le mot de passe admin | +-------+------------------------------------+ | 4 | Accéder au dashboard | +-------+------------------------------------+ | 5 | Vérifier les services | +-------+------------------------------------+ | 6 | Installer un agent | +-------+------------------------------------+ | 7 | Valider l'agent | +-------+------------------------------------+"
  },
  {
    "title": "installer-zabbix.txt",
    "path": "bts/installer-zabbix.txt",
    "url": "/portfolio/bts/installer-zabbix.txt",
    "content": "installer-zabbix.txt # INSTALLATION ZABBIX - DEBIAN 12 I. Mettre à jour le système Avant de commencer, assurez-vous que votre système est à jour : # Debian sudo apt -y update && sudo apt upgrade && sudo apt full-upgrade && sudo apt autoclean && sudo apt clean --- II. Installer le serveur de base de données MariaDB La base de données est un composant essentiel pour Zabbix, car elle stocke toutes les données de supervision. Nous utiliserons MariaDB, une alternative open source à MySQL. Pour installer MariaDB : # Debian sudo apt install mariadb-server mariadb-client Démarrez et activez MariaDB puis effectuez la sécurisation de base à l'aide du script \"mysql_secure_installation\" : sudo systemctl start mariadb sudo systemctl enable mariadb sudo mysql_secure_installation Note : Pour les mots de passe lors de l'exécution de mysql_secure_installation et pour le futur utilisateur, évitez d'utiliser ces caractères : %[];<>_| Lors de l'exécution de \"mysql_secure_installation\", appuyez sur 'y' à toutes les étapes sauf lorsque vous devez définir un mot de passe. --- III. Ajouter le dépôt Zabbix # Debian wget https://repo.zabbix.com/zabbix/7.0/debian/pool/main/z/zabbix-release/zabbix-release_latest+debian12_all.deb sudo dpkg -i zabbix-release_latest+debian12_all.deb sudo apt update --- IV. Installer Zabbix et ses dépendances # Debian sudo apt install zabbix-server-mysql zabbix-frontend-php zabbix-apache-conf zabbix-sql-scripts zabbix-agent -y --- V. Configurer la base de données pour Zabbix Connectez vous à MariaDB : sudo mysql -u root -p Créez une base de données dédiée pour Zabbix et configurez un utilisateur spécifique avec les commandes suivantes : CREATE DATABASE zabbix CHARACTER SET utf8mb4 COLLATE utf8mb4_bin; CREATE USER 'vboxuser'@'localhost' IDENTIFIED BY 'changeme'; GRANT ALL PRIVILEGES ON zabbix.* TO 'vboxuser'@'localhost' IDENTIFIED BY 'changeme'; GRANT ALL PRIVILEGES ON zabbix.* TO 'vboxuser'@'localhost' IDENTIFIED BY 'changeme'; FLUSH PRIVILEGES; SET GLOBAL log_bin_trust_function_creators = 1; EXIT; FLUSH PRIVILEGES; Importez ensuite le schéma initial de Zabbix en utilisant le mot de passe de votre utilisateur \"vboxuser\" : zcat /usr/share/zabbix-sql-scripts/mysql/server.sql.gz | mysql -uzabbix -p vboxuser Désactivez l'option log_bin_trust_function_creators : sudo mysql -u root -p -e \"SET GLOBAL log_bin_trust_function_creators = 0;\" --- VI. Configurer Zabbix Server Modifiez le fichier : sudo nano /etc/zabbix/zabbix_server.conf Trouvez et modifiez les lignes suivantes : DBPassword=VotreMotDePasseZabbix EnableGlobalScripts=1 --- VII. Configurer Apache et PHP Modifier : sudo nano /etc/zabbix/apache.conf <IfModule mod_php.c> php_value date.timezone Indian/Reunion </IfModule> Redémarrer : sudo systemctl restart apache2 sudo systemctl restart php8.1-fpm sudo systemctl restart apache2 php_value date.timezone Indian/Reunion sudo apt update sudo apt install php8.2-fpm sudo nano /etc/php/8.2/fpm/php.ini Chercher : ;date.timezone = Remplacer par : date.timezone = \"Indian/Reunion\" Vérifier : sudo systemctl status php8.2-fpm Vérifier Apache PHP-FPM : 1. sudo a2enmod proxy_fcgi setenvif sudo a2enconf php8.2-fpm sudo systemctl restart apache2 2. ls /etc/apache2/conf-enabled/ | grep php Enfin : sudo a2enmod php8.2 sudo systemctl restart apache2 sudo systemctl enable apache2 --- VIII. Configurer le Pare-feu # Debian sudo apt install -y iptables sudo iptables -A INPUT -p tcp --dport 10051 -j ACCEPT sudo iptables -A INPUT -p tcp --dport 10050 -j ACCEPT sudo mkdir -p /etc/iptables sudo sh -c \"iptables-save > /etc/iptables/rules.v4\" sudo iptables-restore < /etc/iptables/rules.v4 --- IX. Démarrer les services Zabbix # Debian sudo systemctl restart zabbix-server zabbix-agent apache2 sudo systemctl enable zabbix-server zabbix-agent apache2 --- X. Accéder à l'interface web de Zabbix Dans le navigateur : http://adresse_ip_serveur/zabbix Exemple : http://172.17.4.11/zabbix Choisissez la langue : Français --- XI. Finaliser la configuration via l'interface Web Aller sur : http://172.17.4.11/zabbix Cliquer sur Next step à chaque étape. Type : MySQL Database name : zabbix User : vboxuser Password : changeme Host : localhost Nom du serveur : ZabbixServerLocal Host : localhost Cliquer sur Finish --- XII. Connexion Nom d'utilisateur : Admin Mot de passe : zabbix --- XIII. Premier pas sur Zabbix 1. Ajouter le dépôt Zabbix wget https://repo.zabbix.com/zabbix/7.0/debian/pool/main/z/zabbix-release/zabbix-release_latest+debian12_all.deb sudo dpkg -i zabbix-release_latest+debian12_all.deb sudo apt update 2. Installer l'agent Zabbix sudo apt install zabbix-agent2 3. Configurer l'agent sudo nano /etc/zabbix/zabbix_agent2.conf Server=172.17.4.11 ServerActive=172.17.4.11 Hostname=debian #Nom de la machine cliente, commande hostname 4. Démarrer et activer l'agent sudo systemctl enable zabbix-agent2 sudo systemctl start zabbix-agent2 Vérifier l'état : systemctl status zabbix-agent2 5. Vérifier la communication avec le serveur Zabbix zabbix_get -s IP_du_client -k agent.ping Si tout est OK, vous devriez obtenir : 1 --- Ajout d'un hôte dans l'interface Surveillance → Hôtes → Créer un hôte Nom : debian Template : Linux by Zabbix Agent Groupes : Linux servers Interface : Agent + IP Si tout est correct : L'indicateur ZBX passe en vert."
  },
  {
    "title": "inverser-casse-android.py",
    "path": "termux/inverser-casse-android.py",
    "url": "/android/termux/inverser-casse-android.py",
    "content": "inverser-casse-android.py"
  },
  {
    "title": "inverser-casse-linux.py",
    "path": "astuces/linux/scripts/inverser-casse-linux.py",
    "url": "/portfolio/astuces/linux/scripts/inverser-casse-linux.py",
    "content": "inverser-casse-linux.py"
  },
  {
    "title": "inverser-casse-macos.py",
    "path": "astuces/autres-os/macos/inverser-casse-macos.py",
    "url": "/portfolio/astuces/autres-os/macos/inverser-casse-macos.py",
    "content": "inverser-casse-macos.py"
  },
  {
    "title": "inverser-casse-windows.py",
    "path": "astuces/autres-os/windows/inverser-casse-windows.py",
    "url": "/portfolio/astuces/autres-os/windows/inverser-casse-windows.py",
    "content": "inverser-casse-windows.py"
  },
  {
    "title": "item_application.xml",
    "path": "sources/RechercheApplis/app/src/main/res/layout/item_application.xml",
    "url": "/android/sources/RechercheApplis/app/src/main/res/layout/item_application.xml",
    "content": "item_application.xml"
  },
  {
    "title": "JoystickView.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/JoystickView.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/JoystickView.java",
    "content": "JoystickView.java"
  },
  {
    "title": "JsBarcode.all.min.js",
    "path": "libs/codes-qr-barres/JsBarcode.all.min.js",
    "url": "/outils/libs/codes-qr-barres/JsBarcode.all.min.js",
    "content": "JsBarcode.all.min.js"
  },
  {
    "title": "jszip.min.js",
    "path": "libs/jszip.min.js",
    "url": "/outils/libs/jszip.min.js",
    "content": "jszip.min.js"
  },
  {
    "title": "libjpgt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/libjpgt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/libjpgt.so",
    "content": "libjpgt.so"
  },
  {
    "title": "libjpgt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/libjpgt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/libjpgt.so",
    "content": "libjpgt.so"
  },
  {
    "title": "libjpgt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86/libjpgt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86/libjpgt.so",
    "content": "libjpgt.so"
  },
  {
    "title": "libjpgt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/libjpgt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/libjpgt.so",
    "content": "libjpgt.so"
  },
  {
    "title": "liblept.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/liblept.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/liblept.so",
    "content": "liblept.so"
  },
  {
    "title": "liblept.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/liblept.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/liblept.so",
    "content": "liblept.so"
  },
  {
    "title": "liblept.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86/liblept.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86/liblept.so",
    "content": "liblept.so"
  },
  {
    "title": "liblept.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/liblept.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/liblept.so",
    "content": "liblept.so"
  },
  {
    "title": "libpngt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/libpngt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/libpngt.so",
    "content": "libpngt.so"
  },
  {
    "title": "libpngt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/libpngt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/libpngt.so",
    "content": "libpngt.so"
  },
  {
    "title": "libpngt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86/libpngt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86/libpngt.so",
    "content": "libpngt.so"
  },
  {
    "title": "libpngt.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/libpngt.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/libpngt.so",
    "content": "libpngt.so"
  },
  {
    "title": "libtess.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/libtess.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/arm64-v8a/libtess.so",
    "content": "libtess.so"
  },
  {
    "title": "libtess.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/libtess.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/armeabi-v7a/libtess.so",
    "content": "libtess.so"
  },
  {
    "title": "libtess.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86/libtess.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86/libtess.so",
    "content": "libtess.so"
  },
  {
    "title": "libtess.so",
    "path": "sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/libtess.so",
    "url": "/android/sources/ExtracteurTexte/app/src/main/jniLibs/x86_64/libtess.so",
    "content": "libtess.so"
  },
  {
    "title": "LICENSE",
    "path": "LICENSE",
    "url": "/android/LICENSE",
    "content": "LICENSE"
  },
  {
    "title": "LICENSE",
    "path": "LICENSE",
    "url": "/outils/LICENSE",
    "content": "LICENSE"
  },
  {
    "title": "LICENSE",
    "path": "LICENSE",
    "url": "/portfolio/LICENSE",
    "content": "LICENSE"
  },
  {
    "title": "logo.svg",
    "path": "logo.svg",
    "url": "/portfolio/logo.svg",
    "content": "logo.svg"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/Arbo/app/src/main/java/com/gabriel/arbo/MainActivity.java",
    "url": "/android/sources/Arbo/app/src/main/java/com/gabriel/arbo/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/Calendrier/app/src/main/java/com/gabriel/calendrier/MainActivity.java",
    "url": "/android/sources/Calendrier/app/src/main/java/com/gabriel/calendrier/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/ClavierBluetooth/app/src/main/java/com/gabriel/clavierbluetooth/MainActivity.java",
    "url": "/android/sources/ClavierBluetooth/app/src/main/java/com/gabriel/clavierbluetooth/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/MainActivity.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/MainActivity.java",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/java/com/gabriel/extracteurcouleurs/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/MainActivity.java",
    "url": "/android/sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/Indexeur/app/src/main/java/com/gabriel/indexeur/MainActivity.java",
    "url": "/android/sources/Indexeur/app/src/main/java/com/gabriel/indexeur/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/MainActivity.java",
    "url": "/android/sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/RechercheApplis/app/src/main/java/com/gabriel/rechercheapplis/MainActivity.java",
    "url": "/android/sources/RechercheApplis/app/src/main/java/com/gabriel/rechercheapplis/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/SaveFile/app/src/main/java/com/gabriel/savefile/MainActivity.java",
    "url": "/android/sources/SaveFile/app/src/main/java/com/gabriel/savefile/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/SelecteurDeCouleur/app/src/main/java/com/gabriel/selecteurdecouleur/MainActivity.java",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/java/com/gabriel/selecteurdecouleur/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/MainActivity.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/MainActivity.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/MainActivity.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "MainActivity.java",
    "path": "sources/tableauascii/app/src/main/java/com/gabriel/tableauascii/MainActivity.java",
    "url": "/android/sources/tableauascii/app/src/main/java/com/gabriel/tableauascii/MainActivity.java",
    "content": "MainActivity.java"
  },
  {
    "title": "maison_flottante_20261006.png",
    "path": "minecraft/monde_20261006/maison_flottante_20261006.png",
    "url": "/photos360/minecraft/monde_20261006/maison_flottante_20261006.png",
    "content": "maison_flottante_20261006.png"
  },
  {
    "title": "maison_flottante_20261024.png",
    "path": "minecraft/monde_20261006/maison_flottante_20261024.png",
    "url": "/photos360/minecraft/monde_20261006/maison_flottante_20261024.png",
    "content": "maison_flottante_20261024.png"
  },
  {
    "title": "maison_flottante_toit_20261017.png",
    "path": "minecraft/monde_20261006/maison_flottante_toit_20261017.png",
    "url": "/photos360/minecraft/monde_20261006/maison_flottante_toit_20261017.png",
    "content": "maison_flottante_toit_20261017.png"
  },
  {
    "title": "maj-guacamole-avec-jdbc-vers-1.6.0.txt",
    "path": "stage-bts2/maj-guacamole-avec-jdbc-vers-1.6.0.txt",
    "url": "/portfolio/stage-bts2/maj-guacamole-avec-jdbc-vers-1.6.0.txt",
    "content": "maj-guacamole-avec-jdbc-vers-1.6.0.txt Mettre à jour Guacamole vers 1.6.0 # 1. Arrêter les services sudo systemctl stop tomcat9 guacd # 2. Mettre à jour Guacamole Server cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/source/guacamole-server-1.6.0.tar.gz tar -xvzf guacamole-server-1.6.0.tar.gz cd guacamole-server-1.6.0 ./configure make sudo make install sudo ldconfig # 3. Mettre à jour le client web sudo rm /opt/tomcat9/webapps/guacamole.war sudo rm -rf /opt/tomcat9/webapps/guacamole cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/binary/guacamole-1.6.0.war sudo mv guacamole-1.6.0.war /opt/tomcat9/webapps/guacamole.war # 4. Mettre à jour l'extension JDBC cd /tmp wget https://downloads.apache.org/guacamole/1.6.0/binary/guacamole-auth-jdbc-1.6.0.tar.gz tar -xvzf guacamole-auth-jdbc-1.6.0.tar.gz sudo cp guacamole-auth-jdbc-1.6.0/mysql/guacamole-auth-jdbc-mysql-1.6.0.jar /etc/guacamole/extensions/ # 5. Migrer la base MySQL si nécessaire sudo mysql GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, ALTER, INDEX, REFERENCES, TRIGGER ON guacadb.* TO 'guaca_nachos'@'localhost'; FLUSH PRIVILEGES; cat guacamole-auth-jdbc-1.6.0/mysql/schema/upgrade/*.sql | mysql -u guaca_nachos -p guacadb Ou appliquer la mise à jour MySQL cd guacamole-auth-jdbc-1.6.0/mysql/schema/ mysql -u guaca_nachos -p guacadb < upgrade/upgrade-pre-1.6.0.sql mysql -u guaca_nachos -p guacadb < upgrade/upgrade-1.6.0.sql # 6. Redémarrer les services sudo systemctl daemon-reexec sudo systemctl restart guacd sudo systemctl restart tomcat9"
  },
  {
    "title": "majuscule-android.py",
    "path": "termux/majuscule-android.py",
    "url": "/android/termux/majuscule-android.py",
    "content": "majuscule-android.py"
  },
  {
    "title": "majuscule-linux.py",
    "path": "astuces/linux/scripts/majuscule-linux.py",
    "url": "/portfolio/astuces/linux/scripts/majuscule-linux.py",
    "content": "majuscule-linux.py"
  },
  {
    "title": "majuscule-macos.py",
    "path": "astuces/autres-os/macos/majuscule-macos.py",
    "url": "/portfolio/astuces/autres-os/macos/majuscule-macos.py",
    "content": "majuscule-macos.py"
  },
  {
    "title": "majuscule-windows.py",
    "path": "astuces/autres-os/windows/majuscule-windows.py",
    "url": "/portfolio/astuces/autres-os/windows/majuscule-windows.py",
    "content": "majuscule-windows.py"
  },
  {
    "title": "make-arbo.py",
    "path": "make-arbo.py",
    "url": "/android/make-arbo.py",
    "content": "make-arbo.py"
  },
  {
    "title": "make-arbo.py",
    "path": "make-arbo.py",
    "url": "/ocr/make-arbo.py",
    "content": "make-arbo.py"
  },
  {
    "title": "make-arbo.py",
    "path": "make-arbo.py",
    "url": "/outils/make-arbo.py",
    "content": "make-arbo.py"
  },
  {
    "title": "make-arbo.py",
    "path": "make-arbo.py",
    "url": "/portfolio/make-arbo.py",
    "content": "make-arbo.py"
  },
  {
    "title": "make-photo360.js.py",
    "path": "make-photo360.js.py",
    "url": "/photos360/make-photo360.js.py",
    "content": "make-photo360.js.py"
  },
  {
    "title": "make-search-index-global.py",
    "path": "make-search-index-global.py",
    "url": "/make-search-index-global.py",
    "content": "make-search-index-global.py"
  },
  {
    "title": "make-search-index.html",
    "path": "make-search-index.html",
    "url": "/outils/make-search-index.html",
    "content": "make-search-index.html Générateur d'index de recherche Générateur d'index de recherche Copier"
  },
  {
    "title": "make-search-index.py",
    "path": "make-search-index.py",
    "url": "/portfolio/make-search-index.py",
    "content": "make-search-index.py"
  },
  {
    "title": "markdown.html",
    "path": "markdown.html",
    "url": "/outils/markdown.html",
    "content": "markdown.html Markdown Markdown h1 h2 h3 h4 h5 h6 | Gras Italique Barré | Code Bloc | Liste Liste num \">Citation hr | Lien Image Copier"
  },
  {
    "title": "method.xml",
    "path": "sources/Clavier/app/src/main/res/xml/method.xml",
    "url": "/android/sources/Clavier/app/src/main/res/xml/method.xml",
    "content": "method.xml"
  },
  {
    "title": "mine_20261010.png",
    "path": "minecraft/monde_20261006/mine_20261010.png",
    "url": "/photos360/minecraft/monde_20261006/mine_20261010.png",
    "content": "mine_20261010.png"
  },
  {
    "title": "minecraft.json",
    "path": "applications/actions-clavier-gaming/minecraft.json",
    "url": "/android/applications/actions-clavier-gaming/minecraft.json",
    "content": "minecraft.json"
  },
  {
    "title": "minuscule-android.py",
    "path": "termux/minuscule-android.py",
    "url": "/android/termux/minuscule-android.py",
    "content": "minuscule-android.py"
  },
  {
    "title": "minuscule-linux.py",
    "path": "astuces/linux/scripts/minuscule-linux.py",
    "url": "/portfolio/astuces/linux/scripts/minuscule-linux.py",
    "content": "minuscule-linux.py"
  },
  {
    "title": "minuscule-macos.py",
    "path": "astuces/autres-os/macos/minuscule-macos.py",
    "url": "/portfolio/astuces/autres-os/macos/minuscule-macos.py",
    "content": "minuscule-macos.py"
  },
  {
    "title": "minuscule-windows.py",
    "path": "astuces/autres-os/windows/minuscule-windows.py",
    "url": "/portfolio/astuces/autres-os/windows/minuscule-windows.py",
    "content": "minuscule-windows.py"
  },
  {
    "title": "mots-de-passes.txt",
    "path": "bts/mots-de-passes.txt",
    "url": "/portfolio/bts/mots-de-passes.txt",
    "content": "mots-de-passes.txt MOTS DE PASSES glpi : vboxuser/changeme Interface web : glpi/glpi MariaDB : glpigw/GabrielWissamSQLGLPI zabbix : vboxuser/changeme Interface web : Admin/zabbix MariaDB : vboxuser/changeme haproxyweb : vboxuser/changeme web1 : vboxuser/changeme web2 : vboxuser/changeme MariaDB : root/changeme phpmyadmin/changeme WinServer2025 : Administrateur/Groupe4Win2025 DSRM : groupe4@2025 fog : fog/changeme Interface web : fog/password vmmaster : vboxuser/changeme guacamole : vboxuser/changeme mysql-database: guacadb mysql-username: gabriel mysql-password: changeme Interface web : guacadmin/guacadmin"
  },
  {
    "title": "multitache.txt",
    "path": "astuces/linux/multitache.txt",
    "url": "/portfolio/astuces/linux/multitache.txt",
    "content": "multitache.txt Pour changer la rotation d'écran tout en gardant les bonnes positions pour l'écran tactile sur XFCE : (GNOME ou KDE n'ont pas besoin de ces scripts, aller dans les paramètres suffit.) Vous pouvez exécuter un des scripts rotate-X.sh, télécharger dans Script → change-rotation.zip Avant de l'éxécuter, il faut trouver le nom du SCREEN et TOUCH. Trouver le nom de l'écran (SCREEN) : xrandr --query Vous verrez une ligne comme eDP-1 connected ... Quelques exemples : eDP-1, eDP-0, eDP, LVDS-1, LVDS Trouver le nom du/des périphérique(s) tactile(s) (TOUCH) : xinput list Vous devez repérer votre écran tactile, parfois dans Virtual core pointer Exemple : ELAN9009:00 04F3:2EC1 Pour exécuter les scripts : Ouvrir le terminal dans le dossier contenant les scripts chmod +x rotate-*.sh Vous pouvez ajouter les fichiers à votre barre d'outils ou raccourcis clavier. Lors de la déconnexion/arrêt/redémarrage, tout redevient à la normale. --- Rendre une fenetre transparente (Fonctionne aussi bien sur XFCE, GNOME, KDE et la plupart des environnements X11) Télécharger dans Script → tansparence20.sh et opaque.sh Ouvrir le terminal dans le dossier contenant les scripts chmod +x transparence20.sh chmod +x opaque.sh Vous pouvez ajouter les fichiers à votre barre d'outils ou raccourcis clavier. --- Lancer Firefox en mode multitouch (X11 / Xorg) : Commande : env MOZ_USE_XINPUT2=1 firefox"
  },
  {
    "title": "multitouch.js",
    "path": "multitouch.js",
    "url": "/outils/multitouch.js",
    "content": "multitouch.js"
  },
  {
    "title": "NanoHTTPD.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/NanoHTTPD.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/NanoHTTPD.java",
    "content": "NanoHTTPD.java"
  },
  {
    "title": "NanoHTTPD.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/NanoHTTPD.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/NanoHTTPD.java",
    "content": "NanoHTTPD.java"
  },
  {
    "title": "nether_20261014.png",
    "path": "minecraft/monde_20261006/nether_20261014.png",
    "url": "/photos360/minecraft/monde_20261006/nether_20261014.png",
    "content": "nether_20261014.png"
  },
  {
    "title": "nettoyer-linux.txt",
    "path": "astuces/linux/nettoyer-linux.txt",
    "url": "/portfolio/astuces/linux/nettoyer-linux.txt",
    "content": "nettoyer-linux.txt # Guide complet de nettoyage MX Linux *(Flatpak, APT, Steam, caches, noyaux)* ## 1. Vérifier l'espace utilisé dans /var Pour comprendre ce qui prend de la place : sudo du -sh /var/* | sort -h Le plus souvent, le dossier lourd est : /var/lib C'est normal : Flatpak stocke tout ici. --- # 2. Nettoyage Flatpak ## 2.1. Supprimer les runtimes inutilisés Flatpak garde des dépendances même après désinstallation d'applis (ex : Steam). Nettoyer : flatpak uninstall --unused --- ## 2.2. Nettoyer le dépôt OSTree (repo) C'est là que Steam laisse le plus de traces. sudo flatpak repair Cela supprime les objets inutiles dans : /var/lib/flatpak/repo --- ## 2.3. Vérifier les runtimes encore installés flatpak list --runtime Ce qui reste après nettoyage = utilisé par tes applis actuelles. --- ## 2.4. Supprimer les données utilisateur Flatpak Certaines applis laissent des dossiers dans ton home. Lister : du -sh ~/.var/app/* Supprimer un dossier d'une appli désinstallée : rm -rf ~/.var/app/ID_DE_L_APPLI --- # 3. Suppression complète des traces de Steam Steam en Flatpak laisse des traces à trois endroits. ## 3.1. Runtimes Steam (déjà supprimés par --unused) Steam utilisait Freedesktop 23.08, KDE 5.15, Mesa 23.x, etc. Tu les as déjà supprimés. --- ## 3.2. Données utilisateur Steam Vérifier : du -sh ~/.var/app/* Si tu vois : com.valvesoftware.Steam Supprimer : rm -rf ~/.var/app/com.valvesoftware.Steam --- ## 3.3. Dossiers Steam dans .local/share ou .steam du -sh ~/.local/share/Steam ls -la ~ | grep steam Supprimer si présent : rm -rf ~/.local/share/Steam rm -rf ~/.steam --- # 4. Nettoyage APT (MX Linux) ## 4.1. Voir les paquets orphelins sudo apt autoremove --dry-run Si la liste te semble correcte : sudo apt autoremove --- ## 4.2. Nettoyer le cache APT Voir la taille : du -sh /var/cache/apt/archives Nettoyer : sudo apt clean --- ## 4.3. Vérifier les paquets cassés sudo apt -f install --- # 5. Nettoyage des caches utilisateur (XFCE) Miniatures : rm -rf ~/.cache/thumbnails/* Cache général : rm -rf ~/.cache/* Tout se recrée automatiquement. --- # 6. Nettoyage des dossiers temporaires sudo rm -rf /tmp/* sudo rm -rf /var/tmp/* --- # 7. Vérifier les noyaux Linux inutiles Lister : dpkg --list | grep linux-image MX Linux garde parfois plusieurs noyaux. Tu peux supprimer les anciens, mais jamais le noyau en cours d'utilisation. --- # 8. Vérifier les gros dossiers dans ton home du -sh ~/* | sort -h Permet de repérer : - vidéos lourdes - dossiers oubliés - caches d'applications"
  },
  {
    "title": "OBJLoader.js",
    "path": "libs/visionneuse3d/OBJLoader.js",
    "url": "/outils/libs/visionneuse3d/OBJLoader.js",
    "content": "OBJLoader.js"
  },
  {
    "title": "observatoire_des_makes_20230904_103401.jpg",
    "path": "la_reunion/observatoire_des_makes_20230904_103401.jpg",
    "url": "/photos360/la_reunion/observatoire_des_makes_20230904_103401.jpg",
    "content": "observatoire_des_makes_20230904_103401.jpg"
  },
  {
    "title": "ocr-batch.sh",
    "path": "astuces/linux/scripts/ocr-batch.sh",
    "url": "/portfolio/astuces/linux/scripts/ocr-batch.sh",
    "content": "ocr-batch.sh"
  },
  {
    "title": "ocr-capture.sh",
    "path": "astuces/linux/scripts/ocr-capture.sh",
    "url": "/portfolio/astuces/linux/scripts/ocr-capture.sh",
    "content": "ocr-capture.sh"
  },
  {
    "title": "omggif.js",
    "path": "libs/creer-gif/omggif.js",
    "url": "/outils/libs/creer-gif/omggif.js",
    "content": "omggif.js"
  },
  {
    "title": "Onglet.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/Onglet.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/Onglet.java",
    "content": "Onglet.java"
  },
  {
    "title": "opaque.sh",
    "path": "astuces/linux/scripts/opaque.sh",
    "url": "/portfolio/astuces/linux/scripts/opaque.sh",
    "content": "opaque.sh"
  },
  {
    "title": "OpenAppTile.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/OpenAppTile.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/OpenAppTile.java",
    "content": "OpenAppTile.java"
  },
  {
    "title": "OpenAppTile.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/OpenAppTile.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/OpenAppTile.java",
    "content": "OpenAppTile.java"
  },
  {
    "title": "OptionsStyle.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/OptionsStyle.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/OptionsStyle.java",
    "content": "OptionsStyle.java"
  },
  {
    "title": "OrbitControls.js",
    "path": "libs/visionneuse3d/OrbitControls.js",
    "url": "/outils/libs/visionneuse3d/OrbitControls.js",
    "content": "OrbitControls.js"
  },
  {
    "title": "organigramme-html.html",
    "path": "organigramme-html.html",
    "url": "/outils/organigramme-html.html",
    "content": "organigramme-html.html Organigramme HTML Organigramme HTML Ajouter enfant Ajouter frère ← → ↑ ↓ Édition texte Supprimer | Supprimer image | Texte global Texte sélectionné Fond global Fond sélectionné Fermer OK Effacer style global Effacer style sélectionné Code de l'organigramme Générer le code Copier le code Mettre à jour l'organigramme"
  },
  {
    "title": "Outil.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/Outil.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/Outil.java",
    "content": "Outil.java"
  },
  {
    "title": "OutilHost.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/OutilHost.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/OutilHost.java",
    "content": "OutilHost.java"
  },
  {
    "title": "outils.css",
    "path": "outils.css",
    "url": "/outils/outils.css",
    "content": "outils.css"
  },
  {
    "title": "outils.js",
    "path": "outils.js",
    "url": "/outils/outils.js",
    "content": "outils.js"
  },
  {
    "title": "overcooked.json",
    "path": "applications/actions-clavier-gaming/overcooked.json",
    "url": "/android/applications/actions-clavier-gaming/overcooked.json",
    "content": "overcooked.json"
  },
  {
    "title": "panneau-widgets.apk",
    "path": "applications/panneau-widgets.apk",
    "url": "/android/applications/panneau-widgets.apk",
    "content": "panneau-widgets.apk"
  },
  {
    "title": "Parametres.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/Parametres.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/Parametres.java",
    "content": "Parametres.java"
  },
  {
    "title": "PartageFichiersProvider.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/PartageFichiersProvider.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/PartageFichiersProvider.java",
    "content": "PartageFichiersProvider.java"
  },
  {
    "title": "photos360.js",
    "path": "photos360.js",
    "url": "/photos360/photos360.js",
    "content": "photos360.js"
  },
  {
    "title": "popup.js",
    "path": "popup.js",
    "url": "/outils/popup.js",
    "content": "popup.js"
  },
  {
    "title": "portfolio.css",
    "path": "portfolio.css",
    "url": "/portfolio/portfolio.css",
    "content": "portfolio.css"
  },
  {
    "title": "portfolio.js",
    "path": "portfolio.js",
    "url": "/portfolio/portfolio.js",
    "content": "portfolio.js"
  },
  {
    "title": "preparer-termux.txt",
    "path": "termux/preparer-termux.txt",
    "url": "/android/termux/preparer-termux.txt",
    "content": "preparer-termux.txt 1. Installer Termux et les dépendances 1. Installer Termux ◦ Télécharge Termux 2. Installer Termux:API ◦ Ce paquet permet d'accéder au presse‑papier Android. pkg install termux-api 3. Installer Python ◦ Nécessaire pour exécuter ton script. pkg install python pkg install termux-setup-storage 2. Créer et préparer le script 1. Créer le fichier nano ~/script.py 2. Coller ton script Python 3. Sauvegarder et quitter (Ctrl+O, Enter, puis Ctrl+X). 4. Rendre le script exécutable : chmod +x ~/script.py 3. Créer des shortcuts Widget Android (Termux:Widget) 1. Installe le paquet : pkg install termux-widget 2. Crée le dossier des raccourcis : mkdir -p ~/.shortcuts 3. Copie ton script dedans : cp ~/script.py ~/.shortcuts/ 4. Sur Android, ajoute le widget Termux:Widget sur ton écran d'accueil. Tu verras ton script apparaitre comme un bouton : un simple tap lance la conversion."
  },
  {
    "title": "PressePapiers.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/PressePapiers.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/PressePapiers.java",
    "content": "PressePapiers.java"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/Arbo/app/proguard-rules.pro",
    "url": "/android/sources/Arbo/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/Calendrier/app/proguard-rules.pro",
    "url": "/android/sources/Calendrier/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/Clavier/app/proguard-rules.pro",
    "url": "/android/sources/Clavier/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/ClavierBluetooth/app/proguard-rules.pro",
    "url": "/android/sources/ClavierBluetooth/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/EditeurDeTexte/app/proguard-rules.pro",
    "url": "/android/sources/EditeurDeTexte/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/ExtracteurCouleurs/app/proguard-rules.pro",
    "url": "/android/sources/ExtracteurCouleurs/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/ExtracteurTexte/app/proguard-rules.pro",
    "url": "/android/sources/ExtracteurTexte/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/Indexeur/app/proguard-rules.pro",
    "url": "/android/sources/Indexeur/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/PanneauWidget/app/proguard-rules.pro",
    "url": "/android/sources/PanneauWidget/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/RechercheApplis/app/proguard-rules.pro",
    "url": "/android/sources/RechercheApplis/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/SaveFile/app/proguard-rules.pro",
    "url": "/android/sources/SaveFile/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/SelecteurDeCouleur/app/proguard-rules.pro",
    "url": "/android/sources/SelecteurDeCouleur/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/ServeurHTTP/app/proguard-rules.pro",
    "url": "/android/sources/ServeurHTTP/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/proguard-rules.pro",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/VisionneuseImages/app/proguard-rules.pro",
    "url": "/android/sources/VisionneuseImages/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "proguard-rules.pro",
    "path": "sources/tableauascii/app/proguard-rules.pro",
    "url": "/android/sources/tableauascii/app/proguard-rules.pro",
    "content": "proguard-rules.pro"
  },
  {
    "title": "qrcode.js",
    "path": "libs/codes-qr-barres/qrcode.js",
    "url": "/outils/libs/codes-qr-barres/qrcode.js",
    "content": "qrcode.js"
  },
  {
    "title": "quelques-applications-linux.txt",
    "path": "astuces/linux/quelques-applications-linux.txt",
    "url": "/portfolio/astuces/linux/quelques-applications-linux.txt",
    "content": "quelques-applications-linux.txt Quelques applications : Pdf Arranger Changer l'ordre des pages d'un pdf Okular Visionneuse PDF Recoll Rechercher des documents par leur contenu Local Translate Traducteur hors ligne GoldenDict Lecteur de dictionnaire hors ligne QtQr Générateur de QR Codes Qalculate! Calculatrice scientifique ConvertAll Convertisseur d'unités Geany Éditeur de texte et exécuteur de script Krita Édition photo Gimp Édition photo Gpick Extraire le code couleur à l'écran XnView MP Convertisseur de photos et autres Gthumb Visionneuse de photos sView Visionneuse de photos 360° Kdenlive Montage vidéo HandBrake Compresseur vidéos et audios MeshViewer Visionneuse 3D de fichiers FBX, OBJ, GLTF et GLB Onboard Clavier virtuel SimpleScreenRecorder Enregistreur d'écran"
  },
  {
    "title": "QuickTile.java",
    "path": "sources/Calendrier/app/src/main/java/com/gabriel/calendrier/QuickTile.java",
    "url": "/android/sources/Calendrier/app/src/main/java/com/gabriel/calendrier/QuickTile.java",
    "content": "QuickTile.java"
  },
  {
    "title": "QuickTile.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/QuickTile.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/QuickTile.java",
    "content": "QuickTile.java"
  },
  {
    "title": "QuickTile.java",
    "path": "sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/QuickTile.java",
    "url": "/android/sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/QuickTile.java",
    "content": "QuickTile.java"
  },
  {
    "title": "QuickTile.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/QuickTile.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/QuickTile.java",
    "content": "QuickTile.java"
  },
  {
    "title": "QuickTile.java",
    "path": "sources/tableauascii/app/src/main/java/com/gabriel/tableauascii/QuickTile.java",
    "url": "/android/sources/tableauascii/app/src/main/java/com/gabriel/tableauascii/QuickTile.java",
    "content": "QuickTile.java"
  },
  {
    "title": "QuickTileNormal.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/QuickTileNormal.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/QuickTileNormal.java",
    "content": "QuickTileNormal.java"
  },
  {
    "title": "QuickTileNormal.java",
    "path": "sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/QuickTileNormal.java",
    "url": "/android/sources/PanneauWidget/app/src/main/java/com/gabriel/panneauwidget/QuickTileNormal.java",
    "content": "QuickTileNormal.java"
  },
  {
    "title": "QuickTileNormal.java",
    "path": "sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/QuickTileNormal.java",
    "url": "/android/sources/VisionneuseImages/app/src/main/java/com/gabriel/visionneuseimages/QuickTileNormal.java",
    "content": "QuickTileNormal.java"
  },
  {
    "title": "ravine_blanche_20261004_131931.jpg",
    "path": "la_reunion/ravine_blanche_20261004_131931.jpg",
    "url": "/photos360/la_reunion/ravine_blanche_20261004_131931.jpg",
    "content": "ravine_blanche_20261004_131931.jpg"
  },
  {
    "title": "README.md",
    "path": "README.md",
    "url": "/android/README.md",
    "content": "README.md"
  },
  {
    "title": "README.md",
    "path": "README.md",
    "url": "/portfolio/README.md",
    "content": "README.md"
  },
  {
    "title": "recherche-applis.apk",
    "path": "applications/recherche-applis.apk",
    "url": "/android/applications/recherche-applis.apk",
    "content": "recherche-applis.apk"
  },
  {
    "title": "Recherche.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/Recherche.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/Recherche.java",
    "content": "Recherche.java"
  },
  {
    "title": "redimensionner-images.html",
    "path": "redimensionner-images.html",
    "url": "/outils/redimensionner-images.html",
    "content": "redimensionner-images.html Redimensionner images Redimensionner images Effacer tout Options Pixels Pourcentage Largeur : px Hauteur : px Conserver les proportions de l'image Pourcentage : % Conserver les métadonnées compatibles Format de sortie : JPG PNG WebP Qualité : 92 % Redimensionner et télécharger ZIP Bibliothèque ZIP https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js - MIT or GPLv3 - Stuart Knightley"
  },
  {
    "title": "regle.css",
    "path": "extensions/dessin-png/regle.css",
    "url": "/outils/extensions/dessin-png/regle.css",
    "content": "regle.css"
  },
  {
    "title": "regle.js",
    "path": "extensions/dessin-png/regle.js",
    "url": "/outils/extensions/dessin-png/regle.js",
    "content": "regle.js"
  },
  {
    "title": "remplacer-texte.html",
    "path": "remplacer-texte.html",
    "url": "/outils/remplacer-texte.html",
    "content": "remplacer-texte.html Remplacer texte Remplacer texte Options Désactivé minuscule MAJUSCULE iNVERSER CASSE Sans accents Espaces en _ Guillemets → \" Demi-guillemets → ' Décocher tout Ajouter en début de ligne : > ou - \"> Ajouter en fin de ligne : Supprimer en début de ligne : > ou - \"> Supprimer en fin de ligne : Ajouter un remplacement Ignorer casse Effacer préfixes/suffixes et remplacements Exporter Importer Valider l'import Copier Traitement par lots Télécharger tout en ZIP Suffixe fichiers : Bibliothèque ZIP https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js - MIT or GPLv3 - Stuart Knightley Source Appliquer Effacer tout Résultat Copier Lignes : 0, Mots : 0, Caractères : 0"
  },
  {
    "title": "Response.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/Response.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/Response.java",
    "content": "Response.java"
  },
  {
    "title": "Response.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/Response.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/Response.java",
    "content": "Response.java"
  },
  {
    "title": "ResultatDicteeReceiver.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/ResultatDicteeReceiver.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/ResultatDicteeReceiver.java",
    "content": "ResultatDicteeReceiver.java"
  },
  {
    "title": "routeur-et-switch.txt",
    "path": "bts/routeur-et-switch.txt",
    "url": "/portfolio/bts/routeur-et-switch.txt",
    "content": "routeur-et-switch.txt ============================================================ DOCUMENTATION TECHNIQUE - CONFIGURATION SWITCH & ROUTEUR ============================================================ 1. CONFIGURATION INITIALE ------------------------- - Définition du hostname. - Désactivation des services inutiles (service pad, password-encryption). - Activation des timestamps pour logs. - Configuration SNMP (switch + routeur). ============================================================ 2. CONFIGURATION DU SWITCH ============================================================ 2.1 VLANs --------- VLAN 100 : utilisateurs (ports Fa0/1 à Fa0/12) VLAN 200 : utilisateurs (ports Fa0/13 à Fa0/24) VLAN 300 : VLAN natif du trunk VLAN 24 : réseau Proxmox (172.17.4.0/24) 2.2 Affectation des ports ------------------------- Fa0/1 → VLAN 100 Fa0/2 → VLAN 100 ... Fa0/12 → VLAN 100 Fa0/13 → VLAN 200 ... Fa0/24 → VLAN 200 2.3 Trunk vers le routeur (Gi0/1) --------------------------------- - Mode trunk forcé - VLAN natif : 300 - VLANs autorisés : 24, 100, 200, 300 - PortFast trunk activé 2.4 Interfaces VLAN (SVI) ------------------------- VLAN1 : 192.168.1.2/24 VLAN24 : 172.17.4.2/24 VLAN100 : 192.168.100.2/24 VLAN200 : no ip VLAN300 : no ip 2.5 Passerelle par défaut ------------------------- ip default-gateway 192.168.100.254 2.6 SNMP -------- - Groupe SNMP v3 : ZBXGRP - Vue SNMP : ZBXVIEW (iso included) - Contact : admin@groupe4.lan - Localisation : groupe4-switch ============================================================ 3. CONFIGURATION DU ROUTEUR ============================================================ 3.1 DHCP -------- Pools configurés : - VLAN100 : 192.168.100.0/24 - VLAN200 : 192.168.101.0/24 - VLAN300 : 192.168.102.0/24 - VLAN24 : 172.17.4.0/24 Adresses exclues : - 192.168.100.1 → 192.168.100.20 - 192.168.101.1 → 192.168.101.20 - 192.168.102.1 → 192.168.102.20 - 172.17.4.1 → 172.17.4.20 + 172.17.4.254 3.2 Interfaces et sous-interfaces --------------------------------- Gi0/0 : WAN (172.16.1.244/23) → NAT outside Gi0/0.24 : VLAN 24 (172.17.4.254/24) Gi0/1.100 : VLAN 100 (192.168.100.254/24) Gi0/1.200 : VLAN 200 (192.168.101.254/24) Gi0/1.300 : VLAN 300 (192.168.102.254/24, native) 3.3 NAT ------- ip nat inside source list 10 interface Gi0/0 overload Inside : - Gi0/0.24 - Gi0/1.100 - Gi0/1.200 - Gi0/1.300 Outside : - Gi0/0 3.4 Route par défaut -------------------- ip route 0.0.0.0 0.0.0.0 172.16.1.254 3.5 SNMP -------- - Groupe SNMP v3 : ZBXGRP - Communauté RO : zabbix-snmp - Hôte SNMP : 172.17.4.11 ============================================================ 4. ACL (LISTES DE CONTRÔLE D’ACCÈS) ============================================================ ACL 10 → utilisée pour le NAT (PAT) ----------------------------------- access-list 10 permit 192.168.100.0 0.0.0.255 access-list 10 permit 192.168.101.0 0.0.0.255 access-list 10 permit 192.168.102.0 0.0.0.255 access-list 10 permit 172.17.4.0 0.0.0.255 Rôle : - Autorise les réseaux internes à être traduits par NAT. - Permet l’accès Internet pour tous les VLANs. - Ne filtre pas le trafic inter-VLAN (pas une ACL de sécurité). ============================================================ 5. FONCTIONNEMENT GLOBAL ============================================================ - Le switch segmente le réseau en VLANs. - Le trunk transporte les VLANs vers le routeur. - Le routeur effectue : * Routage inter-VLAN * DHCP pour chaque VLAN * NAT vers Internet * Supervision SNMP - L’ACL 10 définit quels réseaux peuvent sortir vers Internet. ============================================================ 6. RÉSUMÉ RAPIDE ============================================================ - VLANs configurés et ports affectés. - Trunk opérationnel. - Sous-interfaces router-on-a-stick fonctionnelles. - DHCP OK. - NAT + ACL OK. - SNMP configuré sur les deux équipements."
  },
  {
    "title": "routeur.jpg",
    "path": "bts/routeur.jpg",
    "url": "/portfolio/bts/routeur.jpg",
    "content": "routeur.jpg"
  },
  {
    "title": "routeur.txt",
    "path": "bts/routeur.txt",
    "url": "/portfolio/bts/routeur.txt",
    "content": "routeur.txt Router#show run Building configuration... Current configuration : 3476 bytes ! ! Last configuration change at 05:52:04 UTC Tue Apr 21 2026 ! NVRAM config last updated at 05:26:39 UTC Tue Apr 21 2026 ! NVRAM config last updated at 05:26:39 UTC Tue Apr 21 2026 version 15.1 service timestamps debug datetime msec service timestamps log datetime msec no service password-encryption ! hostname Router ! boot-start-marker boot system flash c2900-universalk9-mz.SPA.151-4.M4.bin boot-end-marker ! ! ! no aaa new-model ! ! no ipv6 cef ip source-route ip cef ! ! ! ip dhcp excluded-address 192.168.100.1 192.168.100.20 ip dhcp excluded-address 192.168.101.1 192.168.101.20 ip dhcp excluded-address 192.168.102.1 192.168.102.20 ip dhcp excluded-address 172.17.4.1 172.17.4.20 ip dhcp excluded-address 172.17.4.254 ! ip dhcp pool vlan100 network 192.168.100.0 255.255.255.0 default-router 192.168.100.254 dns-server 8.8.8.8 8.8.4.4 ! ip dhcp pool vlan200 network 192.168.101.0 255.255.255.0 default-router 192.168.101.254 dns-server 8.8.8.8 8.8.4.4 ! ip dhcp pool vlan300 network 192.168.102.0 255.255.255.0 default-router 192.168.102.254 dns-server 8.8.8.8 8.8.4.4 ! ip dhcp pool vlan24 network 172.17.4.0 255.255.255.0 default-router 172.17.4.254 dns-server 8.8.8.8 ! ! ! multilink bundle-name authenticated ! ! crypto pki token default removal timeout 0 ! ! license udi pid CISCO2901/K9 sn FCZ1708C3JR ! ! ! redundancy ! ! ! ! ip ssh time-out 60 ip ssh version 2 ! ! ! ! ! ! ! interface Loopback0 ip address 192.168.5.1 255.255.255.255 ! interface Embedded-Service-Engine0/0 no ip address shutdown ! interface GigabitEthernet0/0 description WAN + VLAN trunk fusionnC) ip address 172.16.1.244 255.255.254.0 ip nat outside ip virtual-reassembly in duplex auto speed auto ! interface GigabitEthernet0/0.24 description Flux Proxmox encapsulation dot1Q 24 ip address 172.17.4.254 255.255.255.0 ip nat inside ip virtual-reassembly in ! interface GigabitEthernet0/1 no ip address duplex auto speed auto ! interface GigabitEthernet0/1.100 encapsulation dot1Q 100 ip address 192.168.100.254 255.255.255.0 ip nat inside ip virtual-reassembly in ! interface GigabitEthernet0/1.200 encapsulation dot1Q 200 ip address 192.168.101.254 255.255.255.0 ip nat inside ip virtual-reassembly in ! interface GigabitEthernet0/1.300 encapsulation dot1Q 300 native ip address 192.168.102.254 255.255.255.0 ip nat inside ip virtual-reassembly in ! interface Serial0/0/0 no ip address ip virtual-reassembly in shutdown no fair-queue clock rate 2000000 ! interface Serial0/0/1 no ip address shutdown clock rate 2000000 ! ip forward-protocol nd ! no ip http server no ip http secure-server ! ip nat inside source list 10 interface GigabitEthernet0/0 overload ip route 0.0.0.0 0.0.0.0 172.16.1.254 ! access-list 10 permit 192.168.100.0 0.0.0.255 access-list 10 permit 192.168.101.0 0.0.0.255 access-list 10 permit 192.168.102.0 0.0.0.255 access-list 10 permit 172.17.4.0 0.0.0.255 ! ! ! ! ! snmp-server group ZBXGRP v3 priv read ZBXVIEW snmp-server view ZBXVIEW iso included snmp-server community zabbix-snmp RO snmp-server ifindex persist snmp-server location Groupe4 snmp-server contact admin@groupe4.lan snmp-server host 172.17.4.11 private ! control-plane ! ! ! line con 0 line aux 0 line 2 no activation-character no exec transport preferred none transport input all transport output pad telnet rlogin lapb-ta mop udptn v120 ssh stopbits 1 line vty 0 4 login transport input all ! scheduler allocate 20000 1000 end"
  },
  {
    "title": "schema-infrastructure.png",
    "path": "bts/schema-infrastructure.png",
    "url": "/portfolio/bts/schema-infrastructure.png",
    "content": "schema-infrastructure.png"
  },
  {
    "title": "selecteur-couleur.apk",
    "path": "applications/selecteur-couleur.apk",
    "url": "/android/applications/selecteur-couleur.apk",
    "content": "selecteur-couleur.apk"
  },
  {
    "title": "selecteur-couleur.html",
    "path": "selecteur-couleur.html",
    "url": "/outils/selecteur-couleur.html",
    "content": "selecteur-couleur.html Sélecteur couleur Sélecteur couleur ← → ↑ ↓ Teinte (H) Alpha Alpha : Alpha (champ) : HEX : Copier RGB : Copier HSL : Copier HSV : Copier"
  },
  {
    "title": "selecteur-couleur.jpg",
    "path": "applications/selecteur-couleur.jpg",
    "url": "/android/applications/selecteur-couleur.jpg",
    "content": "selecteur-couleur.jpg"
  },
  {
    "title": "server-wifi-clavier.bat",
    "path": "applications/server-wifi-clavier/server-wifi-clavier.bat",
    "url": "/android/applications/server-wifi-clavier/server-wifi-clavier.bat",
    "content": "server-wifi-clavier.bat"
  },
  {
    "title": "server-wifi-clavier.bat - Raccourci.lnk",
    "path": "applications/server-wifi-clavier/server-wifi-clavier.bat - Raccourci.lnk",
    "url": "/android/applications/server-wifi-clavier/server-wifi-clavier.bat - Raccourci.lnk",
    "content": "server-wifi-clavier.bat - Raccourci.lnk"
  },
  {
    "title": "server-wifi-clavier.py",
    "path": "applications/server-wifi-clavier/server-wifi-clavier.py",
    "url": "/android/applications/server-wifi-clavier/server-wifi-clavier.py",
    "content": "server-wifi-clavier.py"
  },
  {
    "title": "ServerService.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerService.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerService.java",
    "content": "ServerService.java"
  },
  {
    "title": "ServerService.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerService.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerService.java",
    "content": "ServerService.java"
  },
  {
    "title": "ServerState.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerState.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerState.java",
    "content": "ServerState.java"
  },
  {
    "title": "ServerState.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerState.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerState.java",
    "content": "ServerState.java"
  },
  {
    "title": "ServerTile.java",
    "path": "sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerTile.java",
    "url": "/android/sources/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerTile.java",
    "content": "ServerTile.java"
  },
  {
    "title": "ServerTile.java",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerTile.java",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/java/com/gabriel/serveurhttp/ServerTile.java",
    "content": "ServerTile.java"
  },
  {
    "title": "serveur-http-android4.apk",
    "path": "applications/serveur-http-android4.apk",
    "url": "/android/applications/serveur-http-android4.apk",
    "content": "serveur-http-android4.apk"
  },
  {
    "title": "serveur-http.apk",
    "path": "applications/serveur-http.apk",
    "url": "/android/applications/serveur-http.apk",
    "content": "serveur-http.apk"
  },
  {
    "title": "serveur-http.jpg",
    "path": "applications/serveur-http.jpg",
    "url": "/android/applications/serveur-http.jpg",
    "content": "serveur-http.jpg"
  },
  {
    "title": "settings.gradle",
    "path": "sources/Arbo/settings.gradle",
    "url": "/android/sources/Arbo/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/Calendrier/settings.gradle",
    "url": "/android/sources/Calendrier/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/Clavier/settings.gradle",
    "url": "/android/sources/Clavier/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/ClavierBluetooth/settings.gradle",
    "url": "/android/sources/ClavierBluetooth/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/EditeurDeTexte/settings.gradle",
    "url": "/android/sources/EditeurDeTexte/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/ExtracteurCouleurs/settings.gradle",
    "url": "/android/sources/ExtracteurCouleurs/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/ExtracteurTexte/settings.gradle",
    "url": "/android/sources/ExtracteurTexte/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/Indexeur/settings.gradle",
    "url": "/android/sources/Indexeur/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/PanneauWidget/settings.gradle",
    "url": "/android/sources/PanneauWidget/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/RechercheApplis/settings.gradle",
    "url": "/android/sources/RechercheApplis/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/SaveFile/settings.gradle",
    "url": "/android/sources/SaveFile/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/SelecteurDeCouleur/settings.gradle",
    "url": "/android/sources/SelecteurDeCouleur/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/ServeurHTTP/settings.gradle",
    "url": "/android/sources/ServeurHTTP/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/settings.gradle",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/VisionneuseImages/settings.gradle",
    "url": "/android/sources/VisionneuseImages/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "settings.gradle",
    "path": "sources/tableauascii/settings.gradle",
    "url": "/android/sources/tableauascii/settings.gradle",
    "content": "settings.gradle"
  },
  {
    "title": "skin-minecraft.html",
    "path": "skin-minecraft.html",
    "url": "/outils/skin-minecraft.html",
    "content": "skin-minecraft.html Skin Minecraft Fichier Fichier Télécharger PNG Partager PNG Effacer tout Fermer Pinceau Pinceau Couleur Pipette Couleur Gomme Arc-en-ciel Tracer Ligne Remplir Fermer Sélection Sélection Copier / miroir Gauche / haut Déplacer Pivoter 90° Inverser H Inverser V Fermer Annuler Rétablir Options Options Grille Fond : Loupe Zoom modèle 3D : Fermer Tracer | x : -, y : - ▲ Skin Minecraft (canvas 2D, sans WebGL) Fermer Rotation auto Tourner Glisser Recentrer Membres écartés"
  },
  {
    "title": "stages.html",
    "path": "stages.html",
    "url": "/portfolio/stages.html",
    "content": "stages.html Stages ≡ Accueil BTS Stages Astuces Stages Collège Bory de Saint-Vincent Ferme équestre de Saint-Philippe Jour Tâches observées ou effectuées Matériaux/Outils utilisés Autonomie Mardi 15 décembre 2020 nettoyer étriers, peigner cheval, observer mon tuteur savon, cuir, éponge, graisse, peignes aide partielle Mercredi 16 décembre 2020 démêler fil, passer le balais, nettoyer selle, ranger piquets savon, cuir, éponge, graisse, balais aide partielle Jeudi 17 décembre 2020 nettoyer abreuvoirs éponge, gros seau aide partielle Vendredi 18 décembre 2020 brosser poney, balayer, monter sur poney brosses, balais, selle, étrier aide partielle Lycée de Vincendo Muta Optique Lundi 24 janvier 2022 : On m'a montré les différents linéaires. À l'entrée à gauche, il y a les solaires avec les rapels de marques au dessus. Il y a aussi le côté enfant, le côté mixte à droite. Et il reste le côté homme et le côté femme. Au fond du magasin il y a les toilettes avec un tableau d'acuité visuelle sur la porte. Juste à côté il y a l'atelier et la salle de repos. Sur le contoir, il y a tous les produits d'entretien pour lentilles et lunettes, il y a les piles auditives et les cordons. Il y a des étuis et des montures dans les tiroirs. Le montage est centralisé à Sainte-Marie. Mardi 25 janvier 2022 : On m'a mit un badge. J'ai regardé quelqu'un parler avec un client et après elle à rhabillé la monture plastique, puis elle l'a nettoyé. Elle a renseigné un client sur ses droits. J'ai revissé la branche, puis j'ai nettoyé les verres. J'ai fait le pointage de la péniche et j'ai appelé le client. J'ai rangé les montures. Mercredi 26 janvier 2022 : J'ai changé les verres d'une monture plastique, puis je l'ai netttoyé. J'ai plié des carnets de vue. J'ai aidé un client à choisir une monture. J'ai rangé les montures. Jeudi 27 janvier 2022 : J'ai changé le verre de la monture métal et rhabillé. J'ai changé le verre de la monture nylor. J'ai rangé les montures. Lundi 31 janvier 2022 : J'ai changé les verres d'une monture plastique. J'ai revissé les vis d'une monture métal. J'ai compté les montures dans une boîte. J'ai rangé les solaires sur les présentoirs et dans les pochettes dans les tiroirs. J'ai détruit des papiers. Mardi 1er février 2022 : J'ai plié des carnets. J'ai détruit du papier. J'ai plié les garanties. Lundi 7 février 2022 : J'ai nettoyé une monture plastique et revissé une branche. J'ai détruit du papier. J'ai fait le pointage des montures. J'ai rangé les papiers et lunettes des clients dans les péniches. Mardi 8 février 2022 : J'ai plié des carnets, j'ai détruit du papier. J'ai nettoyé les lunettes. Mercredi 9 février 2022 : J'ai détruit du papier. J'ai rangé les papiers et lunettes des clients dans les péniches. J'ai rangé toutes les péniches vides dans la nouvelle armoire. Jeudi 10 février 2022 : J'ai mis des gomettes sur les montures en soldes. Lundi 13 juin 2022 : J'ai plié des carnets de vue, rangé les papiers et lunettes des clients dans les péniches, barré les commandes journalières reçues et regroupé par date et nom les péniches. Mardi 14 juin 2022 : J'ai mis les boîtes à lunettes dans les péniches des clients, rangé les papiers et lunettes des clients dans les péniches, revissé la branche d'une monture, plié des carnets de vue. J'ai rangé les carnets de vue dans l'armoire, déballé les cartons et rangé les boîtes à lunettes dans les tiroirs et barré les commandes journalières reçues. J'ai bipé les dossiers des clients, rangé par ordre alphabétique les péniches des clients. Mercredi 15 juin 2022 : j'ai rangé les papiers et lunettes des clients dans les péniches, mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Jeudi 16 juin 2022 : J'ai nettoyé les lunettes d'un client, remis les montures sur les présentoirs, rangé les papiers et lunettes des clients dans les péniches, mis les boîtes à lunettes dans les péniches des clients. J'ai barré les commandes journalières reçues. J'ai classé par date les péniches, J'ai bipé les dossiers des clients. Vendredi 17 juin 2022 : J'ai plié les garanties, rangé les papiers et lunettes des clients dans les péniches, mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Lundi 20 juin 2022 : J'ai revissé les branches des lunettes d'un client et nettoyé les verres, j'ai plié des carnets de vue. j'ai rangé les papiers et lunettes des clients dans les péniches, mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues, rangé les péniches par ordre alphabétique. Mardi 21 juin 2022 : J'ai rangé les papiers et lunettes des clients dans les péniches, mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. J'ai bipé les dossiers des clients, plié des carnets de vue. Mercredi 22 juin 2022 : J'ai plié les papiers de garanties, rangé les papiers et lunettes des clients dans les péniches. J'ai mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Vendredi 24 juin 2022 : J'ai plié des carnets de vue, rangé les papiers et lunettes des clients dans les péniches. J'ai mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Lundi 27 juin 2022 : J'ai bippé les dossiers, rangé les papiers et lunettes des clients dans les péniches. J'ai mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. J'ai alligné les étiquettes, remplacé le fil d'une monture nylor. Mardi 28 juin 2022 : J'ai revissé et nettoyé les lunettes d'un client, rangé les papiers et lunettes des clients dans les péniches. J'ai mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Mercredi 29 juin 2022 : J'ai bippé les dessiers, plié les papiers de garanties, rangé les papiers et lunettes des clients dans les péniches. J'ai mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Jeudi 30 juin 2022 : J'ai bippé les dossiers des clients, plié les carnets de vue, rangé les papiers et lunettes des clients dans les péniches. J'ai mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Vendredi 1er juillet 2022 : J'ai rangé les papiers et lunettes des clients dans les péniches, mis les boîtes à lunettes dans les péniches des clients, barré les commandes journalières reçues. Optic 2000 Lundi 21 novembre 2022 : J'ai donné les lunettes aux clients, visité les lieux, désinfecté les lunettes avec le stérilisateur, rangé les lunettes sur les présentoirs. Mardi 22 novembre 2022 : J'ai rangé les lunettes sur les présentoirs et dans les tiroirs, étiqueté les nouvelles paires, désinfecté les lunettes avec le stérilisateur. J'ai proposé une monture à un client. J'ai numérisé des papiers. Mercredi 23 novembre 2022 : J'ai numérisé des papiers, désinfecté les lunettes avec le stérilisateur. Jeudi 24 novembre 2022 : J'ai rangé les lunettes sur les présentoirs, on est allés chercher les poscas à optique 2000, j'ai nettoyé les lunettes d'un client. Vendredi 25 novembre 2022 : J'ai désinfecté les lunettes, j'ai rangé les lunettes sur les présentoirs, on est allés peser les enveloppes de la pharmacie. Lundi 28 novembre 2022 : J'ai étiqueté et désinfecté les lunettes, et rangé sur les présentoirs. Mercredi 30 novembre 2022 : J'ai désinfecté les lunettes, et rangé sur les présentoirs. Jeudi 1er décembre 2022 : J'ai rangé les lunettes sur les présentoirs. Vendredi 2 décembre 2022 : J'ai rangé les cartons de la pharmacie. Lundi 5 décembre 2022 : J'ai jetté les cartons avec le pharmacien, j'ai vérifié les papiers. Mardi 6 décembre 2022 : J'ai enlevé les doublons sur les présentoir pour les remplacer par des nouvelles montures, désinfecté et étiqueté les montures. Mercredi 7 décembre 2022 : J'ai vérifié les papiers, on est allé faire les courses à Intermark et acheter des rouleaux thermiques et des trombones à bureau réunion. Jeudi 8 décembre 2022 : J'ai rangé les lunettes sur les présentoirs, désinfecté les lunettes, récupéré les papiers dans l'imprimante et numérisé. Vendredi 9 décembre 2022 : J'ai rangé les lunettes sur les présentoirs. J'ai désinfecté les lunettes. Lundi 12 décembre 2022 : J'ai rangé les lunettes sur les présentoirs. Mardi 13 décembre 2022 : J'ai rangé les lunettes sur les présentoirs. J'ai désinfecté les lunettes. Mercredi 14 décembre 2022 : J'ai désinfecté les lunettes. J'ai numérisé l'ordonnance d'un client. Jeudi 15 décembre 2022 : J'ai désinfecté les lunettes. J'ai rangé les lunettes sur les présentoirs. Vendredi 16 décembre 2022 : J'ai désinfecté les lunettes. J'ai rangé les lunettes sur les présentoirs. Optique de Bourbon Mardi 11 avril 2023 : On m'a montré les différents endroits du magasin, elle m'a dit ce qu'on fait. J'ai assisté à des ventes, rangé les produits sur l'étagère, remplacé la vis d'une lunette d'un client. Mercredi 12 avril 2023 : J'ai rangé les lunettes sur les présentoirs, nettoyé les lunettes et cherché leur étuis. J'ai trié les péniches commandes par date et les péniches livraisons par l'ordre alphabétique. J'ai jeté les cartons dans la poubelle jaune. Jeudi 13 avril 2023 : J'ai remplacé les lunettes manquantes sur les présentoirs, assisté à des ventes, numérisé et imprimé des papiers. Procédures : Archiver les BL (bons de livraisons) - Déverrouiller - Cosium : cliquer sur carré bleu de favoris. - Faire défiler tout en bas de la page. - Cliquer sur consulter dessous achats. - Regarder le BL qui correspond au N° et date. - Après avoir vérifié, cliquer sur archiver. - Faire défiler tout en haut de la page. - CLiquer sur le rectangle archiver. - écrire sur le papier BL : Archivé le : date d'aujourd'hui - Mettre sur la pile BL achivés. Ensuite ranger les montures ainsi que les étuis. Scanner - Déverrouiller l'ordinateur puis cliquer sur cosium. - Regarder sur le devis le nom et le prénom de la personne. - Regarder sa mutuelle. - si CMU : scanner devi(s) - si autre mutuelle (groupama, MGEN): - Tapper nom et prénom du client. - Cocher c07 - Cliquer sur rechercher. - Si il y a plein de dossiers communs, cliquer sur afficher. - Cliquer sur la date en dessous de dossiers lunettes. - Regarder si il y a tous les documents Si il n'y a pas de prise en charge ou d'attestation CMU : Faire imprimer papier Améli, saisir les chiffres dessous son nom sous le NIR. - Cliquer sur valider. - Prendre les papiers. - Mettre dans l'imprimante. - Cliquer sur munérisation. - Appuyer sur bouton départ. - Sur ordinateur, partir sur scan (du bureau) - CLiquer sur le document. - CLic droit, renommer, majuscule devis + améli ou autre + nom et prénom du client. - Retourner sur cosium. - Cliquer sur le petit papier. - Cliquer sur téléchargement avancé. - Cliquer sur téléchargement depuis disque dur. - Type et parcourir pour sélectionner le fichier. - Valider. Améli = fichier client Attestation = CMU = carte mutuelle optique PEC = prise en charge Réceptionner avec rvision - Aller sur le site rvision. - nom d'utilisateur - Cliquer sur valider. - Cliquer sur suivis ateliers. - Cliquer sur réception magasin. - Saisir le code qui est dessous le code barre du papier sur codebarre. - Mettre les dossiers dans les péniches à facturer/appeler. péniche : (boîte où l'on range les lunettes et autres pour les livrer au client) Créer un rendez-vous avec minute pass - Écrire minute dans la barre d'adresse et cliquer sur optique de bourbon. - Cliquer sur accueil magasin. - Cliquer sur planning. - Cliquer sur créer un rendez-vous. - Entrer le nom, prénom, téléphone, code postal et ville du client. - Cliquer sur créer un nouveau client. - Cliquer sur prestation et livraison lunettes. - Cliquer sur collaborateur et conseiller ODB. - Appeler le client pour connaître la date et l'heure. Si il ne répond pas : écrire sur la fiche atelier messagerie vocale la date où on l'a appelé. Cliquer sur fermer (sans créer le rendez-vous). Si il répond on fixe le rendez-vous et sur la fiche atelier on écrit appelé le + la date où on l'a appelé. On clique sur la date + heure voulue et on clique sur créer le rendez-vous. Lycée Pierre Poivre Attestations de stages BTS 1 Mairie de Saint-Philippe Lundi 2 juin 2025 : Découverte des lieux. Mardi 3 juin 2025 : Synthèse de l'histoire de Saint-Philippe. Mercredi 4 juin 2025 : Continuer la synthèse. Jeudi 12 juin 2025 : Lecture magazines de Saint-Philippe. BTS 2 Mairie de Saint-Joseph Mercredi 14 janvier 2026 : J'ai installé MX Linux 23.6 XFCE sur un PC portable Asus et en suite j'ai fait des recherches sur Guacamole, bastion et Wazuh. Jeudi 15 janvier 2026 : Dans un bureau informatique qui sert aux personnes qui ont besoins de faire leurs papiers etc..., j'ai changé l'ordre de boot d'une machine (mettre Ubuntu en premier) pour qu'elle puisse démarrer car sa pile bios se décharge rapidement ce qui a fait que la config du bios a été reset, il y avait un _ qui clignottait en boucle. Configuration du réseau et installation de Guacamole sur la machine Guacamole mise à disposition sur le Proxmox. Problèmes rencontrés : Les .jar étaient absents dans l'archive du module JDBC. Interface Web : Erreur HTTP 404 – /guacamole introuvable. Vendredi 16 janvier 2026 : J'ai continué l'installation de Guacamole (sans le module JDBC) et j'ai réussi à me connecter à l'interface web SSH. Lundi 19 janvier 2026 : J'ai procédé à l'installation de la partie JDBC de Guacamole. Mardi 20 janvier 2026 : Suppression de Guacamole pour le réinstaller avec JDBC en suivant cette doc https://www.it-connect.fr/tuto-apache-guacamole-bastion-rdp-ssh-debian/#III_Installer_Apache_Guacamole_sur_Debian en l'adaptant pour Ubuntu 24.04 Mercredi 21 janvier 2026 : J'ai ajouté la doc Installer_Guacamole_avec_JDBC.txt sur mon portfolio. J'ai ajouté une page de recherche de fichiers à mon portfolio. Vendredi 23 janvier 2026 : Mise à jour de Guacamole 1.5.5 vers 1.6.0, il faut installer les extensions TOTP, Recording Storage, partage de fichiers. Problèmes rencontrés : permissions de Tomcat 9 qui empêchait son démarrage et l'interface Web était inaccessible. Après installation et configuration de TOTP, j'ai pu mettre mon identifiant/motdepasse sur le web, il m'a demandé un QR Code une seule fois, j'ai installé FreeOTP sur mon téléphone puis le code ne fonctionne pas. Résolution : - Dans le fichier /etc/guacamole/guacamole.properties : Effacer auth-provider: net.sourceforge.guacamole.net.auth.mysql.MySQLAuthenticationProvider Remplacer totp-mode: time-based par totp-mode: sha1 - sudo rm /etc/guacamole/extensions/guacamole-auth-jdbc-mysql-1.5.5.jar Lundi 26 janvier 2026 : Je suis allé sur PageSpeed Insights pour tester les performances de mon site. J'ai testé la connexion SFTP avec la machine Guacamole et Debian 13. Mardi 27 janvier 2026 : J'ai mieux adapté mon site pour les mobiles. Mercredi 28 - Vendredi 30 janvier 2026 : J'ai testé mes scripts de tableau ascii et inverseur de casse sur des VM Windows 8.1, 10 et un pc Windows 11, ils fonctionnent mais les caractères avec accents et autres posent problème. Lundi 2 - Vendredi 6 février 2026 : J'ai fait 3 pages Web, ce sont des outils : Tableau ASCII, Remplacer texte et Convertisseur d'unités. Onglet Astuces → Outils HTML Mercredi 11 février 2026 : Installation de Wazuh Indexer + Manager + Dashboard (Ubuntu 24.04) Lundi 16 - Vendredi 20 février 2026 : Réinstallation de Wazuh à la bonne version à échoué, alors réinstallation de Wazuh avec Docker. - Choisir une slide - > □ ↓"
  },
  {
    "title": "sterose_anse_des_cascades_20230323_161054.jpg",
    "path": "la_reunion/sterose_anse_des_cascades_20230323_161054.jpg",
    "url": "/photos360/la_reunion/sterose_anse_des_cascades_20230323_161054.jpg",
    "content": "sterose_anse_des_cascades_20230323_161054.jpg"
  },
  {
    "title": "sterose_anse_des_cascades_20230323_161705.jpg",
    "path": "la_reunion/sterose_anse_des_cascades_20230323_161705.jpg",
    "url": "/photos360/la_reunion/sterose_anse_des_cascades_20230323_161705.jpg",
    "content": "sterose_anse_des_cascades_20230323_161705.jpg"
  },
  {
    "title": "sterose_anse_des_cascades_20230323_162145.jpg",
    "path": "la_reunion/sterose_anse_des_cascades_20230323_162145.jpg",
    "url": "/photos360/la_reunion/sterose_anse_des_cascades_20230323_162145.jpg",
    "content": "sterose_anse_des_cascades_20230323_162145.jpg"
  },
  {
    "title": "sterose_anse_des_cascades_20230323_163422.jpg",
    "path": "la_reunion/sterose_anse_des_cascades_20230323_163422.jpg",
    "url": "/photos360/la_reunion/sterose_anse_des_cascades_20230323_163422.jpg",
    "content": "sterose_anse_des_cascades_20230323_163422.jpg"
  },
  {
    "title": "sterose_port_20230930_113820.jpg",
    "path": "la_reunion/sterose_port_20230930_113820.jpg",
    "url": "/photos360/la_reunion/sterose_port_20230930_113820.jpg",
    "content": "sterose_port_20230930_113820.jpg"
  },
  {
    "title": "stjoseph_ancienne_usine_20260926_135034.jpg",
    "path": "la_reunion/stjoseph_ancienne_usine_20260926_135034.jpg",
    "url": "/photos360/la_reunion/stjoseph_ancienne_usine_20260926_135034.jpg",
    "content": "stjoseph_ancienne_usine_20260926_135034.jpg"
  },
  {
    "title": "stjoseph_jardin20decembre_20240706_122013.jpg",
    "path": "la_reunion/stjoseph_jardin20decembre_20240706_122013.jpg",
    "url": "/photos360/la_reunion/stjoseph_jardin20decembre_20240706_122013.jpg",
    "content": "stjoseph_jardin20decembre_20240706_122013.jpg"
  },
  {
    "title": "stjoseph_manapany_20230709_161124.jpg",
    "path": "la_reunion/stjoseph_manapany_20230709_161124.jpg",
    "url": "/photos360/la_reunion/stjoseph_manapany_20230709_161124.jpg",
    "content": "stjoseph_manapany_20230709_161124.jpg"
  },
  {
    "title": "STLLoader.js",
    "path": "libs/visionneuse3d/STLLoader.js",
    "url": "/outils/libs/visionneuse3d/STLLoader.js",
    "content": "STLLoader.js"
  },
  {
    "title": "stphilippe_20250906_125201.jpg",
    "path": "la_reunion/stphilippe_20250906_125201.jpg",
    "url": "/photos360/la_reunion/stphilippe_20250906_125201.jpg",
    "content": "stphilippe_20250906_125201.jpg"
  },
  {
    "title": "stphilippe_port_20221028_181030.jpg",
    "path": "la_reunion/stphilippe_port_20221028_181030.jpg",
    "url": "/photos360/la_reunion/stphilippe_port_20221028_181030.jpg",
    "content": "stphilippe_port_20221028_181030.jpg"
  },
  {
    "title": "strings.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/values/strings.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/values/strings.xml",
    "content": "strings.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/Arbo/app/src/main/res/values/styles.xml",
    "url": "/android/sources/Arbo/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/Calendrier/app/src/main/res/values/styles.xml",
    "url": "/android/sources/Calendrier/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/Clavier/app/src/main/res/values/styles.xml",
    "url": "/android/sources/Clavier/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/ClavierBluetooth/app/src/main/res/values/styles.xml",
    "url": "/android/sources/ClavierBluetooth/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/EditeurDeTexte/app/src/main/res/values/styles.xml",
    "url": "/android/sources/EditeurDeTexte/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/ExtracteurCouleurs/app/src/main/res/values/styles.xml",
    "url": "/android/sources/ExtracteurCouleurs/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/ExtracteurTexte/app/src/main/res/values/styles.xml",
    "url": "/android/sources/ExtracteurTexte/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/Indexeur/app/src/main/res/values/styles.xml",
    "url": "/android/sources/Indexeur/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/PanneauWidget/app/src/main/res/values/styles.xml",
    "url": "/android/sources/PanneauWidget/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/RechercheApplis/app/src/main/res/values/styles.xml",
    "url": "/android/sources/RechercheApplis/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/SaveFile/app/src/main/res/values/styles.xml",
    "url": "/android/sources/SaveFile/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/SelecteurDeCouleur/app/src/main/res/values/styles.xml",
    "url": "/android/sources/SelecteurDeCouleur/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/ServeurHTTP/app/src/main/res/values/styles.xml",
    "url": "/android/sources/ServeurHTTP/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/values/styles.xml",
    "url": "/android/sources/ServeurHTTPandroid4/ServeurHTTP/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/VisionneuseImages/app/src/main/res/values/styles.xml",
    "url": "/android/sources/VisionneuseImages/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "styles.xml",
    "path": "sources/tableauascii/app/src/main/res/values/styles.xml",
    "url": "/android/sources/tableauascii/app/src/main/res/values/styles.xml",
    "content": "styles.xml"
  },
  {
    "title": "switch.jpg",
    "path": "bts/switch.jpg",
    "url": "/portfolio/bts/switch.jpg",
    "content": "switch.jpg"
  },
  {
    "title": "switch.txt",
    "path": "bts/switch.txt",
    "url": "/portfolio/bts/switch.txt",
    "content": "switch.txt Switch#show run Building configuration... Current configuration : 4749 bytes ! version 12.2 no service pad service timestamps debug datetime msec service timestamps log datetime msec no service password-encryption ! hostname Switch ! boot-start-marker boot-end-marker ! ! ! ! no aaa new-model system mtu routing 1500 ! ! ! ! crypto pki trustpoint TP-self-signed-450056576 enrollment selfsigned subject-name cn=IOS-Self-Signed-Certificate-450056576 revocation-check none rsakeypair TP-self-signed-450056576 ! ! crypto pki certificate chain TP-self-signed-450056576 certificate self-signed 01 3082023D 308201A6 A0030201 02020101 300D0609 2A864886 F70D0101 04050030 30312E30 2C060355 04031325 494F532D 53656C66 2D536967 6E65642D 43657274 69666963 6174652D 34353030 35363537 36301E17 0D393330 33303130 30303135 365A170D 32303031 30313030 30303030 5A303031 2E302C06 03550403 1325494F 532D5365 6C662D53 69676E65 642D4365 72746966 69636174 652D3435 30303536 35373630 819F300D 06092A86 4886F70D 01010105 0003818D 00308189 02818100 C7187720 A270E19E 0F1B05E9 DE0138B9 4C063E9C 468C0867 2552043C 907C3629 B643E3CB 31340ABD D26F1BD5 87C8C237 B4A00C4B 08AEE20D 692EC1F3 418C6ACF 2891C0F2 828372BE 88F8CCE3 284D7C7C 8774B79A 6A0429A5 F7736168 A453024D 6725A41D F06A5473 FBECDD65 7EC4A1E7 3B95EBA5 D6A66042 5FE79A84 6834C295 02030100 01A36730 65300F06 03551D13 0101FF04 05300301 01FF3012 0603551D 11040B30 09820753 77697463 682E301F 0603551D 23041830 16801437 F00EACAC 4D632565 8AD694F9 01CCDD9B 8E1FE930 1D060355 1D0E0416 041437F0 0EACAC4D 6325658A D694F901 CCDD9B8E 1FE9300D 06092A86 4886F70D 01010405 00038181 0020F081 6A384623 3216F019 AE2C6902 76210222 0AA1342A 2136D713 7393637E F45478F2 940A800F 2AB74FA2 D349E840 28D2A036 CD54D8FC AB6CDC41 81D473E1 81E412FE 74A76442 7BDAEBF8 E60A63E9 41882750 8E493142 66E13E1B A43F00B5 C822B545 2973CF16 48C26F4D 2B88FEF9 6A421669 21118ACE F51FE1DE 18233B79 04 quit ! ! ! spanning-tree mode pvst spanning-tree extend system-id ! vlan internal allocation policy ascending ! ! ! interface FastEthernet0/1 switchport access vlan 100 switchport mode access ! interface FastEthernet0/2 switchport access vlan 100 switchport mode access ! interface FastEthernet0/3 switchport access vlan 100 switchport mode access ! interface FastEthernet0/4 switchport access vlan 100 switchport mode access ! interface FastEthernet0/5 switchport access vlan 100 switchport mode access ! interface FastEthernet0/6 switchport access vlan 100 switchport mode access ! interface FastEthernet0/7 switchport access vlan 100 switchport mode access ! interface FastEthernet0/8 switchport access vlan 100 switchport mode access ! interface FastEthernet0/9 switchport access vlan 100 switchport mode access ! interface FastEthernet0/10 switchport access vlan 100 switchport mode access ! interface FastEthernet0/11 switchport access vlan 100 switchport mode access ! interface FastEthernet0/12 switchport access vlan 100 switchport mode access ! interface FastEthernet0/13 switchport access vlan 200 switchport mode access ! interface FastEthernet0/14 switchport access vlan 200 switchport mode access ! interface FastEthernet0/15 switchport access vlan 200 switchport mode access ! interface FastEthernet0/16 switchport access vlan 200 switchport mode access ! interface FastEthernet0/17 switchport access vlan 200 switchport mode access ! interface FastEthernet0/18 switchport access vlan 200 switchport mode access ! interface FastEthernet0/19 switchport access vlan 200 switchport mode access ! interface FastEthernet0/20 switchport access vlan 200 switchport mode access ! interface FastEthernet0/21 switchport access vlan 200 switchport mode access ! interface FastEthernet0/22 switchport access vlan 200 switchport mode access ! interface FastEthernet0/23 switchport access vlan 200 switchport mode access ! interface FastEthernet0/24 switchport access vlan 200 switchport mode access ! interface GigabitEthernet0/1 switchport trunk native vlan 300 switchport trunk allowed vlan 24,100,200,300 switchport mode trunk switchport nonegotiate spanning-tree portfast trunk ! interface GigabitEthernet0/2 ! interface Vlan1 ip address 192.168.1.2 255.255.255.0 ! interface Vlan24 ip address 172.17.4.2 255.255.255.0 ! interface Vlan100 ip address 192.168.100.2 255.255.255.0 spanning-tree portfast ! interface Vlan200 no ip address spanning-tree portfast ! interface Vlan300 no ip address ! ip default-gateway 192.168.100.254 ip http server ip http secure-server snmp-server group ZBXGRP v3 priv read ZBXVIEW snmp-server view ZBXVIEW iso included snmp-server location groupe4-switch snmp-server contact admin@groupe4.lan snmp ifmib ifindex persist ! line con 0 line vty 0 4 login line vty 5 15 login ! end"
  },
  {
    "title": "tableau-ascii.apk",
    "path": "applications/tableau-ascii.apk",
    "url": "/android/applications/tableau-ascii.apk",
    "content": "tableau-ascii.apk"
  },
  {
    "title": "tableau-ascii.jpg",
    "path": "applications/tableau-ascii.jpg",
    "url": "/android/applications/tableau-ascii.jpg",
    "content": "tableau-ascii.jpg"
  },
  {
    "title": "tableau-clipboard-android.py",
    "path": "termux/tableau-clipboard-android.py",
    "url": "/android/termux/tableau-clipboard-android.py",
    "content": "tableau-clipboard-android.py"
  },
  {
    "title": "tableau-clipboard-linux.py",
    "path": "astuces/linux/scripts/tableau-clipboard-linux.py",
    "url": "/portfolio/astuces/linux/scripts/tableau-clipboard-linux.py",
    "content": "tableau-clipboard-linux.py"
  },
  {
    "title": "tableau-clipboard-macos.py",
    "path": "astuces/autres-os/macos/tableau-clipboard-macos.py",
    "url": "/portfolio/astuces/autres-os/macos/tableau-clipboard-macos.py",
    "content": "tableau-clipboard-macos.py"
  },
  {
    "title": "tableau-clipboard-windows.py",
    "path": "astuces/autres-os/windows/tableau-clipboard-windows.py",
    "url": "/portfolio/astuces/autres-os/windows/tableau-clipboard-windows.py",
    "content": "tableau-clipboard-windows.py"
  },
  {
    "title": "tableau-csv.html",
    "path": "tableau-csv.html",
    "url": "/outils/tableau-csv.html",
    "content": "tableau-csv.html Tableau CSV Tableau CSV CSV Custom Plus TL: TM: TR: ML: MM: MR: BL: BM: BR: V : H : hBorderHeader : Exporter style Importer style Valider l'import Copier Fancy Custom Plus TL: TR: BL: BR: V : H : hBorderHeader : SEP : SEP_LEFT : SEP_RIGHT : Exporter style Importer style Valider l'import Copier Classique +-| Classique (en-tête) Pointillé .: Arrondi .-|:+' Ondulé ¤~¦ Unicode ╠═ Box ├─ Custom Custom Plus Fancy //=\\\\|| Fancy (en-tête) Fancy bubble o8(_)8O Fancy Custom Plus Markdown |- HTML BBCode Wikitable AsciiDoc Org‑mode LaTeX tabular JSON array YAML list Séparateur : Largeur max : Valeurs par défaut ? Aide • Séparateur : sépare les données du tableau en entrée. • Largeur max : les mots passent à la ligne dans la cellule, laisser vide pour supprimer la limite de largeur. Note : Les textes coupés sur plusieurs lignes sont fusionnés avec des espaces alors la conversion n'est pas totalement réversible. ⚠ Ne pas utiliser le même caractère ni | pour données et bordure verticale lors du passage tableau à CSV. • Pour un gros fichier, utiliser le bouton d'importation plutôt que les champs de texte, si le téléchargement auto ne se fait pas, cliquer sur télécharger table. Convertir en tableau Copier Inverser lignes et colonnes Effacer tout 12px Tableau Convertir en CSV Copier 12px ⓘ Unicode et Box : risque de décalages élevés pour l'affichage du tableau notamment sur Android. ⓘ Conversion en CSV limitée à : Fancy, Fancy (en-tête), Fancy bubble, Fancy Custom Plus"
  },
  {
    "title": "tableau-html.html",
    "path": "tableau-html.html",
    "url": "/outils/tableau-html.html",
    "content": "tableau-html.html Tableau HTML Tableau HTML ↑ Ligne au dessus ↓ Ligne en dessous X Supprimer ligne | ← Colonne à gauche → Colonne à droite X Supprimer colonne | Sélection multiple Eff sél | □ Fusionner ⊞ Défusionner | Gauche Centre Droite | Fermer OK Texte Fond Bordure Effacer style | Épaisseur : 1 2 3 4 5 6 8 10 ? Aide Barre d'outils Bouton Utilité Ligne au dessus, Ligne en dessous, Supprimer ligne, Colonne à gauche, Colonne à droite, Supprimer colonne Dimensions du tableau. Fusionner La sélection multiple doit être activée pour pouvoir fusionner des cellules. Défusionner Il n'est pas possible de défusionner plusieurs cellules non voisines en même temps. Gauche, Centre, Droite Changer l'alignement du texte, si aucune cellule n'est sélectionnée, le texte de toutes les cellules sera changé de façon globale. Texte, Fond Changer la couleur du texte et/ou du fond, si aucune cellule n'est sélectionnée, toutes les cellules seront affectées de façon globale. Bordure Changer la couleur de bordure du tableau. Épaisseur Changer l'épaisseur de bordure du tableau. Effacer style Effacer l'alignement et les couleurs, si aucune cellule n'est sélectionnée, le style de toutes les cellules seront effacées, sauf le style global. Note : pour passer à la ligne sans créer de div, juste &lt;br&gt;, il faut faire Shift + Entrée. Code du tableau • Le tableau peut être envoyé dans la zone du code en le faisant glisser ou en cliquant sur le sélecteur de fichiers . • Pour afficher le code du tableau, cliquer sur Générer le code . • Pour copier le code du tableau, cliquer sur Copier le code . • Pour éviter les conflits de styles globaux lors de l'utilisation de plusieurs tableaux dans une même page HTML, il faut définir un ID pour chaque tableau. • Pour afficher le tableau à partir du code, cliquer sur Mettre à jour le tableau . • Pour nettoyer (classes LibreOffice, balises et attributs inutiles, bordures inline, styles vides) un tableau HTML exporté par LibreOffice Calc, cliquer sur Nettoyer LibreOffice . Cellule 1,1 Cellule 1,2 Cellule 1,3 Cellule 2,1 Cellule 2,2 Cellule 2,3 Cellule 3,1 Cellule 3,2 Cellule 3,3 Code du tableau Générer le code Copier le code ID tableau : Mettre à jour le tableau Nettoyer LibreOffice"
  },
  {
    "title": "tableau-ip.txt",
    "path": "bts/tableau-ip.txt",
    "url": "/portfolio/bts/tableau-ip.txt",
    "content": "tableau-ip.txt +---------------+-----------+--------------+--------------+ | Machine | Interface | Adresse IP | Passerelle | +---------------+-----------+--------------+--------------+ | glpi | ens18 | 172.17.4.10 | 172.17.4.254 | +---------------+-----------+--------------+--------------+ | zabbix | ens18 | 172.17.4.11 | 172.17.4.254 | +---------------+-----------+--------------+--------------+ | haproxyweb | ens18 | 172.17.4.12 | 172.17.4.254 | | |-----------+--------------+--------------+ | | ens19 | 172.17.4.13 | | +---------------+-----------+--------------+--------------+ | web1 | ens18 | 172.17.4.14 | 172.17.4.13 | +---------------+-----------+--------------+--------------+ | web2 | ens18 | 172.17.4.15 | 172.17.4.13 | +---------------+-----------+--------------+--------------+ | WinServer2025 | intel | 172.17.4.3 | 172.17.4.254 | +---------------+-----------+--------------+--------------+ | fog | ens18 | 172.17.4.16 | 172.17.4.254 | +---------------+-----------+--------------+--------------+ | vmmaster | ens18 | dynamique | dynamique | +---------------+-----------+--------------+--------------+ | guacamole | ens18 | 172.17.4.17 | 172.17.4.254 | +---------------+-----------+--------------+--------------+ Bridge : vmbr2 VLAN Tag : 24"
  },
  {
    "title": "tableau-synthese-e5-2025.html",
    "path": "bts/tableau-synthese-e5-2025.html",
    "url": "/portfolio/bts/tableau-synthese-e5-2025.html",
    "content": "tableau-synthese-e5-2025.html BTS SERVICES INFORMATIQUES AUX ORGANISATIONS SESSION 2025 Tableau de synthèse des réalisations professionnelles NOM et prénom : Rivière Gabriel N° candidat : 2313975740 Centre de formation : Lycée Pierre Poivre Saint-Joseph Option : SISR Adresse URL du portfolio : https://gabrielriviere999-commits.github.io/portfolio Période (sous la forme du JJ/MM/AA au JJ/MM/AA) Gérer le patrimoine informatique Répondre aux incidents et aux demandes d’assistance et d’évolution Développer la présence en ligne de l’organisation Travailler en mode projet Mettre à disposition des utilisateurs un service informatique Organiser son développement professionnel ▸Recenser et identifier les ressources numériques ▸Exploiter des référentiels, normes et standards adoptés par le prestataire informatique ▸Mettre en place et vérifier les niveaux d’habilitation associés à un service ▸Vérifier les conditions de la continuité d’un service informatique ▸Gérer des sauvegardes ▸Vérifier le respect des règles d’utilisation des ressources numériques ▸Collecter, suivre et orienter des demandes ▸Traiter des demandes concernant les services réseau et système, applicatifs ▸Traiter des demandes concernant les applications ▸Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques ▸Référencer les services en ligne de l’organisation et mesurer leur visibilité. ▸Participer à l’évolution d’un site Web exploitant les données de l’organisation. ▸Analyser les objectifs et les modalités d’organisation d’un projet ▸Planifier les activités ▸Évaluer les indicateurs de suivi d’un projet et analyser les écarts ▸Réaliser les tests d’intégration et d’acceptation d’un service ▸Déployer un service ▸Accompagner les utilisateurs dans la mise en place d’un service ▸Mettre en place son environnement d’apprentissage personnel ▸Mettre en œuvre des outils et stratégies de veille informationnelle ▸Gérer son identité professionnelle ▸Développer son projet professionnel Réalisations en cours de formation Création d'un site web (HTML, CSS) 02/10/24 X X X Projet Allemands, recettes 01/11/24 X X CTFD2024 01/12/24 X X X Entreprendre avec L'IA (Burger King) 01/02/25 X Confiseries Payet 01/02/25 X X X X GLPI 11/04/25 X X X Configuration routeur et switch 19/08/25 X 3 machines virtuelles : HAPROXY, WEB1 et WEB2 21/08/25 X TP Telnet et Wireshark 29/08/25 X Active Directory, GLPI et zabbix (suite de la config routeur et switch) 16/09/25 X X X TP DHCP 10/10/25 X Réalisations en milieu professionnel en cours de première année Lecture de magazines de Saint-Philippe et recherche internet sur son histoire puis synthèse 02/06/2025 au 27/06/2025 X Réalisations en milieu professionnel en cours de seconde année Installation d’un bastion Guacamole 15/01/26 au 23/01/26 X X X Installation de Wazuh Indexer + Manager + Dashboard 11/02/26 au 20/02/26 X X X"
  },
  {
    "title": "TableauCSV.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/TableauCSV.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/TableauCSV.java",
    "content": "TableauCSV.java"
  },
  {
    "title": "TableauCsv.java",
    "path": "sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/TableauCsv.java",
    "url": "/android/sources/EditeurDeTexte/app/src/main/java/com/gabriel/editeurtexte/TableauCsv.java",
    "content": "TableauCsv.java"
  },
  {
    "title": "tess-two.jar",
    "path": "sources/ExtracteurTexte/app/libs/tess-two.jar",
    "url": "/android/sources/ExtracteurTexte/app/libs/tess-two.jar",
    "content": "tess-two.jar"
  },
  {
    "title": "tesseract-core-lstm.wasm.js",
    "path": "libs/tesseract/core/tesseract-core-lstm.wasm.js",
    "url": "/ocr/libs/tesseract/core/tesseract-core-lstm.wasm.js",
    "content": "tesseract-core-lstm.wasm.js"
  },
  {
    "title": "tesseract-core-simd-lstm.wasm.js",
    "path": "libs/tesseract/core/tesseract-core-simd-lstm.wasm.js",
    "url": "/ocr/libs/tesseract/core/tesseract-core-simd-lstm.wasm.js",
    "content": "tesseract-core-simd-lstm.wasm.js"
  },
  {
    "title": "tesseract-core-simd.wasm.js",
    "path": "libs/tesseract/core/tesseract-core-simd.wasm.js",
    "url": "/ocr/libs/tesseract/core/tesseract-core-simd.wasm.js",
    "content": "tesseract-core-simd.wasm.js"
  },
  {
    "title": "tesseract-core.wasm.js",
    "path": "libs/tesseract/core/tesseract-core.wasm.js",
    "url": "/ocr/libs/tesseract/core/tesseract-core.wasm.js",
    "content": "tesseract-core.wasm.js"
  },
  {
    "title": "tesseract.min.js",
    "path": "libs/tesseract/tesseract.min.js",
    "url": "/ocr/libs/tesseract/tesseract.min.js",
    "content": "tesseract.min.js"
  },
  {
    "title": "tester-polices.html",
    "path": "tester-polices.html",
    "url": "/outils/tester-polices.html",
    "content": "tester-polices.html Tester polices Tester polices Texte Police du texte : sans-serif monospace Arial Verdana Times New Roman Georgia Courier New Lucida Console Consolas Comic Sans MS Impact Trebuchet MS Affichage des polices sans-serif monospace Arial Verdana Times New Roman Georgia Courier New Lucida Console Consolas Comic Sans MS Impact Trebuchet MS"
  },
  {
    "title": "TextSelectionView.java",
    "path": "sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/TextSelectionView.java",
    "url": "/android/sources/ExtracteurTexte/app/src/main/java/com/gabriel/extracteurtexte/TextSelectionView.java",
    "content": "TextSelectionView.java"
  },
  {
    "title": "three.min.js",
    "path": "libs/visionneuse3d/three.min.js",
    "url": "/outils/libs/visionneuse3d/three.min.js",
    "content": "three.min.js"
  },
  {
    "title": "Transformations.java",
    "path": "sources/Clavier/app/src/main/java/com/gabriel/clavier/Transformations.java",
    "url": "/android/sources/Clavier/app/src/main/java/com/gabriel/clavier/Transformations.java",
    "content": "Transformations.java"
  },
  {
    "title": "transparence20.sh",
    "path": "astuces/linux/scripts/transparence20.sh",
    "url": "/portfolio/astuces/linux/scripts/transparence20.sh",
    "content": "transparence20.sh"
  },
  {
    "title": "usage-action-clavier-bluetooth.html",
    "path": "applications/usage-action-clavier-bluetooth.html",
    "url": "/android/applications/usage-action-clavier-bluetooth.html",
    "content": "usage-action-clavier-bluetooth.html Arborescence HID_Usage_Dec HID_Usage_Hex Touche_Physique Categorie Linux_Keycode Android_KeyEvent_Const Android_Code_Dec Android_Code_Hex Notes 0 0x00 Reserved (No event indicated) Systeme/Erreur KEY_RESERVED KEYCODE_UNKNOWN 0 0x0000 Aucun evenement 1 0x01 Keyboard ErrorRollOver Systeme/Erreur KEY_UNKNOWN KEYCODE_UNKNOWN 0 0x0000 Trop de touches pressees simultanement (ghosting) 2 0x02 Keyboard POSTFail Systeme/Erreur KEY_UNKNOWN KEYCODE_UNKNOWN 0 0x0000 Erreur auto-test materiel du clavier 3 0x03 Keyboard ErrorUndefined Systeme/Erreur KEY_UNKNOWN KEYCODE_UNKNOWN 0 0x0000 Erreur materielle indeterminee 4 0x04 Touche A Alphabet KEY_A KEYCODE_A 29 0x001D Q en AZERTY 5 0x05 Touche B Alphabet KEY_B KEYCODE_B 30 0x001E Identique QWERTY/AZERTY 6 0x06 Touche C Alphabet KEY_C KEYCODE_C 31 0x001F Identique QWERTY/AZERTY 7 0x07 Touche D Alphabet KEY_D KEYCODE_D 32 0x0020 Identique QWERTY/AZERTY 8 0x08 Touche E Alphabet KEY_E KEYCODE_E 33 0x0021 Identique QWERTY/AZERTY 9 0x09 Touche F Alphabet KEY_F KEYCODE_F 34 0x0022 Identique QWERTY/AZERTY 10 0x0A Touche G Alphabet KEY_G KEYCODE_G 35 0x0023 Identique QWERTY/AZERTY 11 0x0B Touche H Alphabet KEY_H KEYCODE_H 36 0x0024 Identique QWERTY/AZERTY 12 0x0C Touche I Alphabet KEY_I KEYCODE_I 37 0x0025 Identique QWERTY/AZERTY 13 0x0D Touche J Alphabet KEY_J KEYCODE_J 38 0x0026 Identique QWERTY/AZERTY 14 0x0E Touche K Alphabet KEY_K KEYCODE_K 39 0x0027 Identique QWERTY/AZERTY 15 0x0F Touche L Alphabet KEY_L KEYCODE_L 40 0x0028 Identique QWERTY/AZERTY 16 0x10 Touche M Alphabet KEY_M KEYCODE_M 41 0x0029 Virgule (?) en AZERTY 17 0x11 Touche N Alphabet KEY_N KEYCODE_N 42 0x002A Identique QWERTY/AZERTY 18 0x12 Touche O Alphabet KEY_O KEYCODE_O 43 0x002B Identique QWERTY/AZERTY 19 0x13 Touche P Alphabet KEY_P KEYCODE_P 44 0x002C Identique QWERTY/AZERTY 20 0x14 Touche Q Alphabet KEY_Q KEYCODE_Q 45 0x002D A en AZERTY 21 0x15 Touche R Alphabet KEY_R KEYCODE_R 46 0x002E Identique QWERTY/AZERTY 22 0x16 Touche S Alphabet KEY_S KEYCODE_S 47 0x002F Identique QWERTY/AZERTY 23 0x17 Touche T Alphabet KEY_T KEYCODE_T 48 0x0030 Identique QWERTY/AZERTY 24 0x18 Touche U Alphabet KEY_U KEYCODE_U 49 0x0031 Identique QWERTY/AZERTY 25 0x19 Touche V Alphabet KEY_V KEYCODE_V 50 0x0032 Identique QWERTY/AZERTY 26 0x1A Touche W Alphabet KEY_W KEYCODE_W 51 0x0033 Z en AZERTY 27 0x1B Touche X Alphabet KEY_X KEYCODE_X 52 0x0034 Identique QWERTY/AZERTY 28 0x1C Touche Y Alphabet KEY_Y KEYCODE_Y 53 0x0035 Identique QWERTY/AZERTY 29 0x1D Touche Z Alphabet KEY_Z KEYCODE_Z 54 0x0036 W en AZERTY 30 0x1E Chiffre 1 Chiffres KEY_1 KEYCODE_1 8 0x0008 &amp; / 1 en AZERTY 31 0x1F Chiffre 2 Chiffres KEY_2 KEYCODE_2 9 0x0009 e accent aigu / 2 en AZERTY 32 0x20 Chiffre 3 Chiffres KEY_3 KEYCODE_3 10 0x000A \"\"\" / 3 en AZERTY\" 33 0x21 Chiffre 4 Chiffres KEY_4 KEYCODE_4 11 0x000B ' / 4 en AZERTY 34 0x22 Chiffre 5 Chiffres KEY_5 KEYCODE_5 12 0x000C ( / 5 en AZERTY 35 0x23 Chiffre 6 Chiffres KEY_6 KEYCODE_6 13 0x000D - / 6 en AZERTY 36 0x24 Chiffre 7 Chiffres KEY_7 KEYCODE_7 14 0x000E e accent grave / 7 en AZERTY 37 0x25 Chiffre 8 Chiffres KEY_8 KEYCODE_8 15 0x000F _ / 8 en AZERTY 38 0x26 Chiffre 9 Chiffres KEY_9 KEYCODE_9 16 0x0010 c cedille / 9 en AZERTY 39 0x27 Chiffre 0 Chiffres KEY_0 KEYCODE_0 7 0x0007 a accent grave / 0 en AZERTY 40 0x28 Entree (Return / Enter) Controle KEY_ENTER KEYCODE_ENTER 66 0x0042 Validation principale 41 0x29 Echap (Escape) Controle KEY_ESC KEYCODE_ESCAPE 111 0x006F Annulation / Retour 42 0x2A Retour arriere (Backspace) Controle KEY_BACKSPACE KEYCODE_DEL 67 0x0043 Effacement arriere 43 0x2B Tabulation (Tab) Controle KEY_TAB KEYCODE_TAB 61 0x003D Tabulation 44 0x2C Espace (Spacebar) Controle KEY_SPACE KEYCODE_SPACE 62 0x003E Barre d'espace (Android 62 = Espace) 45 0x2D Tiret / Souligne (- _) Ponctuation KEY_MINUS KEYCODE_MINUS 69 0x0045 ) et degre sur AZERTY 46 0x2E Egal / Plus (= +) Ponctuation KEY_EQUAL KEYCODE_EQUALS 70 0x0046 = et + sur AZERTY 47 0x2F Crochet ouvrant ([ {) Ponctuation KEY_LEFTBRACE KEYCODE_LEFT_BRACKET 71 0x0047 Accent circonflexe / trema sur AZERTY 48 0x30 Crochet fermant (] }) Ponctuation KEY_RIGHTBRACE KEYCODE_RIGHT_BRACKET 72 0x0048 $ et livre sterling sur AZERTY 49 0x31 Antislash (\\ |) Ponctuation KEY_BACKSLASH KEYCODE_BACKSLASH 73 0x0049 * et micro sur AZERTY (ANSI) 50 0x32 Diese / Tilde Non-US (# ~) Ponctuation KEY_BACKSLASH KEYCODE_BACKSLASH 73 0x0049 * et micro sur claviers ISO 51 0x33 Point-virgule (; :) Ponctuation KEY_SEMICOLON KEYCODE_SEMICOLON 74 0x004A Touche M sur AZERTY 52 0x34 \"Apostrophe (' \"\")\" Ponctuation KEY_APOSTROPHE KEYCODE_APOSTROPHE 75 0x004B u accent grave / % sur AZERTY 53 0x35 Accent grave / Tilde (` ~) Ponctuation KEY_GRAVE KEYCODE_GRAVE 68 0x0044 Touche exposant 2 en haut a gauche AZERTY 54 0x36 Virgule (, &lt;) Ponctuation KEY_COMMA KEYCODE_COMMA 55 0x0037 ; et . sur AZERTY 55 0x37 Point (. &gt;) Ponctuation KEY_DOT KEYCODE_PERIOD 56 0x0038 : et / sur AZERTY 56 0x38 Slash (/ ?) Ponctuation KEY_SLASH KEYCODE_SLASH 76 0x004C ! et paragraphe sur AZERTY 57 0x39 Verr. Maj (Caps Lock) Controle KEY_CAPSLOCK KEYCODE_CAPS_LOCK 115 0x0073 Verrouillage majuscules 58 0x3A F1 Fonction KEY_F1 KEYCODE_F1 131 0x0083 Touche de fonction F1 59 0x3B F2 Fonction KEY_F2 KEYCODE_F2 132 0x0084 Touche de fonction F2 60 0x3C F3 Fonction KEY_F3 KEYCODE_F3 133 0x0085 Touche de fonction F3 61 0x3D F4 Fonction KEY_F4 KEYCODE_F4 134 0x0086 Touche de fonction F4 62 0x3E F5 Fonction KEY_F5 KEYCODE_F5 135 0x0087 Touche F5 (HID 62 -&gt; Android 135) 63 0x3F F6 Fonction KEY_F6 KEYCODE_F6 136 0x0088 Touche de fonction F6 64 0x40 F7 Fonction KEY_F7 KEYCODE_F7 137 0x0089 Touche de fonction F7 65 0x41 F8 Fonction KEY_F8 KEYCODE_F8 138 0x008A Touche de fonction F8 66 0x42 F9 Fonction KEY_F9 KEYCODE_F9 139 0x008B Touche de fonction F9 67 0x43 F10 Fonction KEY_F10 KEYCODE_F10 140 0x008C Touche de fonction F10 68 0x44 F11 Fonction KEY_F11 KEYCODE_F11 141 0x008D Touche de fonction F11 69 0x45 F12 Fonction KEY_F12 KEYCODE_F12 142 0x008E Touche de fonction F12 70 0x46 Impr. Ecran (Print Screen) Systeme KEY_SYSRQ KEYCODE_SYSRQ 120 0x0078 Capture d'ecran / SysRq 71 0x47 Arret defil. (Scroll Lock) Controle KEY_SCROLLLOCK KEYCODE_SCROLL_LOCK 116 0x0074 Arret defilement 72 0x48 Pause / Attn (Pause / Break) Controle KEY_PAUSE KEYCODE_BREAK 121 0x0079 Pause / Break 73 0x49 Inser (Insert) Edition KEY_INSERT KEYCODE_INSERT 124 0x007C Mode insertion 74 0x4A Debut (Home) Navigation KEY_HOME KEYCODE_MOVE_HOME 122 0x007A Debut de ligne / document 75 0x4B Page Prec. (Page Up) Navigation KEY_PAGEUP KEYCODE_PAGE_UP 92 0x005C Page precedente 76 0x4C Suppr (Delete Forward) Edition KEY_DELETE KEYCODE_FORWARD_DEL 112 0x0070 Suppression avant 77 0x4D Fin (End) Navigation KEY_END KEYCODE_MOVE_END 123 0x007B Fin de ligne / document 78 0x4E Page Suiv. (Page Down) Navigation KEY_PAGEDOWN KEYCODE_PAGE_DOWN 93 0x005D Page suivante 79 0x4F Fleche Droite (Right Arrow) Navigation KEY_RIGHT KEYCODE_DPAD_RIGHT 22 0x0016 Direction droite 80 0x50 Fleche Gauche (Left Arrow) Navigation KEY_LEFT KEYCODE_DPAD_LEFT 21 0x0015 Direction gauche 81 0x51 Fleche Bas (Down Arrow) Navigation KEY_DOWN KEYCODE_DPAD_DOWN 20 0x0014 Direction bas 82 0x52 Fleche Haut (Up Arrow) Navigation KEY_UP KEYCODE_DPAD_UP 19 0x0013 Direction haut 83 0x53 Verr. Num (Num Lock) Pave Numerique KEY_NUMLOCK KEYCODE_NUM_LOCK 143 0x008F Verrouillage pave numerique 84 0x54 Pave / (Keypad Divide) Pave Numerique KEY_KPSLASH KEYCODE_NUMPAD_DIVIDE 154 0x009A Division pave numerique 85 0x55 Pave * (Keypad Multiply) Pave Numerique KEY_KPASTERISK KEYCODE_NUMPAD_MULTIPLY 155 0x009B Multiplication pave numerique 86 0x56 Pave - (Keypad Subtract) Pave Numerique KEY_KPMINUS KEYCODE_NUMPAD_SUBTRACT 156 0x009C Soustraction pave numerique 87 0x57 Pave + (Keypad Add) Pave Numerique KEY_KPPLUS KEYCODE_NUMPAD_ADD 157 0x009D Addition pave numerique 88 0x58 Pave Entree (Keypad Enter) Pave Numerique KEY_KPENTER KEYCODE_NUMPAD_ENTER 160 0x00A0 Entree pave numerique 89 0x59 Pave 1 / Fin Pave Numerique KEY_KP1 KEYCODE_NUMPAD_1 145 0x0091 1 pave numerique 90 0x5A Pave 2 / Bas Pave Numerique KEY_KP2 KEYCODE_NUMPAD_2 146 0x0092 2 pave numerique 91 0x5B Pave 3 / Page Suiv Pave Numerique KEY_KP3 KEYCODE_NUMPAD_3 147 0x0093 3 pave numerique 92 0x5C Pave 4 / Gauche Pave Numerique KEY_KP4 KEYCODE_NUMPAD_4 148 0x0094 4 pave numerique 93 0x5D Pave 5 Pave Numerique KEY_KP5 KEYCODE_NUMPAD_5 149 0x0095 5 pave numerique 94 0x5E Pave 6 / Droite Pave Numerique KEY_KP6 KEYCODE_NUMPAD_6 150 0x0096 6 pave numerique 95 0x5F Pave 7 / Debut Pave Numerique KEY_KP7 KEYCODE_NUMPAD_7 151 0x0097 7 pave numerique 96 0x60 Pave 8 / Haut Pave Numerique KEY_KP8 KEYCODE_NUMPAD_8 152 0x0098 8 pave numerique 97 0x61 Pave 9 / Page Prec Pave Numerique KEY_KP9 KEYCODE_NUMPAD_9 153 0x0099 9 pave numerique 98 0x62 Pave 0 / Inser Pave Numerique KEY_KP0 KEYCODE_NUMPAD_0 144 0x0090 0 pave numerique 99 0x63 Pave . / Suppr Pave Numerique KEY_KPDOT KEYCODE_NUMPAD_DOT 158 0x009E Point pave numerique 100 0x64 Touche Non-US \\ | (&lt; &gt; sur AZERTY) Ponctuation ISO KEY_102ND KEYCODE_BACKSLASH 73 0x0049 Touche &lt; et &gt; a gauche du W sur AZERTY 101 0x65 Menu Contextuel (Application) Systeme KEY_COMPOSE KEYCODE_MENU 82 0x0052 Touche clic droit / menu 102 0x66 Alimentation (Power) Systeme KEY_POWER KEYCODE_POWER 26 0x001A Bouton mise en veille / extinction 103 0x67 Pave = (Keypad Equals) Pave Numerique KEY_KPEQUAL KEYCODE_NUMPAD_EQUALS 161 0x00A1 Egal pave numerique (claviers Mac/Sun) 104 0x68 F13 Fonction Rare KEY_F13 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 105 0x69 F14 Fonction Rare KEY_F14 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 106 0x6A F15 Fonction Rare KEY_F15 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 107 0x6B F16 Fonction Rare KEY_F16 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 108 0x6C F17 Fonction Rare KEY_F17 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 109 0x6D F18 Fonction Rare KEY_F18 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 110 0x6E F19 Fonction Rare KEY_F19 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 111 0x6F F20 Fonction Rare KEY_F20 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 112 0x70 F21 Fonction Rare KEY_F21 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 113 0x71 F22 Fonction Rare KEY_F22 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 114 0x72 F23 Fonction Rare KEY_F23 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 115 0x73 F24 Fonction Rare KEY_F24 NON_MAPPE_PAR_DEFAUT Non mappe sur Android standard (necessite fichier .kl) 116 0x74 Executer (Execute) Systeme Rare KEY_OPEN NON_MAPPE_PAR_DEFAUT Anciens terminaux Unix/Sun 117 0x75 Aide (Help) Systeme Rare KEY_HELP KEYCODE_HELP 259 0x0103 Touche Aide 118 0x76 Menu (Menu) Systeme Rare KEY_PROPS KEYCODE_MENU 82 0x0052 Menu materiel 119 0x77 Selectionner (Select) Systeme Rare KEY_FRONT KEYCODE_BUTTON_SELECT 109 0x006D Selection 120 0x78 Stop (Stop) Media Rare KEY_STOP KEYCODE_MEDIA_STOP 86 0x0056 Arret / Stop 121 0x79 Repeter (Again / Redo) Edition Rare KEY_AGAIN NON_MAPPE_PAR_DEFAUT Repeter l'action 122 0x7A Annuler (Undo) Edition Rare KEY_UNDO NON_MAPPE_PAR_DEFAUT Annuler l'action 123 0x7B Couper (Cut) Edition Rare KEY_CUT KEYCODE_CUT 277 0x0115 Couper (Android 6.0+) 124 0x7C Copier (Copy) Edition Rare KEY_COPY KEYCODE_COPY 278 0x0116 Copier (Android 6.0+) 125 0x7D Coller (Paste) Edition Rare KEY_PASTE KEYCODE_PASTE 279 0x0117 Coller (Android 6.0+) 126 0x7E Rechercher (Find) Systeme Rare KEY_FIND KEYCODE_SEARCH 84 0x0054 Recherche 127 0x7F Muet (Mute) Media KEY_MUTE KEYCODE_VOLUME_MUTE 164 0x00A4 Couper le son 128 0x80 Volume + (Volume Up) Media KEY_VOLUMEUP KEYCODE_VOLUME_UP 24 0x0018 Augmenter le volume 129 0x81 Volume - (Volume Down) Media KEY_VOLUMEDOWN KEYCODE_VOLUME_DOWN 25 0x0019 Baisser le volume 130 0x82 Verrouillage Caps Lock Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Pour claviers a verrouillage mecanique 131 0x83 Verrouillage Num Lock Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Pour claviers a verrouillage mecanique 132 0x84 Verrouillage Scroll Lock Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Pour claviers a verrouillage mecanique 133 0x85 Pave Virgule (Keypad Comma) Pave Numerique Rare KEY_KPCOMMA KEYCODE_NUMPAD_COMMA 159 0x009F Separateur millier/decimal (claviers japonais) 134 0x86 Pave Egal AS/400 Pave Numerique Rare KEY_KPEQUAL KEYCODE_NUMPAD_EQUALS 161 0x00A1 Terminaux IBM AS/400 135 0x87 International 1 (Ro) International KEY_RO KEYCODE_RO 217 0x00D9 Clavier japonais JIS (underscore / barre oblique) 136 0x88 International 2 (Katakana/Hiragana) International KEY_KATAKANAHIRAGANA KEYCODE_KANA 218 0x00DA Bascule Kana japonais 137 0x89 International 3 (Yen) International KEY_YEN KEYCODE_YEN 216 0x00D8 Symbole Yen japonais 138 0x8A International 4 (Henkan) International KEY_HENKAN KEYCODE_HENKAN 214 0x00D6 Conversion Kanji japonais 139 0x8B International 5 (Muhenkan) International KEY_MUHENKAN KEYCODE_MUHENKAN 213 0x00D5 Non-conversion japonais 140 0x8C International 6 (KPJPComma) International KEY_KPJPCOMMA KEYCODE_NUMPAD_COMMA 159 0x009F Virgule pave japonais 141 0x8D International 7 International KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve international 142 0x8E International 8 International KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve international 143 0x8F International 9 International KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve international 144 0x90 LANG 1 (Hangul / Kana) Langue KEY_HANGEUL KEYCODE_KANA 218 0x00DA Bascule Coreen Hangul ou Kana 145 0x91 LANG 2 (Hanja / Eisu) Langue KEY_HANJA KEYCODE_EISU 212 0x00D4 Conversion Coreen Hanja ou Alphanumerique 146 0x92 LANG 3 (Katakana) Langue KEY_KATAKANA KEYCODE_KANA 218 0x00DA Mode Katakana 147 0x93 LANG 4 (Hiragana) Langue KEY_HIRAGANA KEYCODE_KANA 218 0x00DA Mode Hiragana 148 0x94 LANG 5 (Zenkaku/Hankaku) Langue KEY_ZENKAKUHANKAKU KEYCODE_ZENKAKU_HANKAKU 211 0x00D3 Pleine largeur / demi-largeur japonais 149 0x95 LANG 6 Langue KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve langue 150 0x96 LANG 7 Langue KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve langue 151 0x97 LANG 8 Langue KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve langue 152 0x98 LANG 9 Langue KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Reserve langue 153 0x99 Effacement Alternatif (Alt Erase) Edition Rare KEY_ALTERASE NON_MAPPE_PAR_DEFAUT Terminaux specifiques 154 0x9A SysReq / Attention Systeme Rare KEY_SYSRQ KEYCODE_SYSRQ 120 0x0078 Requete systeme 155 0x9B Annuler (Cancel) Systeme Rare KEY_CANCEL NON_MAPPE_PAR_DEFAUT Annulation terminal 156 0x9C Effacer (Clear) Edition Rare KEY_CLEAR KEYCODE_CLEAR 28 0x001C Effacer champ / ecran 157 0x9D Precedent (Prior) Navigation Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Terminaux IBM 158 0x9E Retour (Return) Controle Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Distinct de Enter sur certains terminaux 159 0x9F Separateur (Separator) Controle Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Separateur de champ 160 0xA0 Out Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Terminaux mainframe 161 0xA1 Oper Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Terminaux mainframe 162 0xA2 Clear / Again Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Terminaux mainframe 163 0xA3 CrSel / Props Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Terminaux mainframe 164 0xA4 ExSel Systeme Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Terminaux mainframe 176 0xB0 Pave 00 Pave Numerique Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Claviers comptables / caisse 177 0xB1 Pave 000 Pave Numerique Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Claviers comptables / caisse 178 0xB2 Separateur Milliers Pave Numerique Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Selon parametres regionaux 179 0xB3 Separateur Decimal Pave Numerique Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Selon parametres regionaux 180 0xB4 Unite Monetaire Pave Numerique Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Symbole devise 181 0xB5 Sous-unite Monetaire Pave Numerique Rare KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Centimes 182 0xB6 Pave ( (Parenthese ouvrante) Pave Scientifique KEY_KPLEFTPAREN KEYCODE_NUMPAD_LEFT_PAREN 162 0x00A2 Calculatrices / terminaux 183 0xB7 Pave ) (Parenthese fermante) Pave Scientifique KEY_KPRIGHTPAREN KEYCODE_NUMPAD_RIGHT_PAREN 163 0x00A3 Calculatrices / terminaux 184 0xB8 Pave { (Accolade ouvrante) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Claviers programmeurs 185 0xB9 Pave } (Accolade fermante) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Claviers programmeurs 186 0xBA Pave Tabulation Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Tabulation pave 187 0xBB Pave Retour Arriere Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Backspace pave 188 0xBC Pave Hex A Pave Hexadecimal KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Saisie hexadecimale 189 0xBD Pave Hex B Pave Hexadecimal KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Saisie hexadecimale 190 0xBE Pave Hex C Pave Hexadecimal KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Saisie hexadecimale 191 0xBF Pave Hex D Pave Hexadecimal KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Saisie hexadecimale 192 0xC0 Pave Hex E Pave Hexadecimal KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Saisie hexadecimale 193 0xC1 Pave Hex F Pave Hexadecimal KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Saisie hexadecimale 194 0xC2 Pave XOR Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Operateur logique XOR 195 0xC3 Pave ^ (Puissance) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Exposant 196 0xC4 Pave % (Pourcentage) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Pourcentage 197 0xC5 Pave &lt; (Inferieur) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Comparaison 198 0xC6 Pave &gt; (Superieur) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Comparaison 199 0xC7 Pave &amp; (ET bit-a-bit) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Operateur AND 200 0xC8 Pave &amp;&amp; (ET logique) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Operateur logique AND 201 0xC9 Pave | (OU bit-a-bit) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Operateur OR 202 0xCA Pave || (OU logique) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Operateur logique OR 203 0xCB Pave : (Deux-points) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Deux-points 204 0xCC Pave # (Diese) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Diese 205 0xCD Pave Espace Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Espace pave 206 0xCE Pave @ (Arobase) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Arobase 207 0xCF Pave ! (Exclamation) Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Negation / Factorielle 208 0xD0 Pave Memory Store Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Memoire calculatrice 209 0xD1 Pave Memory Recall Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Rappel memoire 210 0xD2 Pave Memory Clear Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Effacer memoire 211 0xD3 Pave Memory Add (M+) Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Ajouter a la memoire 212 0xD4 Pave Memory Subtract (M-) Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Soustraire de la memoire 213 0xD5 Pave Memory Multiply Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Multiplier memoire 214 0xD6 Pave Memory Divide Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Diviser memoire 215 0xD7 Pave +/- (Changement signe) Pave Calculatrice KEY_KPPLUSMINUS NON_MAPPE_PAR_DEFAUT Inversion de signe 216 0xD8 Pave Clear (C) Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Effacer tout 217 0xD9 Pave Clear Entry (CE) Pave Calculatrice KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Effacer saisie en cours 218 0xDA Pave Binary Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Mode binaire 219 0xDB Pave Octal Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Mode octal 220 0xDC Pave Decimal Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Mode decimal 221 0xDD Pave Hexadecimal Pave Scientifique KEY_UNKNOWN NON_MAPPE_PAR_DEFAUT Mode hexadecimal 224 0xE0 Ctrl Gauche (Left Control) Modificateur KEY_LEFTCTRL KEYCODE_CTRL_LEFT 113 0x0071 Controle gauche 225 0xE1 Maj Gauche (Left Shift) Modificateur KEY_LEFTSHIFT KEYCODE_SHIFT_LEFT 59 0x003B Majuscule gauche 226 0xE2 Alt Gauche (Left Alt) Modificateur KEY_LEFTALT KEYCODE_ALT_LEFT 57 0x0039 Alt gauche 227 0xE3 Windows / Cmd Gauche (Left GUI) Modificateur KEY_LEFTMETA KEYCODE_META_LEFT 117 0x0075 Touche Super / Windows / Command gauche 228 0xE4 Ctrl Droit (Right Control) Modificateur KEY_RIGHTCTRL KEYCODE_CTRL_RIGHT 114 0x0072 Controle droit 229 0xE5 Maj Droite (Right Shift) Modificateur KEY_RIGHTSHIFT KEYCODE_SHIFT_RIGHT 60 0x003C Majuscule droite 230 0xE6 Alt Gr / Alt Droit (Right Alt) Modificateur KEY_RIGHTALT KEYCODE_ALT_RIGHT 58 0x003A AltGr sur AZERTY 231 0xE7 Windows / Cmd Droit (Right GUI) Modificateur KEY_RIGHTMETA KEYCODE_META_RIGHT 118 0x0076 Touche Super / Windows / Command droit"
  },
  {
    "title": "veille-technologique-les-logiciels-libres-pour-linux.html",
    "path": "bts/veille-technologique/veille-technologique-les-logiciels-libres-pour-linux.html",
    "url": "/portfolio/bts/veille-technologique/veille-technologique-les-logiciels-libres-pour-linux.html",
    "content": "veille-technologique-les-logiciels-libres-pour-linux.html Veille technologique Veille technologique : les logiciels libres pour linux Résumé rapide : Les logiciels libres pour Linux connaissent une forte dynamique, avec des outils de veille technologique basés sur l'open source, l'auto-hébergement et la sécurité. Les solutions comme Shaarli, FreshRSS ou des plateformes collaboratives permettent de suivre efficacement l'évolution des projets et des vulnérabilités Net-Security LinuxFr.org journalduhacker.net. 🌐 Tendances actuelles des logiciels libres pour Linux - Montée en puissance des outils auto-hébergeables : Beaucoup de professionnels privilégient des solutions qu'ils peuvent installer eux-mêmes pour garder le contrôle sur leurs données. Exemples : Shaarli (gestion de liens), FreshRSS (lecteur RSS libre) Net-Security. - Focus sur la sécurité : La veille technologique dans l'IT et la cybersécurité repose sur des logiciels libres capables de suivre les vulnérabilités. Certains projets comme OpenCVE permettent de surveiller les failles, même si leur licence n'est pas toujours considérée comme pleinement libre LinuxFr.org. - Interopérabilité et personnalisation : Les logiciels libres offrent une flexibilité pour s'intégrer dans des environnements Linux variés, que ce soit pour le développement, l'administration système ou la recherche. 🔧 Outils libres utilisés pour la veille - Shaarli : gestionnaire de bookmarks minimaliste et libre, utile pour stocker et partager des liens. - FreshRSS : agrégateur RSS open source, permettant de centraliser les flux d'actualités technologiques. - Wallabag : outil libre pour sauvegarder et lire des articles hors ligne. - Nextcloud + plugins : plateforme collaborative libre qui peut être enrichie pour la veille documentaire. - Share-links (Django/Python) : solution développée par la communauté pour partager des ressources journalduhacker.net. 📈 Enjeux stratégiques - Souveraineté numérique : L'usage de logiciels libres sur Linux permet d'éviter la dépendance aux solutions propriétaires. - Communauté active : Les projets libres évoluent rapidement grâce aux contributions de développeurs et d'utilisateurs. - Durabilité : Les logiciels libres sont souvent pérennes, car leur code est ouvert et peut être repris même si le projet initial s'arrête. 🚀 Perspectives - Automatisation de la veille : intégration d'outils libres avec des scripts Linux pour automatiser la collecte et l'analyse de données. - IA et open source : émergence de projets libres intégrant l'intelligence artificielle pour améliorer la pertinence des informations surveillées. - Collaboration accrue : plateformes libres favorisant le partage de connaissances entre équipes et communautés. 👉 En résumé, la veille technologique sur Linux s'appuie sur un écosystème riche de logiciels libres qui garantissent sécurité, autonomie et flexibilité. Pour une stratégie efficace, il est recommandé de combiner plusieurs outils (RSS, bookmarking, partage collaboratif) afin de couvrir l'ensemble des sources pertinentes. Sources : Net-Security LinuxFr.org Journal du hacker Vous pouvez aussi utiliser Google Alertes comme outil pour la veille : ✅ Avantages de Google Alertes - Gratuit et simple : il suffit de définir des mots-clés (ex. logiciels libres Linux, sécurité open source). - Automatisation : vous recevez directement par email les nouvelles publications correspondant à vos critères. - Large couverture : Google indexe une grande partie du web, ce qui permet de ne pas manquer d'informations importantes. ⚠️ Limites à garder en tête Pas open source : contrairement à des outils comme FreshRSS ou Shaarli, vous ne contrôlez pas le code ni vos données. Dépendance à Google : les résultats sont filtrés par l'algorithme de Google, donc pas toujours exhaustifs. Moins personnalisable : difficile d'intégrer Alertes dans un workflow Linux automatisé sans passer par des scripts ou des redirections d'emails. 💡 Astuce hybride Beaucoup de professionnels combinent Google Alertes avec des outils libres : - Envoyer les alertes vers une boîte mail, puis les récupérer avec Thunderbird (client libre). - Intégrer les flux RSS de Google Alertes (possible via une petite manipulation) dans FreshRSS pour centraliser la veille. 👉 Donc oui, vous pouvez l'utiliser, mais pour une veille technologique orientée logiciels libres sur Linux , il est souvent plus cohérent de compléter Google Alertes par des outils open source afin de garder la maîtrise de tes données et d'automatiser votre suivi."
  },
  {
    "title": "villagemanoir_20261017.png",
    "path": "minecraft/monde_20261017villagemanoir/villagemanoir_20261017.png",
    "url": "/photos360/minecraft/monde_20261017villagemanoir/villagemanoir_20261017.png",
    "content": "villagemanoir_20261017.png"
  },
  {
    "title": "vincendo_container_20240817_135505.jpg",
    "path": "la_reunion/vincendo_container_20240817_135505.jpg",
    "url": "/photos360/la_reunion/vincendo_container_20240817_135505.jpg",
    "content": "vincendo_container_20240817_135505.jpg"
  },
  {
    "title": "visionneuse-images.apk",
    "path": "applications/visionneuse-images.apk",
    "url": "/android/applications/visionneuse-images.apk",
    "content": "visionneuse-images.apk"
  },
  {
    "title": "visionneuse-photo360.html",
    "path": "visionneuse-photo360.html",
    "url": "/outils/visionneuse-photo360.html",
    "content": "visionneuse-photo360.html Photo 360° ≡ Menu Interaction : Inertie : Repos : Valeurs par défaut Moteur WebGL Recentrer Rotation auto Informations Texture de démonstration Photos 360° ↑ ← ↓ → 75° Relâchez pour charger la photo 360°"
  },
  {
    "title": "visionneuse3d.html",
    "path": "visionneuse3d.html",
    "url": "/outils/visionneuse3d.html",
    "content": "visionneuse3d.html Visionneuse 3D - GLTF, GLB, OBJ, STL Fermer ≡ Menu Recentrer Rotation auto Solide Filaire Solide + contours Modèle : Arrière plan : Grille Axes Aide • Glisser avec clic gauche / 1 doigt / flèches : pivoter • Glisser avec clic droit / 2 doigts / ZQSD ou WASD : se déplacer • Pincer avec 2 doigts / tourner ou glisser molette / Ctrl + ou - : zoomer / dézoomer Bibliothèques 3D https://unpkg.com/three@0.128.0/build/three.min.js https://unpkg.com/three@0.128.0/examples/js/controls/OrbitControls.js https://unpkg.com/three@0.128.0/examples/js/loaders/GLTFLoader.js https://unpkg.com/three@0.128.0/examples/js/loaders/OBJLoader.js https://unpkg.com/three@0.128.0/examples/js/loaders/STLLoader.js Fermer ↑ ← ↓ → 50° Relâchez pour charger la photo 360°"
  },
  {
    "title": "voidtrain.json",
    "path": "applications/actions-clavier-gaming/voidtrain.json",
    "url": "/android/applications/actions-clavier-gaming/voidtrain.json",
    "content": "voidtrain.json"
  },
  {
    "title": "wazuh.txt",
    "path": "stage-bts2/wazuh.txt",
    "url": "/portfolio/stage-bts2/wazuh.txt",
    "content": "wazuh.txt Wazuh est une plateforme SIEM Open Source. Elle permet de détecter des intrusions (HIDS) et de surveiller pour la sécurité et la conformité réglementaire. Wazuh s'applique aussi bien sur les postes de travails, serveurs et environnements cloud. - Le wazuh agent est installé sur chaque système à surveiller, il collecte des données de logs, analyse leur contenu selon des règles de sécurité. - Le Wazuh Server (Manager), analyse les données reçues des agents, applique les règles de corrélation et orchestre l'ensemble du processus de détection. - Le Wazuh indexer permet à la recherche des données d'être performante. L'interface de visualisation Wazuh Dashboards permet de gérer les alertes de façon intuitive. Comparaison rapide : Wazuh vs autres SIEM (Security Information and Event Management) +---------------------------+-----------------------+---------------------+-------------------------------------+ | Critère | Wazuh (Open Source) | Splunk (Commercial) | Elastic SIEM (Open Source) | +---------------------------+-----------------------+---------------------+-------------------------------------+ | Coût | Gratuit (open source) | Élevé (licences) | Gratuit, mais support payant | +---------------------------+-----------------------+---------------------+-------------------------------------+ | Flexibilité | Très personnalisable | Moins flexible | Flexible mais orienté Elastic Stack | +---------------------------+-----------------------+---------------------+-------------------------------------+ | Fonctionnalités XDR | Oui (intégré) | Limité | Partiel | +---------------------------+-----------------------+---------------------+-------------------------------------+ | Conformité réglementaire | Oui | Oui | Oui | +---------------------------+-----------------------+---------------------+-------------------------------------+ | Complexité d'installation | Moyenne | Élevée | Moyenne | +---------------------------+-----------------------+---------------------+-------------------------------------+"
  },
  {
    "title": "WifiClient.java",
    "path": "sources/ClavierBluetooth/app/src/main/java/com/gabriel/clavierbluetooth/WifiClient.java",
    "url": "/android/sources/ClavierBluetooth/app/src/main/java/com/gabriel/clavierbluetooth/WifiClient.java",
    "content": "WifiClient.java"
  },
  {
    "title": "worker.min.js",
    "path": "libs/tesseract/worker.min.js",
    "url": "/ocr/libs/tesseract/worker.min.js",
    "content": "worker.min.js"
  },
  {
    "title": "zxing-browser.min.js",
    "path": "libs/codes-qr-barres/zxing-browser.min.js",
    "url": "/outils/libs/codes-qr-barres/zxing-browser.min.js",
    "content": "zxing-browser.min.js"
  },
  {
    "title": "zxing-es5.min.js",
    "path": "libs/codes-qr-barres/zxing-es5.min.js",
    "url": "/outils/libs/codes-qr-barres/zxing-es5.min.js",
    "content": "zxing-es5.min.js"
  }
];
