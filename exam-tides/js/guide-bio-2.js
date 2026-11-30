/* Exam Tides · Applied Environmental Biology · complete answers · Unit 2: Microbial ecosystems */
window.GUIDE = (window.GUIDE || []).concat([

String.raw`
@id 2-1
@unit 2
@syl Populations, guilds and communities
@title Populations, guilds and communities
@q Define population, guild and community in microbial ecology. Explain the interactions between microbial populations.
@one A population is a group of cells of the same species in a habitat; a guild is a set of populations that use the same resource in the same way; a community is all the populations living and interacting in a habitat.

## Levels of organisation
!dia flow: Individual cell | Population ~ cells of one species in one habitat | Guild ~ populations using the same resource in the same way | Community ~ all populations in a habitat | *Ecosystem ~ community + physical and chemical environment ::cap **Draw this.** Levels of organisation in microbial ecology.
- **Population** -- all the cells of **one species** living in a particular habitat (for example, a population of *Nitrosomonas* in a soil aggregate).
- **Guild** -- populations of **different species** that use the **same resource in the same way** (for example, all **nitrifying bacteria**, all **methanogens**, all **sulfate reducers**). Members of a guild often compete.
- **Community** -- **all the populations** (bacteria, archaea, fungi, protozoa, algae, viruses) living together and interacting in a habitat.
- **Ecosystem** -- the **community together with its physical and chemical environment** (soil, water, nutrients, temperature).
- **Habitat** -- the place where a population lives; **niche** -- its role and the conditions it needs.

## Interactions between populations
| Interaction | Effect (A / B) | Example |
| Mutualism | + / + | Rhizobium and legume root nodules; lichens (fungus + alga) |
| Commensalism | + / 0 | Aerobes use up O2, allowing anaerobes to grow |
| Synergism | + / + (not obligatory) | Two bacteria together degrade a pesticide neither can degrade alone |
| Syntrophy | + / + | Fatty-acid oxidisers and methanogens sharing H2 |
| Competition | − / − | Two guild members competing for the same nutrient |
| Amensalism | − / 0 | Fungi producing antibiotics that inhibit bacteria |
| Predation | + / − | Protozoa grazing on bacteria; Bdellovibrio |
| Parasitism | + / − | Bacteriophages infecting bacteria |

!ex In an anaerobic digester, fermenting bacteria, acetogens and methanogens form a **community**; all the methanogens together form a **guild**; *Methanosarcina* cells form a **population**.

## Importance
Understanding these levels and interactions helps engineers manage **wastewater treatment, bioremediation and composting**, where many populations must work together.

!mem [Points to remember] Population = one species; guild = same resource, same way; community = all populations; ecosystem = community + environment. Interactions: mutualism (+/+), commensalism (+/0), competition (−/−), amensalism (−/0), predation and parasitism (+/−).
!q What is a guild? Give an example. :: A group of populations that use the same resource in the same way, for example all nitrifying bacteria or all methanogens.
!q Give an example of mutualism. :: Rhizobium bacteria fixing nitrogen in legume root nodules while receiving carbon from the plant.
!write Definitions (population, guild, community, ecosystem, habitat, niche) → hierarchy diagram → interactions table with examples → example from a digester → importance.
`,

String.raw`
@id 2-2
@unit 2
@syl Environments and microenvironments
@title Environments and microenvironments
@q Describe the major microbial environments. What is a microenvironment? Explain with the example of a soil aggregate.
@one Microbes live in soil, water, air and extreme environments, but what matters to a cell is its microenvironment: the conditions within a few micrometres around it, which can differ sharply from the average conditions of the habitat.

## Major environments
1. **Soil** -- the richest habitat: about **10^8 to 10^9 bacteria per gram**; bacteria, actinomycetes, fungi, algae, protozoa. Drives nutrient cycling, decomposition and nitrogen fixation.
2. **Aquatic environments** -- freshwater (lakes, rivers, groundwater) and marine (oceans, sediments). Plankton, biofilms on surfaces, anaerobic microbes in sediments.
3. **Air (aeromicrobiology)** -- microbes are transported, not grown, in air; spores and bioaerosols spread disease and allergens.
4. **Extreme environments** -- home to **extremophiles**:
| Extremophile | Condition | Example habitat |
| Thermophile / hyperthermophile | High temperature (45–80 °C / above 80 °C) | Hot springs, deep-sea vents |
| Psychrophile | Low temperature (below 15 °C) | Polar ice, deep ocean |
| Acidophile | Low pH (below 3) | Acid mine drainage |
| Alkaliphile | High pH (above 9) | Soda lakes |
| Halophile | High salt | Salt pans, Dead Sea |
| Barophile (piezophile) | High pressure | Deep ocean trenches |

## Microenvironments
A **microenvironment** is the immediate surroundings of a microbial cell, on the scale of **micrometres**. Conditions such as oxygen, pH, nutrients and moisture can change completely over a fraction of a millimetre, so **aerobes and anaerobes can live side by side** in the same handful of soil.

## Example: oxygen in a soil aggregate
!dia stack: Outer surface ~ oxygen present: aerobic bacteria and fungi | Middle layer ~ low oxygen: microaerophiles, facultative anaerobes, denitrifiers | Centre ~ no oxygen: strict anaerobes, sulfate reducers, methanogens ::cap **Draw this.** Oxygen falls from the outside to the centre of a soil aggregate (a few millimetres across).
- Oxygen diffuses in from the surface but is **used up by aerobes** faster than it can reach the centre.
- So the **outside is aerobic** and the **centre is anaerobic**, with a gradient between.
- Similar gradients form in **biofilms** and **sediments**.

## Why microenvironments matter
- Explain how **aerobic and anaerobic processes** (for example nitrification and denitrification) happen in the same soil.
- Affect **bioremediation**: pollutants trapped in small pores may be unreachable by microbes.
- Mean that **sampling** must consider scale; a bulk measurement may hide very different conditions.

!mem [Points to remember] Environments: soil, water, air, extreme. Microenvironment = conditions at the micrometre scale around a cell. Soil aggregate: aerobic outside, anaerobic centre, so aerobes and anaerobes coexist.
!q Why can strict anaerobes live in well-aerated soil? :: Inside soil aggregates, oxygen is used up by aerobes near the surface, so the centre becomes anaerobic: a microenvironment suitable for anaerobes.
!q What is a halophile? :: A microorganism that needs high salt concentrations to grow.
!write Major environments (soil, water, air, extreme with table) → definition of microenvironment → soil aggregate example with diagram → importance → conclusion.
`,

String.raw`
@id 2-3
@unit 2
@syl Microbial growth on surfaces
@title Microbial growth on surfaces: biofilms
@q What is a biofilm? Explain the stages of biofilm formation and its significance.
@ff EPS = Extracellular polymeric substances; AHL = Acyl homoserine lactone
@one A biofilm is a community of microorganisms attached to a surface and embedded in a self-produced matrix of extracellular polymeric substances (EPS); most microbes in nature live in biofilms rather than as free-floating cells.

## What a biofilm is
- Microbes attached to a **surface** (rock, pipe, tooth, medical device, filter media).
- Enclosed in a slimy **EPS matrix**: polysaccharides, proteins, DNA (eDNA) and lipids.
- Contains **water channels** that carry nutrients and remove wastes.
- Cells in a biofilm behave differently from free-floating (**planktonic**) cells.

## Stages of biofilm formation
!dia flow: Conditioning film ~ organic molecules coat the surface | Reversible attachment ~ cells stick weakly (van der Waals forces) | Irreversible attachment ~ pili, fimbriae and EPS anchor cells | Microcolony formation and maturation ~ cells multiply; quorum sensing; water channels form | *Dispersal ~ cells detach and colonise new surfaces ::cap **Draw this.** Five stages of biofilm formation.
1. **Conditioning film** -- proteins and organic matter from the water adsorb onto the surface within minutes.
2. **Reversible attachment** -- planktonic cells reach the surface and attach weakly; they can still be washed off.
3. **Irreversible attachment** -- cells attach firmly using **pili, fimbriae and EPS**.
4. **Maturation** -- cells multiply into **microcolonies**, produce more EPS and form a 3-D structure with water channels. **Quorum sensing** (cell-to-cell signalling using molecules such as **AHL**) coordinates gene expression once the population is dense.
5. **Dispersal** -- some cells leave to colonise new surfaces.

## Why microbes form biofilms
- **Protection** from drying, UV, predators, disinfectants and antibiotics (biofilm cells can be **10–1000 times more resistant** to antimicrobials).
- **Nutrient capture**: surfaces concentrate nutrients.
- **Cooperation**: different species exchange metabolites; genes transfer easily.

## Significance
!adv Beneficial biofilms
- Wastewater treatment: trickling filters, rotating biological contactors
- Slow sand filters (the schmutzdecke layer) in drinking water treatment
- Bioremediation and microbial fuel cells
- Nutrient cycling in soil and streams
!lim Harmful biofilms
- Biofouling of pipes, membranes and ship hulls
- Microbially influenced corrosion of metal pipes
- Medical infections (catheters, implants, dental plaque)
- Shelter pathogens such as Legionella in water systems

!mem [Points to remember] Biofilm = attached community in EPS matrix. Stages: conditioning film → reversible attachment → irreversible attachment → maturation (quorum sensing) → dispersal. Biofilm cells are far more resistant to antimicrobials.
!q What is the EPS matrix made of? :: Polysaccharides, proteins, extracellular DNA and lipids.
!q What is quorum sensing? :: Cell-to-cell communication using signal molecules (such as AHL) that lets bacteria change gene expression when their population density is high.
!write Definition → structure (EPS, channels) → five stages with diagram → reasons for biofilm formation → beneficial and harmful examples → conclusion.
`,

String.raw`
@id 2-4
@unit 2
@syl Environmental effects on growth
@title Environmental effects on microbial growth
@q Discuss the effect of environmental factors (temperature, pH, water activity, oxygen) on microbial growth.
@ff aw = water activity
@one Microbial growth is controlled by environmental factors, mainly temperature, pH, water activity, oxygen, nutrients, pressure and radiation; each organism has minimum, optimum and maximum values for each factor.

## 1. Temperature
Each organism has three **cardinal temperatures**: **minimum, optimum and maximum**. Growth rate rises with temperature up to the optimum, then falls sharply as proteins denature.
| Group | Range | Optimum | Example |
| Psychrophile | −5 to 20 °C | about 15 °C | Polar bacteria |
| Mesophile | 15 to 45 °C | about 37 °C | E. coli, most human pathogens |
| Thermophile | 45 to 80 °C | about 60 °C | Bacillus stearothermophilus |
| Hyperthermophile | above 80 °C | above 80 °C | Pyrolobus, deep-sea archaea |

## 2. pH
| Group | Optimum pH | Example |
| Acidophile | below 5.5 | Acidithiobacillus (acid mine drainage) |
| Neutrophile | 5.5 to 8 | Most bacteria |
| Alkaliphile | above 8 | Soda-lake bacteria |
Most fungi prefer slightly acidic conditions.

## 3. Water activity (aw)
**Water activity** is the availability of water (pure water aw = 1.0). Salt and sugar lower aw, so food is preserved by salting and sugaring.
- Most bacteria need aw above **0.9**.
- **Halophiles** need high salt; **xerophiles** grow at very low aw; fungi tolerate drier conditions than bacteria.

## 4. Oxygen
!dia cols: Need O2: Obligate aerobes | Microaerophiles (low O2) || Can use O2: Facultative anaerobes (grow with or without O2) || Do not use O2: Aerotolerant anaerobes | Obligate anaerobes (killed by O2) ::cap **Draw this.** Oxygen groups. In a test tube of medium: aerobes grow at the top, anaerobes at the bottom, facultatives throughout.
- **Obligate aerobes** -- need O2 (Pseudomonas, Mycobacterium).
- **Facultative anaerobes** -- grow better with O2 but can grow without (E. coli, yeast).
- **Microaerophiles** -- need low O2 levels (Campylobacter).
- **Aerotolerant anaerobes** -- do not use O2 but tolerate it (lactic acid bacteria).
- **Obligate anaerobes** -- killed by O2 because they lack enzymes such as **catalase and superoxide dismutase** (Clostridium, methanogens).

## 5. Other factors
- **Nutrients** -- carbon, nitrogen, phosphorus and trace elements; growth is limited by the nutrient in shortest supply (**Liebig's law of the minimum**).
- **Pressure** -- barophiles (piezophiles) grow at high pressure.
- **Radiation** -- UV damages DNA (used for disinfection); some microbes, for example *Deinococcus radiodurans*, are highly radiation-resistant.

!mem [Points to remember] Cardinal temperatures: minimum, optimum, maximum. Psychrophile, mesophile (37 °C), thermophile, hyperthermophile. Acidophile, neutrophile, alkaliphile. Water activity: most bacteria need aw above 0.9. Oxygen: obligate aerobe, facultative, microaerophile, aerotolerant, obligate anaerobe.
!q Why are obligate anaerobes killed by oxygen? :: They lack enzymes such as catalase and superoxide dismutase that destroy toxic oxygen species.
!q What is the optimum temperature of most human pathogens? :: About 37 °C (mesophiles).
!write Introduction (cardinal values) → temperature table → pH table → water activity → oxygen groups with diagram → other factors → conclusion.
`,

String.raw`
@id 2-5
@unit 2
@syl Environmental genomics and microbial ecology
@title Environmental genomics (metagenomics) and microbial ecology
@q What is environmental genomics? Explain metagenomics and its applications in microbial ecology.
@ff rRNA = ribosomal RNA; DNA = Deoxyribonucleic acid; NGS = Next-generation sequencing; OTU = Operational taxonomic unit
@one Environmental genomics studies the DNA of whole microbial communities taken directly from the environment, without culturing; it reveals which microbes are present and what they can do, including the large majority that cannot be grown in the laboratory.

## Why it is needed: the great plate count anomaly
When environmental samples are spread on agar plates, only **about 1% (often less)** of the cells seen under a microscope form colonies. This gap is called the **great plate count anomaly**. Culture-based methods therefore miss most microbial diversity. Environmental genomics solves this by analysing **DNA directly**.

## Main approaches
1. **Marker-gene (amplicon) sequencing** -- the **16S rRNA gene** (bacteria and archaea) or **18S rRNA / ITS** (fungi) is amplified by PCR and sequenced. It answers "**who is there?**" The 16S gene is used because it is present in all bacteria, has conserved regions (for primers) and variable regions (for identification).
2. **Metagenomics (shotgun)** -- **all DNA** from the sample is sequenced. It answers "**who is there and what genes do they have?**" (for example, genes for degrading pollutants or antibiotic resistance).
3. **Metatranscriptomics** -- sequencing community **RNA** to see which genes are **active**.
4. **Metaproteomics and metabolomics** -- study proteins and metabolites actually produced.
5. **Single-cell genomics** -- sequencing the genome of one isolated cell.

## Workflow of a metagenomic study
!dia flow: Environmental sample ~ soil, water, sludge | DNA extraction ~ total community DNA | Sequencing ~ amplicon or shotgun (NGS) | Bioinformatics ~ quality control, assembly, annotation | *Interpretation ~ community composition, diversity, functions ::cap **Draw this.** From sample to knowledge.

## Applications in microbial ecology
- Describe **community structure and diversity** in soil, oceans, the gut and treatment plants.
- Discover **new organisms** and **new enzymes** (for example, enzymes for biofuels or detergents).
- Track **pollutant-degrading genes** during bioremediation.
- Monitor **antibiotic resistance genes** in wastewater and rivers.
- Study how communities **respond to change** (pollution, climate, treatment processes).

!adv Advantages
- Includes unculturable microbes
- Gives both identity and function
- Fast and high-throughput with NGS
!lim Limitations
- DNA does not show whether cells are alive or active
- DNA extraction and PCR can be biased
- Large data needs bioinformatics skills and databases

!mem [Points to remember] Great plate count anomaly: under 1% culturable. 16S rRNA amplicon sequencing = who is there; shotgun metagenomics = who and what genes; metatranscriptomics = active genes. Workflow: sample → DNA → sequencing → bioinformatics → interpretation.
!q Why is the 16S rRNA gene used to identify bacteria? :: It is present in all bacteria and archaea, has conserved regions for designing primers and variable regions that differ between taxa.
!q What is the great plate count anomaly? :: The finding that only about 1% or fewer of cells seen microscopically grow as colonies on plates.
!write Definition → great plate count anomaly → approaches (amplicon, shotgun, meta-transcriptomics, others) → workflow diagram → applications → advantages and limitations → conclusion.
`,

String.raw`
@id 2-6
@unit 2
@syl Genetic exchange: horizontal and vertical gene transfer (replication, transformation, transduction)
@title Genetic exchange: vertical and horizontal gene transfer
@q Differentiate between vertical and horizontal gene transfer. Explain transformation, transduction and conjugation with diagrams.
@ff VGT = Vertical gene transfer; HGT = Horizontal gene transfer; DNA = Deoxyribonucleic acid; F plasmid = Fertility plasmid
@one Vertical gene transfer passes genes from a parent cell to its daughter cells through DNA replication and cell division; horizontal gene transfer moves genes between existing cells, by transformation (free DNA), transduction (via a virus) or conjugation (via direct contact).

## Vertical gene transfer
- Genes pass from **parent to offspring** during **cell division**.
- Depends on **DNA replication**, which is **semi-conservative**: each new DNA molecule has one old strand and one new strand (Meselson–Stahl experiment).
- In bacteria, replication starts at a single **origin (oriC)** and proceeds in **both directions**; enzymes: **helicase** (unwinds), **primase** (RNA primer), **DNA polymerase III** (synthesises), **DNA polymerase I** (removes primers), **ligase** (joins Okazaki fragments).
- Produces genetically identical cells (apart from mutations).

## Horizontal gene transfer
Movement of genes **between cells that are not parent and offspring**, often between different species. Three mechanisms:
!dia cols: Transformation: Uptake of free (naked) DNA from the environment | Cell must be competent | Griffith 1928 || Transduction: DNA carried by a bacteriophage (virus) | Generalized or specialized | Zinder and Lederberg 1952 || Conjugation: Direct cell-to-cell transfer through a pilus | Needs a plasmid such as F plasmid | Lederberg and Tatum 1946 ::cap **Draw this.** Three routes of horizontal gene transfer.
1. **Transformation** -- a **competent** cell takes up **free DNA** released by dead cells and incorporates it into its chromosome by recombination. First shown by **Griffith (1928)** with *Streptococcus pneumoniae*. Examples: *Bacillus*, *Streptococcus*, *Neisseria*.
2. **Transduction** -- a **bacteriophage** accidentally packages bacterial DNA and injects it into a new host.
- **Generalized transduction** -- any part of the host DNA can be transferred, because the phage packages host DNA by mistake during the lytic cycle (for example phages P1 and P22).
- **Specialized transduction** -- only genes next to the prophage insertion site are transferred (temperate phages, for example lambda).
3. **Conjugation** -- DNA (usually a **plasmid**) is transferred through a **sex pilus** from a **donor (F+)** to a **recipient (F−)** cell in direct contact. **Hfr** strains can transfer chromosomal genes. Plasmids often carry **antibiotic resistance** genes.

## Comparison
| Feature | Transformation | Transduction | Conjugation |
| Carrier | Free DNA | Bacteriophage | Pilus and plasmid |
| Cell contact | Not needed | Not needed | Needed |
| Sensitive to DNase | Yes | No (DNA protected in phage) | No |
| Amount of DNA | Small | Small (one phage head) | Large (whole plasmid) |

## Environmental importance
- **Spread of antibiotic resistance genes** in wastewater, hospitals and agriculture.
- **Adaptation**: spread of genes for degrading pollutants (catabolic plasmids such as TOL for toluene).
- **Genetic engineering** and bioaugmentation use these mechanisms.
- Mobile genetic elements (**plasmids, transposons, integrons**) carry genes between species.

!mem [Points to remember] Vertical = parent to offspring by semi-conservative replication. Horizontal = transformation (free DNA, competence, Griffith), transduction (phage; generalized or specialized), conjugation (pilus, F plasmid, contact). HGT spreads antibiotic resistance and degradation genes.
!q Which mode of gene transfer needs cell-to-cell contact? :: Conjugation, through a sex pilus.
!q What is the difference between generalized and specialized transduction? :: Generalized can transfer any part of the host genome (host DNA packaged by mistake); specialized transfers only genes next to the prophage insertion site (faulty excision of the prophage).
!note The syllabus lists "replication, transformation, transduction". Always add **conjugation** as the third horizontal mechanism: examiners expect all three.
!write Define VGT and HGT → replication (semi-conservative, enzymes) → three HGT mechanisms with diagram and examples → comparison table → environmental importance → conclusion.
`,

String.raw`
@id 2-7
@unit 2
@syl Applications of environmental microbes
@title Applications of environmental microbes
@q Discuss the applications of environmental microorganisms.
@one Environmental microbes are used to treat wastewater, clean up pollution, produce energy and fertilisers, control pests, recover metals and make biodegradable materials.

!dia hub: Environmental microbes :: Wastewater treatment | Bioremediation | Biogas and biofuels | Biofertilisers | Biopesticides | Bioleaching of metals | Composting | Bioplastics ::cap **Draw this.** Main applications.

## Applications
1. **Wastewater treatment** -- aerobic bacteria (activated sludge, trickling filters) remove organic matter (BOD); nitrifiers and denitrifiers remove nitrogen; polyphosphate-accumulating organisms remove phosphorus.
2. **Bioremediation** -- microbes degrade or transform pollutants such as oil, pesticides and chlorinated solvents (*Pseudomonas*, *Dehalococcoides*), and immobilise metals (*Geobacter*).
3. **Biogas (anaerobic digestion)** -- consortia of fermenters, acetogens and **methanogens** convert organic waste and sludge into methane-rich biogas used for heat and electricity.
4. **Biofuels** -- yeast and bacteria produce **ethanol**; algae produce lipids for biodiesel; *Clostridium* produces butanol; **microbial fuel cells** generate electricity directly.
5. **Biofertilisers** -- nitrogen fixers (*Rhizobium*, *Azotobacter*, *Azospirillum*, cyanobacteria), phosphate-solubilising bacteria and **mycorrhizal fungi** improve soil fertility.
6. **Biopesticides** -- *Bacillus thuringiensis* (Bt) produces toxins that kill insect larvae; *Trichoderma* controls fungal plant diseases.
7. **Bioleaching and biomining** -- *Acidithiobacillus ferrooxidans* extracts copper, gold and uranium from low-grade ores.
8. **Composting** -- mesophilic and thermophilic microbes turn organic solid waste into humus.
9. **Bioplastics** -- bacteria store **polyhydroxyalkanoates (PHA/PHB)** that are made into biodegradable plastics.
10. **Biosensors and monitoring** -- microbes used to detect toxins and measure BOD.

!adv Why use microbes
- Low cost and low energy compared with chemical processes
- Environmentally friendly; often produce harmless end products
- Can work on dilute or mixed wastes
- Renewable and self-reproducing
!lim Limitations
- Slower than chemical methods
- Sensitive to temperature, pH and toxic shocks
- Need careful control and monitoring

!mem [Points to remember] Ten applications: wastewater, bioremediation, biogas, biofuels, biofertilisers, biopesticides, bioleaching, composting, bioplastics, biosensors. One example organism for each.
!q Name a microbe used as a biopesticide. :: Bacillus thuringiensis (Bt).
!q Which organisms produce methane in biogas plants? :: Methanogenic archaea.
!write Introduction → hub diagram → each application with one example organism → advantages and limitations → conclusion.
`

]);
