function openMenuPopup() {
  var container = document.getElementById("popupMenuContent");
  container.innerHTML = window.popupMenuHTML;
  openPopupMenu(container);
}
window.popupMenuHTML =
    'Portfolio' +
    '<ul>' +
    '<li><a href="../portfolio/search.html">Rechercher</a></li>' +
    '<li><a href="../portfolio/arbo.html">Arborescence</a></li>' +
    '<li><a href="https://github.com/gabrielriviere999-commits/portfolio">Dépôt GitHub</a></li>' +
    '<li><a href="https://codeload.github.com/gabrielriviere999-commits/portfolio/zip/refs/heads/main" download>Télécharger dépôt</a></li>' +
    '</ul>' +
    'Outils' +
    '<ul>' +
    '<li><a href="../outils/search.html">Rechercher</a></li>' +
    '<li><a href="../outils/arbo.html">Arborescence</a></li>' +
    '<li><a href="https://github.com/gabrielriviere999-commits/outils">Dépôt GitHub</a></li>' +
    '<li><a href="https://codeload.github.com/gabrielriviere999-commits/outils/zip/refs/heads/main" download>Télécharger dépôt</a></li>' +
    '</ul>';
