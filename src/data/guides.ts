export type Guide = {
  slug: string;
  title: string;
  category: 'Office Networks' | 'Business Printers' | 'Commercial Cameras';
  level: 'Planning' | 'Deployment' | 'Operations';
  minutes: number;
  audience: string;
  summary: string;
  takeaways: string[];
};

export const GUIDES: Guide[] = [
  // ---------- Office Networks (9) ----------
  {
    slug: 'office-network-design-foundation',
    title: 'Office network design foundation: VLANs, subnets and IP plans',
    category: 'Office Networks',
    level: 'Planning',
    minutes: 12,
    audience: 'Operations leads, office managers',
    summary:
      'How to structure a commercial office network before a single cable is pulled — separation of staff, guest, printer and camera traffic, plus an IP plan that scales past 250 devices.',
    takeaways: [
      'Separate VLANs for staff, guest Wi-Fi, print fleet, cameras and building systems',
      'A documented IP addressing plan with room for expansion',
      'Why flat consumer-grade networks create commercial risk at 20+ desks',
    ],
  },
  {
    slug: 'structured-cabling-office-fitout',
    title: 'Structured cabling for office fit-outs: Cat6, trays and patching',
    category: 'Office Networks',
    level: 'Deployment',
    minutes: 14,
    audience: 'Facility managers, fit-out project owners',
    summary:
      'A practical standard for commercial cabling during office fit-outs: horizontal cabling rules, patch panel labelling, cable tray discipline and certification testing.',
    takeaways: [
      'Cat6/Cat6A selection rules for runs, interference and 10G uplinks',
      'Patch panel labelling conventions that survive staff turnover',
      'Certification testing: what "it works" fails to prove',
    ],
  },
  {
    slug: 'switch-selection-office-scale',
    title: 'Selecting managed switches for office scale deployments',
    category: 'Office Networks',
    level: 'Planning',
    minutes: 10,
    audience: 'Operations leads, procurement',
    summary:
      'How to size managed switching for a commercial office: PoE budgets for cameras and access points, uplink capacity, and the management features that matter for business operations.',
    takeaways: [
      'PoE budget math: cameras, access points and future expansion',
      'Uplink and stacking capacity for multi-floor offices',
      'Which managed features prevent operational downtime',
    ],
  },
  {
    slug: 'wifi-architecture-commercial-office',
    title: 'Commercial office Wi-Fi architecture: coverage without compromise',
    category: 'Office Networks',
    level: 'Deployment',
    minutes: 11,
    audience: 'Operations leads, office managers',
    summary:
      'Designing business Wi-Fi that separates guests from corporate resources: controller selection, access point placement, and roaming for multi-zone offices.',
    takeaways: [
      'Guest isolation and corporate SSID separation as a baseline control',
      'AP placement driven by floor plan, not by Wi-Fi signal apps',
      'Controller vs cloud management for multi-office businesses',
    ],
  },
  {
    slug: 'office-firewall-segmentation-baseline',
    title: 'Office firewall and segmentation baseline for businesses',
    category: 'Office Networks',
    level: 'Deployment',
    minutes: 12,
    audience: 'IT coordinators, compliance officers',
    summary:
      'A sensible commercial firewall baseline: outbound policy, inbound exposure rules, VPN access for remote staff, and segmentation between printers, cameras and corporate data.',
    takeaways: [
      'Deny-by-default segmentation between IoT/camera/print VLANs and corporate LAN',
      'Documented inbound exposure — nothing commercial should listen by accident',
      'Site-to-site or client VPN as the only remote path into office resources',
    ],
  },
  {
    slug: 'server-rack-standards-office',
    title: 'Server rack and comms-room standards for office premises',
    category: 'Office Networks',
    level: 'Deployment',
    minutes: 9,
    audience: 'Facility managers',
    summary:
      'What a commercial comms room needs: rack layout, power and UPS rules, cooling, labelling and physical access controls — written as a checklist for office moves and upgrades.',
    takeaways: [
      'Rack unit planning with patch panel and switch layout discipline',
      'UPS sizing and power distribution for business continuity',
      'Physical access, ventilation and documentation standards',
    ],
  },
  {
    slug: 'office-network-documentation',
    title: 'Network documentation: the asset register your business owes itself',
    category: 'Office Networks',
    level: 'Operations',
    minutes: 8,
    audience: 'Office managers, IT coordinators',
    summary:
      'Every business office should be able to answer "what is connected where" without opening a single patch panel. A template for network documentation that survives audits and staff changes.',
    takeaways: [
      'A one-page network map standard for offices up to 200 seats',
      'Asset registers for switches, APs, cameras and printers',
      'Change logs: why undocumented changes create operational liability',
    ],
  },
  {
    slug: 'multi-site-network-standard',
    title: 'Multi-site network standard: linking offices the right way',
    category: 'Office Networks',
    level: 'Operations',
    minutes: 13,
    audience: 'Operations directors',
    summary:
      'For businesses with more than one office: site-to-site connectivity, consistent addressing across locations, and the split between what is managed centrally versus locally.',
    takeaways: [
      'Site-to-site VPN architecture with consistent IP plans across sites',
      'Central management of switching, Wi-Fi and security policy',
      'What to keep local: cabling, physical security, on-site hands',
    ],
  },
  {
    slug: 'network-maintenance-calendar',
    title: 'The office network maintenance calendar',
    category: 'Office Networks',
    level: 'Operations',
    minutes: 7,
    audience: 'Office managers',
    summary:
      'A quarterly and annual maintenance rhythm for commercial networks: firmware windows, certificate renewals, backup verification and review checkpoints.',
    takeaways: [
      'Quarterly firmware and configuration review cadence',
      'Backup and failover testing that actually verifies recovery',
      'Annual architecture review checklist',
    ],
  },

  // ---------- Business Printers (12) ----------
  {
    slug: 'print-fleet-assessment',
    title: 'Print fleet assessment: auditing your business print estate',
    category: 'Business Printers',
    level: 'Planning',
    minutes: 10,
    audience: 'Operations leads, finance',
    summary:
      'Before buying or reconfiguring anything: how to inventory a commercial print fleet by device role, monthly volume and department, and turn it into a configuration plan.',
    takeaways: [
      'Device role classification: workgroup, departmental, floor, specialist',
      'Volume and cost mapping per department',
      'A fleet plan instead of device-by-device buying decisions',
    ],
  },
  {
    slug: 'laser-vs-inkjet-business-fleets',
    title: 'Laser vs inkjet for business fleets: matching device class to workload',
    category: 'Business Printers',
    level: 'Planning',
    minutes: 9,
    audience: 'Office managers, procurement',
    summary:
      'The device-class decision for commercial fleets: laser workgroups, high-volume departmental devices, and where inkjet or specialist devices genuinely fit business needs.',
    takeaways: [
      'Classifying workloads by volume, media and finish requirements',
      'Cost-per-page realities that change the fleet decision',
      'Which device classes belong in customer-facing areas — and which do not',
    ],
  },
  {
    slug: 'network-printer-deployment-standard',
    title: 'Network printer deployment standard for offices',
    category: 'Business Printers',
    level: 'Deployment',
    minutes: 12,
    audience: 'IT coordinators',
    summary:
      'Configuring business printers as proper network citizens: static IPs or reservations, driver deployment, queue naming conventions and per-department defaults.',
    takeaways: [
      'IP reservation and DNS naming for every fleet device',
      'Driver and queue deployment that avoids driver conflicts',
      'Default settings that reduce waste: duplex, mono defaults, secure release',
    ],
  },
  {
    slug: 'print-server-vs-direct-ip',
    title: 'Print server vs direct IP: choosing the print architecture',
    category: 'Business Printers',
    level: 'Planning',
    minutes: 8,
    audience: 'IT coordinators',
    summary:
      'The architectural choice behind every office print fleet: central print servers, direct IP printing, or managed cloud print services — and how to decide per office size.',
    takeaways: [
      'Where direct IP printing is appropriate — and where it creates operational fragility',
      'Print server placement and high-availability considerations',
      'Hybrid architectures for multi-floor and multi-site businesses',
    ],
  },
  {
    slug: 'secure-print-release-office',
    title: 'Secure print release and pull printing for business offices',
    category: 'Business Printers',
    level: 'Deployment',
    minutes: 10,
    audience: 'Compliance officers, office managers',
    summary:
      'Pull printing for commercial environments: badge release, PIN release and code-based workflows that keep confidential business documents off open trays.',
    takeaways: [
      'Why open-tray printing is a compliance problem, not a convenience',
      'Pull-print options by device class and budget',
      'Rollout guidance that keeps staff adoption high',
    ],
  },
  {
    slug: 'scan-workflow-business-offices',
    title: 'Scan workflows for business offices: network folders to cloud destinations',
    category: 'Business Printers',
    level: 'Deployment',
    minutes: 11,
    audience: 'Office managers, IT coordinators',
    summary:
      'Setting up multi-function devices as genuine document workflow tools: SMB and email scan destinations, cloud connectors, and naming conventions that make documents findable.',
    takeaways: [
      'Authenticated scan-to-folder and scan-to-email configuration',
      'Cloud destination setup with least-privilege service accounts',
      'Naming conventions that keep scanned documents searchable',
    ],
  },
  {
    slug: 'printer-firmware-supply-chain-policy',
    title: 'Printer firmware and supply policy: updates without surprises',
    category: 'Business Printers',
    level: 'Operations',
    minutes: 8,
    audience: 'IT coordinators',
    summary:
      'Commercial firmware policy for print fleets: update channels, staging, and how to avoid both stale firmware and forced mid-quarter update surprises on a business fleet.',
    takeaways: [
      'Firmware channels and a staged rollout window per fleet tier',
      'Consumables and service supply planning tied to fleet roles',
      'Documentation of firmware state as part of the asset register',
    ],
  },
  {
    slug: 'print-queue-triage-office',
    title: 'Print queue triage: a structured approach for office administrators',
    category: 'Business Printers',
    level: 'Operations',
    minutes: 9,
    audience: 'Office administrators',
    summary:
      'A calm, structured method for diagnosing stuck queues, spooler issues and driver conflicts on office print fleets — written for business administrators, not home users.',
    takeaways: [
      'Isolation order: workstation, queue, spooler, device, network',
      'Driver conflict resolution without reinstalling the whole fleet',
      'When a recurring problem signals a fleet architecture issue',
    ],
  },
  {
    slug: 'multifunction-device-placement',
    title: 'Multifunction device placement: floor plans and department planning',
    category: 'Business Printers',
    level: 'Planning',
    minutes: 7,
    audience: 'Facility managers, office managers',
    summary:
      'Where fleet devices physically belong: walking distances, department clusters, accessibility, power and ventilation — and the placement mistakes that cause shadow IT printing.',
    takeaways: [
      'Walk-distance modelling for device placement',
      'Power, heat and ventilation requirements for MFD placement',
      'How bad placement creates unmanaged "shadow printers"',
    ],
  },
  {
    slug: 'print-cost-allocation',
    title: 'Print cost allocation: chargeback and department accounting',
    category: 'Business Printers',
    level: 'Operations',
    minutes: 8,
    audience: 'Finance, operations leads',
    summary:
      'Understanding print cost per department: tracking, quotas, and the reporting needed to manage print spend as a business operational line item.',
    takeaways: [
      'Per-department volume and cost reporting mechanisms',
      'Quota and policy options that reduce waste without friction',
      'Review cadence for print spend as a managed line item',
    ],
  },
  {
    slug: 'guest-printing-policy',
    title: 'Guest and visitor printing policy for business premises',
    category: 'Business Printers',
    level: 'Operations',
    minutes: 6,
    audience: 'Office managers, compliance officers',
    summary:
      'How commercial premises handle visitor printing without exposing the corporate fleet: isolated queues, controlled release points and policy language to match.',
    takeaways: [
      'Isolated guest print paths that keep the corporate fleet out of scope',
      'Controlled release workflows for visitor documents',
      'Policy wording for visitor and tenant agreements',
    ],
  },
  {
    slug: 'fleet-retirement-data-security',
    title: 'Fleet retirement and data security: decommissioning print devices safely',
    category: 'Business Printers',
    level: 'Operations',
    minutes: 7,
    audience: 'Compliance officers, IT coordinators',
    summary:
      'Multifunction printers store documents, credentials and network configuration. A retirement checklist that treats end-of-life fleet devices as data-bearing assets.',
    takeaways: [
      'Storage and credential sanitisation before a device leaves the premises',
      'Network configuration removal and deactivation steps',
      'Disposal documentation as part of your data minimisation posture',
    ],
  },

  // ---------- Commercial Cameras (5) ----------
  {
    slug: 'commercial-camera-system-planning',
    title: 'Commercial camera system planning: coverage maps to retention math',
    category: 'Commercial Cameras',
    level: 'Planning',
    minutes: 13,
    audience: 'Facility managers, operations directors',
    summary:
      'Designing a business surveillance system from requirements down: entrance and perimeter coverage maps, camera class selection, retention calculations and storage sizing.',
    takeaways: [
      'Coverage mapping for entrances, perimeters and high-value zones',
      'Retention and storage math driven by policy, not guesswork',
      'Camera class selection for commercial (not consumer) requirements',
    ],
  },
  {
    slug: 'poe-infrastructure-cameras',
    title: 'PoE infrastructure for commercial camera deployments',
    category: 'Commercial Cameras',
    level: 'Deployment',
    minutes: 11,
    audience: 'IT coordinators, electricians',
    summary:
      'Power-over-Ethernet engineering for camera fleets: PoE classes and budgets, cable run rules, midspan vs switch power, and the cabling standards that keep camera networks stable.',
    takeaways: [
      'PoE class and budget planning across multi-switch deployments',
      'Cable run length, quality and surge protection standards',
      'Midspan vs switch power decision framework',
    ],
  },
  {
    slug: 'camera-vlan-segmentation',
    title: 'Camera VLAN segmentation: isolating surveillance traffic',
    category: 'Commercial Cameras',
    level: 'Deployment',
    minutes: 10,
    audience: 'IT coordinators, compliance officers',
    summary:
      'Why commercial camera systems belong on their own network segment: VLAN isolation, access rules, and controlled paths for NVR access and remote monitoring.',
    takeaways: [
      'Isolated camera VLAN with deny-by-default access rules',
      'Controlled NVR access paths for security staff and remote review',
      'Why cameras must never share a flat network with corporate devices',
    ],
  },
  {
    slug: 'nvr-storage-retention-policy',
    title: 'NVR configuration and retention policy for businesses',
    category: 'Commercial Cameras',
    level: 'Operations',
    minutes: 9,
    audience: 'Compliance officers, facility managers',
    summary:
      'Configuring NVRs as governed business systems: recording schedules, retention limits tied to policy, access controls and export procedures for lawful requests.',
    takeaways: [
      'Retention policy as a compliance decision, not a storage accident',
      'Access control and audit trails for surveillance footage',
      'Export and disclosure procedures for lawful requests',
    ],
  },
  {
    slug: 'camera-maintenance-health-checks',
    title: 'Camera maintenance and health checks for business premises',
    category: 'Commercial Cameras',
    level: 'Operations',
    minutes: 7,
    audience: 'Facility managers',
    summary:
      'A monthly health-check routine for commercial camera systems: image quality checks, storage alerts, firmware windows and the failure modes that go unnoticed for months.',
    takeaways: [
      'Monthly image and coverage verification checklist',
      'Storage and recording failure alerts that must reach a human',
      'Firmware and credential review windows',
    ],
  },
];

export const GUIDE_CATEGORIES = ['Office Networks', 'Business Printers', 'Commercial Cameras'] as const;

export const TRIAGE = {
  title: 'One desk or the whole office?',
  body: 'Easy IT Setup delivers B2B infrastructure projects: office network architecture, business print fleet configuration and commercial camera deployments. If your issue is a single workstation, a home printer or a personal laptop, you need consumer technical support — which is a different kind of service that we deliberately do not provide, so that our commercial focus stays unambiguous for our clients and partners.',
  pairs: [
    {
      inScope: 'Design and deploy a VLAN-segmented office network for 30 staff',
      outOfScope: 'Fix one computer that will not connect to Wi-Fi',
    },
    {
      inScope: 'Configure a 12-device business print fleet with secure release and scan workflows',
      outOfScope: 'Make a single desktop printer stop showing an error light',
    },
    {
      inScope: 'Plan and commission a 16-camera PoE surveillance system for a commercial site',
      outOfScope: 'Install one consumer camera at a residential property',
    },
  ],
};
