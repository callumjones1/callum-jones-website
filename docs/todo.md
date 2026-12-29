# To do

A running list across both computers. Tick items off with the date (`- [x] ... (YYYY-MM-DD)`) and move them to Done.

## When something is published

- [ ] *Digital Masculinities* (Oxford University Press), chapter "Andrew Tate and the Discursive Politics of Masculinity on Reddit": add the book cover, link, year and publication date
- [ ] *Handbook of Network Criminology* (Edward Elgar), chapter "Disrupting organised criminal groups using Social Network Analysis": add the book cover, link, year and publication date, then add it to the NIDG project outputs
- [ ] Preprints that become journal articles: replace the preprint entry, and update its link in `data/nidg.json` if it is a NIDG output

How: covers go in `public/images/covers/` and `data/covers.json`; entries are in `data/publications.json`. See the README.

## Content

- [ ] Bio: Callum to check the new wording on the homepage and About page
- [ ] AVERT is moving to Griffith University: add the new affiliation to the resume once it is official, and check the logo and website link
- [ ] Pathways to Radicalisation: the resume says the report went to the Department of Defence, the project page says Victoria Police. Callum to confirm whether both are right
- [ ] Pathways to Radicalisation page (`/projects/pathways`): add more detail, if any can be public (Callum to supply). Confirm the funding line, "via the Australian Institute of Criminology"
- [ ] PhD page (`/projects/phd`): add more detail (Callum to supply)
- [ ] NIDG and OMCG pages: ask David Bright and Chad Whelan to check the wording
- [ ] *Youth* journal: replace the wide logo with a proper cover, if there is one
- [ ] News coverage of "White Warriors and Weak Women": Callum to check two stories that could not be opened, South China Morning Post (7 September 2025, probably "Online radicalisation in Australia is here", scmp.com article 3324549) and Slate France (1 August 2024). Add them to `data/media.json` if they cite the paper

## Features

- [ ] Research themes: Callum to check the draft theme tags on each paper (`themes` in `data/publications.json`, names in `data/themes.json`)
- [ ] Visual politics and humour topic: Callum to decide whether "Neoliberal capitalism and the political aesthetics of tradwife imagery" belongs there too
- [ ] Topic list on Publications: Callum to check that topics fold away on a second click
- [ ] Topic menu on Publications: Callum to check it on a phone
- [ ] Research themes: decide whether each theme also gets its own page with a short description
- [ ] New papers added by the automatic update have no theme until one is added by hand (a published version keeps its preprint's themes)

## Google knowledge panel

- [ ] Claim the panel: open its share link while signed in to the Google account that has Search Console, then "Claim this knowledge panel"
- [ ] ORCID: replace the dead Google Scholar link, add callumdjones.com, and add the job title at Deakin
- [ ] Google Scholar: add callumdjones.com as the homepage, if it is not there
- [ ] Deakin Experts: ask for one job title, Research Fellow (it says both Associate Research Fellow and Research Associate)
- [ ] AVERT: check for duplicate profiles, and keep `/people/callum-d-jones/`
- [ ] Monash Lens: ask them to update "PhD candidate" and the name
- [ ] Search Console: request indexing for the homepage and About page

## Set-up checks

- [ ] PostHog: confirm visits show an IP address and city. If not, turn on IP data capture in Settings > Project > General
- [ ] Opt out of analytics at callumdjones.com/privacy in each browser Callum uses
- [ ] Cloudflare: switch `www` to Proxied, to match the other records (optional)

## By date

- [ ] Early March 2027: check that GitHub's HTTPS certificate has renewed (expires 22 March 2027). If not, set the five Cloudflare records to DNS only until it does
- [ ] End of June 2027: NIDG and OMCG both finish. Move them to Past Projects, unless extended
- [ ] 4 October 2027: thesis embargo ends. Update the PhD page
- [ ] December 2028: NIPG finishes

## Done

- [x] Site logo, and logos for the Australian Institute of Criminology and Victorian Government (2026-12-29)
- [x] Daily citations: set up on the Windows PC (2026-12-29)
- [x] Visual humour topic widened to "Far-right visual politics and humour", with two papers added (2026-12-29)
- [x] Search Console indexing notices checked: expected, nothing to fix (2026-12-29)
- [x] Google Search Console: add callumdjones.com and submit the sitemap (2026-12-24)
- [x] Research themes: tag papers and add theme filters to the Publications page (2026-12-23)
- [x] NIPG page: add the date to the ethics approval entry (2026-12-23)
- [x] Academy of the Social Sciences in Australia: add a logo to the resume (2026-12-23)
