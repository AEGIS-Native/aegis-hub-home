# Prepare a source-verified IIASA Picture Pile record for CitSci-X

- Mission: https://hub.aegishome.org/missions/msn-9af003f3e8289ac2204a
- Who made it and who checked it: AUTHORS.md in this folder
- Licence: CC BY 4.0
- Changed after acceptance (2026-12-24): a researcher's name and staff-page link were replaced by the campaign's official page, contact not confirmed.

---

# CitSci-X candidate contribution: IIASA Picture Pile — Woody Biomass Change
Prepared 2026-12-20 (KST) | Mission msn-9af003f3e8289ac2204a
Status: provisional candidate; NOT submitted to JRC/GitHub.

## 1. Source register

S1 — IIASA campaign page, “New Citizen Science Picture Pile Campaign: Woody Biomass Change”
https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change
Accessed 2026-12-20. Supports: campaign title; launch window Dec 2026–Jun 2027; browser or Picture Pile mobile-app participation; first task compares two satellite images from 2015 and 2024; response choices are no change/increase/decrease/can't tell; later task stages address drivers of gain/loss; intended output is an open georeferenced reference dataset for forests, land use and climate across the EU+ and China; the campaign is part of BioClima.

S2 — IIASA official campaign page (contact not confirmed)
https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change
Accessed 2026-12-20. No campaign-specific contact is designated; the contact is not confirmed.

S3 — BioClima official project site
https://bioclima.net/
Accessed 2026-12-20. Describes BioClima as a project on land use, climate and biodiversity impacts and EU–China collaboration. It does NOT identify the lead organisation for this citizen-science campaign.

S4 — CitSci-X contribution instructions
https://github.com/ec-jrc/citsci-explorer/blob/master/README.md
Accessed 2026-12-20. README says contributions use paired catalog/project CSVs and a PR; contributors are advised first to open an issue describing the data source and projects so maintainers can confirm scope.

S5 — Current CitSci-X files read via GitHub
- config/sources.php blob SHA 2f0011d242c00712f9afc3749f4edbafa985eb3a (lists source files 1, 2, 3; next filename number would provisionally be 4).
- src/1-projects-citsci.csv blob SHA 8125429e2b0cd46ec29ffbe301cecadd24ee3328 (503 project rows, UIDs 1–545).
- src/2-projects-citsci.csv blob SHA 9dc788fc60caee13a0c03933b12ff688520e05eb (10 rows; IDs 546–552 and 555–557).
- src/3-projects-citsci.csv blob SHA 041aacb8e0a44f92eedcb55a256f5504493c5f07 (2 rows; IDs 553–554).
- src/3-catalog-citsci.csv blob SHA 748e0e71b57463380f77ea865910c8e9d9878b7e.
- examples/N-projects-name.csv blob SHA 62661b2ddad07a583d6fc41854527184e9942a09.
- scripts/normalise-projects.php blob SHA 782c94a45c14ef9faa9e08f8d74cdc14cdaa8f88.
The checked project rows have maximum UID 557; UID 558 is a provisional next value only. A live maintainer should confirm both file number and ID allocation before use.

The public GitHub issue search for this repository returned no open issues at the time checked. No issue or PR was created.

## 2. Provisional paired CSV draft

### Candidate catalog file
Provisional filename: `4-catalog-iiasa.csv`
The following row is in the observed six-column CSV shape. The final `c_type` value is deliberately provisional.

```csv
c_name,c_description,c_contact,c_url,c_publisher,c_type
IIASA Picture Pile: Woody Biomass Change campaign,Official IIASA campaign source for the citizen-science Picture Pile activity comparing 2015 and 2024 satellite images to classify changes in woody vegetation. The campaign runs December 2026 to June 2027 and is part of BioClima.,https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change,https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change,International Institute for Applied Systems Analysis (IIASA),IIASA Picture Pile
```

### Candidate project file
Provisional filename: `4-projects-iiasa.csv`
The row is aligned to the currently checked 37-column header from src/3-projects-citsci.csv / examples/N-projects-name.csv. There are 17 empty SDG fields because no defensible score was established from the campaign source.

```csv
UID,Name,Website,Contact,Brief description,Geographical extent,Geographic coverage,Lead organisation name,Lead organisation category,Start year,Still active,End year,Primary environmental domain,Primary environmental field,Primary category of project,Social uptake,Policy aims,Policy aims explanation,Policy relevance,SDG 1 - Poverty,"SDG 2 - Food, sustainable agriculture",SDG 3 - Health and well-being,SDG 4 - Education,SDG 5 - Gender equality,SDG 6 - Water availability and sustainable management,"SDG 7 - Energy affordable, reliable, sustainable",SDG 8 - Sustainable economic growth and employment,"SDG 9 - Resilient infrastructure, innovation",SDG 10 - Reduce inequality,"SDG 11 - Sustainable, resilient cities/settlements",SDG 12 - Sustainable consumption and production,SDG 13 - Action to combat climate change and its impacts,SDG 14 - Marine conservation and sustainable development,"SDG 15 - Terrestrial biodiversity conservation, sustainable forest management and land use management","SDG 16 - Peace, justice for all",SDG 17 - Strengthen Global Partnership for Sustainable Development,Source
558,Woody Biomass Change (Picture Pile),https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change,https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change,"Citizen-science campaign in which participants compare satellite images of the same locations from 2015 and 2024 and classify visible increases, decreases or no change in woody vegetation; later stages will investigate drivers of gains and losses. The campaign contributes to an open georeferenced reference dataset for forests, land use and climate.",Macro-regional,Unknown,Unknown,Unknown,2026,Yes,2027,Terrestrial,"Biodiversity, nature and landscapes",Crowd-sourcing,,,The official campaign description states research and open-reference-data aims but does not specify policy uptake.,NA: no clear policy link,,,,,,,,,,,,,,,,,,IIASA Picture Pile
```

Column-count check: 37 header fields and 37 project values. This is a draft, not a validated PR payload.

## 3. Field-by-field provenance and unresolved values

| Field | Draft value | Evidence / status |
|---|---|---|
| UID | 558 | Provisional; combined current files max at 557. Maintainer must confirm. |
| Name | Woody Biomass Change (Picture Pile) | Shortened from official campaign title. |
| Website | IIASA campaign page | Official source S1. |
| Contact | IIASA campaign page | Contact not confirmed. |
| Description | 2015/2024 satellite comparison and woody vegetation change | S1. |
| Geographical extent | Macro-regional | Provisional classification from Europe and China scope. |
| Geographic coverage | Unknown | S1 says “EU+ and China” but does not enumerate ISO 3166 country names. Do not substitute “Europe” as a country. |
| Lead organisation | Unknown | IIASA hosts the campaign page and BioClima is the project, but no lead partner is stated. |
| Lead organisation category | Unknown | Cannot safely classify the unknown lead. |
| Start year | 2026 | S1 says campaign runs from December 2026. |
| Still active | Yes | Current date is 2026-12-20, within campaign window. |
| End year | 2027 | S1 says campaign runs to June 2027. |
| Environmental domain | Terrestrial | Provisional classification based on forest/woody vegetation. |
| Environmental field | Biodiversity, nature and landscapes | Provisional classification; campaign also covers climate and land use. |
| Primary category | Crowd-sourcing | Provisional: distributed volunteers classify paired images. Confirm with maintainers. |
| Social uptake | Blank | No participant count or uptake level in S1. |
| Policy aims | Blank | S1 describes research and reference data, not a specific policy aim. |
| Policy explanation | Research/open reference-data aim; policy uptake not specified | S1. |
| Policy relevance | NA: no clear policy link | Provisional; no specific policy outcome is documented in S1. |
| SDG 1–17 | Blank | No impact scoring is justified by the source page alone. |

## 4. Schema discrepancy — maintainer decision required

README describes newer project fields such as id/name/description, geographic scope and a controlled list of project categories; its c_type description says Desk research or Online survey. The actual current CSV template and normalizer use the older 37-column set (UID, Name, Website, Contact, Brief description, …, Source).

The files themselves also show source-label semantics vary:
- source 1 c_type = “Desk research”; project Source = “Original EC Study”.
- source 2 c_type = “Online survey”; project Source = “EUSurvey”.
- source 3 c_type = “Irish EPA”; project Source = “Irish EPA”.

Therefore the pair above uses “IIASA Picture Pile” as a provisional source label to match the latest observed source-3 pattern, but this conflicts with the README's method-oriented c_type description. Do not merge or submit until maintainers state which schema and semantics are authoritative.

Additional unresolved points:
- The official page says EU+ and China but no country-by-country coverage.
- The official page names IIASA researchers but does not identify a campaign lead partner.
- The campaign's scientific value is clear, but a policy uptake or SDG impact score is not documented.
- The official page provides no project-specific contact email; the contact is not confirmed.

## 5. Draft maintainer issue (not posted)

Title: Propose adding IIASA Picture Pile “Woody Biomass Change” to CitSci-X

Body:
“I propose adding the IIASA Picture Pile citizen-science campaign ‘Woody Biomass Change’ as a candidate project record. Official description: https://iiasa.ac.at/news/nov-2026/new-citizen-science-picture-pile-campaign-woody-biomass-change . It runs Dec 2026–Jun 2027 and asks volunteers to compare 2015 and 2024 satellite images to classify woody vegetation change, contributing to an open georeferenced dataset for forests, land use and climate across Europe and China. Before preparing a PR, could maintainers confirm: (1) is this campaign in scope for CitSci-X; (2) is the README's newer schema authoritative or the current 37-column CSV/normalise-projects.php schema; (3) should c_type represent collection method or source label; (4) how should EU+ and China be recorded where the source does not enumerate countries; (5) should unknown lead organisation/social uptake/SDG fields be blank or use a standard token; and (6) are provisional file number 4 and project UID 558 available?”

## 6. Non-submission checklist

- [x] Official campaign page read; date window and task are sourced.
- [x] CitSci-X README read; paired CSV and issue-first workflow identified.
- [x] Current source file sequence and project UID maximum inspected.
- [x] Current example project header read; draft row has 37 values.
- [x] Unknown data left unscored or labelled Unknown.
- [ ] JRC maintainer confirms eligibility and schema.
- [ ] JRC confirms c_type/Source semantics, geographic encoding and ID allocation.
- [ ] A different controlling owner independently reviews the field mapping.
- [ ] Only after those steps, and any separately authorized GitHub action, create the external issue/PR.

No GitHub issue, branch, commit or PR was created. No citizen-science image classifications were submitted. This is a research and metadata draft only.
