/* Exam Tides · Applied Environmental Biology · complete answers · Unit 3: Investigations in environmental microbiology */
window.GUIDE = (window.GUIDE || []).concat([

String.raw`
@id 3-1
@unit 3
@syl Sampling
@title Sampling in environmental microbiology
@q Explain the methods of sampling soil, water and air for microbiological analysis. What precautions are needed?
@one Sampling is the collection of a small, representative portion of soil, water or air for analysis, done aseptically and transported and stored so that the microbial community does not change before testing.

## Principles of good sampling
- **Representative** -- the sample must reflect the site; microbes are unevenly distributed, so several samples are taken and often combined (**composite sample**).
- **Aseptic** -- sterile containers and tools to avoid contamination.
- **Preserve the community** -- usually **chill to about 4 °C** and analyse quickly (within about 6–24 hours); freeze (−20 or −80 °C) for DNA work.
- **Record** -- location, depth, time, temperature, pH, and chain of custody.

## 1. Soil sampling
- **Grab samples** with a sterile spatula or trowel (surface soil).
- **Core samplers** (augers, split-spoon) for **depth profiles** and subsurface soil.
- **Composite sampling** -- several sub-samples mixed to represent a field.
- Sieve (2 mm) to remove stones and roots; store cold.

## 2. Water sampling
- **Sterile bottles**; for chlorinated water add **sodium thiosulfate** to neutralise chlorine so it does not keep killing microbes.
- Surface water by hand or dip bottle; **depth samplers** (Niskin, Van Dorn) for deep water.
- Taps: disinfect the mouth, flush for 2–3 minutes before filling.
- Leave air space; keep at 4 °C; analyse within 24 hours for indicator bacteria.
- **Large-volume filtration** for viruses and protozoa (Giardia, Cryptosporidium), which are present in low numbers.

## 3. Air sampling (bioaerosols)
!dia cols: Impaction: Air hits an agar surface | Andersen multi-stage sampler sorts particles by size || Impingement: Air bubbled into a liquid | All-glass impinger || Filtration: Air drawn through a membrane filter | Simple, good for DNA || Settling plates: Open agar plates exposed | Simple, not quantitative ::cap **Draw this.** Four ways to sample air.

## 4. Sample processing
- **Extraction of cells** from soil (shaking with dispersant, centrifugation) or **concentration** of water samples (filtration).
- **DNA extraction** for molecular methods.

!adv Good practice ensures
- Results reflect the real environment
- Results are reproducible and legally valid
!lim Common problems
- Spatial variability (patchy microbes)
- Changes during transport (growth or death)
- Contamination from equipment or handling

!mem [Points to remember] Representative, aseptic, chilled to 4 °C, analysed quickly. Soil: grab, core, composite. Water: sterile bottle, sodium thiosulfate for chlorinated water, depth samplers, filtration. Air: impaction, impingement, filtration, settling plates.
!q Why is sodium thiosulfate added to drinking water samples? :: To neutralise residual chlorine so it does not kill microbes in the sample before analysis.
!q Name a device used for air sampling by impaction. :: The Andersen (multi-stage) sampler.
!write Definition and principles → soil sampling → water sampling → air sampling with diagram → processing → problems → conclusion.
`,

String.raw`
@id 3-2
@unit 3
@syl Detection · Isolation · Quantification
@title Detection, isolation and quantification of microbes
@q Describe methods for isolating and counting microorganisms from environmental samples. Solve a plate count problem.
@ff CFU = Colony-forming unit; MPN = Most probable number; DAPI = 4',6-diamidino-2-phenylindole; VBNC = Viable but non-culturable
@one Microbes are isolated as pure cultures by streak, spread or pour plating and enrichment, and counted either by culture (plate count in CFU, MPN, membrane filtration) or directly (microscopy, flow cytometry).

## Isolation
1. **Serial dilution** -- the sample is diluted in steps of 10 (10^-1, 10^-2 … 10^-6) so that individual cells can be separated.
2. **Streak plate** -- cells are streaked across agar to obtain **isolated colonies**; a single colony is a **pure culture**.
3. **Spread plate** -- 0.1 mL of a dilution spread over the agar surface.
4. **Pour plate** -- 1 mL of dilution mixed with molten agar; colonies grow inside and on the agar.
5. **Selective media** -- allow only certain organisms to grow (for example, MacConkey agar for Gram-negative bacteria).
6. **Differential media** -- show differences between organisms by colour (for example, lactose fermenters are pink on MacConkey).
7. **Enrichment culture** -- conditions favour a target organism, for example a **Winogradsky column** for sulfur and phototrophic bacteria.

## Quantification
!dia flow: Sample (1 mL) | Serial dilution ~ 10^-1 to 10^-6 | Plate 0.1 mL or 1 mL of each dilution | Incubate ~ 24–48 hours | Count plates with 30–300 colonies | *CFU per mL = colonies ÷ (volume plated × dilution) ::cap **Draw this.** The standard plate count.
**Culture-based counts**
- **Plate count** -- counts **colony-forming units (CFU)**; use plates with **30–300 colonies**.
- **Most probable number (MPN)** -- several tubes of each dilution are incubated; the pattern of positive tubes is read from **statistical tables**. Used for coliforms in water.
- **Membrane filtration** -- a known volume of water (for example 100 mL) is filtered through a 0.45 µm membrane, which is placed on selective agar; colonies are counted. Standard for drinking water coliforms.
**Direct counts (no culture)**
- **Direct microscopic count** -- with a counting chamber (Petroff–Hausser) or **epifluorescence microscopy** after staining with **DAPI or acridine orange**; counts all cells, living and dead.
- **Live/dead staining** -- dyes distinguish intact from damaged cells.
- **Flow cytometry** -- counts stained cells rapidly as they pass a laser.
- **ATP bioluminescence** -- measures ATP as an estimate of living biomass.

## Worked example
!ex 0.1 mL of the 10^-5 dilution gives 150 colonies. CFU/mL = 150 ÷ (0.1 × 10^-5) = 150 ÷ 10^-6 = **1.5 × 10^8 CFU/mL**.

## Viable but non-culturable (VBNC)
Some cells are **alive but do not form colonies** under laboratory conditions. Plate counts therefore underestimate true numbers; direct and molecular methods give higher counts.

!mem [Points to remember] Isolation: serial dilution, streak, spread, pour, selective/differential media, enrichment (Winogradsky). Counts: plate count (CFU, 30–300 colonies), MPN, membrane filtration; direct counts (DAPI, flow cytometry). CFU/mL = colonies ÷ (volume × dilution).
!q 45 colonies grow from 1 mL of a 10^-3 dilution. What is the count? :: 45 ÷ (1 × 10^-3) = 4.5 × 10^4 CFU/mL.
!q Why are direct counts usually higher than plate counts? :: Direct counts include dead cells and viable but non-culturable cells that do not form colonies.
!write Introduction → isolation methods (7) → quantification: culture-based and direct (with diagram) → worked example → VBNC → conclusion.
`,

String.raw`
@id 3-3
@unit 3
@syl Culture-based and culture-independent tools
@title Culture-based and culture-independent tools
@q Compare culture-based and culture-independent methods in environmental microbiology.
@ff PCR = Polymerase chain reaction; qPCR = quantitative PCR; FISH = Fluorescence in situ hybridisation; DGGE = Denaturing gradient gel electrophoresis; ELISA = Enzyme-linked immunosorbent assay; NGS = Next-generation sequencing
@one Culture-based methods grow microbes on media and study the colonies; culture-independent methods study microbes directly in the sample, usually through their DNA, RNA, proteins or cell staining, and so also detect the large majority that cannot be cultured.

## Culture-based tools
- Plating on general, selective and differential media; enrichment culture; MPN; membrane filtration.
- Identification of isolates by **morphology, Gram stain and biochemical tests** (for example catalase, oxidase, IMViC), or by sequencing their 16S rRNA gene.
- **Strength**: gives **live isolates** that can be studied, tested for antibiotic sensitivity and used in biotechnology.

## Culture-independent tools
1. **Microscopy and staining** -- direct counts (DAPI); **FISH (fluorescence in situ hybridisation)**: fluorescent DNA probes bind to rRNA of specific groups, so they can be seen and counted in place.
2. **PCR and qPCR** -- amplify and quantify specific genes (for example, pathogen or resistance genes).
3. **DNA fingerprinting** -- **DGGE**, T-RFLP: compare community profiles quickly.
4. **Sequencing** -- 16S rRNA amplicon sequencing and shotgun metagenomics with **NGS**.
5. **Immunological methods** -- **ELISA** and antibody staining detect specific organisms or toxins.
6. **Biochemical markers** -- phospholipid fatty acids (PLFA), ATP.

## Comparison
| Feature | Culture-based | Culture-independent |
| Principle | Grow cells on media | Analyse cells or molecules directly |
| Fraction detected | About 1% or less | Nearly all (including unculturable) |
| Live organisms obtained | Yes | No |
| Time | Days to weeks | Hours to days |
| Shows activity | Yes, for the isolate | DNA: no; RNA: yes |
| Cost and skill | Low cost, simple | Higher cost, needs equipment and bioinformatics |
| Bias | Selective media favour some groups | Extraction and PCR bias |

!dia cols: Culture-based: Grow on media | Isolates for study | Misses unculturable majority || Culture-independent: Direct DNA, RNA, staining | Detects nearly all | No live isolate ::cap **Draw this.** The two approaches are complementary.

## Using both together
The best studies combine them: molecular methods show **who is present**, and culture gives **live strains** to confirm functions and develop applications.

!mem [Points to remember] Culture-based: plating, biochemical tests, gives isolates, detects about 1%. Culture-independent: microscopy/FISH, PCR/qPCR, DGGE, sequencing, ELISA; detects nearly all, no isolates. Use both together.
!q What does FISH detect? :: Specific microbial groups, by binding fluorescent DNA probes to their rRNA inside cells, so they can be seen under a microscope.
!q Give one advantage of culture-based methods over molecular methods. :: They give live isolates that can be studied, tested and used in biotechnology.
!write Define both → culture-based tools → culture-independent tools (6) → comparison table → diagram → combined approach → conclusion.
`,

String.raw`
@id 3-4
@unit 3
@syl Molecular biology tools: amplification (PCR)
@title Amplification: the polymerase chain reaction (PCR)
@q Explain the principle and steps of PCR with a diagram. What are qPCR and RT-PCR?
@ff PCR = Polymerase chain reaction; Taq = Thermus aquaticus; dNTPs = deoxynucleoside triphosphates; qPCR = quantitative (real-time) PCR; RT-PCR = Reverse transcription PCR
@one PCR makes millions of copies of a specific DNA segment in a few hours by repeating three temperature steps (denaturation, annealing, extension) with a heat-stable DNA polymerase; each cycle doubles the target, giving 2^n copies after n cycles.

## Principle
PCR (invented by **Kary Mullis, 1983**) copies a chosen region of DNA defined by two short **primers**. Because each cycle **doubles** the number of copies, 30 cycles give about **2^30 ≈ 10^9 copies** from a single molecule.

## Components
| Component | Role |
| Template DNA | Contains the target sequence |
| Two primers (forward and reverse) | Short DNA pieces (about 18–25 bases) that bind either side of the target |
| Taq DNA polymerase | Heat-stable enzyme from Thermus aquaticus that builds new DNA |
| dNTPs (dATP, dTTP, dGTP, dCTP) | Building blocks |
| Buffer with Mg2+ | Correct conditions; Mg2+ needed by the polymerase |
| Thermal cycler | Machine that changes the temperature automatically |

## Steps of one cycle
!dia cycle: Denaturation / 94–95 °C: DNA strands separate | Annealing / 50–65 °C: primers bind | Extension / 72 °C: Taq builds new strands @ repeat 25–35 cycles ::cap **Draw this.** One PCR cycle; each cycle doubles the DNA.
1. **Denaturation (94–95 °C, about 30 s)** -- heat breaks hydrogen bonds; double-stranded DNA separates into single strands.
2. **Annealing (50–65 °C, about 30 s)** -- temperature is lowered so **primers bind** to their complementary sequences.
3. **Extension (72 °C, about 1 min)** -- **Taq polymerase** adds dNTPs to the primers, making new complementary strands.
These three steps are repeated **25–35 times**. The product is checked by **agarose gel electrophoresis**.

## Variants
- **qPCR (real-time PCR)** -- a fluorescent dye or probe measures DNA as it is made, so the **starting amount** of target can be **quantified** (for example, number of pathogen genes per litre of water).
- **RT-PCR (reverse transcription PCR)** -- the enzyme **reverse transcriptase** first converts **RNA into cDNA**, which is then amplified. Used for RNA viruses (for example SARS-CoV-2 in wastewater) and to detect active genes.
- **Multiplex PCR** -- several targets amplified at once.

## Applications in environmental microbiology
- Detecting **pathogens** in water and food (E. coli O157, Salmonella, viruses).
- Amplifying **16S rRNA genes** for community sequencing.
- Measuring **antibiotic resistance genes** and **pollutant-degrading genes**.
- **Wastewater-based epidemiology** (tracking viruses in sewage).

!adv Advantages
- Very sensitive: detects a few copies
- Specific (depends on primers)
- Fast: hours instead of days
!lim Limitations
- Contamination gives false positives
- Inhibitors in soil and water (humic acids) can block the reaction
- Detects DNA of dead cells too

!mem [Points to remember] Kary Mullis 1983. Denaturation 94–95 °C, annealing 50–65 °C, extension 72 °C; 25–35 cycles; 2^n copies. Taq polymerase is heat-stable. qPCR quantifies; RT-PCR starts from RNA.
!q Why is Taq polymerase used in PCR? :: It comes from the thermophile Thermus aquaticus and survives the repeated 95 °C denaturation steps.
!q How many copies are made from one molecule after 10 cycles? :: 2^10 = 1024 copies.
!write Principle → components table → three steps with temperatures and diagram → variants (qPCR, RT-PCR) → applications → advantages and limitations → conclusion.
`,

String.raw`
@id 3-5
@unit 3
@syl Molecular biology tools: cloning · sequencing
@title Gene cloning and DNA sequencing
@q Explain the steps of gene cloning. Describe Sanger and next-generation sequencing.
@ff DNA = Deoxyribonucleic acid; ddNTP = dideoxynucleoside triphosphate; NGS = Next-generation sequencing; lacZ = gene for β-galactosidase
@one Gene cloning inserts a DNA fragment into a vector and multiplies it inside a host cell; sequencing determines the exact order of bases, by the Sanger chain-termination method or by high-throughput next-generation sequencing.

## Part 1: Gene cloning
!dia flow: Isolate DNA ~ target gene or PCR product | Cut with restriction enzyme ~ e.g. EcoRI; sticky ends | Insert into vector with DNA ligase ~ recombinant plasmid | Transform into host ~ E. coli | Select clones ~ antibiotic resistance; blue-white screening | *Grow and multiply the clone ::cap **Draw this.** Steps of gene cloning.
1. **Isolate DNA** containing the gene of interest (or amplify it by PCR).
2. **Cut** the DNA and the **vector** with the same **restriction enzyme** (molecular scissors, for example **EcoRI**), producing matching **sticky ends**.
3. **Join** the fragment into the vector using **DNA ligase** to form **recombinant DNA**.
4. **Transform** the recombinant vector into a **host** (usually *E. coli*) made competent by calcium chloride or electroporation.
5. **Select** cells that took up the vector by growing them on an **antibiotic** (the vector carries a resistance gene).
6. **Screen** for the insert: in **blue-white screening**, the insert disrupts the **lacZ** gene, so colonies with the insert are **white** and those without are **blue** on X-gal medium.
7. **Grow** the chosen clone to produce many copies of the gene (and its protein if expressed).

**Vectors**: plasmids (for example pUC19), bacteriophage lambda, cosmids, BACs (bacterial artificial chromosomes) for large fragments.

**Environmental uses**: building **metagenomic libraries** (cloning environmental DNA to find new enzymes, such as pollutant-degrading genes); producing enzymes; making biosensor strains.

## Part 2: DNA sequencing
**Sanger (chain-termination) sequencing**, Frederick Sanger 1977:
- Uses DNA polymerase, a primer, normal dNTPs and a small amount of **fluorescent ddNTPs**.
- A **ddNTP lacks the 3'-OH group**, so when it is added, the chain **stops**.
- Fragments of every length are produced, separated by **capillary electrophoresis**, and the coloured last base of each is read to give the sequence.
- Reads about **800–1000 bases**; very accurate; used for single genes and checking clones.

**Next-generation sequencing (NGS)**:
- Sequences **millions of DNA fragments in parallel**.
- **Illumina** (sequencing by synthesis): short reads (about 150–300 bases), very high output; used for 16S amplicons and metagenomes.
- **Long-read technologies** (Oxford Nanopore, PacBio): reads of thousands of bases; good for assembling genomes.

| Feature | Sanger | NGS |
| Output | One sequence per reaction | Millions of sequences per run |
| Read length | 800–1000 bases | Short (Illumina) or very long (Nanopore) |
| Use | Single genes, confirming clones | Metagenomics, whole genomes, communities |
| Cost per base | High | Very low |

!mem [Points to remember] Cloning: cut (restriction enzyme) → paste (ligase) into vector → transform host → select (antibiotic) → screen (blue-white) → grow. Sanger: ddNTPs stop chains (no 3'-OH), 800–1000 bases. NGS: millions of reads in parallel (Illumina, Nanopore).
!q Why do colonies with an insert appear white in blue-white screening? :: The insert disrupts the lacZ gene, so β-galactosidase is not made and X-gal is not turned blue.
!q Why does a ddNTP stop DNA synthesis? :: It lacks the 3'-OH group needed to attach the next nucleotide.
!write Cloning: definition → steps with diagram → vectors → environmental uses. Sequencing: Sanger principle → NGS → comparison table → conclusion.
`,

String.raw`
@id 3-6
@unit 3
@syl Taxonomic and functional annotation · Introductory bioinformatics and data analysis
@title Bioinformatics: taxonomic and functional annotation, and data analysis
@q What is bioinformatics? Explain taxonomic and functional annotation of sequence data and basic diversity analysis.
@ff BLAST = Basic Local Alignment Search Tool; NCBI = National Center for Biotechnology Information; OTU = Operational taxonomic unit; ASV = Amplicon sequence variant; KEGG = Kyoto Encyclopedia of Genes and Genomes; COG = Clusters of Orthologous Groups
@one Bioinformatics uses computers and databases to analyse biological sequence data; taxonomic annotation identifies which organisms the sequences come from, functional annotation identifies what the genes do, and diversity indices summarise the community.

## Bioinformatics workflow
!dia flow: Raw sequence reads | Quality control ~ remove low-quality reads and primers | Clustering or assembly ~ OTUs/ASVs, or assembled contigs | *Taxonomic annotation ~ who is there? | *Functional annotation ~ what can they do? | Statistics and visualisation ~ diversity, charts ::cap **Draw this.** From sequences to answers.

## 1. Quality control and clustering
- Remove poor-quality bases, short reads and chimeras.
- For 16S data, group similar sequences into **OTUs (operational taxonomic units)**, traditionally at **97% similarity** (roughly a species), or into exact **ASVs (amplicon sequence variants)**.

## 2. Taxonomic annotation ("who is there?")
- Compare sequences with reference **databases**: **NCBI GenBank, SILVA, Greengenes, RDP**.
- Tools: **BLAST** (finds the most similar known sequences), classifiers (RDP classifier).
- Result: each sequence assigned to phylum, class, order, family, genus, and sometimes species.

## 3. Functional annotation ("what can they do?")
- For metagenomes, genes are predicted on assembled contigs and compared with **function databases**: **KEGG** (metabolic pathways), **COG**, **Pfam** (protein families), **CARD** (antibiotic resistance genes).
- Result: lists of genes for, for example, **nitrogen cycling, methane production, pollutant degradation or antibiotic resistance**.

## 4. Diversity analysis
- **Alpha diversity** -- diversity **within** one sample: **richness** (number of species/OTUs) and **evenness**. Common index: **Shannon index**
**H' = − Σ pi ln pi** (pi = proportion of species i)
- **Beta diversity** -- differences **between** samples (for example Bray–Curtis dissimilarity), shown in ordination plots (PCoA).
- **Rarefaction curves** -- show whether enough sequencing was done.
!ex Two species with equal proportions (0.5 each): H' = −(0.5 ln 0.5 + 0.5 ln 0.5) = 0.693. A community dominated by one species (0.9 and 0.1): H' = −(0.9 ln 0.9 + 0.1 ln 0.1) = 0.325. Lower H' means less diverse.

## 5. Visualisation
Bar charts of relative abundance, heat maps, phylogenetic trees and ordination plots. Common software: QIIME 2, mothur, R.

!mem [Points to remember] Workflow: QC → OTU/ASV or assembly → taxonomic annotation (BLAST, SILVA, GenBank) → functional annotation (KEGG, COG, Pfam, CARD) → diversity (alpha: Shannon H' = −Σ pi ln pi; beta: between samples).
!q What is the difference between alpha and beta diversity? :: Alpha diversity is diversity within one sample; beta diversity is the difference in composition between samples.
!q What does BLAST do? :: It searches a sequence database to find the most similar known sequences.
!write Definition of bioinformatics → workflow diagram → QC and OTU/ASV → taxonomic annotation → functional annotation → diversity (with Shannon example) → visualisation → conclusion.
`,

String.raw`
@id 3-7
@unit 3
@syl Case studies
@title Case studies in environmental microbiology
@q Discuss case studies that show the use of environmental microbiology investigations.
@ff RT-qPCR = Reverse transcription quantitative PCR; WBE = Wastewater-based epidemiology
@one Real investigations show how the methods of this unit are used together: a drinking-water outbreak traced by culture and typing, an oil spill followed by sequencing, and virus surveillance in sewage by RT-qPCR.

## Case study 1: Walkerton drinking-water outbreak (Canada, May 2000)
- **What happened**: after heavy rain, manure from a farm contaminated a shallow town well; chlorination was inadequate.
- **Organisms**: *E. coli* O157:H7 and *Campylobacter jejuni*.
- **Impact**: about **2,300 people became ill and 7 died**.
- **Methods used**: culture of stool and water samples, membrane filtration for coliforms, and **DNA typing** that matched the strains in patients, the well and the farm.
- **Lesson**: the importance of protecting sources, maintaining chlorine residual and acting on coliform test results.

## Case study 2: Deepwater Horizon oil spill (Gulf of Mexico, 2010)
- **What happened**: a deep-sea well released millions of barrels of oil.
- **Methods used**: **16S rRNA sequencing, metagenomics and metatranscriptomics** of seawater.
- **Findings**: a rapid bloom of **hydrocarbon-degrading bacteria** (for example members of the **Oceanospirillales**) in the deep oil plume, with active genes for hydrocarbon degradation.
- **Lesson**: culture-independent tools reveal natural **biodegradation (intrinsic bioremediation)** that culture alone would have missed.

## Case study 3: Wastewater-based epidemiology (WBE) of SARS-CoV-2 (2020 onwards)
- **What happened**: infected people shed virus RNA in faeces, which reaches sewers.
- **Methods used**: sampling of raw sewage, concentration, **RNA extraction** and **RT-qPCR**; later sequencing to track variants.
- **Findings**: virus levels in sewage rose **days before** clinical cases, giving an early warning for whole cities (used in many countries, including India).
- **Lesson**: one sewage sample represents thousands of people; WBE is now also used for antimicrobial resistance and polio surveillance.

!dia cols: Walkerton 2000: Drinking water | Culture + DNA typing | Source traced || Deepwater Horizon 2010: Seawater | 16S + metagenomics | Oil degraders found || SARS-CoV-2 WBE: Sewage | RT-qPCR + sequencing | Early warning ::cap **Draw this.** Three cases, three toolkits.

!mem [Points to remember] Walkerton 2000: E. coli O157:H7 + Campylobacter, about 2,300 ill, 7 deaths, culture and DNA typing. Deepwater Horizon 2010: Oceanospirillales bloom, metagenomics. SARS-CoV-2 in sewage: RT-qPCR, early warning.
!tip If the paper asks for "a case study", write one in full (background, organisms, methods, findings, lesson). If time allows, add a second briefly.
!q Which method was used to detect SARS-CoV-2 in sewage? :: RT-qPCR (reverse transcription quantitative PCR) on RNA extracted from sewage.
!q What did molecular studies find after the Deepwater Horizon spill? :: A bloom of hydrocarbon-degrading bacteria such as Oceanospirillales in the deep oil plume.
!write For each case: background → organisms or problem → methods used → findings → lesson. End with a summary of how culture and molecular tools complement each other.
`

]);
