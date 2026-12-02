/**
 * Chemin d'un fichier de public/ (ex. '/logo.png'), qui fonctionne aussi quand le site
 * est servi dans un sous-dossier (GitHub Pages : https://compte.github.io/depot/).
 * Les adresses complètes (https://…) sont laissées telles quelles.
 */
export const asset = (path: string) =>
  /^[a-z]+:\/\//i.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, '');
