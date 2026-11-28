// Simulated Tenergy.com Data Catalog (Markets, Hero Slides, Products, Tech)
// Designed as a clean JSON-like dataset ready for headless / modern storefront migration.

window.TENERGY_DATA = {
  heroSlides: [
    {
      id: 0,
      accentWord: "Intelligent",
      restTitle: "Power Solutions",
      description:
        "Advanced engineering skills and design support allows Tenergy to provide more efficient methods of power to your applications.",
      route: "#/battery-design",
      cta: "Explore Custom Battery Design →",
      visualType: "rackmount"
    },
    {
      id: 1,
      accentWord: "Protection",
      restTitle: "Circuitry",
      description:
        "With our in house design and technical advisers, Tenergy is able to identify and develop the best solution to protect your application.",
      route: "#/power-technology",
      cta: "View BMS & PCM Architecture →",
      visualType: "pcb"
    },
    {
      id: 2,
      accentWord: "Charging",
      restTitle: "Technology",
      description:
        "No matter what your needs, Tenergy is able to provide a total charging solution that can be designed to fit your application requirements.",
      route: "#/shop?cat=Chargers",
      cta: "Browse Smart Chargers →",
      visualType: "charger"
    },
    {
      id: 3,
      accentWord: "Design",
      restTitle: "& Development",
      description:
        "Be a part of the development of your product from start to finish. Tenergy has the skills and capabilities to bring your product needs from the drawing board to reality.",
      route: "#/battery-design",
      cta: "Start Engineering Intake →",
      visualType: "blueprint"
    }
  ],

  categories: [
    {
      slug: "drone-power",
      title: "Drone Power",
      description:
        "Drone Power designed and assembled in USA with high energy density and high discharge rate capabilities.",
      bg: "linear-gradient(135deg,#dbeafe,#93c5fd)",
      specs: ["High-C LiPo & Li-Ion Packs", "25C–60C Burst Discharge", "Smart BMS Telemetry (SMBus/CAN)", "US Pack Assembly & Balancing"],
      certifications: ["UN38.3", "UL 2054", "NDAA-Friendly Options"],
      thumbType: "drone"
    },
    {
      slug: "data-management",
      title: "Data Management",
      description:
        "Uninterrupted power sources for essential information storage.",
      bg: "linear-gradient(135deg,#1e293b,#475569)",
      specs: ["1U / 2U Rackmount LiFePO4 BBU", "High-Temp Operation (up to 60°C)", "Hot-Swap Server Cache Backup", "10+ Year Float Life"],
      certifications: ["UL 1973", "UN38.3", "IEC 62619"],
      thumbType: "server"
    },
    {
      slug: "medical",
      title: "Medical",
      description:
        "Highly qualified power solutions for emergent devices and applications.",
      bg: "linear-gradient(135deg,#e0f2fe,#bae6fd)",
      specs: ["Dual-Redundant Safety PCM", "SMBus Fuel Gauge Accuracy", "Autoclavable / Sealed Enclosures", "Strict Lot Traceability"],
      certifications: ["ISO 13485", "IEC 62133", "UL 2054", "FDA-Ready Docs"],
      thumbType: "medical"
    },
    {
      slug: "consumer-electronics",
      title: "Consumer Electronics",
      description:
        "Wide variety of everyday items for today's consumer electronics market.",
      bg: "linear-gradient(135deg,#fef3c7,#fde68a)",
      specs: ["Centura & Premium NiMH AA/AAA", "18650 / 21700 Cylindrical Packs", "Microprocessor Smart Chargers", "Retail & OEM Packaging"],
      certifications: ["UL", "CE", "FCC", "RoHS"],
      thumbType: "consumer"
    },
    {
      slug: "power-backup",
      title: "Power Backup & Storage",
      description:
        "Next generation solutions for back up power sources for multiple markets.",
      bg: "linear-gradient(135deg,#e5e7eb,#9ca3af)",
      specs: ["12V / 24V / 48V LiFePO4 Modules", "2,000–4,000+ Deep Cycle Life", "Drop-In SLA Replacement", "Parallel/Series Scalable"],
      certifications: ["UL 1973", "UL 9540A Cell Data", "UN38.3"],
      thumbType: "backup"
    },
    {
      slug: "transportation",
      title: "Transportation",
      description:
        "The latest innovations on powering tomorrow's EV market.",
      bg: "linear-gradient(135deg,#f3e8ff,#d8b4fe)",
      specs: ["Light EV & Robotics Traction Packs", "Vibration-Resistant Welded Busbars", "CAN-Bus Active BMS", "IP65/IP67 Waterproof Housing"],
      certifications: ["UN38.3", "UL 2271", "ISO 9001"],
      thumbType: "ev"
    }
  ],

  products: [
    {
      sku: "30005-0",
      name: "Tenergy 18650 3.7V 2600mAh Li-Ion Cylindrical Cell (Flat Top)",
      category: "Cells & Packs",
      market: "consumer-electronics",
      chemistry: "Li-Ion",
      price: 5.99,
      bulkNote: "$4.45 ea at 100+ units",
      voltage: "3.7V",
      capacity: "2600mAh",
      specs: "Max Continuous Discharge 5.2A • UL1642 Recognized • OEM Tray Ready",
      inStock: true
    },
    {
      sku: "31018-0",
      name: "Tenergy 14.8V 5200mAh 4S1P Li-Ion Smart Pack w/ PCM",
      category: "Cells & Packs",
      market: "medical",
      chemistry: "Li-Ion",
      price: 68.50,
      bulkNote: "$54.00 ea at 50+ units",
      voltage: "14.8V",
      capacity: "5200mAh",
      specs: "Integrated TI Fuel Gauge + Overcharge/Short-Circuit PCM • IEC 62133",
      inStock: true
    },
    {
      sku: "32042-0",
      name: "Tenergy 22.2V 10000mAh 6S High-Discharge Drone LiPo Pack",
      category: "Drone Power",
      market: "drone-power",
      chemistry: "LiPo",
      price: 149.00,
      bulkNote: "Custom XT90/AS150 connectors available",
      voltage: "22.2V",
      capacity: "10000mAh",
      specs: "25C Continuous / 50C Burst • Assembled & Matched in Fremont, CA",
      inStock: true
    },
    {
      sku: "33110-0",
      name: "Tenergy 12.8V 100Ah LiFePO4 Deep-Cycle Storage Module",
      category: "Power Storage",
      market: "power-backup",
      chemistry: "LiFePO4",
      price: 389.00,
      bulkNote: "$325.00 ea for rack/fleet orders",
      voltage: "12.8V",
      capacity: "100Ah (1280Wh)",
      specs: "3000+ Cycles @ 80% DoD • Integrated 100A BMS • Drop-in SLA Size",
      inStock: true
    },
    {
      sku: "33204-0",
      name: "Tenergy 48V 30Ah 1U Rackmount Data Center BBU Module",
      category: "Power Storage",
      market: "data-management",
      chemistry: "LiFePO4",
      price: 740.00,
      bulkNote: "Enterprise OEM pricing on request",
      voltage: "48V",
      capacity: "30Ah (1440Wh)",
      specs: "CAN/RS485 Telemetry • Hot-Swappable Backplane • UL 1973",
      inStock: true
    },
    {
      sku: "01156-0",
      name: "Tenergy TN156 4-Bay Smart Universal LCD Charger (AA/AAA/C/D/9V)",
      category: "Chargers",
      market: "consumer-electronics",
      chemistry: "NiMH",
      price: 34.99,
      bulkNote: "$26.00 ea at 25+ units",
      voltage: "100-240V AC",
      capacity: "Independent Delta-V Channels",
      specs: "Backlit LCD • Bad-Cell Detection • Negative Delta-V Cutoff",
      inStock: true
    },
    {
      sku: "01267-0",
      name: "Tenergy TB6B Multi-Chemistry Balance Charger / Discharger",
      category: "Chargers",
      market: "drone-power",
      chemistry: "Multi",
      price: 49.99,
      bulkNote: "Includes multi-octopus harness",
      voltage: "1S–6S LiPo/Li-Ion / 1–15S NiMH",
      capacity: "50W / 5A Max Charge",
      specs: "Microprocessor Controlled • Storage Mode • Internal Resistance Check",
      inStock: true
    },
    {
      sku: "52014-0",
      name: "Tenergy 4S 14.8V 20A Smart Protection Circuit Module (PCM)",
      category: "BMS & PCM",
      market: "transportation",
      chemistry: "Li-Ion",
      price: 16.50,
      bulkNote: "$9.80 ea at 250+ units",
      voltage: "14.8V (4S)",
      capacity: "20A Continuous",
      specs: "Over-Voltage, Under-Voltage, Over-Current & NTC Thermal Protection",
      inStock: true
    },
    {
      sku: "10325-0",
      name: "Tenergy Centura Low Self-Discharge NiMH AA 2000mAh (8-Pack)",
      category: "Cells & Packs",
      market: "consumer-electronics",
      chemistry: "NiMH",
      price: 19.99,
      bulkNote: "85% charge retained after 1 year",
      voltage: "1.2V",
      capacity: "2000mAh",
      specs: "Pre-Charged • Up to 1,000 Recharge Cycles • Mercury/Cadmium Free",
      inStock: true
    }
  ]
};
