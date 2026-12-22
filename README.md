<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->
<!-- Copyright (C) Pedro Sordo Martínez <amurlaniakea@gmail.com> -->
# Espectro Electromagnético y Luz Visible · Electromagnetic Spectrum & Visible Light · Spectre électromagnétique et lumière visible

[![Pages](https://github.com/amurlaniakea/espectro-luz-visible/actions/workflows/pages.yml/badge.svg)](https://github.com/amurlaniakea/espectro-luz-visible/actions/workflows/pages.yml)
[![CI](https://github.com/amurlaniakea/espectro-luz-visible/actions/workflows/ci.yml/badge.svg)](https://github.com/amurlaniakea/espectro-luz-visible/actions/workflows/ci.yml)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue)](LICENSE)

**Demo / Live / Démo:** https://amurlaniakea.github.io/espectro-luz-visible/

![Espectro Electromagnético y Luz Visible — captura de la web / web screenshot / capture du site](docs/captura.png)

[Español](#español) · [English](#english) · [Français](#français)

## Español

Simulador educativo, visual y **sin dependencias** (HTML, CSS y JavaScript planos) para docencia sobre el espectro electromagnético y la luz visible. Interfaz en español, inglés y francés, con modo oscuro por defecto y modo claro.

### Contenido
- **Conversor λ · f · E**: a partir de cualquiera de las tres magnitudes calcula las otras dos, la región del espectro y el color (HEX) si es visible. Usa c = λ·f y E = h·f.
- **Espectro visible** con los siete tramos de color (380–750 nm).
- **Prisma y dispersión**: la luz blanca se abre en colores según n(λ) (modelo de Cauchy aproximado de vidrio BK7; la dispersión se amplía ×8 para verla).
- **Espectros atómicos**: líneas de emisión y absorción de H, He, Li, Ne, Na, Mg, Ca, Cu, Zn, Cd, Ba y Hg, y cabezas de banda moleculares (C₂ de Swan, CN violeta, CH, N₂⁺).
- **Corrimiento al rojo cosmológico (z)**: λ_obs = λ_emit·(1+z), tamaño relativo del universo, tiempo de retrospección (ΛCDM plano simplificado: H0 = 70 km/s/Mpc, Ωm = 0,3, ΩΛ = 0,7) y gráficas.
- **Guía para estudiantes y profesorado** con explicaciones y actividades de aula.

### Uso local
```
python3 -m http.server 8000
```
Abre http://localhost:8000. También funciona abriendo `index.html` directamente.

### Pruebas
```
node --test tests/*.test.js
```
Requiere Node.js 22 o superior. Verifican licencia SPDX, autoría, idiomas, la lógica física y el workflow de Pages.

### Notas de rigor
- Las regiones usan la convención habitual: radio > 1 m, microondas 1 mm–1 m, infrarrojo 750 nm–1 mm, visible ≈ 380–750 nm, ultravioleta 10–380 nm, rayos X 0,01–10 nm, gamma < 0,01 nm.
- Las longitudes de onda de los espectros atómicos son en aire y proceden de las líneas fuertes y persistentes del visible del NIST Handbook; no se representan intensidades relativas. Para las moléculas se marcan cabezas de banda (degradadas hacia el violeta) tomadas de la literatura secundaria citada abajo; conviene contrastarlas con Pearse y Gaydon o con el NIST antes de uso científico.
- Los colores son una aproximación visual (algoritmo de conversión λ→RGB), no una medida colorimétrica.
- El valor de H0 se mide entre ≈ 67 y 73 km/s/Mpc según el método (tensión de Hubble); aquí se usa 70 con fines didácticos.

## English

Educational, highly visual, **dependency-free** simulator (plain HTML, CSS and JavaScript) for teaching the electromagnetic spectrum and visible light. The interface is available in Spanish, English and French, with a dark theme by default and a light theme.

### Features
- **λ · f · E converter**: from any one quantity it computes the other two, the spectrum region and the colour (HEX) when visible, using c = λ·f and E = h·f.
- **Visible spectrum** with its seven colour bands (380–750 nm).
- **Prism and dispersion**: white light fans out according to n(λ) (approximate BK7 Cauchy model; dispersion is magnified ×8 for visibility).
- **Atomic spectra**: emission and absorption lines of H, He, Li, Ne, Na, Mg, Ca, Cu, Zn, Cd, Ba and Hg, and molecular band heads (Swan C₂, violet CN, CH, N₂⁺).
- **Cosmological redshift (z)**: λ_obs = λ_emit·(1+z), relative size of the universe, lookback time (simplified flat ΛCDM: H0 = 70 km/s/Mpc, Ωm = 0.3, ΩΛ = 0.7) and charts.
- **Guide for students and teachers** with explanations and classroom activities.

### Run locally
```
python3 -m http.server 8000
```
Open http://localhost:8000. Opening `index.html` directly also works.

### Tests
```
node --test tests/*.test.js
```
Requires Node.js 22 or later. They check the SPDX licence, authorship, languages, the physics logic and the Pages workflow.

### Notes on rigour
- Regions follow the usual convention: radio > 1 m, microwaves 1 mm–1 m, infrared 750 nm–1 mm, visible ≈ 380–750 nm, ultraviolet 10–380 nm, X-rays 0.01–10 nm, gamma < 0.01 nm.
- Atomic-spectra wavelengths are air wavelengths taken from the strong and persistent visible lines in the NIST Handbook; relative intensities are not shown. For molecules, band heads (shaded toward violet) come from the secondary literature cited below and should be cross-checked against Pearse & Gaydon or NIST before scientific use.
- Colours are a visual approximation (λ→RGB conversion), not a colorimetric measurement.
- H0 is measured between ≈ 67 and 73 km/s/Mpc depending on the method (Hubble tension); 70 is used here for teaching purposes.

## Français

Simulateur éducatif, très visuel et **sans dépendances** (HTML, CSS et JavaScript purs) pour enseigner le spectre électromagnétique et la lumière visible. Interface en espagnol, anglais et français, thème sombre par défaut et thème clair.

### Contenu
- **Convertisseur λ · f · E** : à partir de l'une des trois grandeurs, il calcule les deux autres, la région du spectre et la couleur (HEX) si elle est visible, avec c = λ·f et E = h·f.
- **Spectre visible** avec ses sept bandes de couleur (380–750 nm).
- **Prisme et dispersion** : la lumière blanche s'étale selon n(λ) (modèle de Cauchy approché du verre BK7 ; dispersion amplifiée ×8 pour la visibilité).
- **Spectres atomiques** : raies d'émission et d'absorption de H, He, Li, Ne, Na, Mg, Ca, Cu, Zn, Cd, Ba et Hg, et têtes de bande moléculaires (C₂ de Swan, CN violet, CH, N₂⁺).
- **Décalage vers le rouge cosmologique (z)** : λ_obs = λ_émise·(1+z), taille relative de l'univers, temps de regard en arrière (ΛCDM plat simplifié : H0 = 70 km/s/Mpc, Ωm = 0,3, ΩΛ = 0,7) et graphiques.
- **Guide pour élèves, étudiants et enseignants** avec explications et activités en classe.

### Utilisation locale
```
python3 -m http.server 8000
```
Ouvrez http://localhost:8000. Ouvrir directement `index.html` fonctionne aussi.

### Tests
```
node --test tests/*.test.js
```
Nécessite Node.js 22 ou supérieur. Ils vérifient la licence SPDX, la paternité, les langues, la logique physique et le workflow Pages.

### Notes de rigueur
- Les régions suivent la convention usuelle : radio > 1 m, micro-ondes 1 mm–1 m, infrarouge 750 nm–1 mm, visible ≈ 380–750 nm, ultraviolet 10–380 nm, rayons X 0,01–10 nm, gamma < 0,01 nm.
- Les longueurs d'onde des spectres atomiques sont dans l'air, tirées des raies fortes et persistantes du visible du NIST Handbook ; les intensités relatives ne sont pas représentées. Pour les molécules, on marque des têtes de bande (dégradées vers le violet) issues de la littérature secondaire citée ci-dessous, à recouper avec Pearse et Gaydon ou le NIST avant tout usage scientifique.
- Les couleurs sont une approximation visuelle (conversion λ→RVB), non une mesure colorimétrique.
- H0 est mesuré entre ≈ 67 et 73 km/s/Mpc selon la méthode (tension de Hubble) ; 70 est utilisé ici à des fins pédagogiques.

## Fuentes · Sources
- Tiesinga, E. et al. (2021). CODATA recommended values of the fundamental physical constants: 2018. *Rev. Mod. Phys.* 93, 025010. https://doi.org/10.1103/RevModPhys.93.025010
- Sansonetti, J. E. y Martin, W. C. (2005). Handbook of Basic Atomic Spectroscopic Data. *J. Phys. Chem. Ref. Data* 34, 1559. https://doi.org/10.1063/1.1800011
- Kramida, A. et al. NIST Atomic Spectra Database. https://physics.nist.gov/asd
- Herzberg, G. (1950). *Molecular Spectra and Molecular Structure I: Spectra of Diatomic Molecules*. Van Nostrand.
- Pearse, R. W. B. y Gaydon, A. G. *The Identification of Molecular Spectra*. Chapman & Hall.
- Cabezas de banda de C₂, CN, CH y N₂⁺ (consultadas en literatura secundaria): arXiv:2611.16291 (Hayabusa2, C₂ Swan, CH y CN); Studia UBB Chemia, espectroscopia de plasma Ar/CH₄.
- ISO 21348:2007. Space environment (natural and artificial) — Process for determining solar irradiances.
- Hubble, E. (1929). A relation between distance and radial velocity among extra-galactic nebulae. *PNAS* 15(3), 168–173. https://doi.org/10.1073/pnas.15.3.168
- Planck Collaboration (2020). Planck 2018 results. VI. Cosmological parameters. *A&A* 641, A6. https://doi.org/10.1051/0004-6361/201833910
- Riess, A. G. et al. (2022). A comprehensive measurement of the local value of the Hubble constant. *ApJL* 934, L7. https://doi.org/10.3847/2041-8213/ac5c5b

## Licencia · License · Licence

AGPL-3.0-or-later. Ver / See / Voir [LICENSE](LICENSE).

© Pedro Sordo Martínez <amurlaniakea@gmail.com> · [github.com/amurlaniakea](https://github.com/amurlaniakea) · [dev.to/magopredator](https://dev.to/magopredator)

*«Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»* — **MagoPredator** SPAIN
