/* Products, services, industries, projects, news, events – content derived from gmptech.net.
   Specifications are limited to what GMP publishes on its own website. */
window.GMP = window.GMP || {};

GMP.products = [
  {
    id: 'modular-cleanroom-partitions', name: 'Modular Cleanroom Partitions', short: 'Partitions & ceilings', img: 'partitions',
    lead: 'Wall and ceiling systems used in cleanrooms worldwide, from API manufacturing to sterile manufacturing, adaptable to every cleanroom classification under current GMP guidelines.',
    items: [
      { id: 'partition-wall', name: 'Partition Wall System', img: 'partitions', desc: 'Monoblock demountable panel walls with metal frames around the periphery, installed with interconnecting metal-insert profiles. Non-combustible, non-shedding, water-resistant and fire-retardant with a particle-free surface.',
        points: ['Resistant to abrasion, chemicals, fumigation agents, steam, water and UV light', 'Good impact resistance with balanced hardness and flexibility', 'Panel surface emits no particles'],
        tags: ['Materials: PCGI, PPGI, SS-304, GRP', 'Insulation: PUF, PIR, Rockwool, Papercore honeycomb'] },
      { id: 'ceiling-system', name: 'Walkable & Non-walkable Ceilings', img: 'turnkey', desc: 'Ceiling systems that complement the partition range, available in walkable and non-walkable configurations. Self-supported "box-within-a-box" designs stand independently of the existing building structure.',
        points: ['Walkable and non-walkable options', 'Self-supported, independent of the building structure', 'Coved edges for easier cleaning'],
        tags: ['Same materials & insulation options as walls'] }
    ]
  },
  {
    id: 'metal-doorsets', name: 'Metal Doorsets', short: 'Cleanroom, fire & industrial doors', img: 'doors',
    lead: 'Metal doorsets for cleanrooms, fire-rated applications and industrial use in single and double leaf configurations, with borrowed lights, glazing, vents and louvers where required.',
    items: [
      { id: 'cleanroom-doors', name: 'Cleanroom Doorsets', img: 'doors', desc: 'Galvanised steel or SS304 doorsets for cleanroom applications, with accessories selected to be suitable for cleanroom use. Single or double leaf with removable door-over panels.',
        points: ['Galvanised steel or SS304 throughout', 'Glazing, air vents and louvers available', 'Cleanroom-suitable hardware'], tags: ['Single leaf', 'Double leaf'] },
      { id: 'fire-rated-doors', name: 'Fire-rated Doorsets', img: 'firedoors', desc: 'Fire-rated doors with fire resistance up to 2 hours, tested to BS 476 Part 20 & 22 and IS 3614 (Part 2), complete with fire-rated ironmongery from established manufacturers.',
        points: ['Up to 2 hours fire resistance', 'Certified or tested by CBRI (Roorkee), Warringtonfire (UK), UL (USA) and CE', 'Complete fire-rated ironmongery'], tags: ['BS 476 Pt 20 & 22', 'IS 3614 (Pt 2)'] }
    ]
  },
  {
    id: 'cleanroom-equipment', name: 'Cleanroom Equipment', short: 'Pass boxes, LAF, cabinets & showers', img: 'equipment',
    lead: 'Factory-tested cleanroom equipment, with metal finishing and assembly carried out in-house at GMP\'s own manufacturing units.',
    items: [
      { id: 'static-pass-box', name: 'Static Pass Box', img: 'staticpass', desc: 'Allows material transfer between classified areas with minimal personnel movement, reducing cross-contamination. Double-walled with electro-magnetic interlocking.', points: ['Double-walled construction', 'Electro-magnetic interlocking'], tags: ['Models: PT-18-18-18', 'PT-24-24-24'] },
      { id: 'dynamic-pass-box', name: 'Dynamic Pass Box', img: 'dynamicpass', desc: 'A pass box with two-stage HEPA filtration, a blower and a differential pressure gauge, providing ISO Class 5 air in the transfer chamber.', points: ['Two-stage HEPA filtration', 'Blower and differential pressure gauge', 'ISO Class 5 air'], tags: ['Models: PT-18-18-18', 'PT-24-24-24'] },
      { id: 'vlaf', name: 'Vertical Laminar Air Flow (VLAF)', img: 'vlaf', desc: 'A ceiling-suspended workstation delivering an ISO Class 5 particle-free work area through vertical HEPA-filtered airflow.', points: ['Ceiling suspended', 'Vertical HEPA-filtered airflow', 'ISO Class 5'], tags: ['HF-36-24-24', 'HF-48-24-24', 'HF-48-24-30', 'HF-48-30-30', 'HF-72-24-24'] },
      { id: 'hlaf', name: 'Horizontal Laminar Air Flow (HLAF)', img: 'hlaf', desc: 'A workstation with horizontal HEPA-filtered airflow for ISO Class 5 protection of the working zone.', points: ['Horizontal HEPA-filtered airflow', 'ISO Class 5 protection'], tags: ['HF-36-24-24', 'HF-48-24-24', 'HF-48-24-30', 'HF-48-30-30', 'HF-72-24-24'] },
      { id: 'rlaf', name: 'Reverse Laminar Air Flow (RLAF)', img: 'rlaf', desc: 'A three-stage filtered, recirculating unit for containment and product protection, with HEPA filtration on both supply and exhaust.', points: ['Three-stage filtration', 'HEPA on supply and exhaust', 'Containment and product protection'], tags: ['STRV-48-36', 'STRV-48-48', 'STRV-72-48', 'STRV-72-72', 'STRV-96-72'] },
      { id: 'mobile-trolley', name: 'Mobile Trolley', img: 'trolley', desc: 'A mobile, battery-backed unit for transporting sterile products within an ISO Class 5 horizontal airflow zone.', points: ['Battery-backed mobility', 'ISO Class 5 horizontal airflow zone'], tags: ['ST-24-24-24', 'ST-24-24-36'] },
      { id: 'garment-cabinet', name: 'Garment Storage Cabinet', img: 'garment', desc: 'A HEPA-filtered cabinet that keeps stored cleanroom garments free of particulates.', points: ['HEPA-filtered storage'], tags: ['PT-24-24-24', 'SGH-24-24-36', 'SGH-36-24-24'] },
      { id: 'bio-safety-cabinet', name: 'Bio Safety Cabinet', img: 'bsc', desc: 'A Class II cabinet protecting operator, product and environment through inward airflow, downward HEPA-filtered flow and HEPA exhaust.', points: ['Class II cabinet', 'Operator, product and environment protection'], tags: ['BS-36-24-24'] },
      { id: 'air-shower', name: 'Air Shower / Mist Shower', img: 'airshower', desc: 'Blasts HEPA-filtered air at high velocity (18–20 m/s) to remove particles from people entering a cleanroom.', points: ['HEPA-filtered air at 18–20 m/s'], tags: ['SJ-001', 'SJ-002'] }
    ]
  },
  {
    id: 'office-partitions', name: 'Office Partitions', short: 'Octa-P & Hexa-P', img: 'office',
    lead: 'Fully relocatable and demountable mono-black partition systems in two ranges, with many design options, finishes, skirtings and head details.',
    items: [
      { id: 'octa-p', name: 'Octa-P · Double Glazed', img: 'octa', desc: 'Double-glazed office partitions for better noise reduction and features such as integral venetian blinds.', points: ['Solid panels 1000 & 1200 mm wide, up to 3000 mm high', '80 mm thick; Rock Wool, PUF or Papercore insulation', 'Fully, half, top and mid glazed panels'], tags: ['Solid panel ≈ 30 kg/m²'] },
      { id: 'hexa-p', name: 'Hexa-P · Single Glazed', img: 'hexa', desc: 'Single-glazed office partitions suited to general offices, with solid, half, mid and full-height glazed panels.', points: ['Solid panels 1000 & 1200 mm wide, up to 3000 mm high', '80 mm thick; Rock Wool, PUF or Papercore insulation', 'Steel and glazed doors, 44 or 50 mm leaf'], tags: ['Solid panel ≈ 30 kg/m²'] }
    ]
  },
  {
    id: 'lab-furniture', name: 'Lab Furniture', short: 'Benches, cabinets & fume hoods', img: 'lab',
    lead: 'Modular metal laboratory furniture for QC, testing, R&D, microbiology, instrumentation and sampling labs, with free planning and design support. Products follow ASHRAE-110 and SEFA 8 standards.',
    items: [
      { id: 'working-benches', name: 'Working Benches / Tables', img: 'table1', desc: 'Powder-coated GPSP sheet benches with granite, epoxy or phenolic resin tops that resist heat, water, chemicals and corrosion. Peripheral/linear, island and corner types.', points: ['Working heights of 750 mm and 900 mm', 'Hettich / Hafele hardware; epoxy powder coat of at least 80 microns', 'Pedestal and plinth-mounted modules'], tags: ['Linear', 'Island', 'Corner'] },
      { id: 'storage-cabinets', name: 'Storage Cabinets', img: 'mounted1', desc: 'Floor-mounted (900 × 1800 × 450 mm) and wall-mounted cabinets with glass or solid doors and adjustable shelves. Chemical cabinets have phenolic-laminated lining and polypropylene shelves.', points: ['Optional top exhaust with blower on chemical cabinets'], tags: ['Floor-mounted', 'Wall-mounted'] },
      { id: 'avt', name: 'Anti-Vibration Table (AVT)', img: 'avt', desc: 'Granite slab on rubber shock-absorbing mounts with a steel service table and levelling feet, for sensitive instruments such as electronic balances.', points: ['Granite slab on rubber mounts'], tags: ['Instrument support'] },
      { id: 'fume-hoods', name: 'Fume Hoods', img: 'fume1', desc: 'Standard-bench, low-bench and walking (floor-mounted) types with sash window and extract ventilation, tested per EN 14175.', points: ['Std. bench: standard worktop height', 'Low bench: for tall distillation equipment', 'Walking type: for large apparatus'], tags: ['EN 14175'] },
      { id: 'lab-accessories', name: 'Lab Accessories', img: 'acc1', desc: 'Spot extractors with blower and PP/FRP piping, peg boards in acrylic or stainless steel, brass water taps and PP or stainless steel sinks.', points: ['Brass tap rated up to 300,000 cycles', 'PP sinks for chemical resistance'], tags: ['Spot extractor', 'Peg board', 'Taps', 'Sinks'] }
    ]
  }
];

/* Services – kind drives the generated diagram */
GMP.services = [
  { id: 'turnkey', name: 'Turnkey Services', kind: 'flow', img: 'turnkey', lead: 'A single-window route to a complete facility: design, execution and validation under one accountable team.',
    body: 'GMP offers end-to-end cleanroom solutions aligned to GMP/FDA, ISO 14644, EU GMP and WHO standards. One-stop scope spans partitions, wall claddings, ceilings, fire-rated and emergency exit doors, HVAC, electrical, lighting, flooring, IT and networking, building automation, plumbing, fire alarm and suppression, and video surveillance.',
    role: 'Role in the project: the programme backbone that ties every discipline together from concept to commissioning.' },
  { id: 'hvac', name: 'HVAC Systems', kind: 'air', lead: 'Custom HVAC designs for pharma and biotech plants, based on regulatory guidelines.',
    body: 'Air is the cleanroom\'s most important utility. GMP designs HVAC systems around the classification, pressure cascade and regulatory guidelines of each pharmaceutical or biotech facility.',
    role: 'Role in the project: maintains the controlled environment that the partitions and doors enclose.' },
  { id: 'electrical', name: 'Electrical System', kind: 'grid', lead: 'Energy-efficient electrical designs covering safety, energy conservation and code compliance.',
    body: 'Electrical systems are designed for safety, energy conservation and compliance with applicable codes, integrating lighting and power with the cleanroom envelope.',
    role: 'Role in the project: powers HVAC, equipment and lighting safely and efficiently.' },
  { id: 'bms', name: 'Building Management System', kind: 'net', lead: 'Open-architecture BMS with Lonworks / BACnet-compatible controllers.',
    body: 'GMP\'s BMS uses an open architecture with Lonworks / BACnet-compatible controllers and validation software compliant with 21 CFR Part 11.',
    role: 'Role in the project: monitors and records the environment so compliance can be demonstrated.' },
  { id: 'piping', name: 'Utilities & Piping', kind: 'pipe', lead: 'Utility and piping design focused on cost-effectiveness and reliability for pharma and biotech facilities.',
    body: 'Process and utility piping is designed for reliability and cost-effectiveness for pharmaceutical and biotechnology facilities.',
    role: 'Role in the project: delivers the utilities the process needs to the point of use.' },
  { id: 'flooring', name: 'Flooring', kind: 'layers', lead: 'Bonding, sealing, damping and reinforcing solutions for pharma facilities.',
    body: 'Cleanroom floors are engineered as a system of bonding, sealing, damping and reinforcing layers suited to pharmaceutical facilities.',
    role: 'Role in the project: the seamless, cleanable base surface of the controlled environment.' },
  { id: 'validation', name: 'Qualification & Validations', kind: 'check', lead: 'Risk-based commissioning and qualification with particle and classification measurements.',
    body: 'Through its QA Tech division, GMP delivers risk-based commissioning and qualification plans, including particle counts and cleanroom classification measurements.',
    role: 'Role in the project: proves the facility performs as designed before go-live.' }
];

/* Industries – kind drives generated pattern art. `how` is general context, not a GMP project claim. */
GMP.industries = [
  { id: 'pharma', name: 'Pharmaceutical', kind: 'rings', text: 'Sterile and non-sterile manufacturing, packaging and QC areas built to meet USFDA, TGA, WHO and UK MHRA qualifying standards.', how: 'Classified rooms, pressure cascades, pass boxes and laminar-flow protection around critical operations.' },
  { id: 'api', name: 'API', kind: 'hex', text: 'Active pharmaceutical ingredient plants where GMP modular partitions have been used worldwide.', how: 'Robust, chemical-resistant panels and doors for demanding process areas.' },
  { id: 'biotech', name: 'Biotechnology', kind: 'dots', text: 'Genetic and biological engineering facilities that need tightly controlled, validated environments.', how: 'Turnkey rooms with HVAC, BMS and qualification delivered as one package.' },
  { id: 'devices', name: 'Medical Devices', kind: 'grid', text: 'Clean assembly and packaging areas for medical device manufacturers.', how: 'Particle-controlled partitions, ceilings and flooring.' },
  { id: 'hospitals', name: 'Hospitals', kind: 'cross', text: 'Healthcare spaces such as modular operation theatres and clinical suites.', how: 'Smooth, cleanable, non-shedding surfaces and fire-rated doorsets.' },
  { id: 'food', name: 'Food', kind: 'waves', text: 'Food processing environments that depend on hygienic, washable construction.', how: 'Stainless-steel and powder-coated surfaces that resist water and cleaning agents.' },
  { id: 'beverage', name: 'Beverages', kind: 'waves2', text: 'Beverage production and filling areas.', how: 'Water-resistant, easy-to-clean wall and ceiling systems.' },
  { id: 'automotive', name: 'Automotive', kind: 'bars', text: 'Precision assembly and paint-shop areas, plus TATA Steel door and window OEM supply under the TATA Pravesh brand.', how: 'Clean assembly zones and OEM-grade door manufacturing.' },
  { id: 'aerospace', name: 'Aerospace', kind: 'orbit', text: 'Precision engineering environments for aerospace components and assembly.', how: 'Controlled rooms for particle-sensitive operations.' },
  { id: 'solar', name: 'Solar Panel Manufacturing', kind: 'hex2', text: 'Solar cell and module production, a growing cleanroom market in India.', how: 'Large-format clean production halls with integrated utilities.' },
  { id: 'electronics', name: 'Electronics', kind: 'circuit', text: 'Microelectronics and optoelectronics production lines.', how: 'Static- and particle-controlled assembly areas.' },
  { id: 'chips', name: 'Chip Manufacturing', kind: 'wafer', text: 'Semiconductor and nanotechnology facilities, among the most demanding of all cleanroom applications.', how: 'Ultra-clean envelopes, HVAC, BMS and validation support.' },
  { id: 'realestate', name: 'Real Estate & Commercial', kind: 'bars2', text: 'Commercial interiors and offices using GMP\'s Octa-P and Hexa-P demountable partition ranges.', how: 'Relocatable glazed partitions with integral blinds.' }
];

/* Project gallery. Titles reflect what the file/category name indicates – confirm captions with GMP before launch. */
GMP.projectCats = [['all', 'All'], ['turnkey', 'Turnkey Installations'], ['partitions', 'Modular Partitions'], ['doors', 'Metal & Fire Doors'], ['labfurn', 'Lab Furniture'], ['cleanroom', 'Cleanroom Equipment']];
GMP.projects = [
  { id: 'tk-1', cat: 'turnkey', img: 'turnkey', title: 'Turnkey cleanroom installation', desc: 'Complete cleanroom delivered by GMP\'s design, manufacturing and installation teams: panels, ceilings, doors and services.', tags: ['Turnkey', 'Partitions', 'Ceilings'], gallery: ['turnkey', 'g1', 'g2'] },
  { id: 'tk-2', cat: 'turnkey', img: 'g1', title: 'Turnkey facility – production area', desc: 'A classified production area from the GMP turnkey gallery.', tags: ['Turnkey'], gallery: ['g1', 'g3', 'turnkey'] },
  { id: 'tk-3', cat: 'turnkey', img: 'g2', title: 'Turnkey facility – corridor & rooms', desc: 'Corridor and room envelope using GMP modular panel systems.', tags: ['Turnkey', 'Partitions'], gallery: ['g2', 'g4', 'g1'] },
  { id: 'tk-4', cat: 'turnkey', img: 'g3', title: 'Turnkey facility – cleanroom suite', desc: 'Cleanroom suite delivered under GMP\'s single-window turnkey scope.', tags: ['Turnkey'], gallery: ['g3', 'g5', 'g2'] },
  { id: 'tk-5', cat: 'turnkey', img: 'g4', title: 'Turnkey facility – process hall', desc: 'Process hall installation from the GMP project gallery.', tags: ['Turnkey'], gallery: ['g4', 'g5', 'g3'] },
  { id: 'tk-6', cat: 'turnkey', img: 'g5', title: 'Turnkey facility – controlled environment', desc: 'Controlled environment with modular ceilings and wall systems.', tags: ['Turnkey', 'Ceilings'], gallery: ['g5', 'g1', 'g4'] },
  { id: 'pt-1', cat: 'partitions', img: 'partitions', title: 'Modular cleanroom partitions', desc: 'Powder-coated and stainless-steel modular wall systems, manufactured in-house.', tags: ['PCGI', 'SS-304', 'PUF / PIR'], gallery: ['partitions', 'turnkey', 'g2'] },
  { id: 'pt-2', cat: 'partitions', img: 'office', title: 'Office partitions', desc: 'Relocatable, demountable Octa-P and Hexa-P glazed partition systems.', tags: ['Octa-P', 'Hexa-P'], gallery: ['office', 'octa', 'hexa', 'office4'] },
  { id: 'dr-1', cat: 'doors', img: 'g6', title: 'Cleanroom doorset', desc: 'Metal doorsets for cleanroom applications.', tags: ['Doors'], gallery: ['g6', 'doors', 'doorsHero'] },
  { id: 'dr-2', cat: 'doors', img: 'g7', title: 'Metal doors', desc: 'Galvanised steel and SS304 doorsets with glazing, vents and louvers.', tags: ['Metal doors'], gallery: ['g7', 'doors', 'g6'] },
  { id: 'dr-3', cat: 'doors', img: 'firedoors', title: 'Fire-rated doorsets', desc: 'Doors with fire resistance up to 2 hours, tested by CBRI, Warringtonfire and UL.', tags: ['Fire-rated', '2 hr'], gallery: ['firedoors', 'doorsHero', 'doors'] },
  { id: 'lf-1', cat: 'labfurn', img: 'lab', title: 'Laboratory installation', desc: 'Modular metal laboratory furniture for QC and R&D laboratories.', tags: ['Benches', 'Cabinets'], gallery: ['lab', 'table1', 'table2', 'mounted1'] },
  { id: 'lf-2', cat: 'labfurn', img: 'fume1', title: 'Fume hoods', desc: 'Standard-bench, low-bench and walking-type fume hoods tested per EN 14175.', tags: ['EN 14175'], gallery: ['fume1', 'fume2', 'fume3'] },
  { id: 'ce-1', cat: 'cleanroom', img: 'g8', title: 'Cleanroom equipment', desc: 'Factory-tested equipment from GMP\'s manufacturing units.', tags: ['Equipment'], gallery: ['g8', 'equipment', 'g9'] },
  { id: 'ce-2', cat: 'cleanroom', img: 'g9', title: 'Cleanroom installation – equipment & rooms', desc: 'Cleanroom equipment installed within a finished cleanroom.', tags: ['Equipment', 'Cleanroom'], gallery: ['g9', 'g10', 'g8'] },
  { id: 'ce-3', cat: 'cleanroom', img: 'g10', title: 'Cleanroom installation – process suite', desc: 'Process suite with integrated equipment.', tags: ['Equipment', 'Cleanroom'], gallery: ['g10', 'g9', 'equipment'] }
];

/* News – Shinryo item and milestones come from the About page; all other copy is sample editorial for the demo. */
GMP.news = [
  { id: 'shinryo', date: '2024-10-01', cat: 'Corporate', img: 'shinryo', title: 'Shinryo Corporation acquires majority stake in GMP', sample: false,
    excerpt: 'In October 2024 Shinryo Corporation became the majority shareholder of GMP Technical Solutions.',
    body: ['In October 2024, Shinryo Corporation acquired a majority stake in GMP Technical Solutions Pvt. Ltd., India\'s largest manufacturer of cleanroom partitions, doors, cleanroom equipment and fire-rated doors.', 'Shinryo\'s group motto is "Create a Freshening World", and its vision centres on building services, HVAC leadership, global expansion and sustainability. For GMP the partnership aligns with a long-term view of India\'s growing cleanroom market, including pharmaceuticals and emerging microelectronics segments such as semiconductors, solar and lithium-ion battery plants.'] },
  { id: 'capacity', date: '2024-06-01', cat: 'Manufacturing', img: 'plant', title: 'Inside GMP\'s 800,000 sq. ft. manufacturing network', sample: true,
    excerpt: 'Four facilities, a robotic powder-coating plant and in-house CAD/CAM, CNC and panel-line capability.',
    body: ['GMP operates four manufacturing facilities in Baddi (Himachal Pradesh), Fatehgarh Sahib (Punjab) and Bhiwandi (Maharashtra), plus a GRP facility in Gurgaon.', 'Together they provide roughly 800,000 sq. ft. of manufacturing area, with capacity for about 3 million sq. ft. of panels and 96,000 doors per year. In-house CAD/CAM, CNC machines and PUF/PIR panel machines keep design and production tightly connected.', 'Sample editorial for demonstration; replace with an official press release.'] },
  { id: 'gema', date: '2023-09-01', cat: 'Technology', img: 'h2017', title: 'Automated GEMA powder-coating plant handles panels up to 8 m', sample: true,
    excerpt: 'A robotic powder-coating line from GEMA, Switzerland delivers consistent finishes on long panels.',
    body: ['In 2017 GMP replaced the powder-coating plant at Unit 1 with an automated GEMA (Switzerland) installation. The robotic line handles panels up to 8 metres long.', 'Sample editorial for demonstration; replace with an official press release.'] },
  { id: 'fire', date: '2023-03-01', cat: 'Products', img: 'firedoors', title: 'Fire-rated doorsets tested by CBRI, Warringtonfire and UL', sample: true,
    excerpt: 'GMP fire-rated doors offer up to two hours of resistance, certified or tested by recognised laboratories.',
    body: ['GMP\'s fire-rated metal doorsets are tested to BS 476 Part 20 & 22 and IS 3614 (Part 2) and are certified or tested by CBRI (Roorkee), Warringtonfire (UK), UL (USA) and CE.', 'Sample editorial for demonstration; replace with an official press release.'] },
  { id: 'tata', date: '2018-06-01', cat: 'Partnerships', img: 'h2018', title: 'GMP becomes OEM for TATA Steel doors and windows', sample: false,
    excerpt: 'Products developed for TATA lead to an OEM role under the TATA Pravesh brand.',
    body: ['In 2018 GMP developed products for TATA and became an OEM for TATA Steel doors and windows under the TATA Pravesh brand.'] }
];

/* Events – NO verified upcoming events are published by GMP. These are clearly-marked demonstration listings. */
GMP.events = [
  { id: 'ev-1', demo: true, title: 'Pharma & cleanroom exhibition (Mumbai)', month: 'Q1 2027', day: 'TBC', loc: 'Mumbai, Maharashtra', type: 'Exhibition', text: 'Placeholder for an upcoming pharmaceutical processing and cleanroom exhibition. Replace with confirmed dates and stand details.' },
  { id: 'ev-2', demo: true, title: 'Cleanroom technology conference', month: 'Q2 2027', day: 'TBC', loc: 'Hyderabad, Telangana', type: 'Conference', text: 'Placeholder for a conference session on cleanroom design and ISO 14644 compliance. Replace with the confirmed programme.' },
  { id: 'ev-3', demo: true, title: 'Healthcare infrastructure expo', month: 'Q3 2027', day: 'TBC', loc: 'Delhi NCR', type: 'Exhibition', text: 'Placeholder for a hospital and healthcare infrastructure expo. Replace with the confirmed event.' },
  { id: 'ev-4', demo: true, title: 'Semiconductor & electronics manufacturing summit', month: 'Q4 2027', day: 'TBC', loc: 'Bengaluru, Karnataka', type: 'Summit', text: 'Placeholder for a microelectronics manufacturing summit relevant to chip and solar cleanrooms.' }
];
/* Past exhibition photographs published on gmptech.net (2020–2021) */
GMP.pastEvents = [['ev1', 'Exhibition 2020'], ['ev2', 'Exhibition 2020'], ['ev3', 'Exhibition 2020'], ['ev4', 'Exhibition 2021']];

GMP.process = [
  ['Design', 'In-house CAD/CAM design and engineering teams plan every room, panel and door.', 'plant'],
  ['Fabricate', 'CNC machines and PUF/PIR panel machines form panels and doors in four production units.', 'industry'],
  ['Coat', 'Robotic GEMA (Switzerland) powder-coating plant finishes panels up to 8 m long.', 'h2017'],
  ['Assemble & test', 'Metal finishing and assembly of cleanroom equipment is carried out in-house and factory tested.', 'equipment'],
  ['Install', 'GMP\'s own installation team of 500+ people executes on site.', 'turnkey'],
  ['Qualify', 'QA Tech performs commissioning, qualification, particle and classification measurements.', 'g9']
];

GMP.faq = [
  ['What is a mono-block demountable CRP?', 'A panel system where each panel is installed and removed as one whole unit.'],
  ['Why cleanroom partitions over masonry?', 'Smooth panel surfaces do not shed particles or support growth, while masonry needs more upkeep to control particle counts.'],
  ['What infill materials are used?', 'High-density mineral wool, honeycomb core, or PUF/PIR, chosen for rigidity, flatness and fire resistance.'],
  ['How long do finishes last?', 'Finishes can last over a decade if maintained according to a prescribed routine.'],
  ['What is a self-supported ceiling?', 'A box-within-a-box design that stands independently of the existing building structure.'],
  ['Which compliance standards are met?', 'Facilities are built to meet USFDA, TGA, WHO and UK MHRA qualifying standards.'],
  ['What does a fire rating mean?', 'A rating can describe reaction to fire (e.g. class 0 or 1) or fire resistance duration (e.g. 30 minutes, 2 hours). For doors, it is the time the assembly holds back fire without being breached.'],
  ['Why is coving used?', 'Coving makes edges and corners easier to clean in the cleanroom.'],
  ['Which manufacturing standards are followed?', 'BS, EN and ASTM, with tests covering fire resistance, sound insulation, impact resistance, paint adhesion, chemical resistance, thermal conductivity and roof load design appraisal.'],
  ['What is GMP\'s daily capacity?', 'About 1,800 sq. m of partitions per day in a 10-hour shift, and about 250 double doors or 75 single doors per 10-hour shift.']
];
