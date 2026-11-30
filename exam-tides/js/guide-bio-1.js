/* Exam Tides · Applied Environmental Biology (Open Elective II) · complete answers · Unit 1
   Reference: Pepper, Gentry and Gerba, Environmental Microbiology; Madigan et al., Brock Biology of Microorganisms. */
window.GUIDE = (window.GUIDE || []).concat([

String.raw`
@id 1-1
@unit 1
@syl Stoichiometry and bioenergetics
@title Bioenergetics and stoichiometry of microbial reactions
@q Explain bioenergetics in microorganisms. What is meant by the stoichiometry of a microbial reaction?
@ff ATP = Adenosine triphosphate; ΔG = Gibbs free energy change; Y = yield coefficient
@one Bioenergetics is the study of how microorganisms obtain energy from chemical or light reactions and use it for growth; stoichiometry is the balanced quantitative relationship between the substrate used, the electron acceptor consumed and the new cells and products formed.

## Bioenergetics
All living cells need **energy** to grow, move and make new molecules. Microorganisms obtain this energy by carrying out **chemical reactions** (or by capturing light) and storing part of the released energy in **ATP**.

**Metabolism** has two parts:
- **Catabolism** -- breakdown of nutrients (for example glucose) into simpler molecules, which **releases energy**.
- **Anabolism** -- building of cell material (proteins, nucleic acids, cell wall) from simple molecules, which **uses energy**.
!dia flow: Nutrients ~ glucose, organic matter, inorganic compounds | *Catabolism ~ releases energy | ATP and reducing power ~ ATP, NADH | *Anabolism ~ uses energy | New cell material ~ growth ::cap **Draw this.** Catabolism supplies the energy that anabolism uses.

## Free energy (ΔG)
Whether a reaction can release energy is given by the **Gibbs free energy change (ΔG)**.
- **ΔG negative** -- **exergonic** reaction; energy is released; the reaction can proceed by itself.
- **ΔG positive** -- **endergonic** reaction; energy must be supplied.
- **ΔG°'** is the standard free energy change at pH 7, 25 °C and 1 M concentrations; it is used to compare reactions.
Microorganisms can only grow on reactions with a **negative ΔG**. The more negative the ΔG, the more energy is available and the more cell growth is possible.

## Three things every energy reaction needs
| Component | Role | Examples |
| Electron donor (energy source) | Is oxidised and gives electrons | Glucose, acetate, H2, NH4+, H2S, Fe2+ |
| Electron acceptor | Is reduced and takes the electrons | O2, NO3-, SO4 2-, CO2, Fe3+ |
| Carbon source | Supplies carbon for new cells | Organic carbon (heterotrophs) or CO2 (autotrophs) |

## Stoichiometry of microbial reactions
**Stoichiometry** is the **balanced equation** of a microbial reaction showing how much substrate is consumed, how much electron acceptor is used and how much **biomass** (new cells) and products are formed.
- Part of the electrons from the donor go to **energy generation** (fraction **fe**), and part go to **cell synthesis** (fraction **fs**), with **fe + fs = 1**.
- Biomass is often written with the formula **C5H7O2N**.
- **Yield coefficient (Y)** -- mass of cells formed per mass of substrate used:
**Y = (mass of cells formed) ÷ (mass of substrate consumed)**

!ex Aerobic oxidation of glucose (energy part only): C6H12O6 + 6 O2 → 6 CO2 + 6 H2O, ΔG°' ≈ −2870 kJ/mol. When cells also grow, some of the glucose carbon becomes biomass instead of CO2, so less O2 is consumed per glucose.

## Why it matters in environmental engineering
Stoichiometry tells engineers how much **oxygen** to supply in an aeration tank, how much **sludge** (biomass) a treatment plant will produce and how much **nutrient** (N, P) to add during bioremediation.

!mem [Points to remember] Catabolism releases energy, anabolism uses it. Negative ΔG = energy available. Every energy reaction needs an electron donor, an electron acceptor and a carbon source. Stoichiometry = balanced equation for substrate, acceptor and biomass; Y = cells formed ÷ substrate used.
!q What is the difference between catabolism and anabolism? :: Catabolism breaks down nutrients and releases energy; anabolism builds cell material and uses energy.
!q What does a negative ΔG mean? :: The reaction is exergonic: it releases energy and can proceed by itself, so microbes can use it for growth.
!q Define yield coefficient. :: Y = mass of new cells formed divided by mass of substrate consumed.
!write Definition of bioenergetics → catabolism and anabolism with diagram → ΔG (exergonic/endergonic) → donor, acceptor, carbon source table → stoichiometry, fe and fs, yield coefficient → example → importance.
`,

String.raw`
@id 1-2
@unit 1
@syl Oxidation-reduction · NAD
@title Oxidation–reduction (redox) reactions and NAD
@q Explain oxidation–reduction reactions in microbial metabolism. What is the role of NAD?
@ff NAD+ = Nicotinamide adenine dinucleotide (oxidised form); NADH = reduced form of NAD; FAD = Flavin adenine dinucleotide; E°' = standard reduction potential
@one In a redox reaction one substance (the electron donor) is oxidised and loses electrons, while another (the electron acceptor) is reduced and gains them; NAD+ is the main electron carrier that picks up electrons in catabolism and delivers them to the electron transport chain.

## Oxidation and reduction
- **Oxidation** -- **loss of electrons** (often with loss of hydrogen).
- **Reduction** -- **gain of electrons** (often with gain of hydrogen).
- The two always occur **together**; this pair is called a **redox reaction**.
- The substance that is oxidised is the **electron donor**; the substance that is reduced is the **electron acceptor**.

!ex H2 + ½ O2 → H2O. Hydrogen is oxidised (donor) and oxygen is reduced (acceptor). Energy is released.

## Reduction potential and the electron tower
Each redox pair (couple) has a **standard reduction potential (E°')**, measured in volts. The more **negative** E°', the better the substance is as an **electron donor**; the more **positive**, the better as an **electron acceptor**. Energy released depends on the gap:
**ΔG°' = −n F ΔE°'** (n = electrons transferred, F = Faraday constant, 96.5 kJ/V)

| Redox couple | E°' (volts, approx.) | Role |
| 2H+ / H2 | −0.42 | Strong donor |
| NAD+ / NADH | −0.32 | Electron carrier |
| CO2 / CH4 | −0.24 | Acceptor in methanogenesis |
| SO4 2- / H2S | −0.22 | Acceptor in sulfate reduction |
| Fumarate / succinate | +0.03 | Organic acceptor |
| NO3- / NO2- | +0.42 | Acceptor in nitrate reduction |
| Fe3+ / Fe2+ | about +0.2 at pH 7 (+0.77 in strong acid) | Acceptor in iron reduction |
| ½ O2 / H2O | +0.82 | Best common acceptor |

!dia stack: Strong donors ~ H2, NADH: most negative E°' | Methanogenesis, sulfate reduction ~ little energy | Nitrate, iron, manganese reduction ~ more energy | Oxygen ~ most positive E°': most energy ::cap **Draw this.** The electron tower: electrons "fall" from top to bottom; the further they fall, the more energy is released.

## NAD as an electron carrier
Electrons cannot float freely in the cell; they are carried by **coenzymes**.
- **NAD+** accepts 2 electrons and 1 proton (H+) to become **NADH**: NAD+ + 2e- + 2H+ → NADH + H+.
- NADH **carries electrons** from catabolic reactions (glycolysis, citric acid cycle) to the **electron transport chain**, where they are passed to the final acceptor and ATP is made.
- **NADP+/NADPH** is a related carrier used mainly for **biosynthesis** (anabolism).
- **FAD/FADH2** is another carrier, used for example in the citric acid cycle.
!dia flow: Electron donor ~ e.g. glucose | NAD+ picks up electrons → NADH | Electron transport chain | Final electron acceptor ~ e.g. O2 → H2O | Energy stored as ATP ::cap How NAD links catabolism to ATP production.

!mem [Points to remember] Oxidation = loss of electrons; reduction = gain. Negative E°' = good donor; positive E°' = good acceptor; O2 (+0.82 V) gives most energy. NAD+ + 2e- + 2H+ → NADH + H+; NADH carries electrons to the electron transport chain.
!note OIL RIG is a well-known memory aid: Oxidation Is Loss, Reduction Is Gain (of electrons).
!q Which is the better electron acceptor, sulfate or oxygen, and why? :: Oxygen, because its reduction potential (+0.82 V) is much more positive than sulfate (−0.22 V), so transferring electrons to O2 releases more energy.
!q What does NAD+ become after accepting electrons? :: NADH (reduced form), which carries the electrons to the electron transport chain.
!write Definitions of oxidation and reduction → donor and acceptor with example → reduction potential and ΔG°' = −nFΔE°' → electron tower table/diagram → NAD+/NADH as carrier (equation) → NADP and FAD → conclusion.
`,

String.raw`
@id 1-3
@unit 1
@syl Energy-rich compounds and energy storage
@title Energy-rich compounds and energy storage
@q What are energy-rich compounds? Explain how microorganisms make ATP and how they store energy.
@ff ATP = Adenosine triphosphate; ADP = Adenosine diphosphate; PEP = Phosphoenolpyruvate; PHB = Poly-β-hydroxybutyrate; PMF = Proton motive force
@one Energy-rich compounds such as ATP release a large amount of free energy when a high-energy bond is hydrolysed; microbes make ATP by substrate-level phosphorylation, oxidative phosphorylation or photophosphorylation, and store reserves as glycogen, PHB, polyphosphate, sulfur and lipids.

## Energy-rich compounds
These compounds contain **high-energy bonds** (usually phosphate anhydride or thioester bonds) that release a lot of free energy when broken (hydrolysed).
| Compound | ΔG°' of hydrolysis (kJ/mol, approx.) |
| Phosphoenolpyruvate (PEP) | −62 |
| 1,3-Bisphosphoglycerate | −49 |
| Acetyl phosphate | −43 |
| Acetyl-CoA (thioester) | −31 |
| **ATP → ADP + Pi** | **−30.5** |
| Glucose-6-phosphate (low energy, for comparison) | −14 |
**ATP is the "energy currency" of the cell**: energy-releasing reactions make ATP; energy-using reactions spend it.

## How microbes make ATP
!dia cols: Substrate-level phosphorylation: Phosphate moved directly from a high-energy compound to ADP | e.g. PEP → pyruvate in glycolysis | Used in fermentation || Oxidative phosphorylation: Electron transport chain pumps protons | Proton motive force drives ATP synthase | Used in respiration || Photophosphorylation: Light energy drives electron flow | Proton motive force drives ATP synthase | Used in phototrophs ::cap **Draw this.** Three ways to make ATP.
1. **Substrate-level phosphorylation** -- a phosphate group is transferred **directly** from an energy-rich compound (such as PEP or 1,3-bisphosphoglycerate) to ADP. Occurs in glycolysis and fermentation.
2. **Oxidative phosphorylation** -- electrons from NADH pass along the **electron transport chain** in the membrane; protons are pumped out, creating a **proton motive force (PMF)**; protons flow back through **ATP synthase**, which makes ATP (Mitchell's **chemiosmotic theory**). Occurs in aerobic and anaerobic respiration.
3. **Photophosphorylation** -- light energy drives electron flow and creates a proton motive force, which drives ATP synthase. Occurs in phototrophic microbes.

## Energy storage
When nutrients are plentiful, microbes store energy and carbon as **inclusion bodies** for later use:
- **Glycogen** and starch -- polymers of glucose (carbon and energy).
- **Poly-β-hydroxybutyrate (PHB)** and other polyhydroxyalkanoates -- lipid-like carbon and energy reserves; used to make **biodegradable plastics**.
- **Polyphosphate (volutin)** granules -- phosphate and energy store; important in **biological phosphorus removal** in wastewater.
- **Sulfur granules** -- stored by sulfur-oxidising bacteria (for example *Beggiatoa*) as an energy source.
- **Lipids** -- in some bacteria and fungi.

!mem [Points to remember] ATP hydrolysis releases about −30.5 kJ/mol. Three ways to make ATP: substrate-level, oxidative and photophosphorylation. Storage: glycogen, PHB, polyphosphate, sulfur granules, lipids.
!q What is the difference between substrate-level and oxidative phosphorylation? :: Substrate-level transfers phosphate directly from an energy-rich molecule to ADP; oxidative phosphorylation uses a proton motive force from the electron transport chain to drive ATP synthase.
!q Name a storage compound used in making biodegradable plastics. :: Poly-β-hydroxybutyrate (PHB), a polyhydroxyalkanoate.
!write Define energy-rich compounds → table with ATP → three ways of making ATP with diagram → chemiosmotic theory in 2 lines → storage compounds (5) with uses → conclusion.
`,

String.raw`
@id 1-4
@unit 1
@syl Mathematics of microbial growth
@title Mathematics of microbial growth and the growth curve
@q Explain the bacterial growth curve. Derive the expression for generation time and solve a numerical problem.
@ff N0 = initial number of cells; N = number of cells after time t; n = number of generations; g = generation time; μ = specific growth rate; Ks = half-saturation constant
@one Bacteria grow by binary fission, so the population doubles every generation (N = N0 × 2^n); growth in a closed (batch) culture follows four phases: lag, exponential (log), stationary and death.

## Binary fission and exponential growth
Most bacteria divide by **binary fission**: one cell becomes two, two become four, and so on. The population therefore **doubles** each generation.
**N = N0 × 2^n**
Taking logarithms: log N = log N0 + n log 2, so
**n = (log N − log N0) ÷ log 2 = 3.3 (log N − log N0)**
**Generation time (doubling time): g = t ÷ n**
**Growth rate constant: k = n ÷ t** (generations per hour), and **specific growth rate μ = ln 2 ÷ g = 0.693 ÷ g**

## Worked example
!ex A culture starts with 10^3 cells/mL and reaches 10^6 cells/mL after 4 hours of exponential growth. n = 3.3 × (log 10^6 − log 10^3) = 3.3 × (6 − 3) = 9.9 ≈ 10 generations. g = 240 min ÷ 10 = **24 minutes**. μ = 0.693 ÷ 0.4 h = **1.73 per hour**.

## The growth curve (batch culture)
!dia growth: x ::cap **Draw this.** Growth curve: log of cell number against time.
1. **Lag phase** -- cells adjust to the new medium, make enzymes and repair; **no increase in number**, but cells are metabolically active.
2. **Exponential (log) phase** -- cells divide at a **constant, maximum rate**; the plot of log(number) against time is a **straight line**. Cells are most uniform; used for experiments.
3. **Stationary phase** -- growth rate = death rate; nutrients run out and wastes build up. Cells may produce **secondary metabolites** (for example antibiotics) and form spores.
4. **Death (decline) phase** -- cells die faster than new ones form; numbers fall, often exponentially.

## Effect of substrate concentration: the Monod equation
In the environment, growth depends on how much food (substrate, S) is available:
**μ = μmax × S ÷ (Ks + S)**
- **μmax** -- maximum specific growth rate.
- **Ks** -- half-saturation constant: the substrate concentration at which μ = ½ μmax.
At low S, growth is slow and depends strongly on S; at high S, μ approaches μmax. This equation is used to design **bioreactors and wastewater treatment** systems.

## Continuous culture
In a **chemostat**, fresh medium is added and culture removed at the same rate, keeping cells in the exponential phase at a steady state; the growth rate equals the **dilution rate (D = flow rate ÷ volume)**.

!mem [Points to remember] N = N0 × 2^n; n = 3.3 (log N − log N0); g = t ÷ n; μ = 0.693 ÷ g. Four phases: lag, log, stationary, death. Monod: μ = μmax S ÷ (Ks + S).
!note The number 3.3 comes from 1 ÷ log 2 = 1 ÷ 0.301 = 3.32. Always show this step in a numerical answer.
!q A culture goes from 10^2 to 10^5 cells in 3 hours. Find the generation time. :: n = 3.3 × (5 − 2) = 9.9 ≈ 10 generations; g = 180 ÷ 10 = 18 minutes.
!q In which phase are antibiotics usually produced? :: Stationary phase (secondary metabolites).
!q What is Ks in the Monod equation? :: The substrate concentration at which the growth rate is half of μmax.
!write Binary fission → N = N0 × 2^n and derivation of n and g → worked example → growth curve diagram with four phases explained → Monod equation → chemostat (one line) → conclusion.
`,

String.raw`
@id 1-5
@unit 1
@syl Glycolysis
@title Glycolysis (Embden–Meyerhof–Parnas pathway)
@q Explain glycolysis with a neat diagram and give its energy yield.
@ff EMP = Embden–Meyerhof–Parnas; ATP = Adenosine triphosphate; NADH = reduced Nicotinamide adenine dinucleotide; G3P = Glyceraldehyde-3-phosphate; PEP = Phosphoenolpyruvate
@one Glycolysis is a ten-step pathway in the cytoplasm that splits one glucose (6C) into two pyruvate (3C), giving a net gain of 2 ATP and 2 NADH; it does not need oxygen.

## Key facts
- **Location**: cytoplasm.
- **Oxygen**: not required (anaerobic pathway); occurs in almost all organisms.
- **Input**: 1 glucose (C6H12O6).
- **Output**: 2 pyruvate, **net 2 ATP**, 2 NADH.

## The two phases
!dia flow: *Glucose (6C) | Glucose-6-phosphate ~ uses 1 ATP (hexokinase) | Fructose-6-phosphate | Fructose-1,6-bisphosphate ~ uses 1 ATP (phosphofructokinase) | Split into 2 × glyceraldehyde-3-phosphate (3C) | 2 × 1,3-bisphosphoglycerate ~ makes 2 NADH | 2 × 3-phosphoglycerate ~ makes 2 ATP | 2 × phosphoenolpyruvate (PEP) | *2 × Pyruvate (3C) ~ makes 2 ATP (pyruvate kinase) ::cap **Draw this.** Glycolysis: 2 ATP invested, 4 ATP and 2 NADH produced.
**1. Preparatory (energy-investment) phase** -- glucose is phosphorylated twice using **2 ATP** and split into **two 3-carbon molecules** (glyceraldehyde-3-phosphate).
**2. Pay-off (energy-yielding) phase** -- each 3-carbon molecule is oxidised; NAD+ is reduced to **NADH**, and ATP is made by **substrate-level phosphorylation** (2 ATP per 3-carbon molecule, so **4 ATP** in total).

## Energy balance
| Item | Per glucose |
| ATP used | −2 |
| ATP produced | +4 |
| **Net ATP** | **+2** |
| NADH produced | +2 |
| Pyruvate formed | 2 |
Overall: **Glucose + 2 NAD+ + 2 ADP + 2 Pi → 2 Pyruvate + 2 NADH + 2 H+ + 2 ATP + 2 H2O**

## Key regulatory enzymes
**Hexokinase**, **phosphofructokinase (PFK, the main control point)** and **pyruvate kinase** catalyse the three irreversible steps.

## Fate of pyruvate
- **With oxygen (aerobic respiration)**: pyruvate → acetyl-CoA → citric acid cycle → electron transport chain.
- **Without oxygen (fermentation)**: pyruvate is reduced to products such as **lactate** (lactic acid bacteria) or **ethanol + CO2** (yeast) to regenerate NAD+.
- **Anaerobic respiration**: electrons go to acceptors such as nitrate or sulfate.

## Other sugar pathways in bacteria
- **Entner–Doudoroff pathway** -- used by *Pseudomonas* and others; net **1 ATP**, 1 NADH and 1 NADPH per glucose.
- **Pentose phosphate pathway** -- produces NADPH and 5-carbon sugars for biosynthesis.

!mem [Points to remember] Cytoplasm, 10 steps, no O2 needed. Glucose → 2 pyruvate; 2 ATP used, 4 made, net 2 ATP + 2 NADH. Control enzyme: phosphofructokinase. ATP made by substrate-level phosphorylation.
!q What is the net ATP yield of glycolysis per glucose? :: 2 ATP (4 produced minus 2 used), plus 2 NADH.
!q What happens to pyruvate when oxygen is absent? :: It is fermented to products such as lactate or ethanol and CO2, regenerating NAD+.
!write Definition and location → diagram of the pathway → two phases explained → energy balance table and overall equation → key enzymes → fate of pyruvate → other pathways (ED, PPP) → conclusion.
`,

String.raw`
@id 1-6
@unit 1
@syl Citric acid cycle
@title The citric acid cycle (TCA cycle / Krebs cycle)
@q Describe the citric acid cycle with a diagram. Calculate the ATP yield from complete oxidation of glucose.
@ff TCA = Tricarboxylic acid; CoA = Coenzyme A; NADH = reduced NAD; FADH2 = reduced Flavin adenine dinucleotide; GTP = Guanosine triphosphate; ETC = Electron transport chain
@one The citric acid cycle completely oxidises the acetyl group of acetyl-CoA to CO2; each turn produces 3 NADH, 1 FADH2, 1 GTP (ATP) and 2 CO2, and the reduced carriers feed the electron transport chain where most ATP is made.

## Link reaction: pyruvate to acetyl-CoA
Before the cycle, each pyruvate (3C) is converted to **acetyl-CoA (2C)** by **pyruvate dehydrogenase**, releasing **1 CO2** and producing **1 NADH**.
**Pyruvate + CoA + NAD+ → Acetyl-CoA + CO2 + NADH**

## The cycle
!dia cycle: *Oxaloacetate (4C) | Citrate (6C) | Isocitrate (6C) | α-Ketoglutarate (5C) / CO2, NADH | Succinyl-CoA (4C) / CO2, NADH | Succinate (4C) / GTP | Fumarate (4C) / FADH2 | Malate (4C) / then NADH @ Acetyl-CoA (2C) enters here ::cap **Draw this.** One turn of the citric acid cycle.
1. **Acetyl-CoA (2C) + oxaloacetate (4C) → citrate (6C)** (citrate synthase).
2. Citrate → **isocitrate** (rearrangement).
3. Isocitrate → **α-ketoglutarate (5C)** + **CO2** + **NADH**.
4. α-Ketoglutarate → **succinyl-CoA (4C)** + **CO2** + **NADH**.
5. Succinyl-CoA → **succinate** + **GTP (= ATP)** (substrate-level phosphorylation).
6. Succinate → **fumarate** + **FADH2**.
7. Fumarate → **malate** (water added).
8. Malate → **oxaloacetate** + **NADH**; oxaloacetate is ready to accept the next acetyl-CoA.

## Products
| Per turn (one acetyl-CoA) | Per glucose (two turns) |
| 3 NADH | 6 NADH |
| 1 FADH2 | 2 FADH2 |
| 1 GTP (ATP) | 2 ATP |
| 2 CO2 | 4 CO2 |

## Electron transport chain and total yield
NADH and FADH2 give their electrons to the **electron transport chain** in the cell membrane (in bacteria) or inner mitochondrial membrane (in eukaryotes). The final acceptor in aerobic respiration is **O2**, which becomes H2O. The proton motive force drives **ATP synthase** (oxidative phosphorylation).
| Stage | NADH | FADH2 | ATP (direct) | ATP (theoretical total) |
| Glycolysis | 2 | -- | 2 | 2 + 6 = 8 |
| Pyruvate → acetyl-CoA | 2 | -- | -- | 6 |
| Citric acid cycle | 6 | 2 | 2 | 2 + 18 + 4 = 24 |
| **Total** | **10** | **2** | **4** | **38 ATP** |
(Using 3 ATP per NADH and 2 ATP per FADH2.)

**Overall: C6H12O6 + 6 O2 → 6 CO2 + 6 H2O + about 38 ATP (prokaryotes, theoretical)**

!note Textbooks differ: the classic figure is **38 ATP** (3 per NADH, 2 per FADH2), while newer measurements give about **30–32 ATP** (2.5 per NADH, 1.5 per FADH2). Write 38 as the theoretical maximum and mention that the actual yield is lower.
!note The cycle itself does **not use oxygen directly**, but it stops without oxygen in aerobes because NAD+ and FAD can only be regenerated by the electron transport chain.
!mem [Points to remember] Acetyl-CoA + oxaloacetate → citrate. Per turn: 3 NADH, 1 FADH2, 1 GTP, 2 CO2. Per glucose: 2 turns. Total aerobic yield: 38 ATP theoretical.
!q How many CO2 molecules are released per glucose in the link reaction and the cycle together? :: 6 CO2 (2 from pyruvate → acetyl-CoA, 4 from two turns of the cycle).
!q Where does the electron transport chain occur in bacteria? :: In the cytoplasmic (cell) membrane.
!write Link reaction with equation → cycle diagram → 8 steps briefly → products table → electron transport chain → ATP calculation table → overall equation → note on 38 vs 30–32 → conclusion.
`,

String.raw`
@id 1-7
@unit 1
@syl Catabolic alternatives: phototrophy · chemolithotrophy
@title Catabolic alternatives I: phototrophy and chemolithotrophy
@q Explain phototrophy and chemolithotrophy in microorganisms with examples.
@ff ATP = Adenosine triphosphate; CO2 = carbon dioxide
@one Besides breaking down organic compounds, microbes can obtain energy from light (phototrophy) or from oxidising inorganic chemicals such as ammonia, sulfide, ferrous iron and hydrogen (chemolithotrophy); most of these organisms fix CO2 for carbon.

## Nutritional classification
| Energy source | Electron (carbon) source | Type | Example |
| Light | CO2 | Photoautotroph | Cyanobacteria, algae |
| Light | Organic carbon | Photoheterotroph | Purple non-sulfur bacteria |
| Inorganic chemicals | CO2 | Chemolithoautotroph | Nitrosomonas, Acidithiobacillus |
| Organic chemicals | Organic carbon | Chemoorganoheterotroph | E. coli, most bacteria, fungi |

## 1. Phototrophy
**Phototrophs** use **light energy** to make ATP (**photophosphorylation**).
- **Oxygenic photosynthesis** -- uses **chlorophyll a** and **water as electron donor**; releases **O2**. Two photosystems (I and II). Examples: **cyanobacteria**, algae.
6 CO2 + 6 H2O + light → C6H12O6 + 6 O2
- **Anoxygenic photosynthesis** -- uses **bacteriochlorophylls** and donors such as **H2S, S0 or H2**, not water; **no O2 released**. One photosystem. Examples: **purple sulfur bacteria** (*Chromatium*), **green sulfur bacteria** (*Chlorobium*).
CO2 + 2 H2S + light → (CH2O) + 2 S + H2O
- Carbon is fixed by the **Calvin cycle** (or the reverse citric acid cycle in green sulfur bacteria).

## 2. Chemolithotrophy
**Chemolithotrophs** ("rock eaters") oxidise **inorganic compounds** to gain energy; most are **autotrophs** that fix CO2 by the Calvin cycle. Because inorganic donors yield little energy, they must oxidise large amounts.
| Process | Reaction | Organism |
| Hydrogen oxidation | H2 + ½ O2 → H2O | Hydrogen bacteria (Ralstonia) |
| Nitrification step 1 | NH4+ → NO2- | Nitrosomonas |
| Nitrification step 2 | NO2- → NO3- | Nitrobacter |
| Sulfur oxidation | H2S → S0 → SO4 2- | Thiobacillus, Beggiatoa |
| Iron oxidation | Fe2+ → Fe3+ | Acidithiobacillus ferrooxidans |
!dia cols: Phototrophy: Energy from light | Oxygenic (cyanobacteria) or anoxygenic (purple and green sulfur bacteria) | Photophosphorylation || Chemolithotrophy: Energy from inorganic chemicals | NH4+, NO2-, H2S, Fe2+, H2 | Mostly CO2-fixing autotrophs ::cap **Draw this.** Two alternatives to organic catabolism.

## Environmental importance
- **Nitrification** in soil and wastewater (converts toxic ammonia to nitrate).
- **Sulfur and iron oxidation** cause **acid mine drainage** but are also used in **bioleaching** of metals.
- Cyanobacteria are major **primary producers** and **nitrogen fixers**.

!mem [Points to remember] Phototrophs: light energy; oxygenic (water donor, O2 released, cyanobacteria) vs anoxygenic (H2S donor, no O2, purple and green sulfur bacteria). Chemolithotrophs: oxidise inorganic donors (NH4+, NO2-, H2S, Fe2+, H2); Nitrosomonas, Nitrobacter, Thiobacillus, Acidithiobacillus.
!q What is the difference between oxygenic and anoxygenic photosynthesis? :: Oxygenic uses water as electron donor and releases O2 (cyanobacteria); anoxygenic uses H2S, S or H2 as donor and releases no O2 (purple and green sulfur bacteria).
!q Which organisms carry out the two steps of nitrification? :: Nitrosomonas (NH4+ → NO2-) and Nitrobacter (NO2- → NO3-).
!write Nutritional classification table → phototrophy (oxygenic vs anoxygenic with equations and examples) → chemolithotrophy (table of reactions and organisms) → diagram → environmental importance → conclusion.
`,

String.raw`
@id 1-8
@unit 1
@syl Anaerobic respiration: nitrate and sulfate reduction, acetogenesis, methanogenesis, metal, chlorate and organic electron acceptors
@title Catabolic alternatives II: anaerobic respiration
@q What is anaerobic respiration? Explain nitrate reduction, sulfate reduction, acetogenesis and methanogenesis, and other electron acceptors.
@ff DNRA = Dissimilatory nitrate reduction to ammonium; PCE = Tetrachloroethene; TCE = Trichloroethene; VC = Vinyl chloride
@one Anaerobic respiration uses an electron transport chain like aerobic respiration, but the final electron acceptor is not oxygen: it can be nitrate, sulfate, CO2, metals such as Fe3+, chlorate or organic compounds, each giving less energy than oxygen.

## Anaerobic respiration vs fermentation
| Feature | Anaerobic respiration | Fermentation |
| Electron transport chain | Used | Not used |
| Final electron acceptor | External inorganic or organic compound (NO3-, SO4 2-, CO2, Fe3+) | Internal organic compound (e.g. pyruvate) |
| ATP made by | Oxidative and substrate-level phosphorylation | Substrate-level phosphorylation only |
| Energy yield | Moderate | Low |

## Order of electron acceptors (redox ladder)
In nature, acceptors are used in order of the energy they give: **O2 → NO3- → Mn4+ → Fe3+ → SO4 2- → CO2**.
!dia stack: Oxygen (aerobic respiration) ~ most energy | Nitrate reduction / denitrification | Manganese (Mn4+) reduction | Iron (Fe3+) reduction | Sulfate reduction | Methanogenesis (CO2) ~ least energy ::cap **Draw this.** The redox ladder: as each acceptor runs out, the next one down is used.

## 1. Nitrate reduction and denitrification
- **Denitrification**: NO3- → NO2- → NO → N2O → **N2 (gas)**. Organisms: *Pseudomonas*, *Paracoccus*, *Bacillus*. Removes nitrogen from wastewater; causes fertiliser loss from soil.
- **DNRA**: nitrate is reduced to **ammonium** (NH4+), keeping nitrogen in the system.

## 2. Sulfate reduction
SO4 2- + 8e- + 8H+ → **H2S** + 2H2O + 2OH-. Organisms: *Desulfovibrio*, *Desulfobacter* (strict anaerobes). Causes rotten-egg smell, **corrosion of iron pipes** and sewers; used to precipitate metals as sulfides in acid mine drainage treatment.

## 3. Acetogenesis
Homoacetogenic bacteria (for example *Acetobacterium*, *Clostridium aceticum*) use **CO2 as acceptor** and **H2 as donor** to form **acetate**, via the **acetyl-CoA (Wood–Ljungdahl) pathway**:
4 H2 + 2 CO2 → CH3COOH + 2 H2O

## 4. Methanogenesis
Carried out only by **methanogenic archaea** (*Methanobacterium*, *Methanosarcina*, *Methanococcus*), which are strict anaerobes.
- **Hydrogenotrophic**: CO2 + 4 H2 → CH4 + 2 H2O
- **Acetoclastic (acetotrophic)**: CH3COOH → CH4 + CO2 (about two-thirds of methane in digesters)
Final step of **anaerobic digestion** and landfill decomposition; produces **biogas**.

## 5. Metal reduction
Fe3+ → Fe2+ and Mn4+ → Mn2+ by *Geobacter* and *Shewanella*. They can also reduce **uranium (U6+ → U4+)** and **chromium (Cr6+ → Cr3+)**, making them less soluble or less toxic: useful in **bioremediation** and **microbial fuel cells**.

## 6. Chlorate and perchlorate reduction
ClO4- → ClO3- → ClO2- → Cl- + O2 by *Dechloromonas* and *Azospira*. Used to remove perchlorate (a rocket-fuel contaminant) from groundwater.

## 7. Organic electron acceptors
- **Fumarate → succinate** (for example in *E. coli*).
- **Reductive dechlorination (halorespiration)**: chlorinated solvents act as acceptors: **PCE → TCE → DCE → VC → ethene**, by *Dehalococcoides*. Key to cleaning up solvent-contaminated groundwater.

!mem [Points to remember] Anaerobic respiration = electron transport chain with acceptor other than O2. Ladder: O2 > NO3- > Mn4+ > Fe3+ > SO4 2- > CO2. Denitrification → N2 (Pseudomonas); sulfate → H2S (Desulfovibrio); acetogenesis → acetate (Acetobacterium); methanogenesis → CH4 (archaea); metals (Geobacter); chlorate (Dechloromonas); PCE → ethene (Dehalococcoides).
!q Which organisms carry out methanogenesis? :: Methanogenic archaea such as Methanobacterium and Methanosarcina (strict anaerobes).
!q What is the end product of complete denitrification? :: Nitrogen gas (N2).
!q How is anaerobic respiration different from fermentation? :: Anaerobic respiration uses an electron transport chain with an external acceptor; fermentation uses no electron transport chain and an internal organic acceptor, giving less ATP.
!write Definition → comparison with fermentation (table) → redox ladder diagram → each process with reaction and example organism (nitrate, sulfate, acetogenesis, methanogenesis, metal, chlorate, organic) → environmental importance → conclusion.
`

]);
