# The codes with no flag in this version, and why

Made by `pnpm data`. Each of the 250 countries in Kuni, the first-level subdivisions of JP, CA, US, AU, GB, DE, FR, CH, AT, BR, ES, IT, NL, PT, PK, ET, ID, IN, RU, the places with reserved codes and the 71 former countries and teams of sport has a flag or a reason here.
The decisions behind the reasons are in [decisions.md](decisions.md).

| Code | Place | Why | Commons file |
| --- | --- | --- | --- |
| `AQ` | Antarctica | Antarctica has no official flag. Wikidata's flag for the code is the Antarctic Treaty's, on another item, and its drawing is CC BY-SA; the flags proposed for the continent are no government's. It has no default flag here: Graham Bartram's and the True South proposals are its variants, asked for by name (`flag("AQ", { variant: "true-south" })`, docs/decisions.md). |  |
| `CC` | Cocos (Keeling) Islands | Commons gives its licence as CC BY-SA 4.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of the Cocos (Keeling) Island.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Cocos_(Keeling)_Island.svg) |
| `EH` | Western Sahara | Western Sahara has no flag of its own on Wikidata, and two states claim it: the Sahrawi Arab Democratic Republic and Morocco. It has no default flag here, so as to take neither side: each one's flag is a variant, asked for by name (`flag("EH", { variant: "sadr" })`, docs/decisions.md). |  |
| `ES-AN` | Andalusia | Commons gives its licence as CC BY-SA 4.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Andalucía.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Andaluc%C3%ADa.svg) |
| `ES-AR` | Aragon | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Aragon.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Aragon.svg) |
| `ES-AS` | Asturias | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Asturias (gala).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Asturias_(gala).svg) |
| `ES-CB` | Cantabria | Commons gives its licence as CC BY-SA 2.5, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Cantabria (Official).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Cantabria_(Official).svg) |
| `ES-CE` | Ceuta | Commons gives its licence as CC BY-SA 4.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Ceuta.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Ceuta.svg) |
| `ES-ML` | Melilla | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Melilla.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Melilla.svg) |
| `ES-PV` | Basque Country | Commons gives its licence as CC BY-SA 2.5, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of the Basque Country.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Basque_Country.svg) |
| `ET-DD` | Dire Dawa | Dire Dawa has a flag on Commons (Flag of Dire Dawa, Ethiopia.svg), but the file declares more XML entities than the optimiser reads (its limit guards against an entity-expansion attack), so it cannot be shipped as it is, and nothing is redrawn. Held back until Commons has a cleaner drawing of the same flag. |  |
| `ET-SN` | Southern Nations, Nationalities, and Peoples | Wikidata has no current item with this code |  |
| `FR-ARA` | Auvergne-Rhône-Alpes | Auvergne-Rhône-Alpes has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names joins the arms of the old provinces in a design that no authority adopted. |  |
| `FR-BFC` | Burgundy-Franche-Comté | Bourgogne-Franche-Comté has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names joins the arms of Burgundy and Franche-Comté in a design that no authority adopted. |  |
| `FR-CVL` | Centre-Val de Loire | Centre-Val de Loire has no flag: its regional council uses a logo, and the banner on Commons that Wikidata names is one no authority adopted. |  |
| `FR-GES` | Grand-Est | Grand Est has no flag: its regional council uses a logo, and Wikidata names no flag for it. |  |
| `FR-HDF` | Hauts-de-France | Hauts-de-France has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names is a proposal that no authority adopted. |  |
| `FR-IDF` | Île-de-France | Île-de-France has no flag: its regional council uses a logo, and the banner of fleurs-de-lis that Wikidata names is a cultural flag that no authority adopted. |  |
| `FR-OCC` | Occitanie | Occitanie has no flag: its regional council uses a logo joining the cross of Toulouse and the Catalan stripes, and the flag Wikidata names is one variant of it. The Occitan cross flag belongs to the wider cultural region of Occitania, not to this administrative one. |  |
| `FR-PAC` | Provence-Alpes-Côte-d’Azur | Provence-Alpes-Côte d'Azur has no flag: its regional council uses a logo, and the flag on Commons that Wikidata names joins the arms of Provence, the Dauphiné and Nice in a design that no authority adopted. Provence's own flag covers only part of the region. |  |
| `FR-PDL` | Pays-de-la-Loire | Pays de la Loire has no flag: its regional council uses a logo, and the flag that Wikidata names is a cultural flag that no authority adopted. |  |
| `GB-NIR` | Northern Ireland | Northern Ireland has had no official flag of its own since 1973: the Union Flag is the only flag its government flies. The Ulster Banner (the former Government of Northern Ireland's, 1953 to 1972) and St Patrick's Saltire are flown by some and not by others, and Wikidata gives neither. It has no default flag here; the Union Flag and the Ulster Banner are its variants, asked for by name (`flag("GB-NIR", { variant: "union-flag" })`, docs/decisions.md). |  |
| `ID-JW` | Java | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `ID-KA` | Kalimantan | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `ID-ML` | Maluku Islands | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `ID-NU` | Lesser Sunda Islands | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `ID-PP` | Papua Islands | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `ID-SL` | Sulawesi | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `ID-SM` | Sumatra | This code covers an island group. Provincial flags belong to the second level and do not represent the whole group. |  |
| `IN-AN` | Andaman and Nicobar Islands | No official flag is recorded for this state or union territory. |  |
| `IN-AP` | Andhra Pradesh | No official flag is recorded for this state or union territory. |  |
| `IN-AR` | Arunachal Pradesh | No official flag is recorded for this state or union territory. |  |
| `IN-AS` | Assam | No official flag is recorded for this state or union territory. |  |
| `IN-BR` | Bihar | No official flag is recorded for this state or union territory. |  |
| `IN-CG` | Chhattisgarh | No official flag is recorded for this state or union territory. |  |
| `IN-CH` | Chandigarh | No official flag is recorded for this state or union territory. |  |
| `IN-DH` | Dadra and Nagar Haveli and Daman and Diu | No official flag is recorded for this state or union territory. |  |
| `IN-DL` | Delhi | Delhi has not adopted the flag listed for it. |  |
| `IN-GA` | Goa | No official flag is recorded for this state or union territory. |  |
| `IN-GJ` | Gujarat | No official flag is recorded for this state or union territory. |  |
| `IN-HP` | Himachal Pradesh | No official flag is recorded for this state or union territory. |  |
| `IN-HR` | Haryana | No official flag is recorded for this state or union territory. |  |
| `IN-JH` | Jharkhand | No official flag is recorded for this state or union territory. |  |
| `IN-JK` | Jammu and Kashmir | The former state of Jammu and Kashmir stopped using its flag in 2019. The present union territory has no official flag. |  |
| `IN-KA` | Karnataka | Karnataka has proposed a flag but has not adopted it. |  |
| `IN-KL` | Kerala | No official flag is recorded for this state or union territory. |  |
| `IN-LA` | Ladakh | No official flag is recorded for the union territory of Ladakh. |  |
| `IN-LD` | Lakshadweep | No official flag is recorded for this state or union territory. |  |
| `IN-MH` | Maharashtra | No official flag is recorded for this state or union territory. |  |
| `IN-ML` | Meghalaya | No official flag is recorded for this state or union territory. |  |
| `IN-MN` | Manipur | No official flag is recorded for this state or union territory. |  |
| `IN-MP` | Madhya Pradesh | No official flag is recorded for this state or union territory. |  |
| `IN-MZ` | Mizoram | No official flag is recorded for this state or union territory. |  |
| `IN-NL` | Nagaland | No official flag is recorded for this state or union territory. |  |
| `IN-OD` | Odisha | No official flag is recorded for this state or union territory. |  |
| `IN-PB` | Punjab | No official flag is recorded for this state or union territory. |  |
| `IN-PY` | Puducherry | No official flag is recorded for this state or union territory. |  |
| `IN-RJ` | Rajasthan | No official flag is recorded for this state or union territory. |  |
| `IN-SK` | Sikkim | No official flag is recorded for this state or union territory. |  |
| `IN-TN` | Tamil Nadu | No official flag is recorded for this state or union territory. |  |
| `IN-TR` | Tripura | No official flag is recorded for this state or union territory. |  |
| `IN-TS` | Telangana | No official flag is recorded for this state or union territory. |  |
| `IN-UK` | Uttarākhand | No official flag is recorded for this state or union territory. |  |
| `IN-UP` | Uttar Pradesh | No official flag is recorded for this state or union territory. |  |
| `IN-WB` | West Bengal | No official flag is recorded for this state or union territory. |  |
| `IT-34` | Veneto | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Veneto.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Veneto.svg) |
| `IT-45` | Emilia-Romagna | Commons gives its licence as CC BY-SA 4.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Emilia-Romagna (de facto).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Emilia-Romagna_(de_facto).svg) |
| `IT-52` | Tuscany | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Tuscany.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tuscany.svg) |
| `IT-75` | Apulia | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Apulia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Apulia.svg) |
| `IT-88` | Sardinia | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Sardinia, Italy.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sardinia,_Italy.svg) |
| `NL-BQ2` | Saba | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Saba.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saba.svg) |
| `NL-BQ3` | Sint Eustatius | Commons gives its licence as CC BY-SA 4.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Sint Eustatius.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sint_Eustatius.svg) |
| `PK-GB` | Gilgit-Baltistan | Wikidata gives no current flag image (P41) for this place |  |
| `PK-IS` | Islamabad | Wikidata gives no current flag image (P41) for this place |  |
| `PK-KP` | Khyber Pakhtunkhwa | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Khyber Pakhtunkhwa.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Khyber_Pakhtunkhwa.svg) |
| `PK-PB` | Punjab | Commons gives its licence as CC BY-SA 3.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Punjab.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Punjab.svg) |
| `PT-01` | Aveiro | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-02` | Beja | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-03` | Braga | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-04` | Bragança | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-05` | Castelo Branco | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-06` | Coimbra | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-07` | Évora | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-08` | Faro | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-09` | Guarda | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-10` | Leiria | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-11` | Lisbon | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-12` | Portalegre | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-13` | Porto | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-14` | Santarém | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-15` | Setúbal | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-16` | Viana do Castelo | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-17` | Vila Real | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-18` | Viseu | Portugal's districts are administrative divisions of the State, not self-governing places, and have no official flag; Wikidata names none. |  |
| `PT-30` | Madeira | Commons gives its licence as CC BY-SA 1.0, which is not public domain, CC0 or CC BY, and no MIT flag set draws the same flag at its proportions | [Flag of Madeira.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Madeira.svg) |
| `RU-AD` | Adygea | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-AL` | Altai Republic | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ALT` | Altai Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-AMU` | Amur | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ARK` | Arkhangelsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-AST` | Astrakhan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-BA` | Bashkortostan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-BEL` | Belgorod | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-BRY` | Bryansk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-BU` | Buryatia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-CE` | Chechnya | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-CHE` | Chelyabinsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-CHU` | Chukotka Okrug | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-CU` | Chuvashia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-DA` | Dagestan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-IN` | Ingushetia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-IRK` | Irkutsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-IVA` | Ivanovo | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KAM` | Kamchatka Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KB` | Kabardino-Balkaria | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KC` | Karachay-Cherkessia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KDA` | Krasnodar Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KEM` | Kemerovo | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KGD` | Kaliningrad | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KGN` | Kurgan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KHA` | Khabarovsk Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KHM` | Khanty-Mansi | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KIR` | Kirov | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KK` | Khakassia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KL` | Kalmykia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KLU` | Kaluga | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KO` | Komi Republic | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KOS` | Kostroma | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KR` | Karelia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KRS` | Kursk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-KYA` | Krasnoyarsk Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-LEN` | Leningrad | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-LIP` | Lipetsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-MAG` | Magadan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ME` | Mari El | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-MO` | Mordovia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-MOS` | Moscow Province | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-MOW` | Moscow | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-MUR` | Murmansk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-NEN` | Nenets | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-NGR` | Novgorod | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-NIZ` | Nizhny Novgorod | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-NVS` | Novosibirsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-OMS` | Omsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ORE` | Orenburg | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ORL` | Oryol | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-PER` | Perm Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-PNZ` | Penza | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-PRI` | Primorsky Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-PSK` | Pskov | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ROS` | Rostov | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-RYA` | Ryazan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SA` | Sakha | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SAK` | Sakhalin | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SAM` | Samara | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SAR` | Saratov | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SE` | North Ossetia-Alania | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SMO` | Smolensk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SPE` | Saint Petersburg | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-STA` | Stavropol Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-SVE` | Sverdlovsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TA` | Tatarstan | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TAM` | Tambov | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TOM` | Tomsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TUL` | Tula | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TVE` | Tver | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TY` | Tuva | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-TYU` | Tyumen | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-UD` | Udmurtia | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ULY` | Ulyanovsk | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-VGG` | Volgograd | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-VLA` | Vladimir | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-VLG` | Vologda | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-VOR` | Voronezh | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-YAN` | Yamalo-Nenets Okrug | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-YAR` | Yaroslavl | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-YEV` | Jewish | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `RU-ZAB` | Zabaykalsky Krai | The saved query did not cover this region. Its official flag and the drawing's licence still need checking. |  |
| `AIN` | Individual Neutral Athletes | The neutral athletes at Paris 2024 competed under the Olympic flag, the IOC's mark, so there is no flag to ship. A site draws a badge with the code. |  |
| `ANZ` | Australasia | The combined team of Australia and New Zealand at the Games of 1908 and 1912 had no flag of its own, and the Australian and New Zealand flags of the time are not one picture, so there is none to ship. A site draws a badge with the code. |  |
| `BQAQ` | British Antarctic Territory | The territory (created 1962, code BQ until 1979, and still a territory) used the Falkland Islands' flag until a Blue Ensign with its coat of arms was introduced on 1969-05-30 as a government ensign. The only drawing on Commons is the flag granted on 1998-04-21, and no source read says the ensign of 1969 is the same drawing, so none is shipped. |  |
| `CS` | Czechoslovakia or Serbia and Montenegro | CS is ambiguous: ISO 3166-1 gave it to Czechoslovakia until 1992 and to Serbia and Montenegro from 2003, so it is not an alias of either, because a near miss would draw the wrong country. Ask for Czechoslovakia by `CSHH`, `CSK` or `TCH`, and for Serbia and Montenegro by `CSXX` or `SCG`. |  |
| `CTKI` | Canton and Enderbury Islands | The islands were run jointly by the United Kingdom and the United States (1939 to 1979, when they joined Kiribati) and had no flag of their own: each power flew its own, so there is no one flag to ship. |  |
| `EOR` | Refugee Olympic Team | The Refugee Olympic Team (2016, where the IOC's code was ROT, and from 2020, EOR) competes under the Olympic flag, the IOC's mark, not a country's, so there is no flag to ship. A site draws a badge with the code. |  |
| `EUA` | United Team of Germany | The United Team of Germany (the Games of 1956, 1960 and 1964) flew the German tricolour with the white Olympic rings across its middle, a flag that carries the IOC's mark, so it is not shipped. East and West Germany, which entered separate teams from 1968, are DDDE and FRG; a site that needs a mark for this row draws a badge with the code. |  |
| `EUN` | Unified Team | The Unified Team of the former Soviet republics (the Winter and Summer Games of 1992) competed under the Olympic flag, the IOC's own mark, not a country's: it has no flag of its own, and the package does not ship the Olympic rings. A site that needs a mark for this row draws a badge with the code. |  |
| `IOP` | Independent Olympic Participants | The athletes from Yugoslavia (and Macedonia) who competed independently in 1992 marched under the Olympic flag, the IOC's mark, so there is no flag to ship. A site draws a badge with the code. |  |
| `NHVU` | New Hebrides | The Anglo-French condominium (1906 to 1980, now Vanuatu, `VU`) had no flag of its own: Britain and France each flew theirs. Commons' drawing is the British administration's Blue Ensign alone, which would show one of the two powers as the territory's flag, so it is not shipped. |  |
| `NTHH` | Neutral Zone | The neutral zones of Saudi Arabia with Iraq and with Kuwait were land that no state governed as its own, and had no flag. The years are those of the code, 1974 to 1993. |  |
| `OAR` | Olympic Athletes from Russia | The athletes at Pyeongchang 2018 competed under the Olympic flag, the IOC's mark, so there is no flag to ship. A site draws a badge with the code. |  |
| `ROC` | Russian Olympic Committee | The Russian Olympic Committee's team at Tokyo 2020 and Beijing 2022 marched under the committee's own emblem on white, a federation's mark and not a country's flag (Russia's flag was not allowed), so it is not shipped. A site draws a badge with the code. |  |
| `RU1` | Russian Empire | The Russian Empire's teams of 1900, 1908 and 1912 are listed under one IOC code, RU1, but the Empire had no single flag in sporting use: the black, yellow and white state flag, the white, blue and red tricolour of its merchant ships and the imperial standard were each flown, and sources differ on which a team carried. Left out rather than chosen for it; a site draws a badge with the code. |  |
| `SKIN` | Sikkim | The Kingdom's flags on Commons are reconstructions drawn by a contributor, and the last of them (1967 to 1975, the flag at the end of the Kingdom) is under CC BY-SA 2.5, which this package does not ship; the two earlier ones are public domain, but a Kingdom shown with the flag it had a decade before its end would misrepresent it, and no source for the dates of each was found. |  |
| `TPTL` | East Timor | In the years of the code (1974 to 1993) East Timor was Portuguese Timor, then from 1976 a province of Indonesia: it flew Portugal's flag and then Indonesia's, and had none of its own that was in lasting use. Timor-Leste (`TL`) has its flag since independence. |  |
| `XGC` | Gran Colombia | Every drawing of its flags on Commons is under CC BY-SA 3.0 or 4.0, which this package does not ship (docs/decisions.md). |  |
| `XTA` | Tanganyika | The flag of independent Tanganyika (1961 to 1964, green, black and gold) is on Commons under CC BY-SA 3.0, which this package does not ship (docs/decisions.md). |  |
| `XTS` | Kingdom of the Two Sicilies | The Bourbon kingdom of Naples and Sicily (1816-12-08 to 1861-03-17) flew a white field with the royal arms. The one public-domain drawing on Commons ("Flag of the Kingdom of the Two Sicilies (1816).svg") is 615 KB after optimising, over the package's ceiling of 400 KB for a flag, and the other drawings are CC BY-SA (the "Sodacan style" ones and the flag of 1860) or CC BY with the arms in a different layout (1848), which Hata does not redraw. |  |

## Left out for their licence, for the maintainer to decide

These files are on Commons under a licence that is not public domain, CC0 or CC BY, and no MIT flag set draws the
same flag at its true proportions, so they are not bundled. Each could come in by a decision, recorded in
`ACCEPTED` in `scripts/data-config.ts`: accepting the licence as it is (CC BY-SA would bind every user of the
package to share alike), or naming a public-domain drawing of the same flag on Commons.

| Code | Place | Commons file | Licence as Commons states it | A public-domain template on the page too |
| --- | --- | --- | --- | --- |
| `CC` | Cocos (Keeling) Islands | [Flag of the Cocos (Keeling) Island.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Cocos_(Keeling)_Island.svg) | CC BY-SA 4.0 | no |
| `ES-AN` | Andalusia | [Flag of Andalucía.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Andaluc%C3%ADa.svg) | CC BY-SA 4.0 | no |
| `ES-AR` | Aragon | [Flag of Aragon.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Aragon.svg) | CC BY-SA 3.0 | no |
| `ES-AS` | Asturias | [Flag of Asturias (gala).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Asturias_(gala).svg) | CC BY-SA 3.0 | no |
| `ES-CB` | Cantabria | [Flag of Cantabria (Official).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Cantabria_(Official).svg) | CC BY-SA 2.5 | no |
| `ES-CE` | Ceuta | [Flag of Ceuta.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Ceuta.svg) | CC BY-SA 4.0 | no |
| `ES-ML` | Melilla | [Flag of Melilla.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Melilla.svg) | CC BY-SA 3.0 | no |
| `ES-PV` | Basque Country | [Flag of the Basque Country.svg](https://commons.wikimedia.org/wiki/File:Flag_of_the_Basque_Country.svg) | CC BY-SA 2.5 | no |
| `IT-34` | Veneto | [Flag of Veneto.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Veneto.svg) | CC BY-SA 3.0 | no |
| `IT-45` | Emilia-Romagna | [Flag of Emilia-Romagna (de facto).svg](https://commons.wikimedia.org/wiki/File:Flag_of_Emilia-Romagna_(de_facto).svg) | CC BY-SA 4.0 | no |
| `IT-52` | Tuscany | [Flag of Tuscany.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Tuscany.svg) | CC BY-SA 3.0 | no |
| `IT-75` | Apulia | [Flag of Apulia.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Apulia.svg) | CC BY-SA 3.0 | no |
| `IT-88` | Sardinia | [Flag of Sardinia, Italy.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sardinia,_Italy.svg) | CC BY-SA 3.0 | no |
| `NL-BQ2` | Saba | [Flag of Saba.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Saba.svg) | CC BY-SA 3.0 | no |
| `NL-BQ3` | Sint Eustatius | [Flag of Sint Eustatius.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Sint_Eustatius.svg) | CC BY-SA 4.0 | no |
| `PK-KP` | Khyber Pakhtunkhwa | [Flag of Khyber Pakhtunkhwa.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Khyber_Pakhtunkhwa.svg) | CC BY-SA 3.0 | no |
| `PK-PB` | Punjab | [Flag of Punjab.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Punjab.svg) | CC BY-SA 3.0 | no |
| `PT-30` | Madeira | [Flag of Madeira.svg](https://commons.wikimedia.org/wiki/File:Flag_of_Madeira.svg) | CC BY-SA 1.0 | no |
