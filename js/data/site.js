/* GMP Technical Solutions – static site data (company facts sourced from https://www.gmptech.net) */
window.GMP = window.GMP || {};

/* ---------- Image registry ----------
   Official GMP photographs are referenced from the company's own web server.
   Run `node scripts/download-images.mjs` on a machine with internet access to copy them
   into /assets/img and switch the site to local files (see README). */
GMP.config = { useLocalImages: false, remoteBase: 'https://www.gmptech.net/', localBase: 'assets/img/' };
GMP.imgPaths = {
  factory:      'web/images/resource/Company Imgae.jpg',
  plant:        'web/images/resource/DSC_0021.JPG',
  industry:     'web/images/resource/newindustry.jpg',
  mission:      'images/resource/mission.jpg',
  vision:       'images/resource/vision.jpg',
  service:      'images/resource/service-9.jpg',
  turnkey:      'web/images/product-services/20130919_155823.jpg',
  partitions:   'web/images/product-services/SAI_9824.JPG',
  doors:        'web/images/product-services/JV5A0639.JPG',
  firedoors:    'web/images/product-services/firedoors.png',
  doorsHero:    'web/images/product-services/GMP_0181 (1).jpg',
  equipment:    'web/images/product-services/cleanroom-equipement.png',
  staticpass:   'web/images/product-services/StaticPassBox.jpg',
  dynamicpass:  'web/images/product-services/DynamicPassBox.jpg',
  vlaf:         'web/images/product-services/VerticalLaminarAirFlowCeilingSuspended.jpg',
  hlaf:         'web/images/product-services/HorizontalLaminarAirFlow.jpg',
  rlaf:         'web/images/product-services/ReverseLaminarAirFlow.jpg',
  trolley:      'web/images/product-services/Mobile Trolley.jpg',
  garment:      'web/images/product-services/GarmentStorageCabinet.jpg',
  bsc:          'web/images/product-services/Bio-safety Cabinet.jpg',
  airshower:    'web/images/product-services/AirShower.jpg',
  office:       'web/images/product-services/Office-Partitions.jpg',
  octa:         'web/images/product-services/octa-p.jpg',
  hexa:         'web/images/product-services/hexa-p.jpg',
  office4:      'web/images/product-services/34.jpg',
  lab:          'web/images/product-services/SAI_9787.JPG',
  table1:       'web/images/product-services/table1.png',
  table2:       'web/images/product-services/table2.png',
  mounted1:     'web/images/product-services/mounted1.png',
  avt:          'web/images/product-services/avt.png',
  fume1:        'web/images/product-services/fume1.png',
  fume2:        'web/images/product-services/fume2.png',
  fume3:        'web/images/product-services/fume3.png',
  acc1:         'web/images/product-services/acc1.png',
  acc2:         'web/images/product-services/acc2.png',
  acc3:         'web/images/product-services/acc3.png',
  acc4:         'web/images/product-services/acc4.png',
  h2005: 'web/images/history/2005.jpg', h2006: 'web/images/history/2006.jpg', h2008: 'web/images/history/2008.jpg',
  h2011: 'web/images/history/2011.jpg', h2016: 'web/images/history/2016.jpg', h2017: 'web/images/history/2017.png',
  h2018: 'web/images/history/2018.png', h2020: 'web/images/history/2020.png',
  g1: 'storage/gallery/1584087453.jpg', g2: 'storage/gallery/1584090282.JPG', g3: 'storage/gallery/1584090356.JPG',
  g4: 'storage/gallery/1584090410.JPG', g5: 'storage/gallery/1584090453.JPG', g6: 'storage/gallery/1587453399.jpg',
  g7: 'storage/gallery/1587453565.jpg', g8: 'storage/gallery/1587453598.JPG', g9: 'storage/gallery/1587453640.JPG',
  g10: 'storage/gallery/1587453672.JPG',
  ev1: 'storage/gallery/1587970947.png', ev2: 'storage/gallery/1587363162.png', ev3: 'storage/gallery/1587363124.png', ev4: 'storage/gallery/1587363219.png',
  shinryo: 'web/images/shinryo group_logo_rgb.jpg'
};
GMP.imgUrl = function (key) {
  var p = GMP.imgPaths[key]; if (!p) return '';
  if (GMP.config.useLocalImages) return GMP.config.localBase + p.split('/').pop().replace(/ /g, '_');
  return GMP.config.remoteBase + encodeURI(p);
};

/* ---------- Company ---------- */
GMP.site = {
  name: 'GMP Technical Solutions',
  short: 'GMP',
  legal: 'GMP Technical Solutions Pvt. Ltd.',
  tagline: 'Engineering excellence in healthcare and critical environments',
  established: 2005,
  parent: 'Shinryo Corporation',
  email: ['enquiry@gmptech.net', 'mkt@gmptech.net'],
  phone: '022-49716529',
  social: { facebook: 'https://www.facebook.com/gmptechnicalsolutions', youtube: 'https://youtu.be/leV2rWwHSFg' },
  official: 'https://www.gmptech.net/',
  careers: 'https://www.gmptech.net/careers',
  policies: [
    ['POSH Committee Policy', 'https://www.gmptech.net/assets/POSH%20POLICY.pdf'],
    ['Equal Opportunity Policy', 'https://www.gmptech.net/assets/GMP-EQUAL%20OPPORTUNTY%20POLICY.pdf'],
    ['Internal Complaints Committee', 'https://www.gmptech.net/assets/Internal%20Complaints%20Committee%20%28ICC%29.pdf']
  ],
  hq: '309-316, 3rd Floor, Swastik Disa Business Park, Behind Wadhani Industrial Estate, L.B.S. Marg, Ghatkopar (W), Mumbai – 400 086, Maharashtra, India',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15081.230419575139!2d72.9146832!3d19.0941568!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xcb12f6a4354677af!2sGMP%20Technical%20Solutions!5e0!3m2!1sen!2sin!4v1582970993439!5m2!1sen!2sin'
};

GMP.stats = [
  { n: 2005, label: 'Year established', prefix: '', suffix: '', plain: true },
  { n: 2000, label: 'Cleanroom projects & clients served', suffix: '+' },
  { n: 1500, label: 'Employees, incl. 500+ installation team', suffix: '+' },
  { n: 800000, label: 'Sq. ft. of manufacturing area', suffix: '', fmt: 'in' },
  { n: 4, label: 'Manufacturing facilities', suffix: '' },
  { n: 30, label: 'Of turnover from exports', suffix: '%' }
];

GMP.milestones = [
  { y: '2005', t: 'Foundation', d: 'Company incorporated and QA Tech (validation company) started. Foundation laid for Unit-1, Baddi (HP).', img: 'h2005' },
  { y: '2006', t: 'Unit 1 goes live', d: 'Production Unit 1 in Baddi starts manufacturing cleanroom partitions and doors.', img: 'h2006' },
  { y: '2008', t: 'Turnkey division', d: 'Turnkey Solutions division begins. Cleanroom equipment manufacturing starts in Unit 2, Baddi, and branch offices open in metro cities.', img: 'h2008' },
  { y: '2011', t: 'Going global', d: 'Exports reach 11 countries and domestic projects pass 500.', img: 'h2011' },
  { y: '2016', t: 'Unit 3, Bhiwandi', d: 'Unit 3 for panels, doors and lab furniture starts in Bhiwandi, Mumbai. Unit 2 capacity is expanded.', img: 'h2016' },
  { y: '2017', t: 'Automated powder coating', d: 'Unit 1 powder-coating plant replaced with an automated GEMA (Switzerland) plant. International projects pass 100; domestic pass 1000.', img: 'h2017' },
  { y: '2018', t: 'TATA Pravesh OEM', d: 'Products developed for TATA; GMP becomes OEM for TATA Steel doors and windows under the TATA Pravesh brand.', img: 'h2018' },
  { y: '2020', t: 'International reach', d: '140+ international projects in 53 countries, 20+ international representatives and 1300+ domestic projects.', img: 'h2020' },
  { y: '2024', t: 'Shinryo partnership', d: 'Shinryo Corporation acquires a majority stake in GMP in October 2024.', img: 'shinryo' }
];

GMP.values = [
  ['Customer first', 'A "customer first" and "quality first" philosophy since the company was founded.'],
  ['Quality always', 'Products engineered for performance, reliability, conformance, durability and serviceability.'],
  ['Kaizen', 'TQM, problem solving and continuous improvement through creative innovation at every level.'],
  ['One window', 'Design, manufacturing, execution and validation teams under one roof for single-point accountability.']
];

/* Leadership: GMP's website does not publish director names, designations or LinkedIn profiles.
   Fill this array to activate real profile cards – a card only shows a live LinkedIn button when `linkedin` is set. */
GMP.leadership = [
  { name: 'Director name to be confirmed', role: 'Managing Director', photo: '', linkedin: '', bio: 'Profile slot reserved for the Managing Director. Add name, portrait and verified LinkedIn URL in js/data/site.js.' },
  { name: 'Director name to be confirmed', role: 'Director – Manufacturing', photo: '', linkedin: '', bio: 'Profile slot reserved for the head of manufacturing operations across the four production units.' },
  { name: 'Director name to be confirmed', role: 'Director – Projects', photo: '', linkedin: '', bio: 'Profile slot reserved for the head of turnkey project delivery and execution.' },
  { name: 'Director name to be confirmed', role: 'Director – Shinryo nominee', photo: '', linkedin: '', bio: 'Shinryo Corporation acquired a majority stake in October 2024. Slot reserved for group representation.' }
];

GMP.clients = ['Abbott', 'Alkem', 'Emcure', 'GSK', 'Ranbaxy', 'Sanofi', 'Wockhardt', 'Johnson', 'Reckitt', 'Cipla', 'TATA Steel (OEM)', 'AL Andalous (Egypt)'];

GMP.units = [
  { id: 'baddi', name: 'Unit 1 & 2 – Baddi', state: 'hp', lat: 30.957, lon: 76.791, addr: 'Village Kuranwala, Gunia Road, P.O. Mandhala, Tehsil Baddi, Solan, Himachal Pradesh 174 103', phone: '01792 225304 / 225305', role: 'Cleanroom partitions, doors and cleanroom equipment manufacturing', since: 2006 },
  { id: 'bhiwandi', name: 'Unit 3 – Bhiwandi', state: 'mh', lat: 19.30, lon: 73.06, addr: 'Survey No. 10, Hissa No. 2-A-3 & Survey No. 11, Hissa No. 16-A, Village Valshind, Taluka Bhiwandi, Dist. Thane 421302, Maharashtra', phone: '', role: 'Panels, doors and lab furniture manufacturing', since: 2016 },
  { id: 'fatehgarh', name: 'Unit 4 – Fatehgarh Sahib', state: 'pb', lat: 30.64, lon: 76.39, addr: 'Near Reliance Petrol Pump, Village Sarkapra, Fatehgarh Sahib, Punjab 140406', phone: '', role: 'Manufacturing unit', since: null },
  { id: 'gurgaon', name: 'GRP Facility – Gurgaon', state: 'hr', lat: 28.46, lon: 77.03, addr: '40-41, D Block, Sai Kunj, New Palam Vihar, Phase 3, Gurgaon (HR) 122017', phone: '', role: 'GRP manufacturing facility', since: null }
];

GMP.offices = [
  { city: 'Mumbai (HQ)', state: 'mh', lat: 19.0941, lon: 72.9147, addr: GMP.site.hq, phone: '022-49716529', hq: true },
  { city: 'Pune', state: 'mh', lat: 18.5679, lon: 73.9143, addr: 'Vascon Weikfield Chambers, 1st Floor, Vascon Weikfield IT City, Info Park, Nagar Rd, Viman Nagar, Pune 411001' },
  { city: 'Delhi NCR (Ghaziabad)', state: 'up', lat: 28.6692, lon: 77.4538, addr: 'UGSR-1C, Ansal Plaza, Vaishali, Sector 1, Ghaziabad, Uttar Pradesh 201010' },
  { city: 'Bangalore', state: 'ka', lat: 12.8996, lon: 77.5850, addr: 'Incubinet, No. 4, 5 & 6, Marg Aditya Complex, Gaurav Nagar, Kothnoor Dinne, JP Nagar 7th Phase, Bengaluru 560078' },
  { city: 'Hyderabad (Secunderabad)', state: 'tg', lat: 17.4399, lon: 78.4983, addr: '301, 3rd Floor, Assumption House, SD Road, Secunderabad, Telangana 500003' },
  { city: 'Ahmedabad', state: 'gj', lat: 23.0225, lon: 72.5714, addr: 'Office No. 12, 5th Floor, Kalapurnam Complex, Near Municipal Market, Above City Bank, C.G. Road, Ahmedabad 380009' },
  { city: 'Goa (Verna)', state: 'ga', lat: 15.3590, lon: 73.9370, addr: 'Plot L73, Verna Industrial Estate, Verna-Salcette, Goa 403722', phone: '+91 832 6690310 / 6690305' },
  { city: 'Indore', state: 'mp', lat: 22.7196, lon: 75.8577, addr: 'Navlakha Square, Highway Tower, UG 7 & 8, Indore, Madhya Pradesh' },
  { city: 'Kolkata', state: 'wb', lat: 22.5726, lon: 88.4330, addr: 'PS Srijan Corporate Park, Plot G2, Block GP, Sector 5, Salt Lake, Kolkata, West Bengal 700091' }
];

GMP.qatech = [
  { city: 'Mumbai / Bhiwandi', state: 'mh', lat: 19.30, lon: 73.06, addr: 'Building F-6, Gala No. 1 to 2, Angel Logistic Park, Thane-Nasik Highway, Village Pimplas, Bhiwandi, Thane 421302', email: 'admin@qatech.co.in' },
  { city: 'Aurangabad', state: 'mh', lat: 19.8762, lon: 75.3433, addr: '1st Floor, Flat No. 03, Kamalkunj Apartment, Opp. N-1 Police Chowki, N-1, CIDCO, Aurangabad 431003', email: 'pandharinath@qatech.co.in' },
  { city: 'Pune', state: 'mh', lat: 18.5018, lon: 73.9260, addr: 'House No. 561, Parijat Colony, Survey No. 223/5A, Hadapsar, Pune 411028', email: 'kiran.g@qatech.co.in' },
  { city: 'Nagpur', state: 'mh', lat: 21.1458, lon: 79.0882, addr: 'Anand Palace, Flat No. S1, 2nd Floor, Mehar Baba Nagar, Wardha Road, Chichbhawan, Nagpur 440025', email: 'nilesh.pawar@qatech.co.in' },
  { city: 'Baddi', state: 'hp', lat: 30.9578, lon: 76.7914, addr: 'House No. B-7 405, Rishi Apartment, Baddi, Near Toll Tax Barrier, Tehsil Nalagarh, Dist. Solan 173205', email: 'dharmendra.t@qatech.co.in' },
  { city: 'Goa (Verna)', state: 'ga', lat: 15.3590, lon: 73.9370, addr: 'Plot No. L-134, Verna Industrial Estate, Verna, Salcette, Goa 403722', email: 'goaqatech@qatech.co.in' },
  { city: 'Vadodara', state: 'gj', lat: 22.3072, lon: 73.1812, addr: 'First Floor, Flat No. 102, Shobhana Nagar, Vasana Road, Vadodara 390025', email: 'jagdish.s@qatech.co.in' },
  { city: 'Ankleshwar', state: 'gj', lat: 21.6264, lon: 73.0152, addr: 'A-504, Shubham Residency, Opp. Mega Automobiles, Station Road, Ankleshwar 393002', email: 'jagdish.s@qatech.co.in' },
  { city: 'Indore', state: 'mp', lat: 22.6800, lon: 75.8300, addr: '229, Sahakar Nagar, Opp. RR CAT Colony, Rau-Cat Road, Indore 452012', email: 'vikas.c@qatech.co.in' },
  { city: 'Rangpo, Sikkim', state: 'sk', lat: 27.1800, lon: 88.5300, addr: 'Dr Colony, Chanatar, Near BSNL Tower, Rangpo, East Sikkim 737132', email: 'pavankumar@qatech.co.in' }
];
