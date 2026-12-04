// LUCID premium plugins: the drawer on lucid-agents.com opens when the URL carries #plugins.
export const PLUGINS_URL = "https://lucid-agents.com/#plugins";

/** The newest stable LUCID release. Bump it with each stable release; the download buttons always fetch the
 *  newest files anyway, this only labels them. */
export const LATEST_VERSION = "2.8.1";

/** Every LUCID release, for other versions and formats. */
export const RELEASES_URL = "https://github.com/mlcyclops/lucidagentide/releases";

/** A file of the newest stable release. GitHub redirects /releases/latest/download/<file> to it. */
export function latestDownload(file: string): string {
  return `${RELEASES_URL}/latest/download/${file}`;
}
