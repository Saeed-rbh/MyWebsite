// Characterization methods, principles and available dissertation evidence.
export const metrologyArticle = {
  "title": "How do we characterize 2D materials?",
  "seoTitle": "How do we characterize 2D materials? | Saeed Arabha",
  "description": "How do we study atomically thin materials? A plain-language guide to six instruments, what they measure, and what my thesis results show.",
  "intro": "Making thin sheets is only the beginning. How much material did we collect? How thin is it? Did its structure survive? Follow six measurement methods from the first question to the evidence.",
  "sections": [
    {
      "id": "why-measure",
      "number": "01",
      "nav": "Why characterize?",
      "title": "What do we need to know about a 2D material?",
      "paragraphs": [
        "A 2D material is made of extremely thin sheets: a single layer, or a small stack of layers, of atoms. Separating these layers from a thicker crystal is called exfoliation. But after making the material, how do we know what we have?",
        "We need to measure it. How wide are the sheets? How thick? Have their atoms kept the same bonds and arrangement? Characterization means answering these questions. Metrology is the science of measurement: checking our instruments, choosing samples that fairly represent the material, and understanding how precise our answers are.",
        "No single instrument answers everything. In this guide, each method adds one piece of evidence. I explain the idea first, then show results from my thesis on graphene, hexagonal boron nitride (h-BN) and molybdenum disulfide (MoS₂), where available."
      ],
      "source": 0,
      "highlights": [
        "extremely thin sheets",
        "science of measurement",
        "No single instrument answers everything"
      ],
      "handoff": {
        "to": "instrument-guide",
        "text": "Start with the property you want to measure."
      }
    },
    {
      "id": "instrument-guide",
      "number": "02",
      "nav": "Choose a method",
      "title": "One sample. Six questions.",
      "paragraphs": [
        "Imagine a bottle of liquid containing tiny flakes. Scientists call this a dispersion. A darker bottle might contain more material, but appearance alone cannot tell us whether the flakes are thin, thick, clumped together or damaged.",
        "Our story starts with how much material is in the liquid. We then look at the sheets, measure their height, examine the wider surface, and check their chemistry and atomic vibrations. You can follow the story in order or jump to a question below. In the lab, the order depends on the sample."
      ],
      "source": 1,
      "highlights": [
        "appearance alone cannot tell us",
        "chemistry and atomic vibrations"
      ],
      "handoff": {
        "to": "concentration",
        "text": "First, how much material did we collect?"
      }
    },
    {
      "id": "concentration",
      "number": "03",
      "nav": "UV–Vis",
      "title": "UV–Vis spectrophotometer",
      "method": "uv-vis",
      "paragraphs": [
        "Before comparing two batches, we need to know how much solid each contains. UV–Vis, short for ultraviolet–visible, measures how light passes through the liquid. With a suitable reference measurement, it gives a quick estimate of concentration: the mass of solid in a given volume of liquid."
      ],
      "resultParagraphs": [
        "I first dried a known volume of each dispersion and weighed the solid left behind. This gave a concentration I could use as a reference. I then diluted the liquid by known amounts and measured how much light passed through each sample.",
        "That comparison is called calibration: connecting an instrument reading to a known quantity. Each material needed its own calibration. The curves below show how I linked the optical signal to concentration.",
        "Concentration tells us how much solid is in each litre. To find the total collected mass, we also need the liquid volume. To calculate the fraction recovered, we compare that mass with the amount of starting material. None of these numbers, by itself, tells us how many sheets are a single atomic layer."
      ],
      "source": 0,
      "highlights": [
        "mass of solid in a given volume of liquid",
        "connecting an instrument reading to a known quantity",
        "None of these numbers, by itself, tells us how many sheets are a single atomic layer",
        "absorption and light scattered out of the detected beam"
      ],
      "handoff": {
        "to": "see-the-sheets",
        "text": "We know how much solid is dispersed. Does it form sheets?"
      },
      "technicalDetails": [
        "The calibrated Beer–Lambert form is A = αcl: A = log₁₀(I₀/I) is the blank-corrected optical attenuation, α the mass extinction coefficient at the chosen wavelength, c the mass concentration and l the optical path length. In a nanosheet dispersion, this apparent absorbance includes absorption and light scattered out of the detected beam. Use consistent units and the validated linear calibration range, then correct for dilution.",
        "Calibration wavelengths: 300 nm for h-BN, 600 nm for graphene and 672 nm for MoS₂. The dry-mass measurement assumes that any other residue left after drying has been accounted for. It measures total recovered solids, not a separately measured single-layer or few-layer portion."
      ]
    },
    {
      "id": "see-the-sheets",
      "number": "04",
      "nav": "TEM / STEM / HRTEM",
      "title": "TEM, STEM and HRTEM",
      "method": "tem",
      "paragraphs": [
        "Knowing how much solid we collected does not tell us its shape. Did we separate broad sheets, or mostly make small chunks? Electron microscopes let us see individual flakes and, at higher resolution, examine the repeating arrangement of atoms in small regions."
      ],
      "resultParagraphs": [
        "The graphene images showed broad sheets with folds and wrinkles. The h-BN sheets looked more elongated, while MoS₂ appeared as compact, plate-like flakes. The higher-resolution images also showed repeating atomic structure in small regions of all three materials.",
        "For scale, a circle with the same area as one selected graphene flake would be about 717 nanometres across—less than one thousandth of a millimetre.",
        "These images show that sheets are present. They do not tell us the typical size of every flake in the bottle. That would require measuring many flakes from different parts of the sample. Seeing ordered atoms in one region also does not prove that every sheet is free of defects."
      ],
      "source": 0,
      "highlights": [
        "repeating arrangement of atoms",
        "broad sheets with folds and wrinkles",
        "717 nanometres across",
        "do not tell us the typical size of every flake in the bottle"
      ],
      "handoff": {
        "to": "afm-thickness",
        "text": "We can see the sheets. How thick are they?"
      },
      "technicalDetails": [
        "For selected flakes, the projected area—the area seen in the image—was approximately 0.404 µm² for graphene and 0.234 µm² for MoS₂. A circle with the same area as the selected graphene flake would be about 717 nm across. The selected h-BN flake had an aspect ratio of 2.84, meaning it was about 2.84 times as long as it was wide. These are individual examples, not averages of the whole batch.",
        "HRTEM image contrast can reveal local lattice features. A fast Fourier transform (FFT) is a mathematical analysis of repeating patterns in an image; it is different from a separately recorded electron-diffraction pattern. Both can help investigate local atomic order."
      ]
    },
    {
      "id": "afm-thickness",
      "number": "05",
      "nav": "AFM",
      "title": "Atomic force microscope (AFM)",
      "method": "afm",
      "paragraphs": [
        "A wide flake can still be a thick stack. An atomic force microscope adds the missing height measurement. It follows the surface of a flake placed on a flat support, helping us work out how thin the flake is."
      ],
      "resultParagraphs": [],
      "roleBadge": "Complementary spatial check",
      "spatialNote": "TEM shows a flake's width from above, leaving stack height unknown. AFM closes that geometric gap by tracing physical steps across a substrate—while reminding us that trapped solvent or cantilever-tip width can inflate apparent thickness. In my thesis workflow, vertical thinning across the batch was instead tracked optically and via Raman shifts alongside TEM morphology.",
      "source": 1,
      "highlights": [
        "missing height measurement",
        "work out how thin the flake is",
        "vertical thinning across the batch"
      ],
      "handoff": {
        "to": "sem-morphology",
        "text": "How are those flakes spread across a surface?"
      }
    },
    {
      "id": "sem-morphology",
      "number": "06",
      "nav": "SEM",
      "title": "Scanning electron microscope (SEM)",
      "method": "sem",
      "paragraphs": [
        "Now step back from a single flake. Are the sheets spread across a surface or gathered in clumps? A scanning electron microscope helps us explore these patterns and compare starting powders with the material left after processing."
      ],
      "resultParagraphs": [],
      "roleBadge": "Complementary spatial check",
      "spatialNote": "Before trusting nanometer-scale lattice fringes, SEM zooms out to ask whether flakes spread evenly across a collector or restacked into micrometer-wide agglomerates. My dissertation discusses SEM contextually from the literature while drawing Chapter 7 morphological conclusions directly from TEM, STEM, and HRTEM.",
      "source": 5,
      "highlights": [
        "spread across a surface or gathered in clumps",
        "compare starting powders with the material left after processing",
        "Chapter 7 morphological conclusions"
      ],
      "handoff": {
        "to": "check-the-chemistry",
        "text": "The shape is visible. Has the chemistry changed?"
      }
    },
    {
      "id": "check-the-chemistry",
      "number": "07",
      "nav": "XPS",
      "title": "X-ray photoelectron spectrometer (XPS)",
      "method": "xps",
      "paragraphs": [
        "A sheet can keep its shape while its surface chemistry changes. Have new bonds formed, perhaps involving oxygen? X-ray photoelectron spectroscopy helps identify which elements are near the surface and how they are chemically bonded."
      ],
      "resultParagraphs": [
        "The strongest signals still matched the main bonding patterns of the starting materials. In other words, the surfaces largely kept their original chemical identity after processing.",
        "There were smaller changes too. h-BN processed with air showed stronger oxygen-related signals than h-BN processed with helium. Graphene also showed some changes associated with edges and oxygen. MoS₂ showed small oxide-related signals, but air did not consistently give the largest change.",
        "We cannot blame all of the oxygen signal on the gas used during processing. Newly exposed edges can also react while the material is collected in liquid, dried or stored. XPS measures the surface as it is when we test it, including that history."
      ],
      "source": 0,
      "highlights": [
        "which elements are near the surface and how they are chemically bonded",
        "largely kept their original chemical identity",
        "mainly 2H product"
      ],
      "handoff": {
        "to": "read-the-vibrations",
        "text": "What can light tell us about vibrating atoms?"
      },
      "technicalDetails": [
        "The fitted spectra were dominated by graphitic carbon for graphene, B–N bonding for h-BN, and Mo–S and sulfide signals for MoS₂. These assignments describe the main chemical environments near the surface, not long-range crystal order.",
        "For MoS₂, no clear extra pair of lower-binding-energy Mo peaks associated with the 1T structure was resolved. This supported a mainly 2H product—the usual semiconducting structure—within the sensitivity of the measurement and the limits of peak fitting. It does not rule out a small undetected contribution from another structure."
      ]
    },
    {
      "id": "read-the-vibrations",
      "number": "08",
      "nav": "Raman",
      "title": "Raman spectrometer",
      "method": "raman",
      "paragraphs": [
        "We have examined the shape and surface chemistry. Now we ask how the atoms vibrate. Raman spectroscopy measures a pattern of vibrations that helps identify the material and can reveal changes associated with thinning, edges or damage."
      ],
      "resultParagraphs": [
        "Graphene kept its characteristic G and 2D peaks—the named features in its Raman spectrum. Its D peak became stronger. That can happen when sheets have more exposed edges or more defects, so a stronger D peak alone does not prove damage inside the sheets.",
        "The shape and relative strength of the graphene peaks were consistent with sheets containing several layers, rather than mostly single layers. h-BN also kept its characteristic vibrational peak.",
        "For MoS₂, I followed the gap between two peaks. That gap became smaller in the higher-speed centrifuge fractions shown below. Alongside the other measurements, this supported a greater share of thinner sheets. It did not give an exact layer count for every flake."
      ],
      "source": 0,
      "highlights": [
        "stronger D peak alone does not prove damage inside the sheets",
        "greater share of thinner sheets",
        "26.21 cm⁻¹ for bulk material to 23.51 cm⁻¹"
      ],
      "technicalDetails": [
        "The graphene 2D-band widths were approximately 73–79 cm⁻¹. Together with the reported peak-intensity ratios, they supported few-layer or multilayer graphene-rich sheets rather than a mainly single-layer product. The h-BN E₂g peak remained near 1366–1368 cm⁻¹.",
        "For MoS₂, Δ = A₁g − E₂g¹ is the separation between an out-of-plane and an in-plane vibration, using the bulk-mode names in the thesis. In the air-processed series, the reported separation decreased from 26.21 cm⁻¹ for bulk material to 23.51 cm⁻¹ for the 4500 rpm fraction. The unit cm⁻¹ expresses Raman shift, a measure of the change in light energy.",
        "The centrifuge separates the dispersion into fractions by spinning it. Here rpm means revolutions per minute and labels the experimental conditions. Speed alone is not a universal size or thickness cutoff: rotor radius, spinning time and liquid conditions also matter. Strain, electrical charge and temperature can also change Raman peaks, so peak separation alone does not give an exact layer count."
      ]
    }
  ],
  "sources": [
    {
      "title": "Saeed Arabha, Compressible Flow Exfoliation of 2D Nanomaterials, PhD dissertation, York University, September 2026",
      "path": "../../../linkedin-graphene/extracted.txt",
      "detail": "Chapters 6–7: process optimization, recovery, microscopy, XPS and Raman characterization. Figure and table numbers refer to this dissertation."
    },
    {
      "title": "NPL: Characterisation of the structure of graphene — Good Practice Guide 145",
      "url": "https://www.npl.co.uk/resources/gpgs/graphene-structure-characterisation"
    },
    {
      "title": "Lee et al. (2010), Anomalous Lattice Vibrations of Single- and Few-Layer MoS₂",
      "url": "https://pubs.acs.org/doi/abs/10.1021/nn1003937"
    },
    {
      "title": "Backes et al. (2014), Edge and confinement effects allow in situ measurement of size and thickness of liquid-exfoliated nanosheets",
      "url": "https://www.nature.com/articles/ncomms5576"
    },
    {
      "title": "JEOL: Transmission electron microscope — instrument principles",
      "url": "https://www.jeol.com/products/science/em.php"
    },
    {
      "title": "JEOL: Scanning electron microscope — instrument principles",
      "url": "https://www.jeol.com/products/science/sem.php"
    },
    {
      "title": "JEOL: X-ray photoelectron spectroscopy — instrument principles",
      "url": "https://www.jeol.com/products/science/xps.php"
    },
    {
      "title": "HORIBA: How a Raman instrument works",
      "url": "https://www.horiba.com/aut/scientific/technologies/raman-imaging-and-spectroscopy/raman-spectrometer-presentation/"
    }
  ],
  "instruments": [
    {
      "id": "uv-vis",
      "name": "UV–Vis spectrophotometer",
      "question": "How much solid is in the liquid?",
      "howItWorks": "Light of a selected wavelength passes through a small transparent cell called a cuvette. A detector measures how much gets through and compares it with the same liquid without flakes. The flakes absorb some light and scatter some away from the detector.",
      "output": "A graph of how strongly the sample reduces the detected light at different wavelengths. A calibration using known concentrations lets us estimate the concentration of an unknown sample.",
      "limitation": "More concentrated liquid often lets less light through, but flake size and clumping also change the reading. Compare similar samples within the calibrated range. A darker liquid does not automatically mean thinner sheets.",
      "highlights": [
        "absorb some light and scatter some away",
        "A darker liquid does not automatically mean thinner sheets"
      ],
      "thesisRole": "Used with gravimetric calibration in Chapter 6; MoS₂ spectral features also provided literature-calibrated size and thickness indicators.",
      "source": 0,
      "why": "Before comparing two batches, we need to know how much solid each contains. UV–Vis, short for ultraviolet–visible, measures how light passes through the liquid. With a suitable reference measurement, it gives a quick estimate of concentration: the mass of solid in a given volume of liquid.",
      "illustration": {
        "src": "/images/metrology/device-uv-vis-principle-v1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "A benchtop UV–Vis instrument and an optical path through a wavelength selector, nanosheet suspension cuvette and detector.",
        "caption": "Conceptual teaching illustration, not the apparatus used in my thesis. Dimensions, colours and component layouts are simplified. Read I₀ as the solvent-blank reference and I as the sample transmission. The wavelength selector represents an optical subsystem, not a literal coloured plate. Scattered light and the reference measurement are omitted."
      },
      "principleSources": [
        3
      ]
    },
    {
      "id": "tem",
      "name": "TEM, STEM and HRTEM",
      "question": "Did we make sheets, and are atoms still locally ordered?",
      "howItWorks": "A beam of electrons passes through a very thin sample. In transmission electron microscopy (TEM), electromagnetic lenses form an enlarged image. Scanning transmission electron microscopy (STEM) scans a tightly focused beam across the sample, building the image point by point. High-resolution TEM (HRTEM) is a way of using TEM to see features linked to the repeating atomic structure.",
      "output": "Images that reveal flake shape, size, folds and edges. High-resolution images can also show repeating patterns in small regions of the crystal.",
      "limitation": "Only a small part of the batch reaches the microscope grid. Overlapping flakes, sample preparation and damage from the electron beam can affect the image. Brightness alone does not tell us an exact number of layers.",
      "highlights": [
        "passes through a very thin sample",
        "Brightness alone does not tell us an exact number of layers"
      ],
      "thesisRole": "Chapter 7, Figures 7.1–7.4 and Table 7.1: morphology, local lattice preservation and representative dimensions.",
      "source": 0,
      "why": "Knowing how much solid we collected does not tell us its shape. Did we separate broad sheets, or mostly make small chunks? Electron microscopes let us see individual flakes and, at higher resolution, examine the repeating arrangement of atoms in small regions.",
      "illustration": {
        "src": "/images/metrology/device-tem-principle-v1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "A TEM instrument and vertical column cutaway showing electrons passing through a thin specimen to a detector below.",
        "caption": "Conceptual teaching illustration, not the apparatus used in my thesis. Dimensions, colours and component layouts are simplified. The column combines the shared transmission principle with a focused scanning probe. TEM and STEM use different illumination and detector arrangements; HRTEM is an imaging mode. This is a conceptual overview, not a lens ray diagram."
      },
      "principleSources": [
        4
      ]
    },
    {
      "id": "afm",
      "name": "Atomic force microscope (AFM)",
      "question": "How high is the flake above its support?",
      "howItWorks": "A very sharp tip on a flexible arm, called a cantilever, moves across the surface. A laser reflects off the arm onto a light sensor, revealing its motion. The instrument adjusts the vertical position to keep the tip–surface interaction steady, and uses those adjustments to build a height map.",
      "output": "A map of surface height. A line drawn across the map shows the step from the bare support to the top of a flake.",
      "limitation": "Water or residue under a flake can make it appear taller. The support and instrument settings matter too, and the tip can make narrow features look wider. Measured height needs careful checking before we turn it into a layer count.",
      "highlights": [
        "reflects off the arm onto a light sensor",
        "Water or residue under a flake can make it appear taller"
      ],
      "thesisRole": "Complementary method included to explain individual-flake height measurement; no original Chapter 7 AFM dataset is presented here.",
      "source": 1,
      "why": "A wide flake can still be a thick stack. An atomic force microscope adds the missing height measurement. It follows the surface of a flake placed on a flat support, helping us work out how thin the flake is.",
      "illustration": {
        "src": "/images/metrology/device-afm-principle-v1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "AFM schematic showing a laser reflecting off a scanning cantilever onto a photodiode as its tip probes a flake.",
        "caption": "Conceptual teaching illustration, not the apparatus used in my thesis. Dimensions, colours and component layouts are simplified. The laser detects cantilever motion; it does not measure the flake directly. The feedback controller and vertical scanner are omitted. The small height-profile sketch is illustrative, not experimental data."
      },
      "principleSources": [
        1
      ]
    },
    {
      "id": "sem",
      "name": "Scanning electron microscope (SEM)",
      "question": "Are the flakes spread out or clumped together?",
      "howItWorks": "A narrow electron beam sweeps across the sample. It releases low-energy electrons from near the surface, called secondary electrons. A detector collects them, and the instrument builds an image from the signal at each beam position. Other detectors can collect electrons scattered back from the sample.",
      "output": "Images of surface features: particle shapes, clumps, gaps and how material covers a support.",
      "limitation": "The image does not directly count atomic layers or identify chemical bonds. Electrical charge can build up on insulating samples such as h-BN and distort the image. The electron beam and any coating added for imaging can also affect what we see.",
      "highlights": [
        "secondary electrons",
        "does not directly count atomic layers or identify chemical bonds"
      ],
      "thesisRole": "Complementary technique explained for readers; the dissertation includes SEM in its literature discussion. My Chapter 7 morphology conclusions use TEM/STEM/HRTEM.",
      "source": 5,
      "why": "Now step back from a single flake. Are the sheets spread across a surface or gathered in clumps? A scanning electron microscope helps us explore these patterns and compare starting powders with the material left after processing.",
      "illustration": {
        "src": "/images/metrology/device-sem-principle-v1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "An SEM instrument and scanning electron column; secondary electrons leave the sample surface toward a detector at the side.",
        "caption": "Conceptual teaching illustration, not the apparatus used in my thesis. Dimensions, colours and component layouts are simplified. The side detector illustrates secondary-electron imaging. Backscattered-electron detectors are not shown; the curved arrows indicate signal collection, not calculated electron trajectories."
      },
      "principleSources": [
        5
      ]
    },
    {
      "id": "xps",
      "name": "X-ray photoelectron spectrometer (XPS)",
      "question": "Has the surface chemistry changed?",
      "howItWorks": "X-rays knock electrons out of the sample. The instrument measures the energy of those electrons to work out how tightly they were bound. Different elements and bonding environments leave different patterns of peaks in the resulting graph.",
      "output": "A spectrum: a graph showing how many electrons are detected at different energies. Its peaks help identify elements near the surface and the chemical states they are in.",
      "limitation": "Peaks can overlap, so separating them requires assumptions. Charge building up on the sample can shift their positions. Small amounts of a substance may go undetected, and handling or storage can change the surface before it is measured.",
      "highlights": [
        "energy of those electrons",
        "handling or storage can change the surface"
      ],
      "thesisRole": "Chapter 7, Figures 7.5–7.14: retention of dominant bonding environments and moderate surface or edge modification.",
      "source": 0,
      "why": "A sheet can keep its shape while its surface chemistry changes. Have new bonds formed, perhaps involving oxygen? X-ray photoelectron spectroscopy helps identify which elements are near the surface and how they are chemically bonded.",
      "illustration": {
        "src": "/images/metrology/device-xps-principle-v1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "XPS schematic showing incident X-rays ejecting photoelectrons from a layered sample into an energy analyzer.",
        "caption": "Conceptual teaching illustration, not the apparatus used in my thesis. Dimensions, colours and component layouts are simplified. The arrows show photoelectrons entering the analyzer. Electron optics, the curved energy-selecting trajectory and the detector inside the analyzer are omitted. The layered sample is generic."
      },
      "principleSources": [
        6
      ]
    },
    {
      "id": "raman",
      "name": "Raman spectrometer",
      "question": "What do the atoms’ vibrations tell us?",
      "howItWorks": "A laser shines on the sample. Most scattered light keeps the same energy, but a tiny fraction gains or loses energy through interactions with atomic vibrations. A filter removes the much stronger unchanged light, allowing the instrument to measure the small energy shifts.",
      "output": "A graph with peaks associated with different vibrations. The positions, widths and relative strengths of these peaks help us compare materials and detect changes.",
      "limitation": "Layer number is only one influence. Edges, defects, stretching of the crystal, electrical charge and heating by the laser can also change the peaks. We compare several features under similar conditions and check them against other measurements.",
      "highlights": [
        "tiny fraction gains or loses energy through interactions with atomic vibrations",
        "Edges, defects, stretching of the crystal, electrical charge and heating by the laser can also change the peaks"
      ],
      "thesisRole": "Chapter 7, Figures 7.15–7.17: graphene D/G/2D bands, the h-BN E₂g mode and MoS₂ mode separation.",
      "source": 0,
      "why": "We have examined the shape and surface chemistry. Now we ask how the atoms vibrate. Raman spectroscopy measures a pattern of vibrations that helps identify the material and can reveal changes associated with thinning, edges or damage.",
      "illustration": {
        "src": "/images/metrology/device-raman-principle-v1.webp",
        "width": 1536,
        "height": 1024,
        "alt": "Raman microscope schematic showing laser excitation on a 2D flake and scattered light passing through a filter.",
        "caption": "Conceptual teaching illustration, not the apparatus used in my thesis. Dimensions, colours and component layouts are simplified. The coloured paths distinguish excitation and collected light; they do not specify actual wavelengths or a complete optical ray trace. The filter rejects the strong Rayleigh signal. Atomic arrows are symbolic, not a material-specific vibrational mode."
      },
      "principleSources": [
        2,
        7
      ]
    }
  ],
  "results": [
    {
      "title": "MoS₂ Raman thinning trend",
      "quantity": "A₁g − E₂g¹ separation",
      "unit": "cm⁻¹",
      "data": [
        {
          "sample": "Bulk precursor",
          "value": 26.21
        },
        {
          "sample": "1500 rpm fraction",
          "value": 26.01
        },
        {
          "sample": "3000 rpm fraction",
          "value": 24.28
        },
        {
          "sample": "4500 rpm fraction",
          "value": 23.51
        }
      ],
      "source": 0,
      "locator": "Figure 7.17(a), Table 7.13",
      "interpretation": "Lower separation supports thinner/few-layer enrichment; these are reported peak separations, not direct layer counts. Table 7.13 does not report measurement uncertainties."
    },
    {
      "title": "Cumulative graphene recovery",
      "value": 316,
      "unit": "mg",
      "feedMass": 1,
      "feedMassUnit": "g",
      "recoveryPercent": 31.6,
      "source": 0,
      "locator": "Chapter 6, Figure 6.11 and accompanying discussion",
      "interpretation": "Cumulative recovered mass across three CFE passes with sediment recycling, relative to the original feed."
    }
  ],
  "calibrationCurves": [
    {
      "id": "hbn",
      "label": "h-BN",
      "wavelength": 300,
      "epsilon": 1804,
      "marker": "diamond",
      "plotColor": "#1b698c",
      "uiColor": "#8bc6bd",
      "linearMax": 0.19
    },
    {
      "id": "mos2",
      "label": "MoS₂",
      "wavelength": 672,
      "epsilon": 1541,
      "marker": "square",
      "plotColor": "#c51b1b",
      "uiColor": "#e9b594",
      "linearMax": 0.17
    },
    {
      "id": "graphene",
      "label": "Graphene",
      "wavelength": 600,
      "epsilon": 1282,
      "marker": "circle",
      "plotColor": "#24292f",
      "uiColor": "#f0dccb",
      "linearMax": 0.17
    }
  ],
  "evidenceMatrix": [
    {
      "id": "graphene",
      "material": "Graphene",
      "formula": "C",
      "yield": "Calibrated at 600 nm (ε = 1282 L g⁻¹ m⁻¹) · 316 mg recovered from 1 g feed (31.6% cumulative across 3 CFE passes, Fig. 6.11).",
      "morphology": "Broad folded sheets (~0.404 µm², ~717 nm eq. diameter) with local hexagonal FFT order (Fig. 7.1).",
      "chemistry": "Dominant graphitic C–C retained alongside edge/oxygen-related features.",
      "vibrations": "G & 2D (~73–79 cm⁻¹ width, few/multilayer) retained; higher D band from edges + disorder (Fig. 7.15).",
      "openQuestions": "Selected TEM/Raman spots do not establish a batch-wide monolayer percentage."
    },
    {
      "id": "hbn",
      "material": "h-BN",
      "formula": "BN",
      "yield": "Calibrated at 300 nm (ε = 1804 L g⁻¹ m⁻¹) via gravimetric dry-mass reference (Fig. 6.7).",
      "morphology": "Elongated sheets (~2.84 aspect ratio) with preserved local lattice fringes (Fig. 7.3).",
      "chemistry": "Dominant B–N bonding preserved; stronger oxygen signal after Air-CFE than He-CFE.",
      "vibrations": "Characteristic E₂g peak preserved near 1366–1368 cm⁻¹ across conditions (Fig. 7.16).",
      "openQuestions": "Post-processing air/liquid exposure contributes to surface oxygen alongside carrier gas."
    },
    {
      "id": "mos2",
      "material": "MoS₂",
      "formula": "MoS₂",
      "yield": "Calibrated at 672 nm (ε = 1541 L g⁻¹ m⁻¹) to compare dispersed fractions (Fig. 6.7).",
      "morphology": "Compact plate-like flakes (~0.234 µm²) with crisp crystalline planes (Fig. 7.2).",
      "chemistry": "2H Mo–S doublet preserved without resolved 1T peaks; minor oxide signal (Fig. 7.13).",
      "vibrations": "Δ = A₁g − E₂g¹ narrows from 26.21 → 23.51 cm⁻¹ at 4500 rpm, supporting thinner-sheet enrichment (Fig. 7.17).",
      "openQuestions": "Peak separation tracks thinning enrichment rather than exact per-flake layer counts."
    }
  ],
  "takeaways": [
    "Start with a question, then choose the instrument that can answer it.",
    "Keep the illustration and the evidence separate: one explains the idea; the other shows what was measured.",
    "Build a conclusion from several methods, and say clearly what the measurements leave uncertain."
  ],
  "conclusion": "My measurements tell a connected story: the collected material contained sheets, their main bonding patterns remained, and their characteristic atomic vibrations were still present. For MoS₂, the Raman results also supported a greater share of thinner sheets in some fractions. This is evidence of successful exfoliation, but it does not mean every sheet has the same thickness or is free of defects. Understanding the whole batch would require measuring more flakes and combining more evidence.",
  "conclusionHighlights": [
    "evidence of successful exfoliation",
    "measuring more flakes and combining more evidence"
  ],
  "figureDimensions": {
    "uv-vis-calibration": [750, 726],
    "graphene-tem": [1436, 528],
    "hbn-tem": [1422, 523],
    "mos2-tem": [1430, 529],
    "mos2-xps": [1440, 542],
    "graphene-raman": [1438, 789],
    "hbn-raman": [1452, 797],
    "mos2-raman": [1457, 788]
  },
  "figureAlts": {
    "uv-vis-calibration": "UV–Vis Beer–Lambert calibration curves for h-BN (300 nm), graphene (600 nm), and MoS₂ (672 nm).",
    "graphene-tem": "Dissertation STEM, TEM, and HRTEM micrographs of broad wrinkled graphene sheets with local lattice order.",
    "hbn-tem": "Dissertation STEM, TEM, and HRTEM micrographs of elongated h-BN nanosheets with preserved lattice fringes.",
    "mos2-tem": "Dissertation STEM, TEM, and HRTEM micrographs of compact plate-like MoS₂ flakes with crystal lattice planes.",
    "mos2-xps": "Fitted Mo 3d XPS spectra comparing reference, helium-CFE, and air-CFE MoS₂ showing dominant 2H Mo–S bonding.",
    "graphene-raman": "Dissertation Raman spectra of CFE graphene showing retained G and 2D bands alongside edge-related D peaks.",
    "hbn-raman": "Dissertation Raman spectra of CFE h-BN across carrier gases showing the E₂g peak near 1366–1368 cm⁻¹.",
    "mos2-raman": "Dissertation Raman spectra of MoS₂ showing A₁g–E₂g¹ peak separation narrowing at higher centrifuge speeds."
  },
  "instrumentSelectionMatrix": {
    "eyebrow": "Method selection matrix",
    "title": "Which instrument answers your question?",
    "intro": "Choose the measurement tool by the material question you need to answer, keeping each instrument's blind spot in view.",
    "caption": "Instrument selection matrix across Raman, AFM, TEM, XPS, UV–Vis, and SEM for 2D materials.",
    "columns": ["Instrument", "Question answered", "Measured signal & scale", "Key blind spot alone", "Role in this guide"],
    "rows": [
      {
        "id": "raman",
        "heading": "Raman spectroscopy",
        "jumpId": "read-the-vibrations",
        "cells": [
          "Lattice vibrations, thinning enrichment, and edges/disorder",
          "Inelastic laser shift Δν (MoS₂ Δ 26.21 → 23.51 cm⁻¹; h-BN E₂g ~1367 cm⁻¹)",
          "Strain, doping, laser heating, and flake edges alter peaks alongside layer count",
          "Original graphene, h-BN & MoS₂ spectra + thinning table (Ch. 08)"
        ]
      },
      {
        "id": "afm",
        "heading": "Atomic force microscopy (AFM)",
        "jumpId": "afm-thickness",
        "cells": [
          "Physical step height of a single flake on a flat support",
          "Cantilever deflection topography (~1 nm vertical sensitivity)",
          "Trapped solvent or residue inflates apparent thickness; tip width widens edges",
          "Complementary geometric check; no thesis dataset shown (Ch. 05)"
        ]
      },
      {
        "id": "tem",
        "heading": "TEM / STEM / HRTEM",
        "jumpId": "see-the-sheets",
        "cells": [
          "Flake morphology, folds, and local crystal lattice order",
          "Transmitted electron imaging & FFT (0.404 µm² C, 0.234 µm² MoS₂)",
          "Samples a tiny fraction of a batch; image brightness does not count layers",
          "Original STEM, TEM, and HRTEM micrographs (Ch. 04)"
        ]
      },
      {
        "id": "xps",
        "heading": "X-ray photoelectron spectroscopy (XPS)",
        "jumpId": "check-the-chemistry",
        "cells": [
          "Surface elemental identity and chemical bonding state",
          "Photoelectron binding energy (top ~5 nm: C 1s, B–N, 2H Mo–S)",
          "Overlapping peaks depend on fit assumptions; storage air can oxidize edges",
          "Original fitted MoS₂ spectra & C/h-BN comparisons (Ch. 07)"
        ]
      },
      {
        "id": "uv-vis",
        "heading": "UV–Vis spectrophotometry",
        "jumpId": "concentration",
        "cells": [
          "Dispersed solid concentration and recovered batch yield",
          "Blank-corrected Beer–Lambert attenuation (300 nm h-BN, 600 nm C, 672 nm MoS₂)",
          "Light scattering and flake size shift readings; dark liquid never proves monolayer",
          "Gravimetric calibration & 316 mg/g yield payoff (Ch. 03)"
        ]
      },
      {
        "id": "sem",
        "heading": "Scanning electron microscopy (SEM)",
        "jumpId": "sem-morphology",
        "cells": [
          "Wide-area dispersion vs. restacked agglomerates",
          "Secondary-electron surface topography (µm field of view)",
          "Cannot directly resolve atomic layer counts or bonding; insulators charge",
          "Literature scope context; morphology uses TEM (Ch. 06)"
        ]
      }
    ],
    "links": [
      { "to": "/Graphene", "label": "Compare graphene, graphite & GO signatures" },
      { "to": "/AcademicCV", "label": "See Python Shirley-background XPS fitting & operator credentials" },
      { "to": "/R&D-Portfolio", "label": "Review CFE process control & recovery metrics" },
      { "to": "/venture", "label": "How metrology specifications guide industrial scale-up" }
    ]
  },
  "scopeBoundaries": {
    "eyebrow": "Scope boundaries",
    "title": "Where optical screening, PL, TERS, and 4D-STEM sit",
    "text": "Rapid optical-contrast microscopy on oxidized silicon wafers often screens deposited flakes before Raman or AFM, while photoluminescence (PL) complements Raman specifically for direct-bandgap semiconducting monolayers such as single-layer MoS₂ (not zero-bandgap graphene or wide-gap h-BN under visible excitation). When sub-diffraction chemical mapping or nanoscale strain-tensor diffraction is needed beyond micro-Raman (~0.5–1 µm spot) and conventional HRTEM, specialized extensions such as tip-enhanced Raman spectroscopy (TERS), colocalized AFM–Raman, and 4D-STEM add that resolution—outside the six-instrument workflow documented in this thesis."
  }
};
