/* Exam Tides · Applied Environmental Biology · complete answers · Unit 4: Bioremediation and wastewater microbiology */
window.GUIDE = (window.GUIDE || []).concat([

String.raw`
@id 4-1
@unit 4
@syl Bioremediation and examples
@title Bioremediation
@q What is bioremediation? Explain its types, the factors affecting it, and give examples.
@ff TCE = Trichloroethene; PCE = Tetrachloroethene; N = Nitrogen; P = Phosphorus
@one Bioremediation is the use of microorganisms (and sometimes plants) to remove, degrade or detoxify pollutants in soil, water or sediments, ideally converting them into harmless products such as CO2, water and biomass.

## Principle
Microbes use pollutants as a **food (carbon and energy) source**, as an **electron acceptor**, or transform them by **co-metabolism** (degrading a compound by accident while growing on another). Complete breakdown to CO2 and water is called **mineralisation**.

## Types of bioremediation
!dia cols: In situ (treated in place): Natural attenuation | Biostimulation | Bioaugmentation | Bioventing | Biosparging | Phytoremediation || Ex situ (removed and treated): Landfarming | Composting | Biopiles | Bioreactors (slurry-phase) ::cap **Draw this.** In situ and ex situ bioremediation.
**In situ** (treated where it is):
1. **Natural (intrinsic) attenuation** -- native microbes degrade the pollutant without help; the site is only monitored.
2. **Biostimulation** -- adding **nutrients (N, P)**, **oxygen** or electron donors to stimulate native microbes.
3. **Bioaugmentation** -- adding **specially selected microbes** that can degrade the pollutant.
4. **Bioventing** -- pumping **air** into unsaturated soil to supply oxygen.
5. **Biosparging** -- injecting air **below the water table** to treat groundwater.
6. **Phytoremediation** -- using **plants** (with their root microbes) to take up or degrade pollutants.
**Ex situ** (dug up or pumped out):
1. **Landfarming** -- spreading contaminated soil in thin layers and tilling it.
2. **Composting** -- mixing soil with organic matter so heat and microbes degrade pollutants.
3. **Biopiles** -- aerated, covered piles of soil.
4. **Bioreactors** -- treating soil slurries or water in controlled tanks.

## Factors affecting bioremediation
- **Microbial**: presence of degrading organisms and genes.
- **Pollutant**: chemical structure, toxicity, concentration and **bioavailability** (whether microbes can reach it).
- **Environmental**: oxygen or other electron acceptor, nutrients (C:N:P about **100:10:1**), pH (6–8), temperature, moisture.

## Examples
- **Exxon Valdez oil spill (Alaska, 1989)** -- fertiliser was applied to beaches (**biostimulation**), speeding up oil degradation by native bacteria.
- **Petroleum hydrocarbons** -- degraded aerobically by *Pseudomonas*, *Rhodococcus*, *Alcanivorax*.
- **Chlorinated solvents (PCE, TCE)** -- reductive dechlorination to harmless ethene by *Dehalococcoides* (often by bioaugmentation).
- **Heavy metals** -- *Geobacter* reduces soluble **uranium(VI) to insoluble uranium(IV)**; bacteria reduce toxic **Cr(VI) to Cr(III)**.
- **Pesticides and dyes** -- degraded by *Pseudomonas* and white-rot fungi (*Phanerochaete chrysosporium*).

!adv Advantages
- Low cost compared with physical and chemical methods
- Can destroy pollutants rather than just moving them
- Often done in place with little disturbance
- Publicly acceptable, natural process
!lim Limitations
- Slow (months to years)
- Only works for biodegradable pollutants
- Incomplete breakdown can form toxic intermediates (for example vinyl chloride)
- Depends strongly on site conditions

!mem [Points to remember] Bioremediation = microbes remove or detoxify pollutants; mineralisation = complete breakdown to CO2 and water. In situ: natural attenuation, biostimulation, bioaugmentation, bioventing, biosparging, phytoremediation. Ex situ: landfarming, composting, biopiles, bioreactors. Exxon Valdez = biostimulation example.
!q What is the difference between biostimulation and bioaugmentation? :: Biostimulation adds nutrients or oxygen to help native microbes; bioaugmentation adds new, specially selected microbes.
!q Which organism dechlorinates PCE and TCE to ethene? :: Dehalococcoides.
!write Definition → principle (food, acceptor, co-metabolism, mineralisation) → in situ and ex situ types with diagram → factors → examples (at least three) → advantages and limitations → conclusion.
`,

String.raw`
@id 4-2
@unit 4
@syl Acid mine drainage · Enhanced metal recovery
@title Acid mine drainage and enhanced metal recovery (bioleaching)
@q Explain the formation and treatment of acid mine drainage. How are microbes used for metal recovery?
@ff AMD = Acid mine drainage; FeS2 = pyrite
@one Acid mine drainage is acidic, metal-rich water formed when sulfide minerals such as pyrite are exposed to air and water and oxidised, a process greatly speeded up by iron- and sulfur-oxidising bacteria; the same microbes are used deliberately in bioleaching to recover metals from low-grade ores.

## Part 1: Formation of acid mine drainage
Mining exposes **pyrite (FeS2)** to oxygen and water. Oxidation produces **sulfuric acid** and dissolved iron.
1. Pyrite oxidation by oxygen: **2 FeS2 + 7 O2 + 2 H2O → 2 Fe2+ + 4 SO4 2- + 4 H+**
2. Ferrous iron oxidation (slow chemically, **fast with bacteria**; the rate-limiting step): **4 Fe2+ + O2 + 4 H+ → 4 Fe3+ + 2 H2O**
3. Ferric iron attacks more pyrite: **FeS2 + 14 Fe3+ + 8 H2O → 15 Fe2+ + 2 SO4 2- + 16 H+**
Steps 2 and 3 form a **self-sustaining cycle**: bacteria keep regenerating Fe3+, which keeps dissolving pyrite.
!dia cycle: Pyrite (FeS2) / exposed by mining | Fe3+ oxidises pyrite / releases acid and Fe2+ | Fe2+ in water | *Bacteria oxidise Fe2+ to Fe3+ / Acidithiobacillus, Leptospirillum @ acid and metals released ::cap **Draw this.** The microbial cycle that drives acid mine drainage.
**Organisms**: *Acidithiobacillus ferrooxidans* (iron and sulfur oxidiser), *Acidithiobacillus thiooxidans* (sulfur), *Leptospirillum ferrooxidans* (iron); archaea such as *Ferroplasma*. They are **acidophilic chemolithoautotrophs**.

## Effects
- **Very low pH (2–3)** kills fish and aquatic life.
- Dissolved **toxic metals** (Fe, Cu, Zn, Cd, As, Pb).
- **Orange-yellow iron hydroxide** precipitate ("yellow boy") coats stream beds.

## Treatment
**Active treatment**: adding **lime (CaO) or limestone** to neutralise acid and precipitate metals as hydroxides.
**Passive (biological) treatment**:
- **Constructed wetlands** -- plants and microbes remove metals.
- **Sulfate-reducing bioreactors** -- *Desulfovibrio* reduce sulfate to H2S, which **precipitates metals as insoluble sulfides** and raises pH.
- **Anoxic limestone drains** -- add alkalinity.
**Prevention**: covering wastes to keep out oxygen and water; bactericides to slow iron oxidisers.

## Part 2: Enhanced metal recovery (bioleaching and biooxidation)
The same microbes are used **on purpose** to extract metals:
- **Bioleaching of copper** -- low-grade copper sulfide ores (for example chalcocite, chalcopyrite) are piled in **heaps or dumps** and sprayed with acid; bacteria oxidise the sulfides, releasing **Cu2+**, which is recovered from the solution. About **20%** of the world's copper has been produced this way.
- **Biooxidation of gold ores** -- gold trapped inside pyrite and arsenopyrite is released when bacteria oxidise the sulfide, so cyanide can then extract it.
- **Uranium** -- Fe3+ produced by bacteria oxidises insoluble uranium to soluble U6+.
- **Methods**: dump, heap and stirred-tank (reactor) leaching.

!adv Advantages of bioleaching
- Recovers metal from low-grade ores and mine wastes
- Low energy and cost compared with smelting
- No sulfur dioxide air pollution
!lim Limitations
- Slow (months to years for heaps)
- Risk of acid drainage if not controlled
- Sensitive to temperature and toxic metals

!mem [Points to remember] AMD: pyrite + O2 + water → H2SO4 + Fe; bacteria (Acidithiobacillus ferrooxidans) speed up Fe2+ → Fe3+ (rate-limiting); Fe3+ attacks more pyrite. Effects: pH 2–3, metals, yellow boy. Treatment: lime (active); wetlands, sulfate-reducing bioreactors (passive). Bioleaching: copper, gold, uranium.
!q Why do sulfate-reducing bacteria help treat acid mine drainage? :: They produce H2S, which precipitates dissolved metals as insoluble sulfides, and they raise the pH.
!q Which step in acid mine drainage do bacteria speed up most? :: Oxidation of ferrous iron (Fe2+) to ferric iron (Fe3+), the rate-limiting step.
!write AMD: definition → three reactions → cycle diagram → organisms → effects → treatment (active, passive) → prevention. Metal recovery: bioleaching of copper, gold biooxidation, uranium, methods → advantages and limitations → conclusion.
`,

String.raw`
@id 4-3
@unit 4
@syl Wastewater biology
@title Wastewater biology and treatment
@q Describe the biological treatment of wastewater. Explain the activated sludge process with a flow diagram.
@ff BOD = Biochemical oxygen demand; COD = Chemical oxygen demand; MLSS = Mixed liquor suspended solids; RAS = Return activated sludge; SVI = Sludge volume index; EBPR = Enhanced biological phosphorus removal
@one Wastewater treatment uses microbes to remove organic matter, nutrients and pathogens: after physical removal of solids, aerobic bacteria oxidise organic matter in secondary treatment, tertiary steps remove nitrogen and phosphorus and disinfect, and the sludge is stabilised by anaerobic digestion.

## Characteristics of wastewater
- **BOD (biochemical oxygen demand)** -- oxygen used by microbes to oxidise organic matter in **5 days at 20 °C (BOD5)**; measures biodegradable organic pollution. Domestic sewage about 200–300 mg/L.
- **COD (chemical oxygen demand)** -- oxygen needed to oxidise all organic matter chemically; always higher than BOD.
- Suspended solids, nitrogen (ammonia), phosphorus, pathogens.

## Stages of treatment
!dia flow: Preliminary ~ screens and grit chamber: remove large objects and sand | Primary ~ sedimentation: remove settleable solids (about 30% BOD) | *Secondary (biological) ~ activated sludge, trickling filter: remove most BOD | Tertiary ~ nitrogen and phosphorus removal, filtration, disinfection | Sludge treatment ~ anaerobic digestion → biogas ::cap **Draw this.** The wastewater treatment train.

## Activated sludge process
!dia flow: Primary effluent | *Aeration tank ~ air bubbled in; flocs of bacteria eat organic matter | Secondary clarifier ~ flocs settle | Treated effluent out ^ Return activated sludge (RAS) is pumped from the clarifier back to the aeration tank; excess (waste) sludge goes to digestion. ::cap **Draw this.** Activated sludge process.
- Wastewater is mixed with **activated sludge** (a mass of microbes) and **aerated** for about 4–8 hours.
- Bacteria (*Zoogloea*, *Pseudomonas*, *Acinetobacter*) oxidise organic matter to CO2 and new cells, and form **flocs** held together by EPS. Protozoa (ciliates) eat free bacteria and clarify the water.
- In the **secondary clarifier** the flocs settle; clear effluent leaves.
- Part of the settled sludge is **returned (RAS)** to keep a high concentration of microbes (**MLSS** about 2000–4000 mg/L); the rest is wasted to sludge treatment.
- **Removes about 85–95% of BOD**.

## Other secondary processes
- **Trickling filter** -- wastewater trickles over stones or plastic media covered with **biofilm**.
- **Rotating biological contactor (RBC)** -- rotating discs with biofilm dip into wastewater.
- **Oxidation (stabilisation) ponds** -- algae supply oxygen to bacteria by photosynthesis.

## Tertiary (nutrient) removal
- **Nitrogen**: **nitrification** (NH4+ → NO2- → NO3-, by *Nitrosomonas* and *Nitrobacter*, aerobic) followed by **denitrification** (NO3- → N2, anaerobic/anoxic).
- **Phosphorus**: **EBPR** by **polyphosphate-accumulating organisms** that store excess phosphate as polyphosphate when exposed to alternating anaerobic and aerobic zones; or chemical precipitation.
- **Disinfection**: chlorine, UV or ozone.

## Sludge treatment
**Anaerobic digestion** (hydrolysis → acidogenesis → acetogenesis → methanogenesis) reduces sludge volume and produces **biogas (about 60–70% methane)**.

## Operational problem: sludge bulking
Filamentous bacteria (for example *Sphaerotilus*, *Microthrix*) make flocs that settle poorly (high **SVI**), so solids escape in the effluent.

!mem [Points to remember] BOD5 = O2 used in 5 days at 20 °C. Stages: preliminary, primary, secondary (biological), tertiary, sludge. Activated sludge: aeration tank + clarifier + return sludge; flocs; 85–95% BOD removal. Nitrification then denitrification for N; EBPR for P. Bulking = filamentous bacteria.
!q What is BOD? :: The amount of oxygen consumed by microorganisms while oxidising the organic matter in a water sample over 5 days at 20 °C.
!q Why is part of the sludge returned to the aeration tank? :: To keep a high concentration of active microbes (MLSS) so organic matter is removed quickly.
!write Characteristics (BOD, COD) → treatment stages with flow diagram → activated sludge process with diagram → other secondary processes → tertiary nutrient removal → sludge digestion → bulking → conclusion.
`,

String.raw`
@id 4-4
@unit 4
@syl Drinking water biology · Drinking water microbiome and treatment
@title Drinking water biology, microbiome and treatment
@q Describe the treatment of drinking water. What are indicator organisms? Explain the drinking water microbiome.
@ff WHO = World Health Organization; BIS = Bureau of Indian Standards; NTU = Nephelometric turbidity unit; AOC = Assimilable organic carbon; OPPPs = Opportunistic premise plumbing pathogens
@one Drinking water is made safe by coagulation, sedimentation, filtration and disinfection, and its microbial quality is checked with indicator organisms such as E. coli; even treated water contains a living microbiome, mostly in biofilms in pipes.

## Drinking water treatment
!dia flow: Raw water ~ river, lake or groundwater | Screening and aeration | Coagulation and flocculation ~ alum forms flocs | Sedimentation ~ flocs settle | Filtration ~ rapid sand or slow sand filter | *Disinfection ~ chlorine, chloramine, ozone or UV | Storage and distribution ~ residual chlorine maintained ::cap **Draw this.** Conventional drinking water treatment.
1. **Coagulation and flocculation** -- **alum** (aluminium sulfate) or ferric salts make small particles (and many microbes) clump into flocs.
2. **Sedimentation** -- flocs settle out.
3. **Filtration** --
- **Rapid sand filter** -- physical straining; backwashed regularly.
- **Slow sand filter** -- water moves slowly through sand; a biological layer called the **schmutzdecke** (a biofilm of bacteria, algae and protozoa) removes pathogens and organic matter.
4. **Disinfection** -- **chlorine** (most common; leaves a **residual** that protects water in the pipes), **chloramine**, **ozone** (strong but no residual), **UV** (no chemicals, no residual).

## Indicator organisms
Testing for every pathogen is impractical, so **indicator organisms** are used to show **faecal contamination**.
**Criteria for a good indicator**: present when pathogens are present (in faeces); absent in clean water; present in larger numbers than pathogens; survives at least as long as pathogens; easy, cheap and quick to detect; does not multiply in water.
| Indicator | Meaning |
| Total coliforms | General indicator of treatment efficiency and contamination |
| Faecal (thermotolerant) coliforms | Grow at 44.5 °C; indicate faecal contamination |
| **Escherichia coli** | **Best indicator of recent faecal contamination** |
| Faecal streptococci / enterococci | Faecal contamination, survive longer |
| Clostridium perfringens spores | Old or intermittent contamination; resistant like protozoan cysts |
| Coliphages | Indicators for enteric viruses |
**Standard**: *E. coli* or thermotolerant coliforms must **not be detectable in any 100 mL sample** (WHO; BIS IS 10500 in India). Tested by **membrane filtration** or **MPN**.

## The drinking water microbiome
Treated water is **not sterile**. Bacteria survive treatment or enter the system, and most live in **biofilms on pipe walls** (over 90% of the biomass).
- Typical groups: Proteobacteria, mycobacteria, amoebae, fungi.
- **OPPPs (opportunistic premise plumbing pathogens)** -- *Legionella pneumophila*, non-tuberculous *Mycobacterium avium*, *Pseudomonas aeruginosa* -- grow in building plumbing, especially warm, stagnant water.
- **Biological filtration** (for example biologically active carbon filters) deliberately uses microbes to remove biodegradable organic matter (**AOC**), so less is left to feed regrowth in pipes.
- Sequencing (16S, metagenomics) is now used to study and manage this microbiome.

!adv Why treatment and monitoring matter
- Prevents water-borne disease outbreaks
- Residual chlorine protects water during distribution
- Indicator tests are cheap and fast
!lim Limitations
- Chlorine forms disinfection by-products (e.g. trihalomethanes)
- Protozoan cysts (Cryptosporidium) resist chlorine
- Indicators do not always predict viruses and protozoa

!mem [Points to remember] Treatment: coagulation (alum), sedimentation, filtration (slow sand: schmutzdecke), disinfection (chlorine residual). E. coli is the best faecal indicator; none in 100 mL. Drinking water microbiome lives mostly in pipe biofilms; OPPPs such as Legionella.
!q What is the schmutzdecke? :: The biologically active surface layer (biofilm) of a slow sand filter that removes pathogens and organic matter.
!q Why is E. coli the preferred indicator organism? :: It is always present in faeces in large numbers, does not normally grow in water, and its presence shows recent faecal contamination.
!write Treatment steps with flow diagram → filtration and disinfection details → indicator organisms (criteria, table, standard) → drinking water microbiome and OPPPs → advantages and limitations → conclusion.
`,

String.raw`
@id 4-5
@unit 4
@syl Microbial instability
@title Microbial (biological) instability of drinking water
@q What is microbial instability in drinking water distribution systems? Explain its causes, effects and control.
@ff AOC = Assimilable organic carbon; BDOC = Biodegradable dissolved organic carbon; MIC = Microbially influenced corrosion
@one Microbial (biological) instability is the tendency of treated water to support unwanted microbial regrowth as it travels through pipes and storage, mainly because of leftover nutrients, loss of disinfectant, warm temperature and long residence time.

## What it means
Water leaving the treatment plant may meet the standards, but microbes can **multiply again** in the distribution network. Water that allows regrowth is called **biologically unstable**; water that does not is **biologically stable**.

## Causes
!dia hub: Microbial regrowth :: Nutrients left in water (AOC, BDOC) | Loss of disinfectant residual | Warm temperature | Long water age and stagnation | Pipe biofilms and sediments | Pipe material and corrosion ::cap **Draw this.** Causes of microbial instability.
1. **Nutrients** -- biodegradable organic carbon (**AOC, assimilable organic carbon; BDOC**), nitrogen and phosphorus left after treatment feed bacteria. AOC below about **10 µg/L** (without disinfectant) is considered stable.
2. **Decay of disinfectant residual** -- chlorine reacts with pipe walls and organic matter and fades with distance.
3. **Temperature** -- warm water (above about 15 °C) speeds growth.
4. **Water age and stagnation** -- dead ends, oversized pipes and storage tanks.
5. **Biofilms and sediments** -- shelter microbes from disinfectant.
6. **Pipe materials** -- some plastics leach organic carbon; corrosion products protect bacteria.

## Effects
- **Coliform regrowth** and failure of standards.
- Growth of **opportunistic pathogens** (Legionella, Mycobacterium avium).
- **Taste, odour and colour** problems; turbidity.
- **Nitrification** in chloraminated systems (ammonia oxidised by nitrifiers, using up the chloramine).
- **Microbially influenced corrosion (MIC)** of pipes, for example by sulfate-reducing and iron bacteria.

## Control
- **Reduce nutrients**: biological filtration (slow sand, biologically active carbon) to remove AOC.
- **Maintain disinfectant residual** throughout the network (chlorine or chloramine).
- **Reduce water age**: flushing, loop instead of dead-end design, proper tank turnover.
- **Pipe maintenance**: cleaning, replacing old pipes, choosing suitable materials.
- **Monitoring**: heterotrophic plate counts, flow cytometry, ATP and AOC tests.

!note The syllabus phrase "microbial instability" refers to this regrowth problem in drinking water. In wastewater plants, "process instability" (sludge bulking, foaming or a sour anaerobic digester) is a related idea; add one line on it if the question is broad.
!mem [Points to remember] Instability = regrowth after treatment. Causes: AOC/nutrients, loss of residual, warmth, water age, biofilms, pipe materials. Effects: coliforms, Legionella, taste/odour, nitrification, corrosion. Control: remove AOC, keep residual, reduce water age, maintain pipes, monitor.
!q What is AOC and why does it matter? :: Assimilable organic carbon: the part of organic carbon bacteria can easily use for growth. High AOC leads to regrowth in distribution pipes.
!q Give two ways to control regrowth. :: Remove AOC by biological filtration and maintain a disinfectant residual (also: flushing, reducing water age).
!write Definition → causes with diagram → effects → control measures → note on wastewater process instability → conclusion.
`,

String.raw`
@id 4-6
@unit 4
@syl Water-borne microbial diseases
@title Water-borne microbial diseases
@q List and describe important water-borne diseases caused by bacteria, viruses and protozoa. How can they be prevented?
@one Water-borne diseases are infections spread mainly through drinking or contacting water contaminated with human or animal faeces; they are caused by bacteria, viruses, protozoa and helminths and are prevented by safe water, sanitation and hygiene.

## Transmission
Most follow the **faecal–oral route**: faeces → water source → drinking or food → gut infection. Some (Legionella) spread by **inhaling aerosols**.

## Bacterial diseases
| Disease | Organism | Main symptoms |
| Cholera | Vibrio cholerae | Severe watery ("rice-water") diarrhoea, dehydration |
| Typhoid fever | Salmonella Typhi | Prolonged fever, abdominal pain |
| Bacillary dysentery (shigellosis) | Shigella spp. | Bloody diarrhoea |
| Haemorrhagic colitis | E. coli O157:H7 | Bloody diarrhoea; kidney failure (HUS) |
| Campylobacteriosis | Campylobacter jejuni | Diarrhoea, fever |
| Legionnaires' disease | Legionella pneumophila | Pneumonia (from aerosols) |

## Viral diseases
| Disease | Organism | Main symptoms |
| Hepatitis A and E | Hepatitis A virus, Hepatitis E virus | Jaundice, liver inflammation |
| Viral gastroenteritis | Norovirus, Rotavirus | Vomiting, diarrhoea (rotavirus in children) |
| Poliomyelitis | Poliovirus | Paralysis (rare now) |

## Protozoan diseases
| Disease | Organism | Main symptoms |
| Giardiasis | Giardia lamblia (intestinalis) | Diarrhoea, bloating; cysts resist chlorine |
| Cryptosporidiosis | Cryptosporidium parvum | Watery diarrhoea; oocysts highly chlorine-resistant |
| Amoebic dysentery | Entamoeba histolytica | Bloody diarrhoea, liver abscess |

## Helminth (worm) diseases
Ascariasis (*Ascaris lumbricoides*), guinea-worm disease (*Dracunculus medinensis*, now nearly eradicated), schistosomiasis (contact with water containing snails).

!dia cols: Bacteria: Cholera | Typhoid | Shigellosis | E. coli O157 || Viruses: Hepatitis A and E | Norovirus | Rotavirus | Polio || Protozoa: Giardia | Cryptosporidium | Entamoeba ::cap **Draw this.** Water-borne pathogens by group.

## Prevention and control
- **Safe drinking water**: treatment, disinfection with chlorine residual, boiling at home.
- **Sanitation**: safe disposal of human excreta; sewage treatment.
- **Hygiene**: handwashing with soap.
- **Surveillance**: indicator testing (E. coli), outbreak investigation.
- **Vaccines** for some (typhoid, cholera, hepatitis A, rotavirus, polio).
- **Treatment**: **oral rehydration solution (ORS)** for diarrhoea.

!mem [Points to remember] Faecal–oral route. Bacteria: Vibrio cholerae, Salmonella Typhi, Shigella, E. coli O157:H7, Campylobacter, Legionella. Viruses: hepatitis A and E, norovirus, rotavirus, polio. Protozoa: Giardia, Cryptosporidium (chlorine-resistant), Entamoeba. Prevention: safe water, sanitation, hygiene, vaccines, ORS.
!q Which water-borne protozoan is most resistant to chlorine? :: Cryptosporidium parvum (oocysts).
!q What is the causative agent of cholera and its main symptom? :: Vibrio cholerae; severe watery (rice-water) diarrhoea causing dehydration.
!write Definition and transmission → bacterial diseases table → viral → protozoan → helminths → diagram → prevention and control → conclusion.
`

]);
