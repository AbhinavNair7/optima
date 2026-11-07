# Bloodwork Optimization Platform — Source of Truth

Single reference document. Combines product brief, sub-category taxonomy, predictor map, and Step 3 goal-specific optima.

---

## 1. Product

Goal-stratified health optimization platform for adults 30–50 who self-pay for bloodwork 1–2x/year.

Software product, not medical service. An **interpretation layer** above existing user data (lab results from any provider, wearables, DEXA, genetics).

No personalised clinical advice. No POM recommendations. No diagnostic language. Information tool with disclaimers throughout.

### The 4 clusters

Product display names and internal code IDs are separate. All clinical sections below use internal ID names for reference clarity.

| Display name (UI) | Internal ID (code/DB) | User intent |
|---|---|---|
| **Live Longer** | `longevity` | How long, and how well, do I live? |
| **Move Freely** | `physical` | How well do I move, feel, recover? |
| **Think Sharper** | `mind` | How clearly do I think, how stable is my mood, how do I protect my brain long-term? |
| **Look Better** | `aesthetics` | How do I look — skin, hair, body, teeth? |

### Core philosophy

1. Goal-specific optima, not generic reference ranges. Ferritin of 32 ng/mL is "normal" by standard lab ranges but suboptimal for endurance, hair, cognition.
2. Tier system (Essential / Supporting / Context). No spurious "% importance" claims.
3. Honesty about uncertainty. Weak or contested = say so.
4. Citations mandatory for every optimum.
5. Same marker may carry different optima across clusters.

### What NOT to do

- No POM recommendations.
- No diagnostic language ("you have X").
- No claims beyond the underlying evidence.
- No pseudoscience (live blood, hair mineral analysis, IgG food sensitivity panels, urinary organic acids).

---

## 2. Methodology

### Evidence hierarchy

1. Mendelian randomization (causal inference)
2. RCTs with hard endpoints
3. Prospective cohort studies
4. Expert consensus / major-society guidelines (NICE, ACC/AHA, ESC, AASLD/EASL, KDIGO, Endocrine Society, NAMS, AAD, EWGSOP2, IOF)
5. Observational studies with confounding
6. Mechanistic / animal / case reports

### Tier definitions

- **Tier 1 (Essential)** — strong evidence (MR / RCT), high effect size, must-have for the cluster
- **Tier 2 (Supporting)** — moderate evidence, useful context, secondary
- **Tier 3 (Context)** — situational, sub-population specific, or weak-to-moderate

### Include / Flag / Exclude

- **Include with confidence** — Tier 1 and strong Tier 2 with clear evidence
- **Include as Exploratory** — marketed but evidence-thin (salivary cortisol curves, MTHFR panels, telomere length, GlycanAge, biological-age composites except PhenoAge, p-tau217 in asymptomatic 30–50, urinary organic acids)
- **Exclude entirely** — pseudoscience (live blood, hair mineral analysis, IgG food panels, dark-field microscopy)

### Predictor types

Blood / measurement (anthropometric, BP) / functional test / wearable / imaging / genetic / PROM / calculated

---

## 3. Validated Sub-Category Taxonomy

Strength rating reflects how well the sub-category is captured by blood plus accessible measurements. When the rating is WEAK, blood is a weak substrate and non-blood predictors dominate.

### Cluster 1 — Longevity
| # | Sub-category | Blood-substrate strength |
|---|---|---|
| 1.1 | Cardiovascular / atherosclerotic risk | STRONG |
| 1.2 | Metabolic / glycaemic and insulin regulation | STRONG |
| 1.3 | Cancer risk (modifiable systemic substrate) | MODERATE |
| 1.4 | Liver health (metabolic and toxic) | STRONG |
| 1.5 | Kidney health | STRONG |
| 1.6 | Chronic inflammation / inflammaging | MODERATE |
| 1.7 | Immune resilience / immunosenescence | MODERATE |
| 1.8 | Hormonal axis health | STRONG measurement, MODERATE longevity translation |
| 1.9 | Hereditary / monogenic risk | STRONG when measured |
| 1.10 | Body composition / adiposity distribution | MODERATE |
| 1.11 | Cellular aging substrates (PhenoAge composite) | MODERATE |

### Cluster 2 — Physical Function
| # | Sub-category | Blood-substrate strength |
|---|---|---|
| 2.1 | Energy and vitality | WEAK to MODERATE |
| 2.2 | Hormonal balance (functional) | STRONG measurement, MODERATE translation |
| 2.3 | Strength and lean mass | WEAK blood, STRONG functional + imaging |
| 2.4 | Cardiorespiratory / endurance | WEAK blood, STRONG functional |
| 2.5 | Recovery | MODERATE |
| 2.6 | Bone health | MODERATE blood, STRONG imaging |
| 2.7 | Joints, tendons, mobility | WEAK blood, MODERATE functional |
| 2.8 | Body composition (functional) | WEAK blood, STRONG imaging |
| 2.9 | Iron status for performance | STRONG |
| 2.10 | Micronutrient sufficiency for movement | MODERATE |

### Cluster 3 — Mind
| # | Sub-category | Blood-substrate strength |
|---|---|---|
| 3.1 | Long-term brain health / dementia risk modification | STRONG substrate |
| 3.2 | Cognitive performance (current state) | WEAK blood |
| 3.3 | Mood and emotional health | WEAK blood |
| 3.4 | Stress regulation and resilience | WEAK blood |
| 3.5 | Sleep quality | WEAK blood, STRONG wearable + PROM |
| 3.6 | Neuroinflammation / metabolic-cognitive axis | MODERATE |
| 3.7 | Substrate nutrients for brain | MODERATE |
| 3.8 | Sex hormones and brain | MODERATE |

### Cluster 4 — Aesthetics
| # | Sub-category | Blood-substrate strength |
|---|---|---|
| 4.1 | Skin health | MODERATE |
| 4.2 | Hair (scalp and body) | MODERATE |
| 4.3 | Body composition (aesthetic) | WEAK blood, STRONG imaging |
| 4.4 | Dental and oral | WEAK |
| 4.5 | Nail health | WEAK |
| 4.6 | Connective tissue / collagen substrate | MODERATE |
| 4.7 | Hormonal substrate for appearance | MODERATE |

---

## 4. Master Reference — Goal-Specific Optima

One row per marker per cluster appearance. Tier and optimum carry forward from Step 3 research. Where the optimum genuinely differs by cluster, separate rows reflect that.

Columns:
- **Type** — blood / non-blood (functional, wearable, imaging, genetic, PROM, measurement, calculated)
- **Tier** — 1 / 2 / 3
- **Optimum** — numeric range or target
- **Confidence** — Strong / Moderate / Weak
- **Recheck** — literature-based interval
- **Key Flag** — ≤8-word note

### 4.1 Cluster 1 — Longevity

| Sub-category | Marker | Type | Tier | Optimum | Units | Confidence | Recheck | Key Flag |
|---|---|---|---|---|---|---|---|---|
| Cardiovascular | ApoB | Blood | 1 | <0.8 (aspirational <0.65) | g/L | Strong | 12 mo (3–6 mo if intervening) | Same across all clusters |
| Cardiovascular | LDL-C | Blood | 1 | <2.6 (physiological <1.8) | mmol/L | Strong | 12 mo | Same across all clusters |
| Cardiovascular | Non-HDL-C | Blood | 1 | <3.4 (optimal <2.6) | mmol/L | Strong | 12 mo | Same across all clusters |
| Cardiovascular | Lp(a) | Blood | 1 | <75 (high >125; very high >250) | nmol/L | Strong | Once in lifetime | Same across all clusters |
| Cardiovascular | hs-CRP | Blood | 1 | <1.0 (optimal); >3 elevated | mg/L | Strong | 6–12 mo | Same across all clusters |
| Cardiovascular | Triglycerides (fasting) | Blood | 2 | <1.7 (optimal <1.1) | mmol/L | Moderate–Strong | Annual; 3 mo post-diet | Same across all clusters |
| Cardiovascular | TG/HDL ratio | Blood | 2 | <1.5 (mg/dL) or <0.87 (mmol/L) | ratio | Moderate | Annual | Same across all clusters |
| Cardiovascular | Homocysteine | Blood | 2 | <10 | µmol/L | Moderate | 6–12 mo | Contested MR causality |
| Cardiovascular | HDL-C | Blood | 3 | M 1.0–1.6; W 1.3–1.8 | mmol/L | Weak | Annual | Contested; not optimisable |
| Cardiovascular | Lp-PLA2 | Blood | 3 | <200 | ng/mL | Weak–Moderate | n/a | Contested; negative drug target |
| Cardiovascular | Fibrinogen | Blood | 3 | 2.0–3.5 | g/L | Weak causal | n/a | Contested; redundant with hsCRP |
| Cardiovascular | Blood pressure | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | — | — | Largest modifiable CVD risk |
| Cardiovascular | Waist-to-height ratio | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | — | — | Target <0.5 |
| Cardiovascular | CAC score | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | — | — | Strongest subclinical signal |
| Cardiovascular | Carotid IMT | Non-blood (imaging) | 3 | Step 4 — not yet researched | — | — | — | Imaging |
| Cardiovascular | Resting heart rate | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | — | — | Wearable trend |
| Cardiovascular | ECG (12-lead) | Non-blood (functional) | 3 | Step 4 — not yet researched | — | — | — | LVH, conduction, silent MI |
| Cardiovascular | CAD-PRS | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | — | — | Polygenic risk score |
| Cardiovascular | LPA genetic variants | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | — | — | Confirms heritable Lp(a) |
| Metabolic | HbA1c | Blood | 1 | 5.0–5.4 (31–36) | % (mmol/mol) | Strong | 6 mo if >5.6%; annual | Same across all clusters |
| Metabolic | Fasting glucose | Blood | 1 | 4.4–5.4 | mmol/L | Strong | Annual | Same across all clusters |
| Metabolic | Fasting insulin | Blood | 2 | <7 (optimal <5) | µIU/mL | Moderate | 6–12 mo | Same across all clusters |
| Metabolic | HOMA-IR | Blood | 2 | <1.0 optimal; <2.0 normal | index | Moderate | 6–12 mo | Same across all clusters |
| Metabolic | Uric acid | Blood | 2 | M 200–360; W 150–340 | µmol/L | Strong | Annual | Goal-specific threshold for joints |
| Metabolic | GGT | Blood | 2 | M <30; W <20 | U/L | Moderate | Annual | Same across all clusters |
| Metabolic | OGTT 2-hour glucose | Blood | 2 | Step 4 — not yet researched | — | Strong | — | Detects IGT HbA1c misses |
| Metabolic | CGM (variability, TIR) | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | — | — | Continuous glucose monitor |
| Metabolic | DEXA VAT | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | — | — | Visceral fat depot |
| Metabolic | T2D PRS | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | — | — | Polygenic risk score |
| Cancer Risk | FBC / CBC | Blood | 1 | Sex-specific reference | various | Strong | Annual | Safety screen; weak cancer marker |
| Cancer Risk | Albumin | Blood | 2 | 40–48 | g/L | Strong | Annual | Same across all clusters |
| Cancer Risk | PSA (men) | Blood | 2 | Age 30–49 <2.5; 50–60 <3.5 | ng/mL | Moderate | Baseline 40; every 2–4 y | Goal-specific |
| Cancer Risk | LDH | Blood | 3 | 140–280 | U/L | Weak | n/a | Exploratory |
| Cancer Risk | CA-125 (women) | Blood | 3 | <35 | U/mL | Strong against screening | n/a | Contested; not for screening |
| Cancer Risk | CEA | Blood | 3 | <3 non-smokers; <5 smokers | ng/mL | Strong against screening | n/a | Contested; not for screening |
| Cancer Risk | FIT (faecal immunochemical) | Non-blood (stool) | 1 | Step 4 — not yet researched | — | Strong | — | NHS/USPSTF colorectal screen |
| Cancer Risk | Cervical HPV self-sample | Non-blood (other) | 1 | Step 4 — not yet researched | — | Strong | — | WHO/USPSTF/NHS adopted |
| Cancer Risk | Mammography / LDCT / colonoscopy / prostate MRI | Non-blood (imaging) | — | Step 4 — not yet researched | — | — | — | Imaging dominates |
| Cancer Risk | BRCA1/2, Lynch (MMR), CDKN2A, TP53 | Non-blood (genetic) | 1 | Step 4 — not yet researched | — | Strong | — | NCCN germline criteria |
| Liver | ALT | Blood | 1 | M ≤30; W ≤19 | U/L | Strong | 6–12 mo (3 mo if elevated) | Same across all clusters |
| Liver | Platelets (FIB-4 input) | Blood | 1 | 150–400 | ×10⁹/L | Strong | Annual | FIB-4 component |
| Liver | FIB-4 Score | Blood (calculated) | 1 | <1.3 rule-out; >2.67 high | index | Strong (rule-out) | 12–24 mo | Same across all clusters |
| Liver | GGT | Blood | 1 | M <30; W <20 | U/L | Strong | Annual | Predicts all-cause mortality |
| Liver | AST | Blood | 2 | M ≤30; W ≤25 | U/L | Strong | Annual | Same across all clusters |
| Liver | ALP | Blood | 2 | 30–110 | U/L | Moderate | Annual | Same across all clusters |
| Liver | Bilirubin (total) | Blood | 2 | 5–21; Gilbert up to ~30 | µmol/L | Strong | Annual | Gilbert favourable |
| Liver | ELF (PIIINP + HA + TIMP-1) | Blood | 2 | Step 4 — not yet researched | — | Strong | — | NICE-endorsed second-tier |
| Liver | HBsAg, anti-HCV | Blood | 2 | Step 4 — not yet researched | — | Strong | Once | USPSTF universal once |
| Liver | Ferritin + TSAT (haemochromatosis) | Blood | 2 | TSAT >45% raises overload concern | % | Strong | — | HFE screen |
| Liver | MCV | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Raised in chronic alcohol |
| Liver | FibroScan (VCTE + CAP) | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | AASLD-preferred second tier |
| Liver | MRI PDFF / MR-Elastography | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | Strong | — | Quantitative gold standards |
| Liver | PNPLA3, TM6SF2 | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory MASLD modifiers |
| Kidney | eGFR (CKD-EPI 2021) | Blood (calculated) | 1 | ≥90 | mL/min/1.73 m² | Strong | Annual | Race-free equation |
| Kidney | Urine ACR | Urine | 1 | <3 (<30 mg/g) | mg/mmol | Strong | Annual | Often omitted in retail panels |
| Kidney | Cystatin C + eGFRcr-cys | Blood (calculated) | 1 | eGFR_cys ≥90 | mL/min/1.73 m² | Strong | 6–12 mo if reduced | Tier 1 in muscular athletes |
| Kidney | Creatinine (serum) | Blood | 2 | M 60–110; W 45–90 | µmol/L | Moderate | Annual | eGFR input only |
| Kidney | Urea / BUN | Blood | 2 | 2.5–7.8 | mmol/L | Moderate | n/a | Hydration / catabolism context |
| Kidney | Electrolytes (K, Na, Cl, HCO₃) | Blood | 2 | K 3.5–5.0; Na 135–145; HCO₃ 22–29 | mmol/L | Strong | n/a | Safety screen only |
| Kidney | Uric acid | Blood | 3 | (see Metabolic) | µmol/L | Moderate | — | Renal handling, gout |
| Kidney | Phosphate / Ca / PTH / Vit D (CKD-MBD) | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | CKD-MBD axis stage 3+ |
| Kidney | Urine dipstick | Non-blood (urine) | 2 | Step 4 — not yet researched | — | Moderate | — | Triage when eGFR/ACR pending |
| Kidney | Renal ultrasound | Non-blood (imaging) | 3 | Step 4 — not yet researched | — | Moderate | — | Anatomy when indicated |
| Kidney | APOL1 risk variants | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory; West African |
| Chronic Inflammation | hs-CRP | Blood | 1 | <1.0 | mg/L | Strong | 6–12 mo | Same across all clusters |
| Chronic Inflammation | Ferritin (Longevity) | Blood | 2 | M 30–150; W 30–120 pre, 30–200 post | ng/mL | Strong (low); Moderate (high) | Annual | Goal-specific by cluster |
| Chronic Inflammation | NLR | Blood | 2 | <2.0 (healthy 0.78–3.53) | ratio | Moderate | 12 mo | Same across all clusters |
| Chronic Inflammation | Albumin (inverse) | Blood | 2 | 40–48 | g/L | Moderate | Annual | Falls in chronic inflammation |
| Chronic Inflammation | Fibrinogen | Blood | 2 | 2.0–3.5 | g/L | Moderate | n/a | ERFC association |
| Chronic Inflammation | ESR | Blood | 3 | M <(age/2); W <((age+10)/2) | mm/hr | Moderate | Annual | Superseded by hsCRP |
| Chronic Inflammation | GlycA | Blood | 3 | <400 low; 400–500 inter; >500 elev | µmol/L | Moderate | 12 mo | Exploratory |
| Chronic Inflammation | IL-6 | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory; not routine |
| Immune Resilience | Lymphocyte count | Blood | 1 | Step 4 — not yet researched | — | Moderate | — | Low lymph predicts mortality |
| Immune Resilience | NLR | Blood | 1 | <2.0 | ratio | Moderate | 12 mo | Same across all clusters |
| Immune Resilience | Total IgG, IgA, IgM | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Recurrent infection workup |
| Immune Resilience | Vitamin D (25-OH) | Blood | 2 | 75–125 | nmol/L | Moderate | — | Respiratory infection risk |
| Immune Resilience | HbA1c | Blood | 2 | 5.0–5.4 | % | Moderate | — | Hyperglycaemia impairs neutrophils |
| Immune Resilience | Zinc | Blood | 3 | Step 4 — not yet researched | — | Weak | — | Status hard to measure |
| Immune Resilience | CMV serology (IgG) | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory; T-cell exhaustion |
| Immune Resilience | Vaccination response titres | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory functional readout |
| Hormonal Axis | TSH | Blood | 1 | 1.9–2.9 (60–80th percentile) | mIU/L | Strong | 12 mo | Same across all clusters |
| Hormonal Axis | Free T4 | Blood | 1 | 20th–40th percentile (~13.5–14.8) | pmol/L | Strong | 12 mo | Same across all clusters |
| Hormonal Axis | Total testosterone (men, longevity) | Blood | 1 | Physiological mid-range ~7.4–10.5 lowest mortality | nmol/L | Moderate | — | Goal-specific framing |
| Hormonal Axis | SHBG | Blood | 1 | M 20–60; W 30–90 | nmol/L | Strong | 12 mo | Required for free T |
| Hormonal Axis | Free / calc free T | Blood (calculated) | 1 | >0.225 (men) | nmol/L | Strong | — | Vermeulen formula |
| Hormonal Axis | Oestradiol (LC-MS/MS) | Blood | 1 | Cycle-dependent (see Cluster 2.2) | pmol/L | Strong | — | NAMS 2023 adjunct |
| Hormonal Axis | IGF-1 (longevity) | Blood | 1 | 120–160 (U-shaped mid-range) | ng/mL | Moderate | 12 mo | Contested vs strength |
| Hormonal Axis | Free T3 | Blood | 2 | 4.5–6.5 | pmol/L | Moderate | — | Low fT3 elderly mortality |
| Hormonal Axis | TPO + Tg antibodies | Blood | 2 | TPO <35; Tg <40 | IU/mL | Strong | — | Autoimmune thyroid |
| Hormonal Axis | LH, FSH | Blood | 2 | LH 1.7–8.6; FSH 3.5–12.5 | IU/L | Strong | — | Axis level / ovarian reserve |
| Hormonal Axis | Progesterone (luteal) | Blood | 2 | >16 day 21 | nmol/L | Moderate | — | Ovulation confirmation |
| Hormonal Axis | AMH | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Ovarian reserve |
| Hormonal Axis | Prolactin | Blood | 2 | M <500; W <600 | mIU/L | Moderate | Symptom-triggered | Symptom-triggered only |
| Hormonal Axis | DHEA-S | Blood | 2 | M 4–13; W 2–9 | µmol/L | Moderate | — | Adrenal reserve |
| Hormonal Axis | Morning cortisol | Blood | 2 | 170–500 (6–18 µg/dL) | nmol/L | Moderate | — | Adrenal screen |
| Hormonal Axis | 24h urine free cortisol / late-night salivary | Blood/saliva | 3 | Step 4 — not yet researched | — | Moderate | — | Cushing workup |
| Hereditary / Genetic | Lp(a) | Blood | 1 | <75 | nmol/L | Strong | Once | Only blood-measurable hereditary |
| Hereditary / Genetic | Ferritin + TSAT (HFE flag) | Blood | 2 | Ferritin >300 M / >200 W + TSAT >45% flag | ng/mL; % | Strong | — | Haemochromatosis bridge marker |
| Hereditary / Genetic | FH (LDLR, APOB, PCSK9) | Non-blood (genetic) | 1 | Step 4 — not yet researched | — | Strong | — | Genotyping — out of scope |
| Hereditary / Genetic | LPA genetic variants | Non-blood (genetic) | 1 | Step 4 — not yet researched | — | Strong | — | Genotyping |
| Hereditary / Genetic | BRCA1/2, Lynch (MMR), MUTYH, CDKN2A, TP53, CDH1, PALB2, ATM, CHEK2 | Non-blood (genetic) | 1–2 | Step 4 — not yet researched | — | Strong | — | NCCN cancer predisposition |
| Hereditary / Genetic | HFE (C282Y, H63D) | Non-blood (genetic) | 2 | Step 4 — not yet researched | — | Strong | — | Haemochromatosis confirmation |
| Hereditary / Genetic | APOE genotype | Non-blood (genetic) | 2 | Step 4 — not yet researched | — | Strong | — | ε4 = AD risk; opt-in |
| Hereditary / Genetic | Factor V Leiden, prothrombin G20210A | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | Moderate | — | VTE risk modifier |
| Body Composition | Waist circumference | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | Strong | — | IDF MetS criteria |
| Body Composition | Waist-to-height ratio | Non-blood (measurement) | 1 | Step 4 — not yet researched (target <0.5) | — | Strong | — | Outperforms BMI |
| Body Composition | BMI | Non-blood (measurement) | 2 | Step 4 — not yet researched | — | Moderate | — | Coarse; J-curve mortality |
| Body Composition | DEXA body fat % | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | Moderate | — | Gold standard accessible |
| Body Composition | DEXA VAT | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Independent cardiometabolic |
| Body Composition | DEXA ALMI | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | Strong | — | Sarcopenic obesity |
| Body Composition | MRI PDFF (liver fat) | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | Strong | — | Visceral fat depot |
| Cellular Aging | PhenoAge composite | Blood (calculated) | 1 | Calculable from 9 routine markers | years | Moderate (predictive); Weak (actionable) | Annual | Context score only |
| Cellular Aging | Albumin / Creatinine / ALP / Glucose / hsCRP / Lymph% / MCV / RDW / WBC | Blood | 2 | (see individual markers) | various | Moderate | — | PhenoAge components |

### 4.2 Cluster 2 — Physical Function

| Sub-category | Marker | Type | Tier | Optimum | Units | Confidence | Recheck | Key Flag |
|---|---|---|---|---|---|---|---|---|
| Energy & Vitality | Ferritin (endurance) | Blood | 1 | ≥50 minimum; 50–100 optimum; ≥40 pre-altitude | ng/mL | Strong (floor); Moderate (band) | 3–6 mo in season | Goal-specific |
| Energy & Vitality | TSAT (endurance) | Blood | 1 | ≥25% floor; ≤45% ceiling | % | Strong | 3–6 mo | Goal-specific |
| Energy & Vitality | FBC (Hb, MCV) | Blood | 1 | M Hb 135–175; W 120–155 | g/L | Strong | Annual | Rules out anaemia |
| Energy & Vitality | Vitamin B12 (total) | Blood | 1 | >300 (>221 pmol/L) | pg/mL | Strong | 6 mo if low; 2–5 y otherwise | Same across all clusters |
| Energy & Vitality | Vitamin D (25-OH) | Blood | 1 | 75–125 (30–50 ng/mL) | nmol/L | Strong | 6–12 mo | Same across all clusters |
| Energy & Vitality | TSH | Blood | 1 | 1.9–2.9 (60–80th percentile) | mIU/L | Strong | 12 mo | Same across all clusters |
| Energy & Vitality | Free T4 | Blood | 1 | 20th–40th percentile (~13.5–14.8) | pmol/L | Strong | 12 mo | Same across all clusters |
| Energy & Vitality | HoloTC (active B12) | Blood | 2 | >50; 25–50 reflex MMA | pmol/L | Strong | 12 mo | More sensitive than total B12 |
| Energy & Vitality | Folate (serum/RBC) | Blood | 2 | Serum >7; RBC >340 | nmol/L | Strong | 12 mo | Same across all clusters |
| Energy & Vitality | Free T3 | Blood | 2 | 4.5–6.5 (mid-reference) | pmol/L | Moderate | 12 mo | Useful if symptomatic |
| Energy & Vitality | Total + free testosterone, SHBG | Blood | 2 | M total 15–30 (functional band) | nmol/L | Moderate | — | Energy in men |
| Energy & Vitality | Oestradiol, FSH | Blood | 2 | Cycle/stage-dependent | pmol/L; IU/L | Moderate | — | Perimenopausal fatigue |
| Energy & Vitality | HbA1c, fasting glucose, insulin | Blood | 2 | (see Metabolic) | — | Moderate | — | Glycaemic excursions |
| Energy & Vitality | Cortisol (AM serum) | Blood | 2 | 170–500 (6–18 µg/dL) | nmol/L | Strong (adrenal) | 12 mo | Same across all clusters |
| Energy & Vitality | Magnesium (serum) | Blood | 2 | 0.85–1.0 | mmol/L | Moderate | 12 mo | Weak blood substrate |
| Energy & Vitality | Serum iron | Blood | 3 | M 10–30; W 9–27 | µmol/L | Weak | n/a | TSAT input only |
| Energy & Vitality | TIBC | Blood | 3 | 45–80 | µmol/L | Moderate | n/a | TSAT input only |
| Energy & Vitality | HRV / RHR / sleep efficiency | Non-blood (wearable) | 1–2 | Step 4 — not yet researched | — | Strong (sleep); Moderate (HRV/RHR) | — | Wearable substrate |
| Hormonal Balance | Total Testosterone (men, functional) | Blood | 1 | 15–30 (430–870 ng/dL) | nmol/L | Strong (hypogonadism); Moderate (upper) | Confirm second AM | Goal-specific vs longevity |
| Hormonal Balance | SHBG | Blood | 1 | M 20–60; W 30–90 | nmol/L | Strong | 12 mo | Low SHBG flags IR |
| Hormonal Balance | Free / calculated free testosterone | Blood (calculated) | 1 | >0.225 (men) | nmol/L | Strong | — | Vermeulen formula |
| Hormonal Balance | Oestradiol (women) | Blood | 1 | Follicular 70–500; mid-cycle 500–1500; luteal 250–700 | pmol/L | Strong | Cycle-timed | Requires LMP date |
| Hormonal Balance | Oestradiol (men) | Blood | 1 | 40–160 | pmol/L | Moderate | — | Aromatisation check |
| Hormonal Balance | LH, FSH | Blood | 1 | LH 1.7–8.6; FSH 3.5–12.5 | IU/L | Strong | — | Axis distinction |
| Hormonal Balance | TSH, fT4, fT3 | Blood | 1 | (see Energy & Vitality) | — | Strong | 12 mo | Same across all clusters |
| Hormonal Balance | Progesterone (luteal) | Blood | 2 | >16 day 21 | nmol/L | Moderate | Cycle-timed | Confirms ovulation |
| Hormonal Balance | AMH | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Ovarian reserve |
| Hormonal Balance | Prolactin | Blood | 2 | M <500; W <600 | mIU/L | Moderate | Symptom-triggered | Disrupts gonadal axis |
| Hormonal Balance | IGF-1 (strength) | Blood | 2 | 150–250 (50–75th percentile) | ng/mL | Moderate | 12 mo | Contested vs longevity |
| Hormonal Balance | DHEA-S | Blood | 2 | M 4–13; W 2–9 | µmol/L | Moderate | — | Adrenal androgen reserve |
| Hormonal Balance | Cortisol (AM) | Blood | 2 | 170–500 | nmol/L | Moderate | 12 mo | Overtraining context |
| Hormonal Balance | TPO + Tg antibodies | Blood | 2 | TPO <35; Tg <40 | IU/mL | Moderate | Once if borderline TSH | Same across all clusters |
| Strength & Lean Mass | Vitamin D | Blood | 1 | ≥75 (75–125 optimum) | nmol/L | Strong | 6–12 mo | Same across all clusters |
| Strength & Lean Mass | Total testosterone, free T, IGF-1 | Blood | 2 | (see Hormonal Balance) | — | Moderate | — | Anabolic substrate |
| Strength & Lean Mass | Albumin | Blood | 2 | 40–48 | g/L | Strong | Annual | Nutritional / protein status |
| Strength & Lean Mass | CK (resting) | Blood | 2 | M <200; W <170 | U/L | Moderate | Weekly trend if recovery use | Trend > absolute |
| Strength & Lean Mass | Grip strength (dynamometer) | Non-blood (functional) | 1 | Step 4 — not yet researched | — | Strong | — | EWGSOP2 primary |
| Strength & Lean Mass | 30s chair stand / 5x sit-to-stand | Non-blood (functional) | 1 | Step 4 — not yet researched | — | Strong | — | EWGSOP2 alternative |
| Strength & Lean Mass | DEXA ALMI | Non-blood (imaging) | 1 | Step 4 — not yet researched (M <7.0; W <5.5 kg/m²) | — | Strong | — | EWGSOP2 confirmation |
| Strength & Lean Mass | BIA lean mass | Non-blood (measurement) | 2 | Step 4 — not yet researched | — | Moderate | — | Surrogate when DEXA unavailable |
| Strength & Lean Mass | Gait speed (4m) | Non-blood (functional) | 2 | Step 4 — not yet researched (<0.8 m/s severity) | — | Strong | — | Sarcopenia severity |
| Cardiorespiratory / Endurance | Ferritin (endurance) | Blood | 1 | ≥50 min; 50–100 optimum | ng/mL | Strong/Moderate | 3–6 mo | Goal-specific |
| Cardiorespiratory / Endurance | TSAT | Blood | 1 | ≥25–45% | % | Strong | 3–6 mo | Goal-specific |
| Cardiorespiratory / Endurance | Haemoglobin | Blood | 1 | M 135–175; W 120–155 | g/L | Strong | Annual | Sports anaemia dilutional |
| Cardiorespiratory / Endurance | Haematocrit | Blood | 2 | M 40–50; W 36–46 | % | Strong | Annual | Same across all clusters |
| Cardiorespiratory / Endurance | Reticulocytes | Blood | 3 | 0.5–2.5; 25–100 ×10⁹/L | %; absolute | Moderate | Context only | Exploratory routine use |
| Cardiorespiratory / Endurance | VO₂max (CPET or wearable estimate) | Non-blood (functional/wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Strongest non-traditional mortality |
| Cardiorespiratory / Endurance | Resting heart rate | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Inverse marker of fitness |
| Cardiorespiratory / Endurance | HRV (RMSSD overnight) | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | Moderate | — | Parasympathetic tone |
| Cardiorespiratory / Endurance | Heart rate recovery (1 min post-ex) | Non-blood (functional) | 2 | Step 4 — not yet researched | — | Strong | — | Predicts mortality |
| Cardiorespiratory / Endurance | 6-min walk / Cooper / Bruce | Non-blood (functional) | 2 | Step 4 — not yet researched | — | Moderate | — | Field tests |
| Cardiorespiratory / Endurance | Lactate threshold | Non-blood (functional) | 3 | Step 4 — not yet researched | — | Strong | — | Exploratory in consumer setting |
| Recovery | hs-CRP | Blood | 1 | <1.0; sustained >3 impairs adaptation | mg/L | Strong | 6–12 mo | Same across all clusters |
| Recovery | CK (resting) | Blood | 2 | M <200; W <170; trend > absolute | U/L | Moderate | Weekly trend | Interpret 48h post-training |
| Recovery | Cortisol AM | Blood | 2 | 170–500 | nmol/L | Moderate | 12 mo | Same across all clusters |
| Recovery | Urea, creatinine | Blood | 2 | (see Kidney) | — | Moderate | — | Catabolic state, hydration |
| Recovery | Total / free testosterone | Blood | 2 | (see Hormonal Balance) | — | Moderate | — | Falls in overreaching |
| Recovery | Ferritin | Blood | 2 | ≥50 | ng/mL | Moderate | — | Iron impairs recovery |
| Recovery | Testosterone:Cortisol ratio | Blood (calculated) | 3 | 30%+ fall from individual baseline | ratio | Moderate | Longitudinal only | Exploratory single timepoint |
| Recovery | HRV (overnight RMSSD) | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Best validated recovery proxy |
| Recovery | RHR (overnight) | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Rises with under-recovery |
| Recovery | Sleep architecture | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Moderate | — | Recovery sleep stages |
| Recovery | Sleep latency / WASO | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | Moderate | — | Sympathetic load |
| Bone Health | Vitamin D | Blood | 1 | 75–125 | nmol/L | Strong | 6–12 mo | Same across all clusters |
| Bone Health | Calcium (corrected) | Blood | 1 | Total 2.2–2.6; ionised 1.12–1.32 | mmol/L | Strong | Annual | Mineral balance |
| Bone Health | Oestradiol (W) / Testosterone (M) | Blood | 1 | (see Hormonal Balance) | — | Strong | — | Bone-protective hormones |
| Bone Health | PTH | Blood | 2 | 1.6–4.6 (D-replete) (15–43 pg/mL) | pmol/L | Strong | If indicated | Test only with Ca + D |
| Bone Health | Phosphate | Blood | 2 | 0.8–1.5 | mmol/L | Moderate | n/a | Bone mineral context |
| Bone Health | ALP (total) | Blood | 2 | 30–110 | U/L | Moderate | — | Bone formation surrogate |
| Bone Health | Bone-specific ALP (BAP) | Blood | 3 | 6–22 | µg/L | Moderate | — | Osteoporosis monitoring |
| Bone Health | P1NP / β-CTX | Blood | 2 (osteo); 3 (general) | CTX 0.10–0.60/0.70; P1NP 15–80 | ng/mL; µg/L | Strong (osteo); Weak (general) | n/a | IOF/IFCC reference markers |
| Bone Health | TSH | Blood | 2 | 1.9–2.9 | mIU/L | Moderate | — | Subclinical hyper raises fracture |
| Bone Health | Magnesium | Blood | 2 | 0.85–1.0 | mmol/L | Moderate | 12 mo | Weak blood substrate |
| Bone Health | DEXA BMD (spine, hip) + T/Z | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Gold standard fracture risk |
| Bone Health | FRAX 10-yr | Non-blood (calculated) | 1 | Step 4 — not yet researched | — | Strong | — | International calculator |
| Bone Health | TBS (from DEXA) | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | Moderate | — | Microarchitecture |
| Mobility & Joints | hs-CRP | Blood | 1 | <1.0 | mg/L | Strong | 6–12 mo | Same across all clusters |
| Mobility & Joints | Uric acid (gout) | Blood | 1 if symptomatic; 2 baseline | <360 (<6.0 mg/dL); precipitation >408 | µmol/L | Strong | 6–12 mo | Goal-specific threshold |
| Mobility & Joints | Vitamin D | Blood | 2 | 75–125 | nmol/L | Moderate | 6–12 mo | Same across all clusters |
| Mobility & Joints | Omega-3 index | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Exploratory in this domain |
| Mobility & Joints | ESR | Blood | 3 | Age/sex-adjusted | mm/hr | Moderate | n/a | Superseded by hsCRP |
| Mobility & Joints | RF / Anti-CCP | Blood | 3 | RF <14; anti-CCP <20 | IU/mL; U/mL | Strong (diagnosis) | n/a | Symptom-triggered only |
| Mobility & Joints | Sit-and-reach / shoulder mobility | Non-blood (functional) | 1 | Step 4 — not yet researched | — | Moderate | — | Basic mobility readout |
| Mobility & Joints | Single-leg balance | Non-blood (functional) | 2 | Step 4 — not yet researched | — | Moderate | — | Falls risk mid-life |
| Mobility & Joints | HLA-B27 | Non-blood (genetic) | 3 | Step 4 — not yet researched | — | Moderate | — | Spondyloarthropathy if symptomatic |
| Mobility & Joints | Body weight / BMI | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | Strong | — | Knee OA modifiable risk |
| Body Composition | Fasting insulin | Blood | 1 | <7 (optimal <5) | µIU/mL | Moderate | 6–12 mo | Earliest IR signal |
| Body Composition | HOMA-IR | Blood | 1 | <1.0 optimal; <2.0 acceptable | index | Moderate | 6–12 mo | Same across all clusters |
| Body Composition | HbA1c | Blood | 1 | 5.0–5.4 | % | Strong | 6–12 mo | Same across all clusters |
| Body Composition | Triglycerides | Blood | 2 | <1.1 optimal | mmol/L | Moderate | Annual | Same across all clusters |
| Body Composition | Leptin | Blood | 3 | Lean M 1–5; lean W 5–15 | ng/mL | Weak (actionable) | n/a | Exploratory |
| Body Composition | Adiponectin | Blood | 3 | M >8; W >10 | µg/mL | Weak (actionable) | n/a | Exploratory; paradox |
| Body Composition | DEXA lean mass + ALMI | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Anabolic response tracking |
| Body Composition | DEXA fat mass + body fat % | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Accurate fat tracking |
| Body Composition | Waist circumference / waist-to-height | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | Strong | — | Visceral fat proxy |
| Body Composition | Multi-frequency BIA | Non-blood (measurement) | 2 | Step 4 — not yet researched | — | Moderate | — | Home trending |
| Iron Status (Performance) | Ferritin | Blood | 1 | ≥50 ng/mL minimum; 50–100 optimum | ng/mL | Strong | 3–6 mo | Same as Energy & Vitality |
| Iron Status (Performance) | TSAT | Blood | 1 | ≥25–45% | % | Strong | 3–6 mo | Functional iron |
| Iron Status (Performance) | Hb, Hct, MCV, MCH | Blood | 1 | (see CR/Endurance) | various | Strong | Annual | Oxygen carriage |
| Iron Status (Performance) | hsCRP | Blood | 2 | <1.0 | mg/L | Strong | — | Required to interpret ferritin |
| Iron Status (Performance) | Serum iron, TIBC / transferrin | Blood | 2 | (see Energy & Vitality) | — | Moderate | — | TSAT input |
| Iron Status (Performance) | Soluble transferrin receptor (sTfR) | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Inflammation-independent |
| Iron Status (Performance) | Reticulocyte Hb (CHr/Ret-He) | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Real-time iron supply |
| Micronutrients (Movement) | Vitamin D | Blood | 1 | 75–125 | nmol/L | Strong | 6–12 mo | Same across all clusters |
| Micronutrients (Movement) | Vitamin B12 | Blood | 1 | >300 | pg/mL | Strong | — | Neuropathy and fatigue |
| Micronutrients (Movement) | Folate (RBC preferred) | Blood | 2 | RBC >340 nmol/L | nmol/L | Moderate | — | Erythropoiesis, methylation |
| Micronutrients (Movement) | Magnesium (RBC) | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | RBC > serum |
| Micronutrients (Movement) | Sodium, potassium | Blood | 2 | Standard reference | mmol/L | Moderate | — | Heavy sweat losses |
| Micronutrients (Movement) | Omega-3 index | Blood | 2 | Step 4 — not yet researched (≥8% target) | % | Moderate | — | Recovery / joint context |
| Micronutrients (Movement) | Selenium | Blood | 3 | Step 4 — not yet researched | — | Weak | — | Status measurable |
| Micronutrients (Movement) | Iodine (urinary) | Non-blood (urine) | 3 | Step 4 — not yet researched | — | Moderate | — | Spot urine population marker |
| Micronutrients (Movement) | Creatine kinase | Blood | 3 | (see Strength & Lean Mass) | — | Moderate | — | Indirect catabolic context |

### 4.3 Cluster 3 — Mind

| Sub-category | Marker | Type | Tier | Optimum | Units | Confidence | Recheck | Key Flag |
|---|---|---|---|---|---|---|---|---|
| Long-Term Brain / Dementia | ApoB | Blood | 1 | <80 | mg/dL | Strong | Annual | Vascular dementia pathway |
| Long-Term Brain / Dementia | LDL-C | Blood | 1 | <100 | mg/dL | Strong | Annual | Midlife LDL drives risk |
| Long-Term Brain / Dementia | Lp(a) | Blood | 1 | <50 (<125 nmol/L) | mg/dL | Strong | Once | Cerebrovascular |
| Long-Term Brain / Dementia | HbA1c | Blood | 1 | 5.0–5.4 | % | Strong | 6–12 mo | T2D doubles dementia risk |
| Long-Term Brain / Dementia | Fasting insulin / HOMA-IR | Blood | 1 | <8 (ideal <5); <1.5 | µIU/mL; index | Strong | 12 mo | Brain insulin resistance |
| Long-Term Brain / Dementia | Vitamin B12 + folate | Blood | 1 | >300; serum >7; RBC >400 | pg/mL; ng/mL | Strong | 12 mo | Reversible cognitive impairment |
| Long-Term Brain / Dementia | Homocysteine | Blood | 1 | <10; act on >11 | µmol/L | Moderate–Strong | 12 mo | Goal-specific action threshold |
| Long-Term Brain / Dementia | Omega-3 Index | Blood | 1 | ≥8% (EPA+DHA RBC) | % | Moderate | 12 mo | Goal-specific |
| Long-Term Brain / Dementia | hs-CRP | Blood | 2 | <1.0 | mg/L | Moderate | 6–12 mo | Midlife inflammation |
| Long-Term Brain / Dementia | TSH, fT4 | Blood | 2 | 1.9–2.9 | mIU/L | Moderate | 12 mo | Same across all clusters |
| Long-Term Brain / Dementia | eGFR (cr+cys), UACR | Blood / urine | 2 | (see Kidney) | — | Moderate | — | CKD-dementia axis |
| Long-Term Brain / Dementia | HoloTC (active B12) | Blood | 2 | >50 | pmol/L | Moderate | 12 mo | Goal-specific neurological |
| Long-Term Brain / Dementia | Plasma p-tau217 | Blood | 3 | Out of scope for asymptomatic 30–50 | — | Moderate | — | Exploratory; emerging |
| Long-Term Brain / Dementia | Plasma GFAP, NfL | Blood | 3 | Out of scope for asymptomatic 30–50 | — | Moderate | — | Exploratory; emerging |
| Long-Term Brain / Dementia | Blood pressure | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | Strong | — | Strongest modifiable dementia risk |
| Long-Term Brain / Dementia | Audiometry (hearing test) | Non-blood (functional) | 1 | Step 4 — not yet researched | — | Strong | — | Largest single modifiable midlife |
| Long-Term Brain / Dementia | APOE ε4 genotype | Non-blood (genetic) | 2 | Step 4 — not yet researched | — | Strong | — | Opt-in; ε4 raises AD risk |
| Long-Term Brain / Dementia | Brain MRI volumetry | Non-blood (imaging) | 3 | Step 4 — not yet researched | — | Strong | — | Hippocampal / WMH burden |
| Cognitive Performance | Homocysteine | Blood | 1 | <10; ideal <8; act on >11 | µmol/L | Moderate–Strong | 12 mo | Goal-specific action |
| Cognitive Performance | Vitamin B12 (total) | Blood | 1 | >300; ideal >400 | pg/mL | Moderate | 12 mo | Goal-specific upper preference |
| Cognitive Performance | TSH / Free T4 | Blood | 1 | 1.9–2.9; fT4 mid-upper | mIU/L | Strong | 12 mo | Same across all clusters |
| Cognitive Performance | HbA1c | Blood | 1 | 5.0–5.4 | % | Strong | 6–12 mo | Same across all clusters |
| Cognitive Performance | Fasting insulin / HOMA-IR | Blood | 1 | <8 (ideal <5); <1.5 | µIU/mL; index | Moderate | 12 mo | Same across all clusters |
| Cognitive Performance | Omega-3 Index | Blood | 1 | ≥8% target; <4% high risk | % EPA+DHA RBC | Moderate | 12 mo | Goal-specific |
| Cognitive Performance | ApoB | Blood | 1 | <80 | mg/dL | Strong | Annual | Same across all clusters |
| Cognitive Performance | HoloTC (active B12) | Blood | 2 | >50; 25–50 reflex MMA; <25 deficient | pmol/L | Moderate | 12 mo | Goal-specific neurological |
| Cognitive Performance | Folate (RBC) | Blood | 2 | RBC >400 (>906 nmol/L) | ng/mL | Moderate | 12 mo | RBC preferred over serum |
| Cognitive Performance | Vitamin D (25-OH) | Blood | 2 | 75–125 | nmol/L | Moderate | 12 mo | Same across all clusters |
| Cognitive Performance | LDL-C | Blood | 2 | <100 | mg/dL | Strong | Annual | Same across all clusters |
| Cognitive Performance | Lp(a) | Blood | 2 | <50 (<125 nmol/L) | mg/dL | Strong | Once | Same across all clusters |
| Cognitive Performance | Ferritin (cognition) | Blood | 3 | >30; >50 in menstruating women + fatigue | ng/mL | Weak–Moderate | 12 mo | Weak blood substrate |
| Cognitive Performance | TSAT | Blood | 3 | 20–45% | % | Moderate | 12 mo | Ferritin adjunct |
| Cognitive Performance | Testosterone, oestradiol | Blood | 2 | (see Hormonal cluster 2.2) | — | Moderate | — | Sex hormones influence memory |
| Cognitive Performance | Magnesium (RBC) | Blood | 3 | Step 4 — not yet researched | — | Weak | — | Mechanistic only |
| Cognitive Performance | Cambridge Brain Sciences / NIH Toolbox / Cogstate | Non-blood (functional) | 1 | Step 4 — not yet researched | — | Moderate | — | Validated digital cognition |
| Cognitive Performance | Sleep latency / TST / deep sleep % | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Largest acute determinant |
| Mood & Emotional Health | Vitamin D | Blood | 1 | 75–125; upper half if low | nmol/L | Moderate | 6–12 mo | Same across all clusters |
| Mood & Emotional Health | TSH / Free T4 / Free T3 | Blood | 1 | 1.9–2.9; fT4/T3 mid-upper | mIU/L | Strong | 12 mo | Same across all clusters |
| Mood & Emotional Health | Estradiol (perimenopause) | Blood | 1 (perimenopausal context) | No single optimum (fluctuation drives) | pmol/L | Moderate | When indicated | Variability over absolute |
| Mood & Emotional Health | B12 (total + holoTC) + Folate (RBC) | Blood | 2 | >300; >50; RBC >400 | pg/mL; pmol/L; ng/mL | Strong | 12 mo | Same across all clusters |
| Mood & Emotional Health | Ferritin (mood/fatigue) | Blood | 2 | ≥50 in menstruating women w/ fatigue | ng/mL | Moderate | 6–12 mo | Goal-specific |
| Mood & Emotional Health | Omega-3 Index (EPA-context) | Blood | 2 | ≥8%; EPA fraction matters | % | Moderate | 12 mo | Goal-specific EPA emphasis |
| Mood & Emotional Health | hs-CRP | Blood | 2 | <1.0 | mg/L | Moderate | 6–12 mo | Inflammation-depression phenotype |
| Mood & Emotional Health | Testosterone (men) | Blood | 2 | 15–30 | nmol/L | Moderate | 6–12 mo | Same across all clusters |
| Mood & Emotional Health | HbA1c, fasting insulin | Blood | 2 | (see Metabolic) | — | Moderate | — | Bidirectional with mood |
| Mood & Emotional Health | Magnesium (serum) | Blood | 3 | 0.85–1.10 | mmol/L | Weak | 12 mo | Weak blood substrate |
| Mood & Emotional Health | FSH (women, staging) | Blood | 3 | >25 sustained = late perimenopause | IU/L | Moderate | One-off staging | Symptom-triggered only |
| Mood & Emotional Health | PHQ-9 / GAD-7 / MADRS / WHO-5 | Non-blood (PROM) | 1 | Step 4 — not yet researched | — | Strong | — | Primary substrate for mood |
| Mood & Emotional Health | Sleep efficiency / WASO | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Causal in mood (MR) |
| Stress & Resilience | Morning serum cortisol | Blood | 2 | 6–20 (170–550) | µg/dL (nmol/L) | Strong (adrenal); Weak (chronic stress) | 12 mo | Weak chronic stress readout |
| Stress & Resilience | HbA1c | Blood | 2 | 5.0–5.4 | % | Moderate | 6–12 mo | Same across all clusters |
| Stress & Resilience | hs-CRP | Blood | 3 | <1.0 | mg/L | Weak | 6–12 mo | Chronic stress mediator |
| Stress & Resilience | DHEA-S | Blood | 3 | W 50–350; M 100–500 | µg/dL | Weak | 12 mo | Exploratory; burnout signal |
| Stress & Resilience | Cortisol:DHEA-S ratio | Blood (calculated) | 3 | No validated threshold | — | Weak | — | Exploratory; allostatic load |
| Stress & Resilience | HRV (overnight RMSSD) | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Parasympathetic tone |
| Stress & Resilience | RHR | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Rises with chronic stress |
| Stress & Resilience | Sleep efficiency / latency | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Stress disrupts architecture |
| Stress & Resilience | Respiratory rate (overnight) | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | Moderate | — | Sensitive to stress/illness |
| Stress & Resilience | Salivary cortisol diurnal slope | Non-blood (saliva) | — | Step 4 — not yet researched | — | — | — | Exploratory; better HPA than serum |
| Sleep Quality | Ferritin (RLS) | Blood | 1 (RLS context) | >75 when RLS symptoms | ng/mL | Strong | 6–12 mo | Goal-specific RLS threshold |
| Sleep Quality | TSAT (RLS) | Blood | 1 (RLS context) | ≥20% | % | Strong | 6–12 mo | Goal-specific RLS |
| Sleep Quality | TSH / Free T4 | Blood | 2 | 1.9–2.9 | mIU/L | Moderate | 12 mo | Same across all clusters |
| Sleep Quality | HbA1c | Blood | 2 | 5.0–5.4 | % | Moderate | 6–12 mo | OSA overlap |
| Sleep Quality | Oestradiol, FSH | Blood | 2 | (see Hormonal Balance) | — | Moderate | — | Perimenopausal disruption |
| Sleep Quality | Vitamin D | Blood | 3 | 75–125 | nmol/L | Weak | 12 mo | Weak blood substrate |
| Sleep Quality | Magnesium (serum) | Blood | 3 | 0.85–1.10 | mmol/L | Weak | 12 mo | Weak blood substrate |
| Sleep Quality | Morning serum cortisol | Blood | 3 | 6–20 | µg/dL | Weak | 12 mo | Weak blood substrate |
| Sleep Quality | Total sleep time | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Strongest single sleep metric |
| Sleep Quality | Sleep efficiency | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Strong | — | Quality proxy |
| Sleep Quality | WASO / sleep latency | Non-blood (wearable) | 1 | Step 4 — not yet researched | — | Moderate | — | Insomnia markers |
| Sleep Quality | Deep sleep / REM % | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | Moderate | — | Physiologic relevance |
| Sleep Quality | HRV during sleep | Non-blood (wearable) | 2 | Step 4 — not yet researched | — | Moderate | — | Recovery quality |
| Sleep Quality | HSAT (home sleep apnoea test) | Non-blood (functional) | 2 | Step 4 — not yet researched | — | Strong | — | When STOP-Bang positive |
| Sleep Quality | STOP-Bang | Non-blood (PROM) | 2 | Step 4 — not yet researched | — | Strong | — | OSA risk screen |
| Neuroinflammation / Metabolic-Cognitive | hs-CRP | Blood | 1 | <1.0 | mg/L | Moderate | 6–12 mo | Peripheral inflammation |
| Neuroinflammation / Metabolic-Cognitive | Fasting insulin, HbA1c, HOMA-IR | Blood | 1 | (see Metabolic) | — | Strong | — | Accelerates neurodegeneration |
| Neuroinflammation / Metabolic-Cognitive | Homocysteine | Blood | 1 | <10 | µmol/L | Moderate | 12 mo | Independent dementia predictor |
| Neuroinflammation / Metabolic-Cognitive | Triglycerides, ApoB | Blood | 2 | (see CV / Metabolic) | — | Moderate | — | Vascular substrate |
| Neuroinflammation / Metabolic-Cognitive | Omega-3 index | Blood | 2 | ≥8% | % | Moderate | — | Anti-inflammatory + DHA |
| Neuroinflammation / Metabolic-Cognitive | Vitamin D | Blood | 2 | 75–125 | nmol/L | Moderate | — | Immunomodulatory |
| Neuroinflammation / Metabolic-Cognitive | GGT | Blood | 2 | M <30; W <20 | U/L | Moderate | — | Liver-brain axis |
| Neuroinflammation / Metabolic-Cognitive | GFAP | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory; astrocyte |
| Neuroinflammation / Metabolic-Cognitive | NfL | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Exploratory; axonal injury |
| Substrate Nutrients (Brain) | Vitamin B12 (total + holoTC) | Blood | 1 | >300; holoTC >50 | pg/mL; pmol/L | Strong | 12 mo | Direct CNS substrate |
| Substrate Nutrients (Brain) | Folate (RBC) | Blood | 1 | >400 | ng/mL | Strong | 12 mo | One-carbon cycle |
| Substrate Nutrients (Brain) | Homocysteine | Blood | 1 | <10 | µmol/L | Strong | 12 mo | Integrates B status |
| Substrate Nutrients (Brain) | Omega-3 index | Blood | 1 | ≥8% | % | Moderate | 12 mo | DHA structural |
| Substrate Nutrients (Brain) | Vitamin D | Blood | 2 | 75–125 | nmol/L | Moderate | — | Cohort cognition signal |
| Substrate Nutrients (Brain) | Ferritin / iron studies | Blood | 2 | ≥50 (cognition) | ng/mL | Moderate | — | Myelin / neurotransmitter |
| Substrate Nutrients (Brain) | Vitamin B6 (PLP) | Blood | 3 | >30 | nmol/L | Moderate | n/a | One-carbon co-factor |
| Sex Hormones (Brain) | Oestradiol | Blood | 1 | (see Hormonal cluster 2.2) | — | Moderate | — | Verbal memory, sleep |
| Sex Hormones (Brain) | FSH | Blood | 1 | >25 = late perimenopause | IU/L | Moderate | — | Reproductive staging |
| Sex Hormones (Brain) | Total + free testosterone, SHBG | Blood | 1 | M 15–30 functional band | nmol/L | Moderate | — | Low T → mood/cognition in men |
| Sex Hormones (Brain) | TSH, fT4 | Blood | 1 | 1.9–2.9 | mIU/L | Strong | — | Often co-disturbed in perimenopause |
| Sex Hormones (Brain) | Progesterone | Blood | 2 | >16 day 21 | nmol/L | Moderate | — | Cycle-phase mood/sleep |
| Sex Hormones (Brain) | DHEA-S | Blood | 2 | (see Hormonal cluster 2.2) | — | Moderate | — | Neurosteroid pool |
| Methylation / Neurotransmitter | Homocysteine | Blood | 1 | <10 | µmol/L | Moderate–Strong | 12 mo | Single defensible methylation readout |
| Methylation / Neurotransmitter | HoloTC | Blood | 2 | >50 | pmol/L | Moderate | 12 mo | Same across all clusters |
| Methylation / Neurotransmitter | RBC folate | Blood | 2 | >400 (>906 nmol/L) | ng/mL | Moderate | 12 mo | Same across all clusters |
| Methylation / Neurotransmitter | Vitamin B6 (PLP) | Blood | 3 | >30 | nmol/L | Weak | n/a | Exploratory |
| Methylation / Neurotransmitter | Riboflavin (B2) / EGRAC | Blood | 3 | EGRAC <1.30 | ratio | Weak | n/a | Exploratory |
| Methylation / Neurotransmitter | SAM:SAH ratio | Blood | — | No validated threshold | — | — | n/a | Contested; commercial |
| Methylation / Neurotransmitter | Urinary organic acids | Non-blood (urine) | — | Step 4 — not yet researched | — | — | — | Exploratory; evidence-thin |
| Methylation / Neurotransmitter | MTHFR genotype | Non-blood (genetic) | — | Step 4 — not yet researched | — | — | — | ACMG advises against routine |

### 4.4 Cluster 4 — Aesthetics

| Sub-category | Marker | Type | Tier | Optimum | Units | Confidence | Recheck | Key Flag |
|---|---|---|---|---|---|---|---|---|
| Skin | HbA1c, fasting insulin | Blood | 1 | 5.0–5.4; <7 µIU/mL | %; µIU/mL | Moderate | 6–12 mo | Glycation, acne, AE-PCOS |
| Skin | Total + free testosterone, SHBG, DHEA-S | Blood | 1 | (see Hormonal cluster 2.2); FAI <5 | various | Strong | 12 mo if symptomatic | Hyperandrogenic acne / hirsutism |
| Skin | Free Androgen Index (FAI) | Blood (calculated) | 1 | <5 | ratio | Strong | 12 mo | PCOS workup |
| Skin | Vitamin C (collagen substrate) | Blood | 1 | >50 | µmol/L | Strong | If dietary concern | Hydroxylation cofactor |
| Skin | hs-CRP | Blood | 2 | <1.0 | mg/L | Moderate | 6–12 mo | Inflammatory dermatoses |
| Skin | Vitamin D | Blood | 2 | 75–125 | nmol/L | Moderate | 12 mo | Atopic dermatitis, psoriasis |
| Skin | Zinc (serum) | Blood | 2 | 11–18 (70–120 µg/dL) | µmol/L | Moderate | 12 mo if intervention | Acne RCT signal |
| Skin | TSH, fT4 | Blood | 2 | 1.9–2.9 | mIU/L | Strong | 12 mo | Skin dryness / pretibial |
| Skin | Triglycerides, ApoB | Blood | 2 | (see CV) | — | Moderate | — | Xanthelasma |
| Skin | Omega-3 index | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Skin barrier / inflammation |
| Skin | Ferritin | Blood | 2 | 30–150 (W); 50–300 (M) | ng/mL | Moderate | 12 mo | Skin/hair quality |
| Skin | Oestradiol | Blood | 2 | (see Hormonal cluster 2.2) | — | Moderate | — | Collagen, skin thickness |
| Skin | Vitamin B12 | Blood | 3 | >300 | pg/mL | Weak | 12 mo | Pigmentation in deficiency |
| Skin | Vitamin A / retinol | Blood | 3 | 1.05–2.45 (30–70 µg/dL) | µmol/L | Weak | If dietary concern | Excess > deficiency risk |
| Skin | Total IgE | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Atopic dermatitis severity |
| Skin | Skin autofluorescence (AGE Reader) | Non-blood (imaging) | — | Step 4 — not yet researched | — | Moderate | — | Exploratory non-invasive |
| Skin | Standardised photography | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | — | — | Photo + clinical exam |
| Skin | Dermatology assessment | Non-blood (functional) | 1 | Step 4 — not yet researched | — | — | — | Clinical exam dominates |
| Hair | Ferritin (hair) | Blood | 1 | ≥40 minimum; ≥70 regrowth anchor | ng/mL | Moderate (observational) | 3–6 mo if intervening | Goal-specific (expert-opinion) |
| Hair | TSH, fT4 | Blood | 1 | 1.9–2.9 | mIU/L | Strong | 12 mo | TE causation both ways |
| Hair | Vitamin D | Blood | 1 | 75–125; ≥75 in AA/FPHL/TE | nmol/L | Moderate | 6–12 mo | Same across all clusters |
| Hair | Hb, MCV | Blood | 2 | (see CR/Endurance) | g/L; fL | Strong | — | Anaemia status |
| Hair | Iron, TSAT, TIBC | Blood | 2 | TSAT ≥20% | % | Strong | 3–6 mo | Ferritin adjunct |
| Hair | Vitamin B12 | Blood | 2 | >300 | pg/mL | Moderate | 12 mo | Same across all clusters |
| Hair | Folate (serum/RBC) | Blood | 2 | Serum >7; RBC >340 | nmol/L | Moderate | 12 mo | Often co-deficient |
| Hair | Zinc (serum) | Blood | 2 | 11–18 | µmol/L | Moderate | 12 mo if indicated | Symptom-triggered |
| Hair | Total + free testosterone, SHBG | Blood | 2 | (see Hormonal cluster 2.2) | — | Strong | 12 mo if indicated | FPHL workup |
| Hair | DHEA-S (women) | Blood | 3 | 50–350 | µg/dL | Moderate | 12 mo | Symptom-triggered |
| Hair | Free Androgen Index (women) | Blood (calculated) | 2 | <5 | ratio | Moderate | 12 mo if indicated | Goal-specific |
| Hair | Prolactin | Blood | 3 | <600 (W) | mIU/L | Moderate | — | If hyperandrogenism w/o ovarian source |
| Hair | ANA | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | If scarring alopecia suspected |
| Hair | Syphilis serology | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Patchy hair loss differential |
| Hair | Biotin | Blood | — | Not recommended | — | — | n/a | Exploratory; assay interference |
| Hair | Trichoscopy / scalp photos | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | AAD-recommended assessment |
| Hair | Hair pull test | Non-blood (functional) | 2 | Step 4 — not yet researched | — | Strong | — | Bedside TE diagnosis |
| Body Composition (Aesthetic) | Fasting insulin / HOMA-IR | Blood | 1 | <8 (ideal <5); <1.5 | µIU/mL; index | Strong | 12 mo | Drives central fat |
| Body Composition (Aesthetic) | HbA1c | Blood | 1 | 5.0–5.4 | % | Strong | 6–12 mo | Same across all clusters |
| Body Composition (Aesthetic) | Testosterone (men) | Blood | 1 | 15–30 | nmol/L | Strong | 6–12 mo | Sarcopenic obesity |
| Body Composition (Aesthetic) | Triglycerides | Blood | 2 | <1.1 | mmol/L | Moderate | Annual | Same across all clusters |
| Body Composition (Aesthetic) | SHBG (M / W) | Blood | 2 | M 20–60; W 30–90 | nmol/L | Moderate | 12 mo | Flags IR / central fat |
| Body Composition (Aesthetic) | Oestradiol | Blood | 2 | (see Hormonal cluster 2.2) | — | Moderate | — | Sex-hormone fat distribution |
| Body Composition (Aesthetic) | TSH / Free T4 / Free T3 | Blood | 2 | 1.9–2.9 | mIU/L | Strong | 12 mo | Same across all clusters |
| Body Composition (Aesthetic) | Estradiol / FSH (women) | Blood | 3 | Cycle/stage-dependent | pmol/L; IU/L | Moderate | When indicated | Symptom-triggered |
| Body Composition (Aesthetic) | Morning serum cortisol | Blood | 3 | 6–20 | µg/dL | Weak | 12 mo if used | Weak chronic stress link |
| Body Composition (Aesthetic) | DEXA body fat % | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Most accurate accessible |
| Body Composition (Aesthetic) | DEXA regional fat | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Aesthetic distribution |
| Body Composition (Aesthetic) | DEXA lean mass / ALMI | Non-blood (imaging) | 1 | Step 4 — not yet researched | — | Strong | — | Visible musculature |
| Body Composition (Aesthetic) | Waist circumference / waist-to-hip | Non-blood (measurement) | 1 | Step 4 — not yet researched | — | Strong | — | Classic distribution metric |
| Body Composition (Aesthetic) | Bioimpedance | Non-blood (measurement) | 2 | Step 4 — not yet researched | — | Moderate | — | Home trending |
| Dental / Oral | HbA1c | Blood | 2 | 5.0–5.4 | % | Strong | 6–12 mo | T2D-periodontitis bidirectional |
| Dental / Oral | hs-CRP | Blood | 2 | <1.0 | mg/L | Moderate | 6–12 mo | Chronic inflammatory load |
| Dental / Oral | Vitamin D | Blood | 3 | 75–125 | nmol/L | Weak–Moderate | 12 mo | Weak blood substrate |
| Dental / Oral | Vitamin C | Blood | 3 | >50 | µmol/L | Weak | If dietary concern | Low yield routine |
| Dental / Oral | Calcium (corrected) | Blood | 3 | 2.20–2.55 | mmol/L | Weak | Annual | Weak blood substrate |
| Dental / Oral | Dental clinical exam (caries, BPE, plaque) | Non-blood (functional) | 1 | Step 4 — not yet researched | — | Strong | — | EFP periodontal screening |
| Dental / Oral | Panoramic / bitewing X-ray | Non-blood (imaging) | 2 | Step 4 — not yet researched | — | Strong | — | Bone loss assessment |
| Nail | Ferritin | Blood | 1 | ≥40 | ng/mL | Moderate | 12 mo | Koilonychia, brittleness |
| Nail | TSH, fT4 | Blood | 1 | 1.9–2.9 | mIU/L | Moderate | 12 mo | Onycholysis, brittle |
| Nail | Vitamin D | Blood | 2 | 75–125 | nmol/L | Weak | 12 mo | Mechanistic |
| Nail | Zinc | Blood | 2 | 11–18 | µmol/L | Weak | If indicated | Beau's lines, white spots |
| Nail | Vitamin B12, folate | Blood | 3 | >300; serum >7 | pg/mL; nmol/L | Weak | 12 mo | Pigmentary changes |
| Nail | Albumin | Blood | 3 | 40–48 | g/L | Weak | — | Muehrcke's lines if hypoalbuminaemia |
| Nail | Glucose / HbA1c | Blood | 3 | 5.0–5.4 | % | Weak | — | Onychomycosis risk |
| Nail | Biotin | Blood | — | Not recommended | — | — | n/a | Exploratory; assay interference |
| Connective Tissue / Collagen | Vitamin C | Blood | 1 | >50 | µmol/L | Strong | If dietary concern | Required cofactor |
| Connective Tissue / Collagen | Vitamin D | Blood | 1 | 75–125 | nmol/L | Moderate | — | Substrate |
| Connective Tissue / Collagen | Zinc | Blood | 2 | 11–18 | µmol/L | Moderate | — | Wound healing |
| Connective Tissue / Collagen | Iron studies | Blood | 2 | Ferritin ≥50; TSAT 20–45% | ng/mL; % | Moderate | — | Prolyl hydroxylase cofactor |
| Connective Tissue / Collagen | Oestradiol | Blood | 2 | (see Hormonal cluster 2.2) | — | Moderate | — | Skin collagen drops post-menopause |
| Connective Tissue / Collagen | Copper | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | Lysyl oxidase cofactor |
| Connective Tissue / Collagen | Glycine / proline | Blood | 3 | Step 4 — not yet researched | — | Weak | — | Exploratory amino acid profile |
| Connective Tissue / Collagen | P1NP | Blood | 3 | 15–80 | µg/L | Weak (collagen context) | — | Type I collagen turnover |
| Hormonal Substrate (Appearance) | Total + free testosterone, SHBG | Blood | 1 | (see Hormonal cluster 2.2) | — | Strong | — | Acne, hirsutism, hair, body comp |
| Hormonal Substrate (Appearance) | Free Androgen Index | Blood (calculated) | 1 | <5 | ratio | Strong | — | Hyperandrogen screen |
| Hormonal Substrate (Appearance) | Oestradiol | Blood | 1 | (see Hormonal cluster 2.2) | — | Strong | — | Skin, hair, density (NAMS) |
| Hormonal Substrate (Appearance) | TSH, fT4 | Blood | 1 | 1.9–2.9 | mIU/L | Strong | — | Skin, hair, nail manifestations |
| Hormonal Substrate (Appearance) | Insulin, HbA1c | Blood | 2 | (see Metabolic) | — | Strong | — | IR amplifies ovarian androgens |
| Hormonal Substrate (Appearance) | DHEA-S | Blood | 2 | (see Hormonal cluster 2.2) | — | Moderate | — | Adrenal androgen contribution |
| Hormonal Substrate (Appearance) | Progesterone | Blood | 2 | >16 day 21 | nmol/L | Moderate | — | Cycle-phase skin changes |
| Hormonal Substrate (Appearance) | LH:FSH ratio | Blood (calculated) | 2 | >2 suggests PCOS | ratio | Moderate | — | PCOS pattern |
| Hormonal Substrate (Appearance) | AMH | Blood | 2 | Step 4 — not yet researched | — | Moderate | — | Elevated in PCOS phenotype |
| Hormonal Substrate (Appearance) | Prolactin | Blood | 2 | M <500; W <600 | mIU/L | Moderate | — | Galactorrhoea, androgenic features |
| Hormonal Substrate (Appearance) | 17-OH progesterone | Blood | 3 | Step 4 — not yet researched | — | Moderate | — | NCAH if hyperandrogenic |
| Hormonal Substrate (Appearance) | IGF-1 | Blood | 3 | (see Hormonal cluster 2.2) | — | Moderate | — | Sebaceous activity, acne |
| Biological Age | PhenoAge (composite) | Blood-derived | 3 | Calculable from 9 routine markers | years | Moderate (predictive); Weak (actionable) | Annual | Context score only |
| Biological Age | KDM-BA | Blood-derived | 3 | Composite age-adjusted | years | Moderate | Annual | Exploratory |
| Biological Age | Homeostatic Dysregulation (HD) | Blood-derived | 3 | Mahalanobis distance | index | Weak | n/a | Exploratory |
| Biological Age | GlycanAge | Blood (IgG glycan) | — | Commercial; not standard | — | Weak | n/a | Exploratory; commercial |
| Biological Age | Telomere length | Blood (leukocyte) | — | Causally contested | bp | Weak | n/a | Contested; cancer trade-offs |
| Biological Age | Horvath / Hannum / GrimAge / DunedinPACE | Non-blood (DNAm) | — | Step 4 — not yet researched | — | Strong (predictive) | — | Epigenetic clocks — methylation |
| Biological Age | TruDiagnostic / MyDNAge | Non-blood (DNAm) | — | Step 4 — not yet researched | — | — | — | Commercial DNAm |

---

## 5. Cross-Cluster Summary

### 5.1 Markers with UNIVERSAL optima across all four clusters

Same number across Longevity, Physical Function, Mind, and Aesthetics. Difference is in **tier and goal-relevance**, not in the optimum.

| Marker | Universal optimum | Confidence |
|---|---|---|
| ApoB | <0.8 g/L (<80 mg/dL); aspirational <0.65 | Strong |
| LDL-C | <2.6 mmol/L (<100 mg/dL); physiological <1.8 | Strong |
| Non-HDL-C | <3.4 mmol/L; optimal <2.6 | Strong |
| Lp(a) | <75 nmol/L (<30 mg/dL) | Strong |
| HbA1c | 5.0–5.4% (31–36 mmol/mol) | Strong |
| Fasting glucose | 4.4–5.4 mmol/L | Strong |
| Fasting insulin | <7 µIU/mL (optimal <5) | Moderate |
| HOMA-IR | <1.0 optimal; <2.0 acceptable | Moderate |
| Triglycerides | <1.7 mmol/L; optimal <1.1 | Moderate–Strong |
| TG/HDL ratio | <1.5 (mg/dL) or <0.87 (mmol/L) | Moderate |
| hs-CRP | <1.0 mg/L | Strong |
| Homocysteine | <10 µmol/L (act on >11 in cognitive context) | Moderate |
| ALT | M ≤30; W ≤19 U/L | Strong |
| AST | M ≤30; W ≤25 U/L | Strong |
| GGT | M <30; W <20 U/L | Moderate |
| FIB-4 | <1.3 rule-out | Strong |
| eGFR (CKD-EPI 2021) | ≥90 mL/min/1.73 m² | Strong |
| Urine ACR | <3 mg/mmol | Strong |
| 25-OH Vitamin D | 75–125 nmol/L (30–50 ng/mL) | Strong |
| TSH | 1.9–2.9 mIU/L (60–80th percentile) | Strong |
| Free T4 | 20th–40th percentile of lab reference | Strong |
| Vitamin B12 (total) | >300 pg/mL (>221 pmol/L) | Strong |
| Folate (serum / RBC) | Serum >7; RBC >340 nmol/L | Strong |
| NLR | <2.0 (healthy 0.78–3.53) | Moderate |
| Albumin | 40–48 g/L | Strong |
| Calcium (total) | 2.2–2.6 mmol/L | Strong |
| PTH (D-replete) | 1.6–4.6 pmol/L | Strong |
| Bilirubin (total) | 5–21 µmol/L; mild Gilbert favourable | Strong |
| Magnesium (serum) | 0.85–1.0 mmol/L (insensitive substrate) | Moderate |
| Zinc (serum) | 11–18 µmol/L (70–120 µg/dL) | Moderate |
| Uric acid | M 200–360; W 150–340 µmol/L (sharper joint threshold) | Strong |

### 5.2 Markers with GENUINELY DIFFERENT optima by cluster

Only six markers carry materially different numbers across clusters. Everything else is universal.

| Marker | Longevity | Physical Function | Mind | Aesthetics | Reason |
|---|---|---|---|---|---|
| **Ferritin** | M 30–150; W 30–120 pre, 30–200 post; avoid >200 | **≥50 min; 50–100 endurance optimum**; ≥40 pre-altitude | ≥50 in menstruating women with fatigue/mood; **>75 if RLS** | **≥40 hair minimum; ≥70 regrowth anchor** | Tissue-specific iron demand; trial + guideline evidence per context |
| **Transferrin saturation** | 20–45% | **≥25% floor; ≤45% ceiling** | 20–45% (cognition); ≥20% (RLS) | ≥20% (hair) | Higher functional floor for endurance |
| **Total Testosterone (men)** | Mortality mid-range ~7.4–10.5 nmol/L; no benefit to high-normal | **15–30 nmol/L symptomatic functional band** | 15–30 (mood/cognition same as PF) | 15–30 (body comp same as PF) | Mortality vs symptomatic frame |
| **IGF-1** | **120–160 ng/mL U-shaped mid-range** | **150–250 upper-mid age percentile (strength)** | (mid-range as per longevity for dementia) | Sebaceous / acne context (no separate target) | Antagonistic pleiotropy |
| **Omega-3 Index** | ≥8% (general CVD/longevity) | ≥8% | ≥8%; **EPA fraction matters for mood** | ≥8% (skin barrier) | Same target; intervention differs in mood |
| **Active B12 (holoTC)** | Generally tracked with total B12 | >50 pmol/L | **>50 pmol/L (cognitive/neurological context)** | >50 (hair/skin same as universal) | Outperforms total B12 in neuro |

### 5.3 Contested / Exploratory markers

Flag prominently; do not present on par with validated tests.

| Marker | Status |
|---|---|
| HDL-C | Contested as raise-target; very high HDL paradoxically harmful |
| Homocysteine causality | MR mixed (Korean Circ J 2023 negative for mortality; BMC Med 2021 positive for stroke); useful as B-vit/methylation surrogate |
| Lp-PLA2 | Negative drug target (STABILITY, SOLID-TIMI 52); context tier only |
| Fibrinogen | Causally null in MR once ApoB accounted for; redundant with hsCRP |
| CA-125 as screening | Negative (UKCTOCS 21-yr, USPSTF Grade D); not for population screening |
| CEA as screening | Negative; not for population screening |
| GlycA | Promising; not in major guidelines |
| DHEA-S as optimisation target | RCTs largely null |
| Leptin, adiponectin | Mechanistically meaningful; not actionably distinct from BMI/insulin |
| CTX / P1NP for non-osteoporosis | Evidence base is osteoporosis-monitoring |
| Salivary cortisol "adrenal fatigue" patterns | Construct disputed |
| Reticulocytes (routine endurance) | Useful only in specific contexts |
| Testosterone:Cortisol ratio (single timepoint) | Only longitudinally interpretable |
| RF / Anti-CCP as screening | Symptom-triggered only |
| Single morning cortisol as chronic-stress score | Biologically inappropriate |
| Cortisol:DHEA-S ratio as "stress score" | Lacks RCT validation |
| SAM:SAH ratio | No outcome-validated threshold |
| MTHFR genotype as supplement guide | ACMG advises against routine testing |
| Biotin for hair / nails in non-deficient adults | RCT evidence absent; assay interference |
| Plasma p-tau217, GFAP, NfL, Aβ42/40 in asymptomatic 30–50 | Emerging research-grade; risks unjustified anxiety |
| Telomere length as actionable target | Causally contested (MR + cancer trade-offs) |
| GlycanAge | Commercial; flag as such |
| Epigenetic clocks (Horvath, Hannum, GrimAge, DunedinPACE) | Strong predictive evidence but DNAm-based, not blood biochemistry |
| TruDiagnostic / MyDNAge | Commercial DNAm implementations |

### 5.4 Explicitly EXCLUDED (pseudoscience)

- IgG food sensitivity panels (for non-allergic conditions)
- Hair mineral analysis (HTMA) for systemic deficiency
- Live blood analysis
- Dark-field microscopy
- Urinary organic acid "functional methylation" panels (as commercial sold)

### 5.5 Sub-categories where BLOOD IS A WEAK SUBSTRATE

Step 4 must dominate with non-blood predictors in these areas.

| Sub-category | Primary non-blood substrate |
|---|---|
| Cancer risk | Age-appropriate imaging (mammography, LDCT, colonoscopy/FIT, prostate MRI); family history; PRS |
| Cardiovascular structural risk | CAC score; BP (office + home); carotid IMT; family history |
| Liver fibrosis (rule-in) | FibroScan (VCTE + CAP); MR-Elastography; ELF test |
| Bone health | DXA BMD + T/Z scores; TBS; FRAX |
| Body composition | DEXA / BIA; waist-to-height; visceral fat imaging |
| Strength / lean mass | Grip strength; sit-to-stand; gait speed; DXA ALMI |
| Cardiorespiratory fitness | VO₂max (CPET or wearable); RHR; HRV; lactate threshold; HR recovery |
| Recovery | HRV (consumer wearables); sleep architecture; sRPE; PROMs (DALDA, RESTQ-Sport) |
| Mobility & joints | WOMAC, PROMIS; ROM; balance tests; MSK imaging |
| Cognitive performance (objective) | Cambridge Brain Sciences; NIH Toolbox; Cogstate; MoCA |
| Mood & emotional health | PHQ-9; GAD-7; MADRS; WHO-5; ecological momentary assessment |
| Stress & resilience | Wearable HRV; salivary cortisol diurnal slope; PSS-10; MBI |
| Sleep quality | Wearable actigraphy/PPG; PSG; STOP-Bang |
| Long-term brain health / dementia | APOE genotype; MRI volumetrics; brain-age scoring; audiometry |
| Methylation pathways (beyond Hcy+B12+folate) | Diet quality; indication-triggered testing only |
| Women's hormonal balance | Cycle tracking apps; BBT; OPK |
| Energy & vitality (non-deficiency) | Sleep duration/quality (wearable); PHQ-9; GAD-7; FACIT-Fatigue |
| Dental / oral | Periodontal probing; dentist exam; oral hygiene |
| Skin appearance | Standardised photography; dermatology assessment; cycle tracking in women |
| Hair density | Trichoscopy; hair pull test; standardised scalp photography |
| "Biological age" (best metric) | DNAm clocks (DunedinPACE, GrimAge); functional age tests |
| Hereditary risk | Genotyping (APOE, BRCA1/2, Lynch, MTHFR, HFE, FH genes); PRS |

---

## 6. Highest-Yield Tier-1 Panels by Cluster

For MVP scoping. Single panels that capture the most evidence-grounded actionable signal per cluster.

**Longevity Tier-1 panel.** ApoB, Lp(a) (once), HbA1c, fasting insulin, hs-CRP, ALT + AST + platelets (for FIB-4), creatinine + cystatin C (for combined eGFR), urine ACR, 25-OH vitamin D, TSH, full blood count.

**Physical Function Tier-1 panel.** Ferritin + TSAT, haemoglobin, 25-OH vitamin D, TSH + fT4, total testosterone (men), morning cortisol, hs-CRP, fasting insulin + HOMA-IR, CK (if recovery focus), magnesium.

**Mind Tier-1 panel.** Homocysteine, vitamin B12 (total) + holoTC, RBC folate, omega-3 index, ApoB, HbA1c, fasting insulin / HOMA-IR, TSH + fT4, vitamin D, hs-CRP.

**Aesthetics Tier-1 panel.** Ferritin (hair-context ≥40–70 ng/mL), TSH + fT4, total + free testosterone + SHBG + DHEA-S + FAI (women), vitamin D, zinc, HbA1c + fasting insulin, vitamin C (collagen).

**Most-overlapping Tier-1 markers across multiple clusters.** hs-CRP, 25-OH vitamin D, HbA1c, fasting insulin, ferritin, TSH, vitamin B12, ApoB, homocysteine.

---

## 7. Re-check Cadence Defaults

| Pattern | Default interval |
|---|---|
| Genetic markers (Lp(a), APOE, HFE, PRS) | Once in lifetime |
| Stable lipids, vitamin D, TSH on no intervention | Annual |
| Stable HbA1c <5.5% | Annual |
| HbA1c 5.5–5.7% | 6 months |
| Intervening on lipids / weight / glycaemia | 3–6 months |
| Iron supplementation | 6 weeks then 3 months |
| Levothyroxine dose change | 6 weeks |
| Recovery / training-load markers (CK, T:C, HRV) | Trend-driven, not absolute |
| RLS-context ferritin | 6–12 months |
| Dementia-context Hcy if elevated | 12 months |
| FIB-4 if low-risk no metabolic factors | 24 months |

---

## 8. Working Principles for Further Research / Prototyping

1. Numeric ranges with citations. No hand-wavey "low is bad."
2. Cluster-specific optima where biology supports it. Universal where it does not.
3. Flag honestly. Mark weak/contested evidence as Exploratory.
4. Practicality matters. Note when a predictor is hard for users to obtain or upload.
5. Citations mandatory for any new optimum added.
6. Same marker, different cluster, possibly different tier and rationale — but rarely a different number.
7. The interpretation layer's value sits in **showing "normal" diverges from "biologically optimal"** for hsCRP, HbA1c, ApoB, ferritin, ALT, TSH, vitamin D — not in manufacturing different numbers per goal.
8. Resist false differentiation. Most markers are universal. The value is in selection, tier, and context.

---

## 9. Disclaimers (must persist in product UI)

- All ranges are descriptive associations from population-level evidence, not personalised clinical targets.
- The platform is an information layer. Users should discuss any abnormal or borderline result with a registered clinician.
- The product does not diagnose disease, recommend prescription medicines, or replace standard medical care.
- Where evidence is weak or contested, this is flagged explicitly.
- Where blood is a weak substrate, non-blood predictors are signposted as more appropriate.

---

*End of document.*
