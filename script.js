/**
 * SV Crane Service - Aranthangi
 * Update phoneDisplay, phoneRaw, and whatsappNumber with your active business number.
 */
const SITE_CONFIG = {
  businessName: 'SV Crane Service',
  ownerName: 'Raja Vadivelu',
  town: 'Aranthangi',
  fleetUnit: 'ACE 12XW (TN 33 AU 8730)',
  phoneDisplay: '+91 98650 60344',
  phoneRaw: '+919865060344',
  whatsappNumber: '919865060344'
};

const TRANSLATIONS = {
  en: {
    brand_sub: 'Aranthangi • Raja Vadivelu',
    nav_services: 'Services',
    nav_fleet: 'ACE 12XW Fleet',
    nav_gallery: 'Gallery',
    nav_areas: 'Service Areas',
    nav_book: 'Book Crane',
    nav_dispatch: '24/7 Dispatch',
    hero_badge: 'Active 24/7 in Aranthangi & Pudukkottai District',
    hero_title: 'Dependable Heavy Lifting & Crane Hire in <span class="text-amber">Aranthangi</span>',
    hero_desc:
      'Owned and operated by <strong>Raja Vadivelu</strong>, SV Crane Service delivers fast, safe, and cost-effective lifting solutions with our <strong>12-Ton ACE 12XW Hydra Crane</strong> (<code>TN 33 AU 8730</code>). From construction erection to 24/7 vehicle recovery.',
    hero_cta_book: 'Book Crane Now',
    hero_cta_call: 'Call Raja Vadivelu',
    stat_cap: 'Max Lift Capacity',
    stat_model: 'Pick & Carry Hydra',
    stat_avail: 'Emergency Dispatch',
    stat_reg: 'Registered Fleet',
    card_proprietor: 'PROPRIETOR & LEAD OPERATOR',
    card_verified: 'Verified Local Service',
    card_note:
      'Direct owner-operated crane service—no middleman delays, transparent hourly or shift rates, and punctual arrival across Aranthangi & nearby towns.',
    svc_tag: 'OUR CAPABILITIES',
    svc_title: 'Complete Lifting & Shifting Solutions',
    svc_subtitle:
      'Equipped for industrial, commercial, agricultural, and emergency roadside operations across Aranthangi and neighboring districts.',
    svc_1_title: 'Construction & Steel Erection',
    svc_1_desc:
      'Precision hoisting of roofing trusses, steel columns, precast concrete slabs, centring sheets, and building materials at job sites.',
    svc_2_title: 'Machinery & Mill Shifting',
    svc_2_desc:
      'Safe unloading, positioning, and shifting of rice mill machinery, lathe units, heavy generators, and workshop equipment.',
    svc_3_title: 'Transformer & Pole Erection',
    svc_3_desc:
      'Controlled placement of electrical transformers, EB concrete poles, solar mounting structures, and telecom tower materials.',
    svc_4_title: '24/7 Vehicle Recovery',
    svc_4_desc:
      'Rapid roadside recovery and lifting for overturned tractors, lorries, tippers, and breakdown vehicles on state highways.',
    svc_5_title: 'Loading & Unloading',
    svc_5_desc:
      'Quick truck loading and unloading for heavy pipes, granite bundles, timber logs, water tanks, and containerized cargo.',
    svc_6_title: 'Farm & Borewell Support',
    svc_6_desc:
      'Assistance for agricultural motor lifting, borewell rig support, culvert ring placement, and rural infrastructure works.',
    fleet_tag: 'FEATURED MACHINERY',
    fleet_title: 'ACE 12XW Pick & Carry Mobile Crane',
    fleet_intro:
      'Built for Indian terrain and tight job sites, our ACE 12XW crane combines high lifting stability with agile road travel—ideal for both narrow town lanes in Aranthangi and open highway sites.',
    spec_k1: 'Crane Make & Model',
    spec_k2: 'Registration Number',
    spec_k3: 'Maximum Capacity',
    spec_v3: '12 Metric Tons',
    spec_k4: 'Hook Configuration',
    spec_v4: 'Main Heavy Hook + Auxiliary Fast Hook',
    spec_k5: 'Drive & Stability',
    spec_v5: 'Twin Heavy-Duty Front Tyres, Hydraulic Telescopic Boom',
    spec_k6: 'Rental Options',
    spec_v6: 'Hourly / Half-Day / Full-Day / Monthly Contract',
    fleet_h1: 'Regularly inspected hydraulics, wire ropes & safety hooks',
    fleet_h2: 'Experienced operation by Raja Vadivelu for zero-damage lifts',
    why_tag: 'WHY SV CRANE',
    why_title: 'Trusted Across Aranthangi for Safe Execution',
    why_1_t: 'Direct Owner Accountability',
    why_1_d:
      'Speak directly with Raja Vadivelu for scheduling, site assessment, and clear pricing without third-party brokerage.',
    why_2_t: 'On-Time Site Arrival',
    why_2_d:
      'We respect your crew and concrete/erection schedules—dispatching promptly from Aranthangi to minimize site downtime.',
    why_3_t: 'Safety-First Rigging',
    why_3_d:
      'Proper load balancing, dual-hook flexibility, and careful ground assessment before every heavy lift.',
    why_4_t: 'Fair & Transparent Rates',
    why_4_d:
      'Honest hourly, shift, and contract rates tailored for local builders, farmers, workshops, and emergency calls.',
    gal_tag: 'OUR FLEET IN ACTION',
    gal_title: 'SV Crane Gallery — Aranthangi',
    gal_sub: 'Click any photo to inspect our ACE 12XW unit (TN 33 AU 8730) up close.',
    gal_c1: 'ACE 12XW Telescopic Boom & SV Branding',
    gal_c2: 'Dual-Hook Heavy Lifting Assembly',
    gal_c3: 'Twin Front Axle & Operator Cabin',
    gal_zoom: 'View Full',
    area_tag: 'COVERAGE REGION',
    area_title: 'Serving Aranthangi & Surrounding Hubs',
    area_desc:
      'Headquartered in Aranthangi, we dispatch quickly across Pudukkottai, Thanjavur, and Sivaganga border towns for planned work and emergency recovery.',
    area_chip_1: 'Aranthangi (Base)',
    area_chip_2: 'Avudaiyarkoil',
    area_chip_3: 'Manamelkudi',
    area_chip_4: 'Keeramangalam',
    area_chip_5: 'Kattumavadi',
    area_chip_6: 'Peravurani',
    area_chip_7: 'Alangudi',
    area_chip_8: 'Mimisal',
    area_chip_9: 'Thondi',
    area_chip_10: 'Kottaipattinam',
    area_chip_11: 'Kulavaipatti',
    area_chip_12: 'Pudupatti',
    disp_live: 'FAST DISPATCH DESK',
    disp_title: 'Need Immediate Crane Support?',
    disp_desc:
      'For breakdowns, highway recovery, or urgent site lifts, call or message directly with your location and approximate load weight.',
    disp_owner_lbl: 'Proprietor:',
    disp_loc_lbl: 'Base Location:',
    disp_loc_val: 'Aranthangi, Pudukkottai Dt., Tamil Nadu',
    disp_hrs_lbl: 'Working Hours:',
    disp_hrs_val: '24 Hours / 7 Days (Emergency Ready)',
    disp_btn: 'Call Now for Instant Dispatch',
    book_tag: 'QUICK ESTIMATE & BOOKING',
    book_title: 'Request a Crane or Shift Quote',
    book_sub:
      'Configure your job details below to generate an instant dispatch summary. Send it directly via WhatsApp or submit your request for a callback from Raja Vadivelu.',
    faq_heading: 'Frequently Asked Questions',
    faq_1_q: 'How are crane rental charges calculated?',
    faq_1_a:
      'Rates depend on job duration (hourly, half-day, or full-day shift), travel distance from Aranthangi, and lift complexity. Share your job details for an upfront quote with no hidden charges.',
    faq_2_q: 'What maximum weight can the ACE 12XW lift?',
    faq_2_a:
      'Our ACE 12XW Pick & Carry crane is rated up to 12 Metric Tons depending on boom extension and lifting radius.',
    faq_3_q: 'Do you operate at night or on Sundays for emergencies?',
    faq_3_a:
      'Yes. SV Crane Service operates 24/7 for vehicle accident recovery, breakdown lifting, and urgent industrial or EB transformer jobs.',
    form_title: 'Job Dispatch Form',
    form_name: 'Your Name *',
    form_phone: 'Mobile Number *',
    form_job: 'Service Required',
    form_dur: 'Estimated Duration',
    form_loc: 'Work Location *',
    form_date: 'Required Date',
    form_notes: 'Load Weight & Site Notes',
    form_preview: 'Live Dispatch Summary:',
    form_submit: 'Send Booking via WhatsApp',
    form_copy: 'Copy Dispatch Details',
    ph_name: 'e.g. Karthik / Site Engineer',
    ph_phone: '+91 98XXX XXXXX',
    ph_loc: 'e.g. Aranthangi Bus Stand / Keeramangalam Rd',
    ph_notes: 'Approximate weight (in tons), height needed, or road access notes...',
    opt_job_1: 'Construction / Steel Erection',
    opt_job_2: 'Machinery / Generator Shifting',
    opt_job_3: 'Transformer / EB Pole Erection',
    opt_job_4: '24/7 Vehicle Recovery',
    opt_job_5: 'Material Loading / Unloading',
    opt_job_6: 'Agriculture / Borewell Work',
    opt_dur_1: 'Hourly / Short Lift (1–3 hrs)',
    opt_dur_2: 'Half-Day Shift (4 hrs)',
    opt_dur_3: 'Full-Day Shift (8 hrs)',
    opt_dur_4: 'Multi-Day / Contract',
    opt_dur_5: 'Emergency Recovery',
    fb_err_required: 'Please enter your Name, Mobile Number, and Work Location.',
    fb_ok_wa: 'Opening WhatsApp with your dispatch request...',
    fb_ok_copy: 'Dispatch summary copied to clipboard!',
    fb_err_copy: 'Summary ready above—please copy manually or use WhatsApp.',
    foot_about:
      'Professional 12-Ton ACE 12XW mobile crane hire in Aranthangi, managed by Raja Vadivelu. Reliable lifting for construction, industry, agriculture, and roadside recovery.',
    foot_links: 'Quick Links',
    foot_contact: 'Contact Dispatch',
    foot_town: 'Location:',
    mob_call: 'Call Now',
    mob_book: 'Book / Quote'
  },
  ta: {
    brand_sub: 'அறந்தாங்கி • ராஜா வடிவேலு',
    nav_services: 'சேவைகள்',
    nav_fleet: 'ACE 12XW கிரேன்',
    nav_gallery: 'புகைப்படங்கள்',
    nav_areas: 'சேவை பகுதிகள்',
    nav_book: 'முன்பதிவு',
    nav_dispatch: '24/7 சேவை',
    hero_badge: 'அறந்தாங்கி மற்றும் புதுக்கோட்டை மாவட்டத்தில் 24/7 சேவை',
    hero_title: '<span class="text-amber">அறந்தாங்கியில்</span> நம்பகமான ஹெவி கிரேன் சேவை',
    hero_desc:
      '<strong>ராஜா வடிவேலு</strong> அவர்களால் நடத்தப்படும் <strong>SV கிரேன் சர்வீஸ்</strong>, எங்கள் <strong>12-டன் ACE 12XW ஹைட்ரா கிரேன்</strong> (<code>TN 33 AU 8730</code>) மூலம் கட்டுமானப் பணிகள் முதல் 24/7 வாகன மீட்பு வரை பாதுகாப்பான சேவையை வழங்குகிறது.',
    hero_cta_book: 'கிரேன் முன்பதிவு செய்க',
    hero_cta_call: 'ராஜா வடிவேலுவை அழைக்க',
    stat_cap: 'அதிகபட்ச எடை திறன்',
    stat_model: 'பிக் & கேரி ஹைட்ரா',
    stat_avail: 'அவசர கால சேவை',
    stat_reg: 'பதிவு எண்',
    card_proprietor: 'உரிமையாளர் & ஆபரேட்டர்',
    card_verified: 'நம்பகமான உள்ளூர் சேவை',
    card_note:
      'இடைத்தரகர்கள் இன்றி நேரடி உரிமையாளர் சேவை — தெளிவான வாடகை விவரம் மற்றும் அறந்தாங்கி சுற்றுவட்டாரத்தில் சரியான நேரத்தில் வருகை.',
    svc_tag: 'எங்கள் சேவைகள்',
    svc_title: 'முழுமையான எடை தூக்கும் மற்றும் நகர்த்தும் சேவைகள்',
    svc_subtitle:
      'அறந்தாங்கி மற்றும் அண்டை மாவட்டங்களில் கட்டுமானம், தொழிற்சாலை, விவசாயம் மற்றும் அவசர சாலை மீட்புப் பணிகளுக்கான சிறந்த தேர்வு.',
    svc_1_title: 'கட்டுமானம் & ஸ்டீல் வேலைகள்',
    svc_1_desc:
      'கட்டிட டிரஸ்கள், இரும்புத் தூண்கள், கான்கிரீட் சிலாப்கள் மற்றும் கட்டுமானப் பொருட்களை பாதுகாப்பாக உயர்த்தி வைத்தல்.',
    svc_2_title: 'இயந்திரங்கள் & மில் ஷிஃப்டிங்',
    svc_2_desc:
      'ரைஸ் மில் இயந்திரங்கள், லேத் யூனிட்கள், ஹெவி ஜெனரேட்டர்கள் மற்றும் பட்டறை உபகரணங்களை கவனமாக இறக்கி பொருத்துதல்.',
    svc_3_title: 'டிரான்ஸ்ஃபார்மர் & மின் கம்பம்',
    svc_3_desc:
      'மின்சார டிரான்ஸ்ஃபார்மர்கள், EB கான்கிரீட் கம்பங்கள் மற்றும் சோலார் அமைப்புகளை பாதுகாப்பாக நிறுவுதல்.',
    svc_4_title: '24/7 வாகன மீட்பு சேவை',
    svc_4_desc:
      'நெடுஞ்சாலைகளில் கவிழ்ந்த டிராக்டர்கள், லாரிகள், டிப்பர்கள் மற்றும் பழுதான வாகனங்களை உடனடியாக மீட்டெடுத்தல்.',
    svc_5_title: 'லோடு ஏற்றுதல் & இறக்குதல்',
    svc_5_desc:
      'கனரக குழாய்கள், கிரானைட் கற்கள், மரத்தடிகள் மற்றும் தண்ணீர் தொட்டிகளை லாரிகளில் விரைவாக ஏற்றி இறக்குதல்.',
    svc_6_title: 'விவசாயம் & போர்வெல் உதவி',
    svc_6_desc:
      'விவசாய மோட்டார்கள் தூக்குதல், போர்வெல் பணிகள், பாலம் மற்றும் கிராமப்புற கட்டுமானப் பணிகளுக்கு முழு ஒத்துழைப்பு.',
    fleet_tag: 'எங்கள் இயந்திரம்',
    fleet_title: 'ACE 12XW பிக் & கேரி மொபைல் கிரேன்',
    fleet_intro:
      'சிறிய நகர சாலைகள் முதல் நெடுஞ்சாலைப் பணிகள் வரை எளிதாகச் சென்று செயல்படும் வகையில் வடிவமைக்கப்பட்ட ACE 12XW கிரேன்.',
    spec_k1: 'கிரேன் மாடல்',
    spec_k2: 'பதிவு எண்',
    spec_k3: 'அதிகபட்ச எடை திறன்',
    spec_v3: '12 மெட்ரிக் டன்',
    spec_k4: 'கொக்கி அமைப்பு',
    spec_v4: 'முதன்மை ஹெவி ஹுக் + துணை ஹுக்',
    spec_k5: 'சிறப்பம்சம்',
    spec_v5: 'இரட்டை முன் டயர்கள் & ஹைட்ராலிக் டெலஸ்கோபிக் பூம்',
    spec_k6: 'வாடகை முறை',
    spec_v6: 'மணிநேரம் / அரை நாள் / முழு நாள் / மாதாந்திர ஒப்பந்தம்',
    fleet_h1: 'முறையாகப் பராமரிக்கப்படும் ஹைட்ராலிக் மற்றும் வயர் ரோப் அமைப்பு',
    fleet_h2: 'ராஜா வடிவேலுவின் அனுபவமிக்க பாதுகாப்பான இயக்கம்',
    why_tag: 'ஏன் SV கிரேன்?',
    why_title: 'அறந்தாங்கியில் நம்பிக்கைக்குரிய பாதுகாப்பான சேவை',
    why_1_t: 'நேரடி உரிமையாளர் தொடர்பு',
    why_1_d: 'இடைத்தரகர் இன்றி நேரடியாக ராஜா வடிவேலுவிடம் பேசி வேலை மற்றும் வாடகையை உறுதி செய்யலாம்.',
    why_2_t: 'சரியான நேரத்தில் வருகை',
    why_2_d: 'உங்கள் பணிகள் தாமதமாகாமல் இருக்க அறந்தாங்கியில் இருந்து உடனடியாக கிரேன் அனுப்பி வைக்கப்படும்.',
    why_3_t: 'பாதுகாப்பான இயக்கம்',
    why_3_d: 'ஒவ்வொரு எடை தூக்கும் முன்பும் தரை உறுதி மற்றும் எடை சமநிலையை சரிபார்த்து செயல்படுகிறோம்.',
    why_4_t: 'நியாயமான கட்டணம்',
    why_4_d: 'கட்டுமானம், விவசாயம் மற்றும் அவசர தேவைகளுக்கு ஏற்ப வெளிப்படையான மற்றும் நியாயமான வாடகை.',
    gal_tag: 'புகைப்படத் தொகுப்பு',
    gal_title: 'SV கிரேன் — அறந்தாங்கி',
    gal_sub: 'எங்கள் ACE 12XW கிரேன் (TN 33 AU 8730) படங்களை பெரிதாக்கிப் பார்க்க கிளிக் செய்யவும்.',
    gal_c1: 'ACE 12XW டெலஸ்கோபிக் பூம் & SV கிரேன்',
    gal_c2: 'இரட்டை ஹுக் ஹெவி லிஃப்டிங் அமைப்பு',
    gal_c3: 'வலுவான இரட்டை முன் சக்கரங்கள் & கேபின்',
    gal_zoom: 'பெரிதாக்கு',
    area_tag: 'சேவை பகுதிகள்',
    area_title: 'அறந்தாங்கி & சுற்றுவட்டாரப் பகுதிகள்',
    area_desc:
      'அறந்தாங்கியை மையமாகக் கொண்டு சுற்றுவட்டார நகரங்கள் மற்றும் கிராமங்களுக்கு விரைந்து சேவை வழங்குகிறோம்.',
    area_chip_1: 'அறந்தாங்கி (மையம்)',
    area_chip_2: 'ஆவுடையார்கோவில்',
    area_chip_3: 'மணமேல்குடி',
    area_chip_4: 'கீரமங்கலம்',
    area_chip_5: 'காட்டுமாவடி',
    area_chip_6: 'பேராவூரணி',
    area_chip_7: 'ஆலங்குடி',
    area_chip_8: 'மிமிசல்',
    area_chip_9: 'தொண்டி',
    area_chip_10: 'கோட்டைப்பட்டினம்',
    area_chip_11: 'குளவாய்பட்டி',
    area_chip_12: 'புதுப்பட்டி',
    disp_live: 'விரைவு சேவை மையம்',
    disp_title: 'அவசர கிரேன் உதவி தேவையா?',
    disp_desc:
      'வாகன விபத்து மீட்பு அல்லது அவசர எடை தூக்க உங்கள் இடத்தையும் எடை விவரத்தையும் நேரடியாக அழைத்துத் தெரிவிக்கவும்.',
    disp_owner_lbl: 'உரிமையாளர்:',
    disp_loc_lbl: 'மையம்:',
    disp_loc_val: 'அறந்தாங்கி, புதுக்கோட்டை மாவட்டம்',
    disp_hrs_lbl: 'வேலை நேரம்:',
    disp_hrs_val: '24 மணி நேரமும் / வாரத்தின் 7 நாட்களும்',
    disp_btn: 'உடனடி சேவைக்கு அழைக்கவும்',
    book_tag: 'முன்பதிவு & கட்டண விவரம்',
    book_title: 'கிரேன் முன்பதிவு அல்லது கட்டணம் அறிய',
    book_sub:
      'கீழே உள்ள விவரங்களை நிரப்பி வாட்ஸ்அப் வழியாக நேரடியாக ராஜா வடிவேலுவுக்கு அனுப்பலாம்.',
    faq_heading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    faq_1_q: 'கிரேன் வாடகை எவ்வாறு கணக்கிடப்படுகிறது?',
    faq_1_a:
      'வேலை நேரம் (மணிநேரம், அரை நாள் அல்லது முழு நாள்), அறந்தாங்கியில் இருந்து தூரம் மற்றும் வேலையின் தன்மையைப் பொறுத்து வாடகை நிர்ணயிக்கப்படும்.',
    faq_2_q: 'ACE 12XW கிரேன் அதிகபட்சம் எவ்வளவு எடை தூக்கும்?',
    faq_2_a: 'எங்கள் ACE 12XW கிரேன் பூம் நீளத்தைப் பொறுத்து அதிகபட்சம் 12 மெட்ரிக் டன் வரை தூக்கும் திறன் கொண்டது.',
    faq_3_q: 'இரவு நேரங்கள் மற்றும் ஞாயிற்றுக்கிழமைகளில் சேவை உண்டா?',
    faq_3_a: 'ஆம். வாகன மீட்பு மற்றும் அவசரப் பணிகளுக்கு 24/7 கிரேன் சேவை உண்டு.',
    form_title: 'கிரேன் முன்பதிவு படிவம்',
    form_name: 'உங்கள் பெயர் *',
    form_phone: 'மொபைல் எண் *',
    form_job: 'தேவைப்படும் சேவை',
    form_dur: 'உத்தேச வேலை நேரம்',
    form_loc: 'வேலை நடைபெறும் இடம் *',
    form_date: 'தேவைப்படும் தேதி',
    form_notes: 'எடை & கூடுதல் விவரங்கள்',
    form_preview: 'முன்பதிவு சுருக்கம்:',
    form_submit: 'வாட்ஸ்அப்பில் அனுப்புக',
    form_copy: 'விவரங்களை நகலெடுக்க',
    ph_name: 'எ.கா. கார்த்திக் / சைட் இன்ஜினியர்',
    ph_phone: '+91 98XXX XXXXX',
    ph_loc: 'எ.கா. அறந்தாங்கி பஸ் நிலையம் / கீரமங்கலம் சாலை',
    ph_notes: 'உத்தேச எடை (டன்), தேவைப்படும் உயரம் அல்லது சாலை விவரங்கள்...',
    opt_job_1: 'கட்டுமானம் / ஸ்டீல் வேலைகள்',
    opt_job_2: 'இயந்திரங்கள் / ஜெனரேட்டர் ஷிஃப்டிங்',
    opt_job_3: 'டிரான்ஸ்ஃபார்மர் / மின் கம்பம் அமைப்பு',
    opt_job_4: '24/7 வாகன மீட்பு சேவை',
    opt_job_5: 'பொருட்கள் ஏற்றுதல் / இறக்குதல்',
    opt_job_6: 'விவசாயம் / போர்வெல் பணிகள்',
    opt_dur_1: 'மணிநேர வேலை (1–3 மணி)',
    opt_dur_2: 'அரை நாள் ஷிஃப்ட் (4 மணி)',
    opt_dur_3: 'முழு நாள் ஷிஃப்ட் (8 மணி)',
    opt_dur_4: 'பல நாட்கள் / ஒப்பந்தம்',
    opt_dur_5: 'அவசர வாகன மீட்பு',
    fb_err_required: 'தயவுசெய்து உங்கள் பெயர், மொபைல் எண் மற்றும் இடத்தை உள்ளிடவும்.',
    fb_ok_wa: 'உங்கள் முன்பதிவு விவரங்களுடன் வாட்ஸ்அப் திறக்கப்படுகிறது...',
    fb_ok_copy: 'முன்பதிவு விவரங்கள் நகலெடுக்கப்பட்டன!',
    fb_err_copy: 'மேலே உள்ள சுருக்கத்தை நகலெடுக்கவும் அல்லது வாட்ஸ்அப் மூலம் அனுப்பவும்.',
    foot_about:
      'அறந்தாங்கியில் ராஜா வடிவேலு அவர்களால் நடத்தப்படும் நம்பகமான 12-டன் ACE 12XW கிரேன் சேவை.',
    foot_links: 'விரைவு இணைப்புகள்',
    foot_contact: 'தொடர்புக்கு',
    foot_town: 'இடம்:',
    mob_call: 'அழைக்க',
    mob_book: 'முன்பதிவு'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initSiteConfig();
  initBookingForm();
  initLanguageToggle();
  initMobileNav();
  initLightbox();
  initScrollEffects();

  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

function initSiteConfig() {
  document.querySelectorAll('.js-call-link').forEach((link) => {
    link.setAttribute('href', `tel:${SITE_CONFIG.phoneRaw}`);
  });
  document.querySelectorAll('.js-phone-display').forEach((el) => {
    el.textContent = SITE_CONFIG.phoneDisplay;
  });
}

function initScrollEffects() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.main-nav a');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 140;
    let currentId = '';
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.getAttribute('id') || '';
      }
    });

    navLinks.forEach((link) => {
      const target = (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('active', Boolean(currentId && target === currentId));
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initLanguageToggle() {
  const toggleBtn = document.getElementById('langToggle');
  if (!toggleBtn) return;

  let currentLang = 'ta';
  const pills = toggleBtn.querySelectorAll('.lang-pill');

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang];
    if (!dict) return;

    window.__svLang = lang;
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) {
        if (node.tagName === 'OPTION') {
          node.textContent = dict[key];
        } else {
          node.innerHTML = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        node.setAttribute('placeholder', dict[key]);
      }
    });

    const jobSelect = document.getElementById('jobType');
    if (jobSelect) {
      jobSelect.dispatchEvent(new Event('change'));
    }

    pills.forEach((pill) => {
      pill.classList.toggle('active', pill.getAttribute('data-lang') === lang);
    });
  }

  applyLanguage(currentLang);

  toggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ta' : 'en';
    applyLanguage(currentLang);
  });
}

function initMobileNav() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mainNav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-img');
      const caption = item.getAttribute('data-caption') || '';
      if (src) openLightbox(src, caption);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const summaryText = document.getElementById('summaryText');
  const feedback = document.getElementById('formFeedback');
  const copyBtn = document.getElementById('copySummaryBtn');
  if (!form || !summaryText || !feedback || !copyBtn) return;

  const fields = {
    name: document.getElementById('customerName'),
    phone: document.getElementById('customerPhone'),
    job: document.getElementById('jobType'),
    duration: document.getElementById('duration'),
    location: document.getElementById('siteLocation'),
    date: document.getElementById('workDate'),
    notes: document.getElementById('jobNotes')
  };

  // Default work date to today
  if (fields.date && !fields.date.value) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    fields.date.value = `${yyyy}-${mm}-${dd}`;
  }

  function buildMessage() {
    const nameVal = (fields.name?.value || '').trim();
    const phoneVal = (fields.phone?.value || '').trim();
    const jobVal = fields.job?.value || 'Crane Service';
    const durVal = fields.duration?.value || 'Hourly';
    const locVal = (fields.location?.value || '').trim();
    const dateVal = fields.date?.value || 'Immediate';
    const notesVal = (fields.notes?.value || '').trim();

    return [
      `*SV Crane Service Booking Request (Aranthangi)*`,
      `Fleet: ${SITE_CONFIG.fleetUnit}`,
      `Service: ${jobVal}`,
      `Duration: ${durVal}`,
      `Date: ${dateVal}`,
      locVal ? `Location: ${locVal}` : null,
      nameVal ? `Customer: ${nameVal}` : null,
      phoneVal ? `Phone: ${phoneVal}` : null,
      notesVal ? `Notes: ${notesVal}` : null
    ]
      .filter(Boolean)
      .join('\n');
  }

  function updatePreview() {
    const jobVal = fields.job?.selectedOptions?.[0]?.textContent || fields.job?.value || '';
    const durVal = fields.duration?.selectedOptions?.[0]?.textContent || fields.duration?.value || '';
    const locVal = (fields.location?.value || '').trim();
    const locPart = locVal ? ` • ${locVal}` : '';
    summaryText.textContent = `${jobVal} • ${durVal}${locPart}`;
  }

  Object.values(fields).forEach((el) => {
    if (el) {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    }
  });
  updatePreview();

  function showFeedback(msg, isError = false) {
    feedback.textContent = msg;
    feedback.classList.toggle('is-error', isError);
    feedback.classList.toggle('is-success', !isError);
  }

  function t(key) {
    const lang = window.__svLang || 'en';
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = (fields.name?.value || '').trim();
    const phoneVal = (fields.phone?.value || '').trim();
    const locVal = (fields.location?.value || '').trim();

    if (!nameVal || !phoneVal || !locVal) {
      showFeedback(t('fb_err_required'), true);
      return;
    }

    const message = buildMessage();
    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    showFeedback(t('fb_ok_wa'), false);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  copyBtn.addEventListener('click', async () => {
    const message = buildMessage();
    try {
      await navigator.clipboard.writeText(message);
      showFeedback(t('fb_ok_copy'), false);
    } catch {
      showFeedback(t('fb_err_copy'), false);
    }
  });
}
