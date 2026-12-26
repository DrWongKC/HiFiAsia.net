import type { Article } from '../types/article.ts'

export const ARTICLES: readonly Article[] = [
  {
    id: 'art-300b-set-monoblocks',
    slug: 'living-voice-of-the-300b-single-ended-triode',
    title: 'Eight Watts of Authority: Inside Tokyo’s Hand-Wound 300B Monoblocks',
    subtitle:
      'Why amorphous-core output transformers and zero global feedback still redefine midrange immediacy in modern listening rooms.',
    excerpt:
      'In a quiet workshop tucked behind Akihabara’s backstreets, a boutique builder pairs Finemet output iron with Western Electric-spec directly heated triodes. We spent six weeks measuring and listening.',
    category: 'Amplification',
    publishedAt: '2026-12-18',
    readingTimeMinutes: 9,
    featured: true,
    artwork: 'triode-tube',
    tags: ['300B', 'Single-Ended Triode', 'Class A', 'Japan', 'Transformers'],
    author: {
      name: 'Kenji Takahashi',
      role: 'Senior Amplifier Editor',
      location: 'Tokyo, Japan',
    },
    referenceGear: {
      model: 'Kurogane Reference SE-300M',
      origin: 'Tokyo, Japan',
      topology: 'Zero-Feedback Class-A SET',
      specs: [
        { label: 'Rated Output', value: '8.5 W @ 8 Ω (5% THD)' },
        { label: 'Input Sensitivity', value: '680 mV RMS' },
        { label: 'Frequency Bandwidth', value: '14 Hz – 48 kHz (-1.5 dB)' },
        { label: 'Signal-to-Noise', value: '96 dB (A-weighted)' },
        { label: 'Tube Complement', value: '300B / 6SN7GT / 5U4GB' },
      ],
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'b-300b-1',
        text: 'Ask any engineer steeped in high-power solid-state topology what eight watts can realistically accomplish, and the reply usually hinges on headroom calculations and loudspeaker sensitivity charts. Yet the moment a well-built single-ended 300B amplifier locks onto a high-efficiency transducer, arithmetic surrenders to microdynamic texture.',
      },
      {
        type: 'paragraph',
        id: 'b-300b-2',
        text: 'The Kurogane SE-300M refuses every nostalgic shortcut. Instead of relying on oversized coupling capacitors to mask transformer roll-off, its output stage winds oxygen-free copper interleavings around a cobalt-doped amorphous core. On the bench, square-wave rise time at 10 kHz stays remarkably clean without ringing, preserving transient edges that older grain-oriented silicon-steel designs soften.',
      },
      {
        type: 'heading',
        id: 'b-300b-h1',
        level: 2,
        text: 'Power Supply Silence and Filament Regulation',
      },
      {
        type: 'paragraph',
        id: 'b-300b-3',
        text: 'With a directly heated triode, the cathode is the filament itself—meaning any ripple on the heater rail injects hum straight into the gain path. Kurogane isolates the DC filament supply behind dual choke-input filters and low-noise Schottky rectification, pulling residual hum floor below 0.25 millivolts at the 8-ohm binding posts. Even on 102 dB horn drivers, dead air between notes remains ink-black.',
      },
      {
        type: 'pullQuote',
        id: 'b-300b-q1',
        quote:
          'Great single-ended amplification does not color music with syrup; it strips away the veil of crossover distortion so wood, brass, and room decay arrive intact.',
        attribution: 'Kenji Takahashi, Bench & Listening Notes',
      },
      {
        type: 'callout',
        id: 'b-300b-c1',
        title: 'Bench Observation: Harmonic Distribution',
        body: 'At 1 W / 1 kHz into 8 Ω, second-order harmonic distortion sits at -48 dB while third-order drops past -74 dB, tapering monotonically above the fifth harmonic. That clean monotonic decay explains why vocal phrasing remains effortless long before clipping.',
        tone: 'technical',
      },
      {
        type: 'heading',
        id: 'b-300b-h2',
        level: 2,
        text: 'In the Listening Room',
      },
      {
        type: 'listeningNotes',
        id: 'b-300b-l1',
        trackTitle: 'Autumn Leaves (Live at Jazz Workshop)',
        artist: 'Tsuyoshi Yamamoto Trio',
        format: 'DXD 24-bit / 352.8 kHz Master',
        notes:
          'The piano hammer strikes retain percussive bite while the double bass body blooms naturally into the room corners—no one-note bloom, just tactile string tension and studio air.',
      },
      {
        type: 'paragraph',
        id: 'b-300b-4',
        text: 'Pair these monoblocks carelessly with a dipped 3-ohm electrostatic load and physics will remind you of their limits. Mate them to 94 dB or higher loudspeakers with benign phase angles, however, and very little at any price feels as alive.',
      },
    ],
  },
  {
    id: 'art-discrete-r2r-dac',
    slug: 'precision-resistor-ladders-inside-modern-r2r-dacs',
    title: 'Precision at 0.01%: Why Discrete R-2R Ladder DACs Are Having a Renaissance',
    subtitle:
      'Exploring FPGA-calibrated thin-film resistor arrays from Singapore and Shenzhen against flagship delta-sigma silicon.',
    excerpt:
      'Once considered economically impractical outside aerospace instrumentation, hand-matched resistor ladders have surged back into reference digital front ends—thanks to modern FPGA error compensation.',
    category: 'Digital & DACs',
    publishedAt: '2026-12-11',
    readingTimeMinutes: 11,
    featured: false,
    artwork: 'r2r-ladder',
    tags: ['R-2R', 'DAC', 'FPGA', 'NOS', 'Singapore', 'Measurements'],
    author: {
      name: 'Mei-Ling Tan',
      role: 'Digital Architecture Correspondent',
      location: 'Singapore',
    },
    referenceGear: {
      model: 'Meridian-East Draco R2R MKII',
      origin: 'Singapore / Shenzhen',
      topology: 'Balanced 26-bit Discrete R-2R + FPGA',
      specs: [
        { label: 'Resistor Tolerance', value: '0.01% Vishay Foil Array' },
        { label: 'Dynamic Range', value: '124 dB (20 Hz – 20 kHz)' },
        { label: 'THD+N @ 0 dBFS', value: '0.0018% (NOS) / 0.0009% (OS)' },
        { label: 'Output Impedance', value: '100 Ω Balanced XLR' },
        { label: 'Max Sample Rate', value: 'PCM 768 kHz / DSD512' },
      ],
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'b-r2r-1',
        text: 'For two decades, delta-sigma modulator chips dominated digital-to-analog conversion through sheer integration density and noise shaping. Yet across listening rooms in Singapore, Hong Kong, and Taipei, a distinct shift has gathered pace: listeners gravitating toward discrete R-2R sign-magnitude resistor ladders.',
      },
      {
        type: 'heading',
        id: 'b-r2r-h1',
        level: 2,
        text: 'Solving the MSB Matching Bottleneck',
      },
      {
        type: 'paragraph',
        id: 'b-r2r-2',
        text: 'Classical R-2R ladders live or die by the precision of their most significant bits. Even a 0.05% resistance drift on the top bit introduces measurable linearity steps at low signal levels. Modern boutique Asian designs overcome physical tolerances by pairing temperature-stabilized thin-film resistors with factory-measured lookup calibration stored inside a dedicated FPGA.',
      },
      {
        type: 'callout',
        id: 'b-r2r-c1',
        title: 'NOS vs. Linear-Phase Oversampling',
        body: 'In Non-Oversampling (NOS) mode, the Draco bypasses digital interpolation filters entirely, delivering zero pre-ringing on impulse responses at the cost of gentle -2.6 dB roll-off by 20 kHz on 44.1 kHz Red Book streams.',
        tone: 'technical',
      },
      {
        type: 'pullQuote',
        id: 'b-r2r-q1',
        quote:
          'When FPGA correction eliminates zero-crossing glitches, an R-2R ladder combines analog-like density with studio-grade noise floors.',
      },
      {
        type: 'listeningNotes',
        id: 'b-r2r-l1',
        trackTitle: 'Koto Song (2025 Remaster)',
        artist: 'Dave Brubeck Quartet',
        format: 'FLAC 16-bit / 44.1 kHz',
        notes:
          'Switching from OS to NOS trades a sliver of uppermost cymbal sheen for unmistakable acoustic weight on cymbal bells and sax reed texture.',
      },
      {
        type: 'paragraph',
        id: 'b-r2r-3',
        text: 'Measurements confirm that well-executed discrete ladders are no longer merely romantic alternatives—they now achieve 20-bit true linearity on the Audio Precision analyzer while honoring phase integrity.',
      },
    ],
  },
  {
    id: 'art-planar-transducer-review',
    slug: 'nanometer-diaphragms-kyoto-planar-magnetic-review',
    title: 'Tension & Transparency: Six Weeks with Kyoto’s 1.2-Micron Planar Headphone',
    subtitle:
      'Ultra-light vapor-deposited aluminum traces meet open-grille acoustic damping in a flagship transducer built for nearfield truth.',
    excerpt:
      'At under 380 grams on the scale, the Seiryu P1 challenges the stereotype that reference planar-magnetic headphones must feel like studio clamps.',
    category: 'Reviews',
    publishedAt: '2026-12-04',
    readingTimeMinutes: 8,
    featured: false,
    artwork: 'planar-driver',
    tags: ['Headphones', 'Planar Magnetic', 'Review', 'Kyoto', 'Personal Audio'],
    author: {
      name: 'Haruto Sato',
      role: 'Personal Audio Lead',
      location: 'Osaka, Japan',
    },
    referenceGear: {
      model: 'Seiryu Acoustics P1 Reference',
      origin: 'Kyoto, Japan',
      topology: 'Open-Back Dual-Sided Planar Magnetic',
      specs: [
        { label: 'Diaphragm Thickness', value: '1.2 µm PEEK Film' },
        { label: 'Impedance', value: '38 Ω purely resistive' },
        { label: 'Sensitivity', value: '97 dB / 1 mW' },
        { label: 'Magnet Array', value: 'Dual N52 Neodymium Flux-Shaped' },
        { label: 'Chassis Weight', value: '372 g (excluding cable)' },
      ],
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'b-planar-1',
        text: 'Planar-magnetic headphones excel at bass extension and low harmonic distortion, yet heavy dual-magnet arrays often punish listeners after forty minutes. Seiryu Acoustics milled the P1’s magnesium yokes using aerospace pocket-chamfering to trim mass without introducing frame resonance.',
      },
      {
        type: 'heading',
        id: 'b-planar-h1',
        level: 2,
        text: 'Purely Resistive Load Meets Class-A Headphone Stages',
      },
      {
        type: 'paragraph',
        id: 'b-planar-2',
        text: 'Because planar traces exhibit virtually flat phase across the audible band, the P1 measures a rock-steady 38 ohms from 20 Hz to 20 kHz. Unlike high-impedance dynamic drivers, its tonal balance does not drift wildly across amplifier output impedances—though it rewards high-current Class-A solid-state stages with extra sub-bass snap.',
      },
      {
        type: 'callout',
        id: 'b-planar-c1',
        title: 'Pad Geometry & Ear-Gain Tuning',
        body: 'Perforated lambskin pads angle the driver 7 degrees forward, delivering a natural 3 kHz pinna gain without the fatiguing 6 kHz peak common on overly damped planar prototypes.',
        tone: 'listening',
      },
      {
        type: 'listeningNotes',
        id: 'b-planar-l1',
        trackTitle: 'Soledad',
        artist: 'Gidon Kremer & Astor Piazzolla Ensemble',
        format: 'SACD ISO / DSD64',
        notes:
          'Bandoneon bellows breath and bowed string rosin resolve effortlessly across a wide, uncluttered lateral stage.',
      },
      {
        type: 'paragraph',
        id: 'b-planar-3',
        text: 'If your listening leans toward hyper-warm tube bloom, the P1 may feel uncompromisingly candid. For mastering engineers and acoustic purists, its speed and featherweight ergonomics set a new benchmark.',
      },
    ],
  },
  {
    id: 'art-cast-horn-waveguides',
    slug: 'physics-of-cast-bronze-horn-loudspeakers',
    title: 'Cast in Bronze: Why Acoustic Horn Waveguides Still Captivate Live-Music Purists',
    subtitle:
      'Controlling directivity through tractrix geometry eliminates room reflections and unlocks effortless concert-hall scale.',
    excerpt:
      'When properly contoured, a compression-driven waveguide acts less like a megaphone and more like an acoustic impedance transformer between driver and room.',
    category: 'Transducers',
    publishedAt: '2026-11-26',
    readingTimeMinutes: 10,
    featured: false,
    artwork: 'horn-waveguide',
    tags: ['Horns', 'Loudspeakers', 'Directivity', 'High Efficiency', 'Crossovers'],
    author: {
      name: 'David Lim',
      role: 'Loudspeaker & Acoustics Writer',
      location: 'Kuala Lumpur, Malaysia',
    },
    referenceGear: {
      model: 'Nara Foundry T-400 Coaxial Horn',
      origin: 'Nara, Japan',
      topology: '2-Way Cast-Bronze Tractrix + 15" Paper Woofer',
      specs: [
        { label: 'Sensitivity', value: '99.5 dB / 2.83 V / 1 m' },
        { label: 'Nominal Impedance', value: '12 Ω (min 8.4 Ω @ 110 Hz)' },
        { label: 'Crossover Point', value: '580 Hz Linkwitz-Riley 2nd Order' },
        { label: 'Horn Cutoff', value: '290 Hz Tractrix Flare' },
        { label: 'Cabinet Mass', value: '84 kg per channel' },
      ],
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'b-horn-1',
        text: 'Most negative impressions of horn loudspeakers trace back to early theater horns designed to throw sound across balconies rather than sit three meters from a listener’s sofa. Thin metal flares barked with stored energy; poorly matched throats compressed vocal overtones.',
      },
      {
        type: 'heading',
        id: 'b-horn-h1',
        level: 2,
        text: 'Constant Directivity Without "Horn Shout"',
      },
      {
        type: 'paragraph',
        id: 'b-horn-2',
        text: 'Sand-casting the T-400 flare in silicon bronze elevates wall thickness to 11 millimeters, pushing structural modes far outside the crossover passband. Coupled with a beryllium-alloy 2-inch compression diaphragm and a gentle 580 Hz crossover, the system maintains uniform 90-degree horizontal dispersion down into the vocal fundamental.',
      },
      {
        type: 'pullQuote',
        id: 'b-horn-q1',
        quote:
          'When diaphragm excursion shrinks by an order of magnitude, Doppler modulation vanishes—and dynamic swings stop compressing at higher SPL.',
      },
      {
        type: 'callout',
        id: 'b-horn-c1',
        title: 'Room Integration Advantage',
        body: 'Because the tractrix mouth restricts vertical splash onto the ceiling and floor, early first reflections drop by roughly 6 dB compared to wide-baffle dome tweeters.',
        tone: 'technical',
      },
      {
        type: 'listeningNotes',
        id: 'b-horn-l1',
        trackTitle: 'Symphonic Dances, Op. 45: Non allegro',
        artist: 'Minnesota Orchestra / Eiji Oue',
        format: '24-bit / 176.4 kHz PCM',
        notes:
          'Tutti brass crescendos erupt from near silence with startling immediacy—zero strain, zero hardening, and layered front-to-back orchestral depth.',
      },
    ],
  },
  {
    id: 'art-coreless-direct-drive',
    slug: 'coreless-direct-drive-turntable-engineering',
    title: 'Zero Cogging, Zero Belt Creep: The Engineering Behind Coreless Direct-Drive Decks',
    subtitle:
      'Revisiting Japan’s golden-era motor physics with modern optical encoders and constrained-layer plinth damping.',
    excerpt:
      'Belts isolate motor vibration, but direct-drive designs lock pitch stability to quartz precision. Today’s coreless twin-rotor stators eliminate the magnetic cogging that once divided analog fans.',
    category: 'Analog',
    publishedAt: '2026-11-15',
    readingTimeMinutes: 7,
    featured: false,
    artwork: 'direct-drive',
    tags: ['Turntables', 'Vinyl', 'Direct Drive', 'Analog', 'Tonearm'],
    author: {
      name: 'Kenji Takahashi',
      role: 'Senior Amplifier & Analog Editor',
      location: 'Tokyo, Japan',
    },
    referenceGear: {
      model: 'Yokohama Precision DD-01 Reference',
      origin: 'Yokohama, Japan',
      topology: 'Twin-Rotor Coreless Direct Drive',
      specs: [
        { label: 'Wow & Flutter', value: '0.014% WRMS' },
        { label: 'Platter Mass', value: '7.9 kg Brass/Aluminum Sandwich' },
        { label: 'Rumble (Weighted)', value: '-82 dB (IEC 98)' },
        { label: 'Speeds', value: '33.3 / 45 / 78 RPM Quartz-Locked' },
        { label: 'Effective Arm Mass', value: '12.5 g Titanium J-Tube' },
      ],
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'b-dd-1',
        text: 'The decades-long belt-versus-direct-drive debate often ignored how profoundly motor geometry shapes pitch stability. Early iron-core direct-drive motors suffered tiny torque pulsations each time rotor magnets passed stator teeth—an effect known as cogging.',
      },
      {
        type: 'heading',
        id: 'b-dd-h1',
        level: 2,
        text: 'Ironless Stators and High-Inertia Platters',
      },
      {
        type: 'paragraph',
        id: 'b-dd-2',
        text: 'By removing ferrous stator laminations altogether and sandwiching planar copper coils between opposing neodymium magnet rings, the DD-01 delivers smooth rotational torque free of magnetic detents. Rather than forcing servo feedback to fight high-frequency drag variations, the 7.9 kg damped platter acts as a mechanical flywheel while an optical tachometer applies gentle low-bandwidth correction.',
      },
      {
        type: 'callout',
        id: 'b-dd-c1',
        title: 'Cartridge Matching Tip',
        body: 'With an effective tonearm mass of 12.5 grams, medium-compliance Moving Coil cartridges (10–14 × 10⁻⁶ cm/dyne) land squarely in the ideal 8–10 Hz arm-cartridge resonance window.',
        tone: 'technical',
      },
      {
        type: 'listeningNotes',
        id: 'b-dd-l1',
        trackTitle: 'Scenery (1976 Pressing)',
        artist: 'Ryo Fukui',
        format: '180g LP / MC Step-Up Transformer',
        notes:
          'Sustained piano chords stay utterly unwavering through long decays, grounding rhythmic snap across the entire side.',
      },
    ],
  },
  {
    id: 'art-quadratic-diffuser-acoustics',
    slug: 'taming-compact-asian-listening-rooms-diffusion',
    title: 'Small Rooms, Big Soundstages: Acoustic Diffusion in High-Rise Apartments',
    subtitle:
      'How birch-plywood Quadratic Residue Diffusers rescue imaging and bass clarity inside concrete urban living spaces.',
    excerpt:
      'You cannot EQ away slap echo from reinforced concrete walls. Here is how strategic phase-grating diffusion expands a compact 14-square-meter room without over-damping its life.',
    category: 'Acoustics',
    publishedAt: '2026-11-02',
    readingTimeMinutes: 8,
    featured: false,
    artwork: 'room-diffuser',
    tags: ['Room Acoustics', 'QRD', 'Diffusion', 'Urban Listening', 'Measurements'],
    author: {
      name: 'Wei-Cheng Lin',
      role: 'Acoustics & Studio Contributor',
      location: 'Taipei, Taiwan',
    },
    referenceGear: {
      model: 'Formosa Soundcraft QRD-13 Birch Array',
      origin: 'Taipei, Taiwan',
      topology: '13-Well Quadratic Residue Phase Grating',
      specs: [
        { label: 'Design Bandwidth', value: '620 Hz – 4.1 kHz' },
        { label: 'Well Depth Range', value: '18 mm – 138 mm' },
        { label: 'Core Material', value: '15 mm Baltic Birch Plywood' },
        { label: 'Minimum Seating Distance', value: '1.35 m (3× λ @ cutoff)' },
        { label: 'Panel Weight', value: '14.2 kg (600 × 1200 mm)' },
      ],
    },
    blocks: [
      {
        type: 'paragraph',
        id: 'b-ac-1',
        text: 'Across Taipei, Tokyo, Seoul, and Hong Kong, serious audiophiles rarely enjoy dedicated timber-framed basements. Instead, reference systems live in reinforced-concrete apartments where parallel hard surfaces trigger severe flutter echo and 50 Hz standing waves.',
      },
      {
        type: 'heading',
        id: 'b-ac-h1',
        level: 2,
        text: 'Why Over-Absorption Kills Musical Vitality',
      },
      {
        type: 'paragraph',
        id: 'b-ac-2',
        text: 'Blanketing a small room in thin open-cell foam strips high frequencies while leaving lower-midrange reflections untouched, producing a dull yet boxy tonal balance. Replacing rear-wall foam with a prime-number Quadratic Residue Diffuser scatters arriving wavefronts evenly in time and angle—preserving studio energy while dissolving slap echo.',
      },
      {
        type: 'pullQuote',
        id: 'b-ac-q1',
        quote:
          'Diffusion tricks the ear into perceiving a rear boundary twice as far away, letting speakers disappear even in modest rooms.',
      },
      {
        type: 'callout',
        id: 'b-ac-c1',
        title: 'Placement Rule of Thumb',
        body: 'Reserve broadband porous bass traps (100+ mm mineral wool) for front wall corners to damp modal peaks below 200 Hz, and mount QRD panels directly behind the listening seat or centered between loudspeakers.',
        tone: 'technical',
      },
      {
        type: 'listeningNotes',
        id: 'b-ac-l1',
        trackTitle: 'The Moon Represents My Heart (Acoustic Session)',
        artist: 'Teresa Teng (XRCD24 Edition)',
        format: 'CD / Optical Transport',
        notes:
          'Vocal center focus tightens dramatically once the rear-wall QRD pair goes up; room boundaries recede behind the performers.',
      },
    ],
  },
]
