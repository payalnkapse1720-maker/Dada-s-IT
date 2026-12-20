import { Product, ProductMasterCategory } from "@/types";

export const productCategories = [
  "All Categories",
  "Laptops & Desktops",
  "Servers & Storage",
  "CCTV & Surveillance",
  "Security & Access Control",
  "Networking Equipment",
  "Power & UPS Equipment"
];

export const plannedCategories = [
  "Telecom Equipment"
];

export const productsData: Product[] = [
  {
    id: "net-01",
    name: "Enterprise 48-Port PoE+ Managed Gigabit Switch",
    slug: "enterprise-48-port-poe-managed-switch",
    category: "Networking Equipment",
    brand: "Cisco / Ubiquiti",
    price: "Custom Quote",
    rating: 4.9,
    inStock: true,
    featured: true,
    badge: "PoE+ Managed",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbnSd1H46S4phLDEhR34HKFY3kxKQffsRLHmymtMN8ThyuqjFrzfRPQW4FR8RmEhasqqbvxWWl2DxcyW1j9XdJiFEmxIw1LwDFMLVCMA4kOvmiWWVfXOuzaLhN37pfuYavLvNvI4kKlTPro0xVu4d-wAI1Z1ofk2vhGhUa23JmqzOAd7xST17tu5LlPG7Wa7iJaO2a7sY4awbRgokV_6DU2ZIuMmj3v7ZylleZn7J4etMiTP4yH42lbA",
    description: "Layer 3 managed switch featuring 48 Gigabit Ethernet PoE+ ports and 4x 10G SFP+ uplink ports. Designed for heavy enterprise campus backbones and IP CCTV power delivery.",
    specs: {
      "Ports": "48x RJ45 GbE PoE+ (370W / 740W budget), 4x 10G SFP+",
      "Switching Capacity": "176 Gbps",
      "Forwarding Rate": "130.95 Mpps",
      "Layer Support": "Layer 2+ / Layer 3 Static Routing & DHCP Server",
      "Warranty": "3-Year Advanced Hardware Replacement"
    }
  },
  {
    id: "cctv-01",
    name: "4K Ultra HD AI Starlight IP Dome Camera",
    slug: "4k-ultra-hd-ai-starlight-ip-dome-camera",
    category: "CCTV & Surveillance",
    brand: "Hikvision / CP Plus / Dahua",
    price: "Custom Quote",
    rating: 4.8,
    inStock: true,
    featured: true,
    badge: "4K AI Vision",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9djt2MVNla-2Fe45oT-ZKwGVSqbkLy36Zbv8dWlS4Y8ldzM2IcW9IIXl-JiUi81KBBy6s8Y7CNvSdnQMxd_vfRqaRTbpv2IrU-XzlcO4p1V3K5QgZJe1NvJ79oOQ4hrslqLw1QrMNeh3-eiGZnu8Fxvi-14aBt8tzAFzJLXu1s6Vo8gSEk5-043GYfe9ojeKMgY7rrBujMuiN5s4kXpLr3rK4caT9jsBq6QijhG9QeVY_W8EBpe65JA",
    description: "8MP (3840x2160) Starlight AI Dome Camera with motor-driven varifocal lens, ColorVu low-light sensor, perimeter tripwire detection, and IP67 / IK10 weatherproof vandal casing.",
    specs: {
      "Resolution": "8 Megapixels (3840 x 2160) @ 30fps",
      "Lens": "2.8mm - 12mm Motorized Varifocal",
      "Night Vision": "Smart IR up to 50 meters + ColorVu Night Visibility",
      "AI Features": "Human/Vehicle Target Classification, ANPR Ready",
      "Rating": "IP67 Weatherproof, IK10 Vandal-Proof"
    }
  },
  {
    id: "bio-01",
    name: "AI Face Recognition & Touchless Biometric Terminal",
    slug: "ai-face-recognition-touchless-biometric-terminal",
    category: "Security & Access Control",
    brand: "ZKTeco / eSSL / Suprema",
    price: "Custom Quote",
    rating: 4.9,
    inStock: true,
    featured: true,
    badge: "Biometric Access",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbnSd1H46S4phLDEhR34HKFY3kxKQffsRLHmymtMN8ThyuqjFrzfRPQW4FR8RmEhasqqbvxWWl2DxcyW1j9XdJiFEmxIw1LwDFMLVCMA4kOvmiWWVfXOuzaLhN37pfuYavLvNvI4kKlTPro0xVu4d-wAI1Z1ofk2vhGhUa23JmqzOAd7xST17tu5LlPG7Wa7iJaO2a7sY4awbRgokV_6DU2ZIuMmj3v7ZylleZn7J4etMiTP4yH42lbA",
    description: "High-speed multi-modal attendance & access controller with dual-camera anti-spoofing facial recognition, RFID reader, and cloud attendance software integration.",
    specs: {
      "Capacity": "10,000 Faces, 10,000 Fingerprints, 50,000 Cards",
      "Recognition Speed": "< 0.2 seconds per user",
      "Display": "5-inch IPS Touchscreen with Anti-glare Glass",
      "Connectivity": "TCP/IP, Wi-Fi, RS485, Wiegand Out",
      "Software Sync": "Direct API for ERP, SAP & Payroll Software"
    }
  },
  {
    id: "srv-01",
    name: "Enterprise 2U Rack Server (Dual Intel Xeon / 128GB ECC)",
    slug: "enterprise-2u-rack-server-dual-xeon",
    category: "Servers & Storage",
    brand: "Dell PowerEdge / HPE ProLiant",
    price: "Custom Quote",
    rating: 5.0,
    inStock: true,
    featured: true,
    badge: "Dual Xeon 2U",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDews7LI5yuukkIYeIlta2sF8I8BEvvUDh0C38GemiGk7LEmlwmUaZA27J9gn55dg03bwFXe3kphbdSwm3sS2Laws8f5iSToefDDF2Mvz9-GVYZNmxk-60GjrHZpXVQ-5OUUXelOCwin_nB54upWsU_YT2plN_BOOzkdUYq6BDrfczX7MhaRoZW395zAc5uZuZ37PniuqobC-Oqbv-npePtBNin71vveGwh6erq4oQQySUKGEXnFWF9qw",
    description: "High-density 2U dual-socket rack server optimized for virtualization, database hosting, and high-performance computing workloads. Equipped with redundant titanium power supplies.",
    specs: {
      "Processor": "Dual Intel Xeon Silver / Gold Scalable (up to 64 Cores)",
      "Memory": "128GB DDR5 ECC Registered (Expandable to 2TB)",
      "Drive Bays": "8x 3.5\" / 16x 2.5\" Hot-plug SAS/SATA/NVMe SSD bays",
      "RAID": "Hardware PERC H755 with 8GB NV Flash Backed Cache",
      "Management": "Dedicated iDRAC9 Enterprise / HPE iLO 6"
    }
  },
  {
    id: "vdp-01",
    name: "Multi-Apartment IP Video Door Phone & Intercom Station",
    slug: "multi-apartment-ip-video-door-phone",
    category: "Security & Access Control",
    brand: "Hikvision / Akuvox",
    price: "Custom Quote",
    rating: 4.7,
    inStock: true,
    featured: false,
    badge: "IP Intercom",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbnSd1H46S4phLDEhR34HKFY3kxKQffsRLHmymtMN8ThyuqjFrzfRPQW4FR8RmEhasqqbvxWWl2DxcyW1j9XdJiFEmxIw1LwDFMLVCMA4kOvmiWWVfXOuzaLhN37pfuYavLvNvI4kKlTPro0xVu4d-wAI1Z1ofk2vhGhUa23JmqzOAd7xST17tu5LlPG7Wa7iJaO2a7sY4awbRgokV_6DU2ZIuMmj3v7ZylleZn7J4etMiTP4yH42lbA",
    description: "IP-based video door station with 2MP wide-angle camera, keypad, RFID reader, and mobile app call forwarding for commercial towers and residential complexes.",
    specs: {
      "Camera": "2MP HD with WDR and Night Vision",
      "Screen": "7-inch Color Indoor Touchscreen Intercom included",
      "Unlocking Modes": "Card, PIN, Indoor Station, Mobile App",
      "Protection": "Aluminum Alloy, IP65 Waterproof Rating"
    }
  },
  {
    id: "nvr-01",
    name: "64-Channel 4K Network Video Recorder (NVR) with RAID",
    slug: "64-channel-4k-nvr-raid-support",
    category: "CCTV & Surveillance",
    brand: "Hikvision / Dahua / CP Plus",
    price: "Custom Quote",
    rating: 4.8,
    inStock: true,
    featured: false,
    badge: "64-Channel RAID",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9djt2MVNla-2Fe45oT-ZKwGVSqbkLy36Zbv8dWlS4Y8ldzM2IcW9IIXl-JiUi81KBBy6s8Y7CNvSdnQMxd_vfRqaRTbpv2IrU-XzlcO4p1V3K5QgZJe1NvJ79oOQ4hrslqLw1QrMNeh3-eiGZnu8Fxvi-14aBt8tzAFzJLXu1s6Vo8gSEk5-043GYfe9ojeKMgY7rrBujMuiN5s4kXpLr3rK4caT9jsBq6QijhG9QeVY_W8EBpe65JA",
    description: "High-capacity commercial NVR supporting up to 64 IP cameras with up to 12MP recording resolution, dual HDMI 4K video outputs, and 8 SATA HDD bays.",
    specs: {
      "Channels": "64 IP Camera Channels",
      "Bandwidth": "384 Mbps Incoming / 384 Mbps Outgoing",
      "HDD Capacity": "8x SATA interfaces, up to 16TB per HDD (128TB Total)",
      "RAID Support": "RAID 0, 1, 5, 6, 10 for absolute data safety",
      "Outputs": "2x HDMI (up to 4K), 2x VGA, Dual Gigabit LAN ports"
    }
  },
  {
    id: "comp-01",
    name: "Enterprise Business Workstation & Laptop Solutions",
    slug: "enterprise-business-workstations-laptops",
    category: "Laptops & Desktops",
    brand: "Dell Latitude / Lenovo ThinkPad / HP EliteBook",
    price: "Custom Quote",
    rating: 4.9,
    inStock: true,
    featured: true,
    badge: "Commercial Fleet",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWtX4-Ox2hlUr-8KDDMO0LCvdFdw7oHPPNsScX8yKkfRlgr24sq_u0qtkyQ6FFyZq4nKDehhUqCl5_Hx5IMW5tdHa3NPBfyePX8DiRuJ1EC7b1odrhRjb1oARa18Btsj1GcHD3u-VH999X4aJiAwxbuZwxuiy56sboOJzQwHT8Y_ipwMNwXrd4UGqM0-tJIgtHYPJhn2jiLAiwEoZxfgyYj-Qjxt6PpMkD6IOzek7PBsRqt5AIun9bZQ",
    description: "Commercial-grade laptops and desktop towers engineered for 24/7 reliability, MIL-SPEC durability, hardware encryption (TPM 2.0), and 3-Year ProSupport.",
    specs: {
      "Processors": "Intel Core i5/i7/i9 14th Gen or AMD Ryzen Pro",
      "RAM": "16GB / 32GB / 64GB DDR5 High-Speed",
      "Storage": "512GB / 1TB / 2TB PCIe Gen4 NVMe SSD",
      "Security": "vPro, TPM 2.0, Fingerprint & IR Webcam Face Login",
      "OS": "Windows 11 Pro Commercial License"
    }
  },
  {
    id: "ups-01",
    name: "Online Double-Conversion 10kVA - 30kVA Industrial UPS",
    slug: "online-double-conversion-industrial-ups",
    category: "Power & UPS Equipment",
    brand: "APC Schneider / Vertiv / Emerson",
    price: "Custom Quote",
    rating: 4.9,
    inStock: true,
    featured: false,
    badge: "Online Double-Conversion",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDews7LI5yuukkIYeIlta2sF8I8BEvvUDh0C38GemiGk7LEmlwmUaZA27J9gn55dg03bwFXe3kphbdSwm3sS2Laws8f5iSToefDDF2Mvz9-GVYZNmxk-60GjrHZpXVQ-5OUUXelOCwin_nB54upWsU_YT2plN_BOOzkdUYq6BDrfczX7MhaRoZW395zAc5uZuZ37PniuqobC-Oqbv-npePtBNin71vveGwh6erq4oQQySUKGEXnFWF9qw",
    description: "Zero-transfer-time online double-conversion three-phase UPS system with external battery bank provision, guaranteeing continuous clean power for server rooms.",
    specs: {
      "Topology": "True Online Double Conversion (Pure Sine Wave)",
      "Capacity": "10 kVA / 20 kVA / 30 kVA (3-Phase In / 1-Phase or 3-Phase Out)",
      "Power Factor": "0.99 Unity Power Factor",
      "Monitoring": "SNMP Card for Remote Network Health Alerts"
    }
  }
];

export const productMasterCategories: ProductMasterCategory[] = [
  {
    id: "cctv-surveillance",
    number: "01",
    name: "CCTV & Surveillance Products",
    shortTitle: "CCTV & Surveillance",
    scope: "Cameras, DVR, NVR and accessories",
    icon: "Video",
    subcategories: [
      {
        name: "CCTV Cameras",
        items: [
          "Dome Camera",
          "Bullet Camera",
          "PTZ Camera",
          "IP Camera",
          "Wi-Fi Camera",
          "HD Analog Camera",
          "Fisheye Camera",
          "Thermal Camera",
          "ANPR Camera",
        ],
      },
      {
        name: "Recording Devices",
        items: ["DVR", "NVR", "XVR", "Hybrid DVR", "Network Video Recorder"],
      },
      {
        name: "Storage",
        items: ["Surveillance HDD", "NAS Storage", "SSD", "Memory Cards"],
      },
      {
        name: "Power Accessories",
        items: [
          "CCTV SMPS",
          "Individual Power Adapter",
          "UPS",
          "DC Power Supply",
          "Power Distribution Box",
        ],
      },
      {
        name: "Connectors",
        items: ["BNC Connector", "DC Connector", "RJ45 Connector", "RCA Connector"],
      },
      {
        name: "Transmission",
        items: ["Video Balun", "PoE Extender", "HDMI Extender", "Fiber Media Converter"],
      },
      {
        name: "Cables",
        items: ["CCTV Coaxial Cable", "RG59 Cable", "Cat5e", "Cat6", "Fiber Optic Cable"],
      },
      {
        name: "Mounting & Installation",
        items: [
          "Camera Junction Box",
          "Camera Stand",
          "Pole Mount",
          "Wall Mount",
          "Ceiling Mount",
          "Camera Housing",
        ],
      },
      {
        name: "Monitoring & Accessories",
        items: [
          "CCTV Monitor",
          "LED Display",
          "Video Wall",
          "Microphone",
          "CCTV Tester",
          "IR Illuminator",
          "Network Surge Protector",
        ],
      },
    ],
  },
  {
    id: "computers-laptops",
    number: "02",
    name: "Computers, Laptops & Components",
    shortTitle: "Computers & Laptops",
    scope: "Desktops, laptops and components",
    icon: "Laptop",
    subcategories: [
      {
        name: "Computers",
        items: ["Desktop PC", "All-in-One PC", "Workstation", "Mini PC", "Thin Client"],
      },
      {
        name: "Laptops",
        items: ["Business Laptop", "Gaming Laptop", "Professional Laptop", "Rugged Laptop"],
      },
      {
        name: "Processors",
        items: ["Intel Core Processors", "AMD Ryzen Processors"],
      },
      {
        name: "Motherboards",
        items: ["Desktop Motherboard", "Workstation Motherboard", "Server Motherboard"],
      },
      {
        name: "Memory",
        items: ["DDR4 RAM", "DDR5 RAM", "Laptop RAM", "Server ECC RAM"],
      },
      {
        name: "Storage",
        items: ["HDD", "SATA SSD", "NVMe SSD", "External HDD", "External SSD"],
      },
      {
        name: "Graphics",
        items: ["NVIDIA GPU", "AMD GPU", "Professional Graphics Card"],
      },
      {
        name: "Displays",
        items: ["LED Monitor", "IPS Monitor", "4K Monitor", "Ultrawide Monitor"],
      },
      {
        name: "Input & Output",
        items: [
          "Keyboard",
          "Mouse",
          "Wireless Keyboard",
          "Mouse Combo",
          "Drawing Tablet",
          "Webcam",
          "Headset",
          "Speakers",
        ],
      },
      {
        name: "Printing",
        items: ["Laser Printer", "Inkjet Printer", "Multifunction Printer", "Barcode Printer"],
      },
      {
        name: "Accessories & Power",
        items: [
          "USB Hub",
          "Docking Station",
          "Laptop Stand",
          "Desktop SMPS",
          "Laptop Adapter",
          "Laptop Battery",
          "UPS",
        ],
      },
    ],
  },
  {
    id: "networking-products",
    number: "03",
    name: "Networking Products",
    shortTitle: "Networking Equipment",
    scope: "Routers, switches, Wi-Fi and fiber",
    icon: "Router",
    subcategories: [
      {
        name: "Routers",
        items: ["Enterprise Router", "Wi-Fi Router", "Broadband Router", "Multi-WAN Router"],
      },
      {
        name: "Switches",
        items: [
          "Managed Switch",
          "Unmanaged Switch",
          "PoE Switch",
          "Layer 2 Switch",
          "Layer 3 Switch",
        ],
      },
      {
        name: "Wireless Networking",
        items: [
          "Wi-Fi Access Point",
          "Outdoor Access Point",
          "Mesh Wi-Fi System",
          "Wireless Controller",
        ],
      },
      {
        name: "Network Security",
        items: ["Hardware Firewall", "UTM Appliance", "VPN Gateway"],
      },
      {
        name: "Fiber Optic Equipment",
        items: [
          "Fiber Patch Cord",
          "Fiber Patch Panel",
          "ODF",
          "SFP Module",
          "SFP+ Module",
          "Fiber Media Converter",
        ],
      },
      {
        name: "Structured Cabling",
        items: [
          "Cat5e",
          "Cat6",
          "Cat6A",
          "Cat7",
          "Fiber Optic Cable",
          "Patch Panel",
          "Keystone Jack",
          "Faceplate",
          "I/O Box",
        ],
      },
      {
        name: "Racks & Connectivity",
        items: [
          "Server Rack",
          "Network Rack",
          "Wall-Mount Rack",
          "Floor-Standing Rack",
          "PoE Injector",
          "PoE Splitter",
          "Network Adapter",
        ],
      },
      {
        name: "Testing Tools",
        items: ["LAN Tester", "Cable Certifier", "Fiber OTDR", "Crimping Tool"],
      },
    ],
  },
  {
    id: "telecom-communication",
    number: "04",
    name: "Telecom & Communication Products",
    shortTitle: "Telecom & Communication",
    scope: "IP-PBX, IP phones and intercoms",
    icon: "Phone",
    subcategories: [
      {
        name: "Telephony Systems",
        items: [
          "IP-PBX System",
          "Analog PBX System",
          "IP Phone",
          "Analog Landline Phone",
          "VoIP Gateway",
          "GSM Gateway",
          "SIP Trunk Gateway",
        ],
      },
      {
        name: "Intercom & Door Communication",
        items: ["Intercom System", "Video Door Phone", "Multi-Apartment Video Door Phone"],
      },
      {
        name: "Conferencing",
        items: [
          "Conference Phone",
          "Video Conferencing Camera",
          "Conference Room Speakerphone",
          "Headset",
        ],
      },
      {
        name: "Broadband & Optical Devices",
        items: ["ONT Device", "Optical Network Terminal", "Modem", "Broadband Router"],
      },
      {
        name: "Telecom Accessories",
        items: ["Telephone Exchange Accessories", "Telecom Batteries", "Communication Cables"],
      },
    ],
  },
  {
    id: "biometric-access-control",
    number: "05",
    name: "Biometric, Access Control & Security Products",
    shortTitle: "Biometric & Access Control",
    scope: "Attendance, locks and access systems",
    icon: "Fingerprint",
    subcategories: [
      {
        name: "Biometric Devices",
        items: [
          "Fingerprint Attendance Machine",
          "Face Recognition Machine",
          "Biometric Door Controller",
        ],
      },
      {
        name: "Readers & Controllers",
        items: [
          "RFID Card Reader",
          "Smart Card Reader",
          "Access Control Panel",
          "Visitor Management Terminal",
        ],
      },
      {
        name: "Door Hardware",
        items: [
          "Electromagnetic Lock",
          "Electric Strike Lock",
          "RFID Card",
          "RFID Key Fob",
          "Exit Button",
          "Door Sensor",
        ],
      },
      {
        name: "Physical Access Systems",
        items: ["Turnstile Gate", "Flap Barrier", "Boom Barrier", "Automatic Gate"],
      },
      {
        name: "Security & Intrusion Detection",
        items: [
          "Security Alarm Panel",
          "Motion Sensor",
          "Glass Break Sensor",
          "Panic Button",
          "Intrusion Detection System",
        ],
      },
      {
        name: "Software",
        items: [
          "Time Attendance Software",
          "Access Control Software",
          "Visitor Management Software",
        ],
      },
    ],
  },
  {
    id: "automation-bms",
    number: "06",
    name: "Automation & Building Management Products",
    shortTitle: "Automation & BMS",
    scope: "PLC, sensors and building automation",
    icon: "Cpu",
    subcategories: [
      {
        name: "Industrial Automation",
        items: ["PLC", "HMI", "Industrial Controller", "VFD", "Servo Drive"],
      },
      {
        name: "Sensors",
        items: [
          "Motion Sensor",
          "Temperature Sensor",
          "Humidity Sensor",
          "Proximity Sensor",
          "Smoke Sensor",
        ],
      },
      {
        name: "Smart Building",
        items: ["Smart Switch", "Smart Relay", "Smart Controller", "Smart Thermostat"],
      },
      {
        name: "Access Automation",
        items: ["Automatic Door Controller", "Sliding Door Motor", "Boom Barrier Controller"],
      },
      {
        name: "Building Management",
        items: ["BMS Controller", "HVAC Controller", "Energy Monitoring Device"],
      },
      {
        name: "Industrial Control & Safety",
        items: [
          "Control Panel",
          "Relay Module",
          "Timer",
          "Contactor",
          "Industrial Alarm System",
          "Emergency Stop Switch",
          "Safety Sensor",
        ],
      },
      {
        name: "Monitoring",
        items: ["Energy Meter", "Smart Meter", "Remote Monitoring Unit"],
      },
    ],
  },
  {
    id: "servers-storage-datacentre",
    number: "07",
    name: "Servers, Storage & Data Centre Products",
    shortTitle: "Servers & Data Storage",
    scope: "Servers, NAS, SAN and data centres",
    icon: "Server",
    subcategories: [
      {
        name: "Servers",
        items: [
          "Tower Server",
          "Rack Server",
          "Blade Server",
          "GPU Server",
          "Server Motherboard",
          "Server Processor",
          "ECC RAM",
        ],
      },
      {
        name: "Server Components",
        items: [
          "RAID Controller",
          "Enterprise HDD",
          "Enterprise SSD",
          "Server Rails",
          "Rack Cable Manager",
        ],
      },
      {
        name: "Storage Systems",
        items: ["NAS Device", "SAN Storage System", "Network Attached Storage Drives"],
      },
      {
        name: "Data Centre Infrastructure",
        items: [
          "Server Rack",
          "Rack Cabinet",
          "Rack Cooling Fan",
          "Rack PDU",
          "KVM Switch",
          "Console Drawer",
          "Data Centre Patch Panel",
        ],
      },
    ],
  },
  {
    id: "power-backup-electrical",
    number: "08",
    name: "Power Backup & Electrical Products",
    shortTitle: "Power & UPS Equipment",
    scope: "UPS, batteries and power protection",
    icon: "Zap",
    subcategories: [
      {
        name: "UPS Systems",
        items: [
          "Online UPS",
          "Offline UPS",
          "Line Interactive UPS",
          "Rack-Mount UPS",
          "Industrial UPS",
        ],
      },
      {
        name: "Battery & Backup",
        items: ["UPS Battery", "Battery Bank", "Inverter", "Battery Management System"],
      },
      {
        name: "Power Protection",
        items: [
          "Servo Voltage Stabilizer",
          "Automatic Voltage Regulator",
          "Surge Protection Device",
          "Isolation Transformer",
        ],
      },
      {
        name: "Power Distribution",
        items: ["Power Distribution Unit (PDU)", "Rack PDU", "SMPS", "DC Power Supply"],
      },
      {
        name: "Renewable Power",
        items: ["Solar Inverter", "Solar Panel"],
      },
    ],
  },
  {
    id: "software-it-licensing",
    number: "09",
    name: "Software & IT Licensing Products",
    shortTitle: "Software & Licences",
    scope: "Security, server and business software",
    icon: "ShieldCheck",
    subcategories: [
      {
        name: "Operating Systems",
        items: ["Microsoft Windows", "Windows Server", "Enterprise Linux Distributions"],
      },
      {
        name: "Office & Productivity",
        items: ["Microsoft 365", "Office Productivity Suites"],
      },
      {
        name: "Cybersecurity",
        items: ["Antivirus", "Endpoint Protection", "EDR", "XDR"],
      },
      {
        name: "Network Management",
        items: ["Network Monitoring Software", "Firewall Management Software", "VPN Software"],
      },
      {
        name: "Server & Virtualization",
        items: ["Server Management Software", "Virtualization Software", "Backup Software"],
      },
      {
        name: "Database",
        items: ["SQL Database Licences", "Database Management Systems"],
      },
      {
        name: "CCTV & Physical Security",
        items: [
          "Video Management Software (VMS)",
          "Video Analytics",
          "Attendance Management Software",
          "Access Control Software",
        ],
      },
      {
        name: "Backup & Cloud",
        items: [
          "Cloud Backup",
          "Disaster Recovery Software",
          "Cloud Storage",
          "Cloud Infrastructure Subscriptions",
        ],
      },
      {
        name: "Business & Support",
        items: [
          "ERP",
          "CRM",
          "Asset Management Software",
          "Remote Desktop",
          "Remote IT Management Software",
        ],
      },
    ],
  },
  {
    id: "it-accessories-tools",
    number: "10",
    name: "IT Accessories, Tools & Installation Materials",
    shortTitle: "IT Accessories & Tools",
    scope: "Cables, connectors and installation tools",
    icon: "Wrench",
    subcategories: [
      {
        name: "Cables",
        items: [
          "Ethernet Patch Cord",
          "HDMI Cable",
          "DisplayPort Cable",
          "USB Cable",
          "VGA Cable",
          "Fiber Patch Cord",
        ],
      },
      {
        name: "Cable Management",
        items: ["Cable Tie", "Cable Tray", "Cable Duct", "PVC Conduit", "Junction Box"],
      },
      {
        name: "Network Installation Accessories",
        items: ["Patch Panel", "Keystone Jack", "Wall Plate", "Rack Shelf", "Rack Screw"],
      },
      {
        name: "Technician Tools",
        items: [
          "Crimping Tool",
          "Punch Down Tool",
          "Cable Stripper",
          "Network Tester",
          "Fiber Splicing Machine",
          "Label Printer",
        ],
      },
      {
        name: "Maintenance & Safety",
        items: ["Thermal Paste", "Cleaning Kit", "Anti-Static Equipment"],
      },
    ],
  },
];
