// Site content. Edit this file, then run `node build.mjs` to regenerate index.html.
//
// Media entries in `imagePaths` are either
//   'images/file.jpg'                                   an image, or
//   { video: 'images/x.mp4', poster: 'images/x.jpg' }   a silent looping video with a still poster.
// Videos load only when scrolled into view, pause when off screen, and stay on their
// poster for visitors who ask for reduced motion. Add `play: 'hover'` to play on hover only.

// Videos shown slower than real time carry `speed` (e.g. '66&times; slower', verified against the recording's
// frame rate; see tools/media/SOURCES.md) and `speedCorner` (tl, tr, bl, br): a small label drawn over the video.
export const imagePaths = {
  profilePhoto: 'images/web/profile.jpg',
  profilePhotoFull: 'images/ArielSlepyan_Picture.jpg',

  // Research highlights (short loops below the biography)
  highlightAdaptive: { video: 'images/web/hl_xampling.mp4', poster: 'images/web/hl_xampling.jpg', speed: '128&times; slower', speedCorner: 'tr' },
  highlightOpenTac: { video: 'images/web/hl_opentac.mp4', poster: 'images/web/hl_opentac.jpg' },
  highlightArena: { video: 'images/web/hl_arena.mp4', poster: 'images/web/hl_arena.jpg', speed: '4&times; slower', speedCorner: 'br' },

  newsNER: 'images/web/news_ner_2025.jpg',
  newsISCAS: 'images/web/news_iscas_2025.jpg',
  newsPointeSense: 'images/web/news_pointe_sense.jpg',
  newsReKinesis: 'images/web/news_rekinesis.jpg',
  newsTeachingAward: 'images/web/news_teaching_award.jpg',
  newsARCS: 'images/web/news_arcs.jpg',
  newsProsthesisInstrumentation: 'images/web/news_prosthesis_instrumentation.jpg',
  newsCurveAssure: 'images/web/news_curveassure.jpg',
  newsSpace: 'images/web/news_space.jpg',
  newsTEDCO: 'images/MII.png',
  newsATIP: 'images/ATIP.png',
  newsAITC: 'images/AITC.png',
  newsCoRLDemo: 'images/corl2026_agilex.jpg',
  newsCoRLAccept: 'images/web/news_corl_accept.jpg',
  newsMeta: 'images/meta_rlr_2026.jpg',
  newsNavonic: 'images/navonic_product.jpg',
  newsADI: 'images/logo_adi.png',
  newsMIT: 'images/logo_mit.png',
  newsPhD: 'images/phd_defense_2026.jpg',
  newsIROS: 'images/web/news_iros_2026.jpg',
  newsOpenTac: 'images/web/news_opentac.jpg',
  newsTactileArena: 'images/web/news_tactile_arena.jpg',
  newsPapers2026: 'images/web/news_spts.jpg',

  researchOpenTac: 'images/web/opentac.jpg',
  researchTactileArena: { video: 'images/web/tactile_arena.mp4', poster: 'images/web/tactile_arena.jpg', speed: '66&times; slower', speedCorner: 'tl' },
  researchAdaptive: { video: 'images/web/acts_dart.mp4', poster: 'images/web/acts_dart.jpg', speed: '400&times; slower', speedCorner: 'tl' },
  researchSPTS: 'images/web/spts.jpg',
  researchDTMF: { video: 'images/web/dtmf.mp4', poster: 'images/web/dtmf.jpg', speed: '4.7&times; slower', speedCorner: 'bl' },
  researchReview: 'images/web/review.jpg',
  researchHybridHand: 'images/web/hybrid_hand.jpg',
  researchReLACS: { video: 'images/web/relacs.mp4', poster: 'images/web/relacs.jpg', play: 'hover' },
  researchCoRL: { video: 'images/web/corl_demo.mp4', poster: 'images/web/corl_demo.jpg', play: 'hover' },
  researchOpenTacWorkshop: 'images/web/opentac_workshop.jpg',
  researchLC3Axis: { video: 'images/web/lc3axis.mp4', poster: 'images/web/lc3axis.jpg', play: 'hover' },
  researchFingertips: 'images/web/fingertip.jpg',
  researchSNNCompression: 'images/web/snn_compression.jpg',
  researchOpenTactileCAD: { video: 'images/web/opentactilecad.mp4', poster: 'images/web/opentactilecad.jpg', play: 'hover' },
  researchPlantarMocap: { video: 'images/web/plantar_insoles.mp4', poster: 'images/web/plantar_insoles.jpg', play: 'hover' },
  researchRodentArena: 'images/web/rodent_arena.jpg',
  researchPAS: 'images/web/pas.jpg',
  researchThermotactile: 'images/web/thermotactile.jpg',
  researchHDKinematics: 'images/web/kinematics.jpg',
  researchVibrations: 'images/web/first_contact.jpg',
  researchISCAS: 'images/web/iscas_demo.jpg',
  researchInvariance: 'images/web/invariance.jpg',
  researchSensoPatch: 'images/web/sensopatch.jpg',
  researchWavelets: 'images/web/wavelet.jpg',
  researchChannelSelection: 'images/web/wavelet_emg.jpg',
  researchHFStim: 'images/web/hfstim.jpg',
  researchHFO: 'images/web/brainsci.jpg',
  researchMultilayerSensor: 'images/web/multilayer_sensor.jpg',
  researchNeuromorphicFeedback: 'images/web/nf_feedback.jpg',
  researchHapticTouch: 'images/web/haptic_touch.jpg',
  researchSpatialFreq: 'images/web/texture_discrimination.jpg',
  researchRFID: 'images/web/rfid.jpg',
  researchDCC: 'images/web/dcc_2025.jpg',

  teachingPCBWatch: 'images/web/pcb_class_2023.jpg',
  teachingPCBgif: { video: 'images/web/pcb_watch.mp4', poster: 'images/web/pcb_watch.jpg' },
  teachingProsthesis: 'images/web/prosthesis_instrumentation_class.jpg'
};

const OPENTAC_AUTHORS = '<strong>A. Slepyan</strong>, G. C. R. Bethala, J. Gu, A. R. Dangle, Y. Zhou, H. Fu, J. Sim, T. Basu, X. Yin, M. F. Karim, G. Hager&dagger;, H. Bharadhwaj&dagger;, A. Bhattad&dagger;, K. M. Jatavallabhula&dagger;, and N. Thakor&dagger;';

export const siteContent = {
  name: 'Ariel (Arik) Slepyan',
  description: 'Ariel (Arik) Slepyan, ICoN Postdoctoral Fellow at MIT. Research in tactile sensing, computational sensing, and robot learning.',
  bio: [
    `I am an ICoN Postdoctoral Fellow at <a href="https://www.mit.edu/">MIT</a>, working with <a href="https://people.csail.mit.edu/pulkitag/">Prof. Pulkit Agrawal</a> in <a href="https://www.csail.mit.edu/">CSAIL</a> / EECS and <a href="https://www.seethapathilab.org/">Prof. Nidhi Seethapathi</a> in <a href="https://bcs.mit.edu/">Brain and Cognitive Sciences</a>. My research spans <strong>tactile sensing, computational sensing, and robot learning</strong>. At MIT, I study how humans and robots integrate touch and proprioception for dexterous manipulation.`,
    `I completed my PhD in <a href="https://www.ece.jhu.edu/">Electrical and Computer Engineering</a> at <a href="https://www.jhu.edu/">Johns Hopkins University</a> in 2026, advised by <a href="https://www.bme.jhu.edu/people/faculty/nitish-v-thakor/">Prof. Nitish Thakor</a>, with additional mentorship from <a href="https://engineering.jhu.edu/faculty/trac-duy-tran/">Prof. Trac Tran</a> on compressive sensing and adaptive sampling. By co-designing sensors, electronics, and sampling algorithms, I developed tactile skins with over 1,000 sensing elements operating at 1 kHz without dedicated readout circuitry at each element.`,
    `I lead <a href="https://opentac.github.io/">OpenTac</a>, an open-source ecosystem for customizable tactile sensing. My work also extends to biomechanics and neuroscience, including <a href="https://tactilearena.github.io/">TactileArena</a>, a high-density tactile floor for studying animal locomotion.`,
    `I earned my B.S. (2020) and M.S.E. (2021) in Biomedical Engineering at Johns Hopkins and interned at <a href="https://tech.facebook.com/reality-labs/">Meta Reality Labs Research</a> in 2026, developing tactile sensors for dexterous robotic hands. Outside research, I enjoy tennis, basketball, skiing, photography, and playing guitar.`
  ],
  socialLinks: [
    { text: 'Email', url: 'mailto:aslepyan@mit.edu' },
    { text: 'CV', url: 'data/cv.pdf' },
    { text: 'Google Scholar', url: 'https://scholar.google.com/citations?hl=en&user=8uVwi4UAAAAJ&view_op=list_works&sortby=pubdate' },
    { text: 'GitHub', url: 'https://github.com/aslepyan/' },
    { text: 'LinkedIn', url: 'https://www.linkedin.com/in/ariel-slepyan-9b930812b/' }
  ],
  // Small in-page links under the contact links. Set to [] to hide.
  sectionLinks: [
    { text: 'News', url: '#news' },
    { text: 'Selected Work', url: '#research' },
    { text: 'Publications', url: '#publications' },
    { text: 'Patents', url: '#patents' },
    { text: 'Service', url: '#service' },
    { text: 'Teaching', url: '#teaching' }
  ],

  // Short experimental loops between the biography and the news. Set `show: false` to hide.
  highlights: {
    show: true,
    items: [
      {
        mediaKey: 'highlightAdaptive',
        alt: 'Two ball drops onto a tactile skin. The raster-scan map stays empty; the adaptive-sampling map shows the impact.',
        caption: 'Ball impacts recorded with conventional (top) and adaptive (bottom) tactile sampling.',
        link: { text: 'Adaptive sampling', url: 'https://aslepyan.github.io/CompressiveTactileSubsampling/' }
      },
      {
        mediaKey: 'highlightOpenTac',
        alt: 'A thumb presses a small OpenTac skin. Beside it, the measured pressure map with shear arrows.',
        caption: 'Normal pressure (color) and shear forces (arrows) measured with an OpenTac skin, shown in real time.',
        link: { text: 'OpenTac', url: 'https://opentac.github.io/' }
      },
      {
        mediaKey: 'highlightArena',
        alt: 'Overhead video of a rat walking on the tactile floor, with the loaded taxels under each paw highlighted.',
        caption: 'Paw contacts during rat locomotion, measured with 16,384 tactile sensing elements.',
        link: { text: 'TactileArena', url: 'https://tactilearena.github.io/' }
      }
    ]
  },

  news: {
    title: 'Recent News',
    visibleCount: 4,
    items: [
      { imageKey: 'newsCoRLDemo', alt: 'A robot gripper fitted with OpenTac skins', text: '<strong>Nov 2026:</strong> We presented <a href="https://opentac.github.io/"><strong>OpenTac</strong></a> at <a href="https://2026.corl.org/">CoRL 2026</a> in Austin, with a live demo and a poster at the <a href="https://beneath-the-policy.github.io/">Workshop on Everything Beneath the Policy</a>.' },
      { imageKey: 'newsTactileArena', alt: 'Pressure maps and 3D reconstructions of rat paw contacts', text: '<strong>Oct 2026:</strong> Our <a href="https://tactilearena.github.io/"><strong>TactileArena</strong></a> paper is on <a href="https://doi.org/10.64898/2026.10.22.760735">bioRxiv</a>! It describes a modular floor with 16,384 tactile sensing elements that measures the ground-contact forces of freely moving rats. The hardware designs, software, and data are all open on the <a href="https://tactilearena.github.io/">project website</a>.' },
      { imageKey: 'newsOpenTac', alt: 'More than 30 fabricated OpenTac sensors of different shapes', text: '<strong>Oct 2026:</strong> We released <a href="https://opentac.github.io/"><strong>OpenTac</strong></a>, an open ecosystem for designing and building tactile skins that measure normal and shear forces. The paper is on <a href="https://arxiv.org/abs/2610.31661">arXiv</a>, and all hardware, software, and design tools are <a href="https://github.com/opentac/opentac">open source</a>!' },
      { imageKey: 'newsIROS', alt: 'Guiding a UR5e robot arm by hand with the LC 3-Axis sensor', text: '<strong>Sep 2026:</strong> A great IROS 2026! I co-organized the workshop <a href="https://tactile-dexterity-iros.github.io/"><em>Scalable Tactile Sensing for Dexterous Manipulation</em></a>, and <a href="https://www.linkedin.com/in/lucas-feng/">Lucas Feng</a> presented our <a href="https://lucasfeng7.github.io/lc-3-axis/">LC 3-Axis</a> force sensor at the <em>Sensors and Actuators for Dexterous Manipulation</em> workshop. Earlier this year, I presented <a href="https://opentac.github.io/cad/"><em>Open-Tactile CAD</em></a> at IEEE Haptics Symposium 2026.' },
      { imageKey: 'newsCoRLAccept', alt: 'A UMI gripper holding a ball, with its tactile readings', text: '<strong>Sep 2026:</strong> Our demo <em>Scalable 3D Force-Sensing Tactile Skins for Robot Learning</em> was accepted at <a href="https://2026.corl.org/">CoRL 2026</a>!' },
      { imageKey: 'newsMIT', alt: 'MIT logo', isLogo: true, text: '<strong>Jul 2026:</strong> Excited to start as an <strong>ICoN Postdoctoral Fellow at MIT</strong> (CSAIL and BCS), working with <a href="https://people.csail.mit.edu/pulkitag/">Pulkit Agrawal</a> and <a href="https://www.seethapathilab.org/">Nidhi Seethapathi</a>!' },
      { imageKey: 'newsADI', alt: 'Analog Devices logo', isLogo: true, text: '<strong>Jul 2026:</strong> Thrilled that we received <strong>$300k from Analog Devices</strong> for <em>Learning kHz Muscle-Memory Control Loops for Dexterous Robotic Hands</em>! I wrote the proposal to fund my postdoctoral research (PI: <a href="https://people.csail.mit.edu/pulkitag/">Pulkit Agrawal</a>).' },
      { imageKey: 'newsPhD', alt: 'Ariel Slepyan and Nitish Thakor shaking hands after the defense', text: '<strong>Jun 2026:</strong> I defended my PhD, <em>Scalable Large-Area, High-Density Tactile Sensing through Compressive Sampling</em>! Huge thanks to my advisor <a href="https://www.bme.jhu.edu/people/faculty/nitish-v-thakor/">Nitish Thakor</a> (pictured) and everyone in the lab.' },
      { imageKey: 'newsMeta', alt: 'Ariel Slepyan with colleagues at Meta Reality Labs Research', text: '<strong>Jun 2026:</strong> Wrapped up a great Research Scientist internship at <a href="https://tech.facebook.com/reality-labs/"><strong>Meta Reality Labs Research</strong></a> (Robotics) in Redmond, working on tactile sensing for dexterous robotic hands. Thank you to the team!' },
      { imageKey: 'newsPapers2026', alt: 'The Single-Pixel Tactile Skin on a UR5 robot arm, with front and back views of the sensor', text: '<strong>2026:</strong> Two papers out! <a href="https://www.nature.com/articles/s44172-026-00697-2">Single-Pixel Tactile Skin</a> in <em>Communications Engineering</em>, and our review <a href="https://ieeexplore.ieee.org/document/11393898">Scalable Tactile Sensing Skins</a> in <em>Proceedings of the IEEE</em>.' },
      { imageKey: 'newsNavonic', alt: 'Navonic pressure-sensing insole and electronics', text: '<strong>2025:</strong> <a href="https://www.navonic.co/">Navonic</a> won the Pava Center Innovation & Entrepreneurship Award ($15k)!' },
      { imageKey: 'newsNER', alt: 'Ariel Slepyan holding the NER 2025 Best Demo Award certificate', text: '<strong>Nov 2025:</strong> Thrilled to win the Best Demo Award at <a href="https://neuro.embs.org/2025/">NER 2025</a>! We covered an entire animal cage floor with 16,384 tactile sensing elements to track the gait of freely moving small animals.' },
      { imageKey: 'newsISCAS', alt: 'Receiving the Best Live Demo Award at ISCAS 2025', text: '<strong>May 2025:</strong> Our compressive tactile sensing demo won the Best Live Demo Award (1st among 34 demonstrations) at <a href="https://2025.ieee-iscas.org/conference-awards">ISCAS 2025</a>! Visitors fired NERF darts at our tactile "dart board," which located each hit and scored the shot.' },
      { imageKey: 'newsAITC', alt: 'AITC logo', isLogo: true, text: '<strong>May 2025:</strong> We were selected for a <a href="https://aitc.jhu.edu/news/hopkins-aitc-announces-awardees-of-fifth-funding-round/">$200k AITC award</a> to use my high-density plantar pressure sensors for wearable motion tracking in older adults!' },
      { imageKey: 'newsATIP', alt: 'Johns Hopkins Institute for Clinical and Translational Research logo', isLogo: true, text: '<strong>May 2025:</strong> We were awarded a <a href="https://ictr.johnshopkins.edu/funding/atip/recipients/">$40k ATIP award</a> to use my high-density plantar pressure sensors for gait analysis in rehabilitation!' },
      { imageKey: 'newsPointeSense', alt: 'A ballet pointe shoe fitted with a pressure sensor', text: '<strong>May 2025:</strong> PointeSense, a team I mentored that uses my high-density pressure sensors in ballet shoes, was featured by <a href="https://hub.jhu.edu/2025/06/17/ballet-pointe-shoes-safety-engineering/">JHU Hub</a>!' },
      { imageKey: 'newsReKinesis', alt: 'Diagram of the ReKinesis sensorized insoles, app, and gait analysis', text: '<strong>May 2025:</strong> ReKinesis, which uses high-density plantar pressure sensing to estimate human kinematics, is an NIA Startup Challenge finalist and was featured by <a href="https://hub.jhu.edu/2025/05/09/national-institute-on-aging-2025-start-up-challenge/">JHU Hub</a>!' },
      { imageKey: 'newsARCS', alt: 'Portrait of Ariel Slepyan', text: '<strong>Aug 2024:</strong> Proud to be named a <a href="https://engineering.jhu.edu/ece/news/arik-slepyan-receives-arcs-mwc-chapter-scholar-award/">2024 ARCS Scholar</a>!' },
      { imageKey: 'newsTeachingAward', alt: 'Receiving the 2024 WSE Excellence in Teaching, Advising, and Mentoring Award', text: '<strong>May 2024:</strong> Honored to receive a <a href="https://engineering.jhu.edu/faculty-staff/excellence-in-teaching-advising-mentoring-awards/">2024 WSE Excellence in Teaching, Advising, and Mentoring Award</a>!' },
      { imageKey: 'newsTEDCO', alt: 'Maryland Innovation Initiative logo', isLogo: true, text: '<strong>Mar 2024:</strong> We were awarded a $115k TEDCO MII grant to explore commercializing my scalable tactile sensors as pressure-sensing insoles!' },
      { imageKey: 'newsCurveAssure', alt: 'The CurveAssure wearable spine monitor', text: '<strong>Jun 2023:</strong> CurveAssure, where I led hardware development, received a <a href="https://engineering.jhu.edu/news/curveassure-receives-presidents-venture-fellowship/">President’s Venture Fellowship</a>, with $100,000 in project funding!' },
      { imageKey: 'newsProsthesisInstrumentation', alt: 'Ariel Slepyan in the JHU Hub video about the Prosthesis Instrumentation course', text: '<strong>Feb 2023:</strong> <a href="https://hub.jhu.edu/2023/02/06/intersession-prosthesis-instrumentation/">JHU made a video</a> about the Prosthesis Instrumentation intersession course I co-taught with Sriramana Sankar!' },
      { imageKey: 'newsSpace', alt: 'A spiral galaxy', text: '<strong>Sep 2022:</strong> We were awarded a $25k Space@Hopkins Seed Grant to explore scalable tactile sensors for use in space!' }
    ]
  },

  research: {
    title: 'Research',
    publicationsTitle: 'Publications',
    workshopsTitle: 'Demos, Workshop Papers & Abstracts',
    visibleCount: 5,
    intro: `<p>My research focuses on three closely related areas:</p>
      <ul>
        <li><strong>Computational sensing:</strong> How can we design sensors and algorithms that extract more information from fewer measurements?</li>
        <li><strong>Scalable tactile sensing:</strong> How can we give robots and wearable devices a high-resolution sense of touch across large, complex surfaces?</li>
        <li><strong>Sensorimotor learning and control:</strong> How can robots use tactile and proprioceptive feedback to develop fast, dexterous manipulation skills?</li>
      </ul>`,
    // Publications and demos, newest first. `selected: true` also lists an item under Selected Work,
    // in the order given by `selectedOrder`.
    legend: '* Equal contribution &middot; &dagger; Equal advising',
    selectedOrder: ['opentac', 'acts', 'tactilearena', 'spts', 'dtmf', 'review', 'hybrid-hand'],
    items: [
      {
        id: 'opentac',
        imageKey: 'researchOpenTac',
        selected: true,
        title: 'OpenTac: An Open Ecosystem for Customizable, Scalable, and Transferable 3D Tactile Sensing',
        url: 'https://arxiv.org/abs/2610.31661',
        authors: OPENTAC_AUTHORS,
        venue: '<em>arXiv preprint</em>, 2026<br>Live demo at CoRL 2026; workshop paper at the CoRL 2026 <a href="https://beneath-the-policy.github.io/">Workshop on Everything Beneath the Policy</a>',
        links: [{ text: 'project page', url: 'https://opentac.github.io/' }, { text: 'arXiv', url: 'https://arxiv.org/abs/2610.31661' }, { text: 'code', url: 'https://github.com/opentac/opentac' }],
        description: 'OpenTac is an open-source ecosystem for designing, fabricating, and deploying customizable tactile skins. A structured overlay converts shear into pressure differences between neighboring taxels, so each skin measures both normal and shear forces. Using its automatic design tool, we built more than 30 sensors for different robots, demonstrated feedback control and policy learning on four robot platforms, and achieved over 19× faster readout of sparse contacts with adaptive acquisition.'
      },
      {
        id: 'tactilearena',
        imageKey: 'researchTactileArena',
        selected: true,
        title: 'Scalable high-density tactile arenas for measuring ground-contact forces in freely moving animals',
        url: 'https://doi.org/10.64898/2026.10.22.760735',
        authors: 'W. Lu*, <strong>A. Slepyan</strong>*, P. Perkins, A. Ascani Orsini, K. Quinn, and N. Thakor',
        venue: '<em>bioRxiv preprint</em>, 2026',
        award: '<a href="#rodent-arena-demo"><strong>Best Demo Award, IEEE NER 2025</strong></a>',
        links: [{ text: 'project page', url: 'https://tactilearena.github.io/' }, { text: 'bioRxiv', url: 'https://doi.org/10.64898/2026.10.22.760735' }, { text: 'code', url: 'https://github.com/tactilearena/tactilearena.github.io' }, { text: 'data', url: 'https://doi.org/10.5281/zenodo.23286364' }],
        description: 'A modular floor with 16,384 tactile sensing elements measures the ground-contact forces of freely moving animals at a nominal 1 kHz, using adaptive compressive sampling to concentrate measurements around active contacts. In a rat model of sciatic nerve injury, it measured reduced loading of the injured hindlimb and increased loading of the opposite limb, including changes that conventional gait timing measures underestimated.'
      },
      {
        id: 'opentac-btp',
        imageKey: 'researchOpenTacWorkshop',
        type: 'workshop',
        title: 'OpenTac: Making Tactile Sensor Design Configurable for Robot Learning',
        url: 'https://openreview.net/forum?id=cg2GSk4CNa',
        authors: OPENTAC_AUTHORS,
        venue: '<em>CoRL Workshop on Everything Beneath the Policy</em>, 2026',
        links: [{ text: 'paper', url: 'https://openreview.net/forum?id=cg2GSk4CNa' }, { text: 'project page', url: 'https://opentac.github.io/' }]
      },
      {
        id: 'corl-demo',
        imageKey: 'researchCoRL',
        type: 'workshop',
        title: 'Scalable 3D Force-Sensing Tactile Skins for Robot Learning',
        url: null,
        authors: '<strong>A. Slepyan</strong>, G. C. R. Bethala, J. Gu, A. R. Dangle, Y. Zhou, H. Fu, J. Sim, T. Basu, X. Yin, M. F. Karim, G. Hager, A. Bhattad, H. Bharadhwaj, K. M. Jatavallabhula, and N. Thakor',
        venue: '<em>Conference on Robot Learning (CoRL), Demo Track</em>, 2026',
        links: [{ text: 'project page', url: 'https://opentac.github.io/' }, { text: 'CoRL demos', url: 'https://2026.corl.org/program/demos' }],
        description: 'Thin, flexible tactile skins that measure distributed normal and shear forces, demonstrated on UMI and AgileX grippers for teleoperation, data collection, and robot learning.'
      },
      {
        id: 'lc3axis',
        imageKey: 'researchLC3Axis',
        type: 'workshop',
        title: 'LC 3-Axis: An Accurate Three-Axis Force Sensor Assembled with Readily Available Off-the-Shelf Components with No Designed Compliant Element',
        url: 'https://lucasfeng7.github.io/lc-3-axis/',
        authors: 'L. Feng, <strong>A. Slepyan</strong>, K. Murthy, and N. Thakor',
        venue: '<em>IROS Workshop on Sensors and Actuators for Dexterous Manipulation</em>, 2026',
        links: [{ text: 'project page', url: 'https://lucasfeng7.github.io/lc-3-axis/' }, { text: 'paper', url: 'https://lucasfeng7.github.io/lc-3-axis/paper/lc-3-axis-iros2026.pdf' }, { text: 'code/CAD', url: 'https://github.com/lucasfeng7/lc-3-axis' }],
        description: 'A 3-axis force sensor made from four commercial load cells and two 3D-printed plates for under $120. It has a 2.6–3.5 mN noise floor, less than 1% off-axis leakage, and agreement with a commercial reference within 1.0–2.5% of full scale. Here, it lets a user guide a UR5e robot by hand through admittance control.'
      },
      {
        id: 'opentactilecad',
        imageKey: 'researchOpenTactileCAD',
        type: 'workshop',
        title: 'Open-Tactile CAD: Automatic Design of High-Density Tactile Skins from Arbitrary Geometry for Scalable Deployment and Transferable Learning',
        url: 'https://opentac.github.io/cad/',
        authors: '<strong>A. Slepyan</strong>, D. Poppert, T. Tran, and N. Thakor',
        venue: '<em>IEEE Haptics Symposium, Cross-Cutting Challenge on the Sense of Touch in Contact-Rich Dexterous Robot Manipulation</em>, 2026 (poster and demo)',
        links: [{ text: 'design tool', url: 'https://opentac.github.io/cad/' }, { text: 'code', url: 'https://github.com/opentac/opentac' }, { text: 'program', url: 'https://haptics2026.netlify.app/program/ccc2' }],
        description: 'A design tool that automatically generates high-density tactile skin layouts and routes the flexible circuit from a surface\'s geometry.'
      },
      {
        id: 'thermotactile',
        imageKey: 'researchThermotactile',
        title: 'Cross-modal neuromorphic model for thermotactile perception and nociception: validated on a biomimetic finger',
        url: null,
        authors: 'F. Wang, M. M. Iskarous, S. Sankar, <strong>A. Slepyan</strong>, N. Thakor, and G. Cheng',
        venue: '<em>Philosophical Transactions of the Royal Society B</em>, in press',
        links: [],
        description: 'A soft biomimetic robotic finger encodes force, vibration, and temperature signals as spike trains. One pathway identifies surfaces across temperatures, and a nociceptive pathway lets the robot withdraw early from hot or highly abrasive contact.'
      },
      {
        id: 'relacs',
        imageKey: 'researchReLACS',
        title: 'ReLACS: Responsive Learned Adaptive Compressive Subsampling for Efficient Readout of Large-Area Tactile Skins',
        url: 'https://ieeexplore.ieee.org/abstract/document/11510445',
        authors: 'D. Poppert*, <strong>A. Slepyan</strong>*, N. Thakor, and T. Tran',
        venue: '<em>Data Compression Conference (DCC)</em>, 2026',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/abstract/document/11510445' }],
        description: 'ReLACS jointly learns an adaptive sampler and a sparse reconstruction network from 24,000 real tactile interactions. It outperforms fixed sampling patterns at every measurement budget, improving reconstruction PSNR by about 1 to 4 dB, and runs in real time at up to about 1 kHz.'
      },
      {
        id: 'plantar-embc',
        imageKey: 'researchPlantarMocap',
        title: 'Towards the Estimation of Lower Limb Flexion Angles using High-Density Plantar Pressure Sensing',
        url: null,
        authors: 'S. Bello, <strong>A. Slepyan</strong>, J. Chen, B. Hall, R. Roemmich, and N. Thakor',
        venue: '<em>IEEE Engineering in Medicine and Biology Conference (EMBC)</em>, 2026',
        links: [{ text: 'conference program', url: 'https://cmsworkshops.com/EMBC2026/view_paper.php?PaperNum=4195&SessionID=1161' }],
        description: 'We estimate lower-limb joint flexion angles from high-density pressure-sensing insoles and validate them against motion capture on a split-belt treadmill. The goal is wearable gait analysis outside the lab.'
      },
      {
        id: 'acts',
        imageKey: 'researchAdaptive',
        selected: true,
        title: 'Adaptive Compressive Tactile Subsampling: Enabling High Spatiotemporal Resolution in Scalable Robotic Skin',
        url: 'https://arxiv.org/abs/2410.13847',
        authors: '<strong>A. Slepyan</strong>*, D. Li*, H. Cai, R. McGovern, A. Aug, S. Sankar, T. Tran, and N. Thakor',
        venue: '<em>arXiv preprint</em>, 2024 (revised 2025)',
        award: '<a href="#iscas-demo"><strong>Best Live Demo Award, IEEE ISCAS 2025</strong></a>',
        links: [{ text: 'project page', url: 'https://aslepyan.github.io/CompressiveTactileSubsampling/' }, { text: 'arXiv', url: 'https://arxiv.org/abs/2410.13847' }, { text: 'code', url: 'https://github.com/aslepyan/CompressiveTactileSubsampling' }],
        description: 'Large tactile arrays are typically read one element at a time, which limits most to frame rates below 100 Hz. ACTS measures an adaptively chosen subset of elements and reconstructs the full image with a learned dictionary, reaching 1,000 frames per second on a 1,024-element array (18× faster than raster scanning) and classifying objects within 20 ms of contact.'
      },
      {
        id: 'spts',
        imageKey: 'researchSPTS',
        selected: true,
        title: 'Single-Pixel Tactile Skin via Compressive Sampling',
        url: 'https://www.nature.com/articles/s44172-026-00697-2',
        authors: '<strong>A. Slepyan</strong>*, L. Xing*, R. Zhang*, and N. Thakor',
        venue: '<em>Communications Engineering</em>, 2026',
        links: [{ text: 'paper', url: 'https://www.nature.com/articles/s44172-026-00697-2' }, { text: 'arXiv', url: 'https://arxiv.org/abs/2511.16898' }, { text: 'code', url: 'https://github.com/aslepyan/SPTS' }],
        description: 'SPTS performs compressive sampling directly in hardware. Each sensing element applies a programmable analog weight, and the resulting currents are summed onto a single output. With just 20 measurements per frame, a 10 × 10 array achieved at least 98% object classification accuracy at an effective 3,500 frames per second. We captured an 8-ms projectile impact in 23 reconstructed frames.'
      },
      {
        id: 'dtmf',
        imageKey: 'researchDTMF',
        selected: true,
        title: 'Analog Dual-Tone Multifrequency Signaling for Scalable Tactile Skin With Automatic Data Compression and a Single-Wire Output',
        url: 'https://ieeexplore.ieee.org/abstract/document/11516513',
        authors: '<strong>A. Slepyan</strong>, Y. Luo, E. Levenshus, S. Sankar, A. Aug, M. Iskarous, and N. Thakor',
        venue: '<em>IEEE Sensors Journal</em>, 2026',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/abstract/document/11516513' }, { text: 'code', url: 'https://github.com/aslepyan/TactileDTMF' }],
        description: 'Analog DTMF assigns each row and column of a 16 × 16 array its own carrier frequency, so the whole array is read as 32 tone magnitudes on a single wire, without electronics at each sensing element. It reached 80% object classification accuracy within about 10 ms of contact, compared with about 40 ms for raster scanning.'
      },
      {
        id: 'review',
        imageKey: 'researchReview',
        selected: true,
        title: 'Scalable Tactile Sensing Skins: Wiring and Data Management',
        url: 'https://ieeexplore.ieee.org/document/11393898',
        authors: '<strong>A. Slepyan</strong>, J. Chen, and N. Thakor',
        venue: '<em>Proceedings of the IEEE</em>, 2025',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/11393898' }],
        description: 'We review approaches to the wiring and data management problems of large-area tactile skins, from multiplexing schemes and wireless communication to send-on-delta coding, hardware compression, and compressed sensing, with a focus on scalable communication architectures.'
      },
      {
        id: 'hybrid-hand',
        imageKey: 'researchHybridHand',
        selected: true,
        title: 'A natural biomimetic prosthetic hand with neuromorphic tactile sensing for precise and compliant grasping',
        url: 'https://www.science.org/doi/10.1126/sciadv.adr9300',
        authors: 'S. Sankar, W.-Y. Cheng, J. Zhang, <strong>A. Slepyan</strong>, M. M. Iskarous, R. J. Greene, R. DeBrabander, J. Chen, A. Gupta, and N. V. Thakor',
        venue: '<em>Science Advances</em>, 2025',
        links: [{ text: 'paper', url: 'https://www.science.org/doi/10.1126/sciadv.adr9300' }, { text: 'JHU Hub Feature', url: 'https://hub.jhu.edu/2025/03/05/prosthetic-robotic-hand/' }],
        description: 'We developed a prosthetic hand with soft robotic joints, a rigid endoskeleton, and three neuromorphic tactile sensing layers inspired by human skin. Controlled by electromyography, it grasps everyday objects that vary in texture, weight, and compliance and distinguishes them with 99.69% average accuracy.'
      },
      {
        id: 'rodent-arena-demo',
        imageKey: 'researchRodentArena',
        type: 'workshop',
        title: 'A High-Density Tactile Arena for Neuroengineering Research: Continuous Gait Tracking in Freely Behaving Rodents',
        url: null,
        authors: '<strong>A. Slepyan</strong>, A. Ascani Orsini, K. Quinn, and N. Thakor',
        venue: '<em>IEEE EMBS Conference on Neural Engineering (NER)</em>, 2025 <span class="award">(Winner of Best Demo Award)</span>',
        links: [{ text: 'project page', url: 'https://tactilearena.github.io/' }],
        description: 'Large-area compressive tactile floors (up to 128&times;128 = 16,384 sensing elements) for cages and runways that continuously track the footprints and gait of freely behaving rodents.'
      },
      {
        id: 'iscas-demo',
        imageKey: 'researchISCAS',
        type: 'workshop',
        title: 'Live Demonstration: Compressive Subsampling for High-Speed Large-Area Tactile Sensing',
        url: 'https://ieeexplore.ieee.org/abstract/document/11043348',
        authors: '<strong>A. Slepyan</strong>, D. Li, T. Tran, and N. Thakor',
        venue: '<em>IEEE International Symposium on Circuits and Systems (ISCAS)</em>, 2025 <span class="award">(Winner of Best Live Demo Award, 1st among 34 demonstrations)</span>',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/abstract/document/11043348' }],
        description: 'A live demo of compressive tactile sensing at 1000 Hz, tracking where NERF darts hit a tactile sensing board.'
      },
      {
        id: 'pas',
        imageKey: 'researchPAS',
        type: 'workshop',
        title: 'PAS: Probabilistic Adaptive Subsampling for Scalable Tactile Skins',
        url: 'https://shanluo.github.io/ViTacWorkshops/content/ViTac2025_Paper_10.pdf',
        authors: '<strong>A. Slepyan</strong> and N. Thakor',
        venue: '<em>ICRA ViTac Workshop</em>, 2025',
        links: [{ text: 'paper', url: 'https://shanluo.github.io/ViTacWorkshops/content/ViTac2025_Paper_10.pdf' }],
        description: 'PAS adapts its sampling probabilities from the measurements it has just taken, improving reconstruction of small and medium contacts, where random subsampling wastes measurements.'
      },
      {
        id: 'kinematics-vitac',
        imageKey: 'researchHDKinematics',
        type: 'workshop',
        title: 'Predicting Kinematics from High-Density Plantar Pressure Sensing',
        url: 'https://shanluo.github.io/ViTacWorkshops/content/ViTac2025_Paper_09.pdf',
        authors: 'S. Bello, <strong>A. Slepyan</strong>, J. Chen, and N. Thakor',
        venue: '<em>ICRA ViTac Workshop</em>, 2025',
        links: [{ text: 'paper', url: 'https://shanluo.github.io/ViTacWorkshops/content/ViTac2025_Paper_09.pdf' }],
        description: 'High-resolution plantar pressure measurements and a Gaussian mixture model estimate 3D lower-limb joint angles in real time for wearable gait analysis.'
      },
      {
        id: 'first-contact',
        imageKey: 'researchVibrations',
        title: 'Vibrations at First Contact Encode Object Stiffness Before Grasp Completion',
        url: 'https://ieeexplore.ieee.org/document/11060835',
        authors: 'A. Pimpalkar, <strong>A. Slepyan</strong>, and N. Thakor',
        venue: '<em>IEEE Sensors Letters</em>, 2025',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/11060835' }],
        description: 'We estimate an object’s stiffness from vibrations at first contact, before the robot completes its grasp.'
      },
      {
        id: 'snn-compression',
        imageKey: 'researchSNNCompression',
        title: 'Neuromorphic Compression of Tactile Data with Spiking Neural Networks',
        url: 'https://ieeexplore.ieee.org/document/11588951',
        authors: 'V. Chari, M. Iskarous, D. Li, <strong>A. Slepyan</strong>, N. Thakor, and J. Downey',
        venue: '<em>IEEE EMBS Conference on Neural Engineering (NER)</em>, 2025',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/11588951' }],
        description: 'Spiking neural networks compress spiking tactile data (handwritten digits and traced shapes) into low-dimensional latent representations, achieving over 99% compression while keeping over 80% classification accuracy.'
      },
      {
        id: 'fingertips',
        imageKey: 'researchFingertips',
        title: 'Biomimetic Fingertips: Friction Modulation Through Surface-Responsive Texture Triggered by Microvibration Sensing',
        url: 'https://ieeexplore.ieee.org/document/11178177',
        authors: 'K. Cheng, M. Wang, <strong>A. Slepyan</strong>, and N. Thakor',
        venue: '<em>IEEE Sensors Letters</em>, 2025',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/11178177' }],
        description: 'Inspired by how human fingertips wrinkle when wet, this robotic fingertip uses a piezoelectric vibration sensor to classify the surface it touches (&gt;94% accuracy) and nitinol actuators to wrinkle its silicone skin on demand, increasing friction by up to 66%.'
      },
      {
        id: 'dcc-2025',
        imageKey: 'researchDCC',
        type: 'workshop',
        title: 'Compressive Subsampling for Scalable Tactile Skin',
        url: 'https://ieeexplore.ieee.org/document/10992472',
        authors: '<strong>A. Slepyan</strong>*, D. Li*, T. Tran, and N. Thakor',
        venue: '<em>Data Compression Conference (DCC)</em>, 2025 (poster abstract)',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/10992472' }],
        description: 'Early results using compressive sensing to reduce the readout demands of tactile skins.'
      },
      {
        id: 'invariance',
        imageKey: 'researchInvariance',
        title: 'Invariant neuromorphic representations of tactile stimuli improve robustness of a real-time texture classification system',
        url: 'https://advanced.onlinelibrary.wiley.com/doi/10.1002/aisy.202401078',
        authors: 'M. M. Iskarous, Z. Chaudhry, F. Li, S. Bello, S. Sankar, <strong>A. Slepyan</strong>, N. Chugh, C. L. Hunt, R. J. Greene, and N. V. Thakor',
        venue: '<em>Advanced Intelligent Systems</em>, 2025',
        links: [{ text: 'paper', url: 'https://advanced.onlinelibrary.wiley.com/doi/10.1002/aisy.202401078' }],
        description: 'Neuromorphic tactile representations that account for changes in contact force and speed improve the robustness of real-time texture classification.'
      },
      {
        id: 'sensopatch',
        imageKey: 'researchSensoPatch',
        title: 'SensoPatch: A Reconfigurable Haptic Feedback with High-Density Tactile Sensing Glove',
        url: 'https://ieeexplore.ieee.org/document/10798282',
        authors: 'Y. Angkanapiwat, <strong>A. Slepyan</strong>, R. J. Greene, and N. Thakor',
        venue: '<em>IEEE Biomedical Circuits and Systems Conference (BioCAS)</em>, 2024',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/10798282' }],
        description: 'A high-density tactile glove and a reconfigurable haptic patch form a closed-loop sensory feedback system.'
      },
      {
        id: 'wavelets',
        imageKey: 'researchWavelets',
        title: 'Wavelet Transforms Significantly Sparsify and Compress Tactile Interactions',
        url: 'https://www.mdpi.com/1424-8220/24/13/4243',
        authors: '<strong>A. Slepyan</strong>, M. Zakariaie, T. Tran, and N. Thakor',
        venue: '<em>Sensors</em>, 2024',
        links: [{ text: 'paper', url: 'https://www.mdpi.com/1424-8220/24/13/4243' }, { text: 'code', url: 'https://github.com/aslepyan/TactileWavelets' }],
        description: 'We quantify spatial and temporal sparsity in tactile signals using wavelet transforms, and use it to compress the data and reconstruct tactile interactions from fewer samples.'
      },
      {
        id: 'channel-selection',
        imageKey: 'researchChannelSelection',
        title: 'Channel selection and wavelet transformation-based data compression preserve motor unit information',
        url: 'https://ieeexplore.ieee.org/document/10782539',
        authors: 'S. Wang, K. N. Quinn, <strong>A. Slepyan</strong>, L. Qin, and N. V. Thakor',
        venue: '<em>IEEE Engineering in Medicine and Biology Conference (EMBC)</em>, 2024',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/10782539' }],
        description: 'A data compression strategy for EMG signals that preserves essential motor unit information for prosthetic control.'
      },
      {
        id: 'hf-stim',
        imageKey: 'researchHFStim',
        title: 'A Multi-Channel, Low-Voltage, High-Frequency Programmable Electrical Stimulator for Sensory Feedback',
        url: 'https://ieeexplore.ieee.org/document/10388769',
        authors: '<strong>A. Slepyan</strong>*, S. Krishnan*, T. Li, and N. Thakor',
        venue: '<em>IEEE Biomedical Circuits and Systems Conference (BioCAS)</em>, 2023',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/10388769' }],
        description: 'A programmable high-frequency electrical stimulator provides sensory feedback in prosthetic and robotic systems.'
      },
      {
        id: 'hfo',
        imageKey: 'researchHFO',
        title: 'Time-frequency analysis of somatosensory evoked high-frequency (600 Hz) oscillations as an early indicator of arousal recovery after hypoxic-ischemic brain injury',
        url: 'https://www.mdpi.com/2076-3425/13/1/2',
        authors: 'Z. Ou, Y. Guo, P. Gharibani, <strong>A. Slepyan</strong>, D. Routkevitch, A. Bezerianos, R. G. Geocadin, and N. V. Thakor',
        venue: '<em>Brain Sciences</em>, 2023',
        links: [{ text: 'paper', url: 'https://www.mdpi.com/2076-3425/13/1/2' }],
        description: 'We use wavelet analysis to study high-frequency brain oscillations as a possible marker of recovery after brain injury.'
      },
      {
        id: 'neuromorphic-feedback',
        imageKey: 'researchNeuromorphicFeedback',
        title: 'Real-Time, Dynamic Sensory Feedback Using Neuromorphic Tactile Signals and Transcutaneous Electrical Nerve Stimulation',
        url: 'https://ieeexplore.ieee.org/document/9948609',
        authors: 'Y. Tian, <strong>A. Slepyan</strong>, M. M. Iskarous, S. Sankar, C. L. Hunt, and N. V. Thakor',
        venue: '<em>IEEE Biomedical Circuits and Systems Conference (BioCAS)</em>, 2022',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/9948609' }],
        description: 'A system that translates event-based neuromorphic tactile signals directly into sensory feedback for the user.'
      },
      {
        id: 'multilayer',
        imageKey: 'researchMultilayerSensor',
        title: 'Flexible Multilayer Tactile Sensor on a Soft Robotic Fingertip',
        url: 'https://ieeexplore.ieee.org/document/9967059',
        authors: 'S. Sankar, <strong>A. Slepyan</strong>, M. M. Iskarous, W.-Y. Cheng, R. DeBrabander, J. Zhang, A. Gupta, and N. V. Thakor',
        venue: '<em>IEEE Sensors</em>, 2022',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/9967059' }],
        description: 'A flexible multilayer sensor detects forces and vibrations on a soft robotic fingertip, mimicking aspects of human skin.'
      },
      {
        id: 'haptic-touch',
        imageKey: 'researchHapticTouch',
        title: 'Haptic Touch: A retrofittable tactile sensing glove and haptic feedback armband for scalable and robust sensory feedback',
        url: 'https://ieeexplore.ieee.org/document/9925475',
        authors: 'A. Aug, <strong>A. Slepyan</strong>, E. Levenshus, and N. Thakor',
        venue: '<em>IEEE International Conference on Biomedical Robotics and Biomechatronics (BioRob)</em>, 2022',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/9925475' }],
        description: 'A tactile sensing glove and haptic feedback armband add touch feedback to existing prosthetic hands.'
      },
      {
        id: 'texture',
        imageKey: 'researchSpatialFreq',
        title: 'Texture Discrimination Using a Neuromimetic Asynchronous Flexible Tactile Sensor Array with Spatial Frequency Encoding',
        url: 'https://ieeexplore.ieee.org/document/9441136',
        authors: '<strong>A. Slepyan</strong>, S. Sankar, and N. Thakor',
        venue: '<em>10th International IEEE/EMBS Conference on Neural Engineering (NER)</em>, 2021',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/9441136' }],
        description: 'A flexible sensor uses frequency multiplexing to distinguish textures.'
      },
      {
        id: 'rfid',
        imageKey: 'researchRFID',
        title: 'Towards scalable soft e-skin: Flexible event-based tactile-sensors using wireless sensor elements embedded in soft elastomer',
        url: 'https://ieeexplore.ieee.org/document/9224353',
        authors: '<strong>A. Slepyan</strong> and N. Thakor',
        venue: '<em>8th IEEE International Conference on Biomedical Robotics and Biomechatronics (BioRob)</em>, 2020',
        links: [{ text: 'paper', url: 'https://ieeexplore.ieee.org/document/9224353' }],
        description: 'An electronic skin uses RFID tags as wireless sensing elements.'
      }
    ]
  },

  visualizers: {
    title: 'Tactile Visualizers',
    intro: 'Browser tools for viewing live data from our tactile arrays (Chrome, connected over USB):',
    items: [
      { text: 'Shear force visualizer', url: '/shear_vis.html' },
      { text: 'Compressive sampling and real-time reconstruction (32 × 32 array)', url: '/code_recon_D_fast_All.html' }
    ]
  },

  patents: {
    title: 'Patents and Invention Disclosures',
    visibleCount: 4,
    items: [
      { title: 'Systems and Methods for Learned Adaptive Measurement Selection Using Greedy-Oracle Supervision', status: 'Invention Disclosure', number: null, details: 'JHU Tech ID #C19459' },
      { title: 'Systems and Methods for Multi-Axis Force Extraction from High-Resolution Tactile Arrays', status: 'Invention Disclosure', number: null, details: 'JHU Tech ID #C19151' },
      { title: 'Wearable Plantar Sensor-Based System for Lower Limb Biomechanics', status: 'Provisional Patent Application', number: 'US 63/992,527', details: 'JHU Tech ID #C18700' },
      { title: 'Scalable Distributed Tactile Sensors Without Integrated Circuits Using Resonance Multiplexed Piezoelectric Sensors', status: 'PCT Patent Application', number: 'WO 2026/039281 A1', details: 'JHU Tech ID #C18042' },
      { title: 'A Scalable, Non-Invasive, High-Frequency Stimulator for Tactile Sensory Feedback', status: 'PCT Patent Application', number: 'WO 2025/255066 A1', details: 'JHU Tech ID #C18182' },
      { title: 'Scalable Sensor Arrays Through Row Column Compressive Sensing', status: 'PCT Patent Application', number: 'WO 2025/250998 A1', details: 'JHU Tech ID #C18041' },
      { title: 'Scalable, Event-Based Sensing Using Wireless Sensor Elements Embedded in Flexible Elastomer', status: 'Allowed US Patent Application', number: 'US 2024/0185007 A1', details: 'JHU Tech ID #C16118' }
    ]
  },

  service: {
    title: 'Service',
    workshops: [
      'Co-organizer, <a href="https://tactile-dexterity-iros.github.io/"><em>Scalable Tactile Sensing for Dexterous Manipulation</em></a> workshop at IROS 2026 (September 27, Pittsburgh), with Homanga Bharadhwaj, Irmak Guzey, Haozhi Qi, Wenzhen Yuan, and Gregory Hager'
    ],
    reviewing: 'IJRR, IEEE RA-L, IEEE/ASME T-MECH, IEEE TVLSI, RSS 2027 (shepherd), ICRA 2027, IROS (2025, 2026), ISCAS 2026, World Haptics 2025, ICECS (2022, 2024, 2025), BioRob (2022, 2024), CoRL 2026 workshops',
    leadership: 'Co-President, JHU ECE Graduate Student Association (2023–2025)'
  },

  teaching: {
    title: 'Teaching',
    // Each block renders as text on the left and its photo or video on the right (stacked on phones).
    intro: {
      text: 'I enjoy designing hands-on courses that take students from a hardware idea through design, fabrication, and testing. At Johns Hopkins, I developed and taught two intersession courses to more than 110 students. I have also mentored 48 research students since 2020, 15 of whom have co-authored peer-reviewed papers.',
      media: { key: 'teachingPCBWatch', alt: 'Students wearing their finished watches (2023)', caption: 'Students wearing their finished watches (2023)' }
    },
    courses: [
      {
        title: 'EN.520.299 – PCB Design and Microcontroller Programming',
        when: 'Winter 2023, 2024, 2025',
        description: 'I created this course to give students practical experience turning electronic prototypes into compact, manufacturable circuit boards. Each student designs and builds a custom PCB wristwatch, working through schematic design and board layout in KiCad, manufacturing, surface-mount assembly, and low-power ATtiny microcontroller programming.',
        note: 'The watch keeps time with a standard 32.768 kHz crystal and uses sleep modes for an estimated three-year battery life on a single coin cell.',
        quote: '“Arik is extremely helpful, and willing to put in the extra time for both students who are struggling and those who want to go above and beyond. 10/10 instructor!”',
        quoteSource: '2023 Student Evaluation',
        media: { key: 'teachingPCBgif', alt: 'Operation of the PCB watch', caption: 'Operation of the PCB watch', portrait: true }
      },
      {
        title: 'EN.580.113 – Prosthesis Instrumentation',
        when: 'Winter 2023 &middot; <a href="https://hub.jhu.edu/2023/02/06/intersession-prosthesis-instrumentation/">Featured in JHU Hub</a>',
        description: 'I co-developed and co-taught this course with Sriramana Sankar. Students learned about myoelectric signals and prosthetic instrumentation by designing and building game controllers that let people with transradial amputations play Minecraft.',
        quote: '“Being able to explore the latest prosthetic designs and learning how to build them.”',
        quoteSource: '2023 Student Evaluation',
        media: { key: 'teachingProsthesis', alt: 'Students in the Prosthesis Instrumentation class' }
      }
    ]
  },

  footer: 'The background shows <a href="https://arxiv.org/abs/2410.13847">dictionary elements</a> learned from tactile data.<br>Website modified from <a href="https://jonbarron.info/">Jon Barron</a>. The <a href="https://github.com/jonbarron/jonbarron_website">source code</a>.'
};
