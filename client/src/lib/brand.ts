/** Shared branding and trademark strings for UI attribution. */

export const PROJECT_NAME = "The Buselligence Project";
export const PRODUCT_NAME = "Buselligence by Contlas";
export const TRADEMARK_OWNER = "Contlas Inc.";
export const CREATOR_URL = "https://contlas.com";

export function copyrightYear(): number {
  return new Date().getFullYear();
}

export const TRADEMARK_SHORT =
  "Buselligence™ and The Buselligence Project™ are trademarks of Contlas Inc.";

export const TRADEMARK_FOOTER = `© ${copyrightYear()} ${TRADEMARK_OWNER} ${TRADEMARK_SHORT}`;

export const TRADEMARK_NOTICE =
  "Source code is open source under the MIT License. Use of the Buselligence name, logos, or official branding is not granted by the software license and requires permission from Contlas Inc.";

export const FORK_NOTICE =
  "Forks and derivatives should use their own branding and may not represent themselves as the official Buselligence Project unless authorized by Contlas Inc.";
