export type IntegrationCategory =
  | "ecommerce"
  | "shipping"
  | "email"
  | "warehouse"
  | "returns"
  | "migrations";

export type IconName =
  | "ShoppingBag"
  | "Headphones"
  | "Truck"
  | "Mail"
  | "Package"
  | "Warehouse"
  | "RotateCcw"
  | "MessageSquare";

export interface IntegrationFeature {
  title: string;
  description: string;
}

export interface Integration {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: IntegrationCategory;
  iconName: IconName;
  logo: string | null;
  migration: boolean;
  features: IntegrationFeature[];
  guideContent: string | null;
  videoUrl: string | null;
}

export const categories: {
  value: IntegrationCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "shipping", label: "Shipping" },
  { value: "email", label: "Email" },
  { value: "warehouse", label: "Warehouse" },
  { value: "returns", label: "Returns" },
  { value: "migrations", label: "Migrations" },
];

export const integrations: Integration[] = [
  // E-commerce
  {
    slug: "shopify",
    name: "Shopify",
    description: "Full order management, customer data sync",
    longDescription:
      "Connect your Shopify store to Wilmo to power automated customer support with order, customer, and product data. Get real-time access to order status, tracking information, and customer history.",
    category: "ecommerce",
    iconName: "ShoppingBag",
    logo: "/assets/integrations/shopify-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Order Tracking",
        description:
          "Real-time order status and tracking information for customer inquiries",
      },
      {
        title: "Customer Data Sync",
        description:
          "Access customer profiles, order history, and contact information",
      },
      {
        title: "Product Information",
        description:
          "Inventory levels, pricing, and variant details at your fingertips",
      },
      {
        title: "Shipping & Tracking",
        description:
          "Access shipping details, carrier info, and tracking numbers",
      },
    ],
    guideContent: "shopify",
    videoUrl: "https://www.loom.com/share/ef8e6c9a29fe42f19da3e8d9ddced764",
  },
  {
    slug: "magento",
    name: "Magento",
    description: "Adobe Commerce integration for large stores",
    longDescription:
      "Connect your Magento store to Wilmo to power automated customer support with order, customer, and product data. Perfect for enterprise-level e-commerce operations.",
    category: "ecommerce",
    iconName: "ShoppingBag",
    logo: "/assets/integrations/magento-icon-logo.png",
    migration: false,
    features: [
      {
        title: "Order Management",
        description:
          "Track order status, shipping information, and payment details",
      },
      {
        title: "Customer Profiles",
        description:
          "Access customer groups, segments, and complete order history",
      },
      {
        title: "Product Catalog",
        description:
          "Product details, attributes, categories, and inventory levels",
      },
      {
        title: "Payment Details",
        description: "Access payment status, invoices, and transaction details",
      },
    ],
    guideContent: "magento",
    videoUrl: "https://www.loom.com/share/909fcbd641124a6db4edeba9e1595c2d",
  },
  {
    slug: "businesscentral",
    name: "Business Central",
    description: "ERP order, customer, and inventory data",
    longDescription:
      "Connect your Microsoft Dynamics 365 Business Central environment to Wilmo to power automated customer support with order, customer, product, and inventory data from your ERP system.",
    category: "ecommerce",
    iconName: "ShoppingBag",
    logo: "/assets/integrations/business_central_logo.png",
    migration: false,
    features: [
      {
        title: "Order Management",
        description:
          "Sales orders, invoices, and shipment details from Business Central",
      },
      {
        title: "Customer Data",
        description:
          "Customer profiles, contact information, and order history",
      },
      {
        title: "Product & Inventory",
        description: "Product details, inventory levels, pricing, and variants",
      },
      {
        title: "Secure S2S Auth",
        description:
          "Service-to-Service authentication with AES-256-CBC encryption at rest",
      },
    ],
    guideContent: "businesscentral",
    videoUrl: "https://www.loom.com/share/2c3b69a68ab1492586c6917bdec2df54",
  },
  {
    slug: "traede",
    name: "Traede",
    description: "B2B e-commerce and order management",
    longDescription:
      "Connect your Traede account to Wilmo to synchronize orders, customers, inventory and product data for automated B2B customer support.",
    category: "ecommerce",
    iconName: "ShoppingBag",
    logo: "/assets/integrations/traede-icon-logo.png",
    migration: false,
    features: [
      {
        title: "B2B Order Tracking",
        description:
          "Track wholesale orders, shipping status, and invoice details",
      },
      {
        title: "Customer & Company Data",
        description: "Access customer profiles and company information",
      },
      {
        title: "Product Catalog",
        description: "Product details and real-time inventory levels",
      },
      {
        title: "Invoice Management",
        description: "Payment and invoice details for B2B transactions",
      },
    ],
    guideContent: "traede",
    videoUrl: "https://www.loom.com/share/1a177172610b4a6782df7b37d2cc90c7",
  },

  // Helpdesk
  {
    slug: "zendesk",
    name: "Zendesk",
    description: "Ticket management and customer history",
    longDescription:
      "Connect your Zendesk account to Wilmo to synchronize all your tickets and have a seamless onboarding experience. Import your historical support data to train your AI agent.",
    category: "migrations",
    iconName: "Headphones",
    logo: "/assets/integrations/zendesk-logo.webp",
    migration: true,
    features: [
      {
        title: "Ticket Synchronization",
        description:
          "Import all past tickets from Zendesk to Wilmo automatically",
      },
      {
        title: "User & Contact Sync",
        description:
          "Synchronize all users and contacts from your Zendesk account",
      },
      {
        title: "Tag Migration",
        description:
          "Bring over all your ticket tags for consistent categorization",
      },
      {
        title: "AI Training",
        description:
          "Use historical ticket data to train your AI support agent",
      },
    ],

    guideContent: "zendesk",
    videoUrl: "https://www.loom.com/share/7469af8448e24109930ffa8c88dcfe90",
  },
  {
    slug: "gorgias",
    name: "Gorgias",
    description: "E-commerce focused helpdesk integration",
    longDescription:
      "Connect your Gorgias account to Wilmo to synchronize all your tickets and have a seamless onboarding experience. Train your AI agent with historical ticket data.",
    category: "migrations",
    iconName: "Headphones",
    logo: "/assets/integrations/gorgias-icon-logo.png",
    migration: true,
    features: [
      {
        title: "Ticket Import",
        description: "Synchronize all past tickets from Gorgias to Wilmo",
      },
      {
        title: "Conversation History",
        description: "Import customer conversation history for context",
      },
      {
        title: "AI Pattern Learning",
        description:
          "Train your AI on your existing support patterns and responses",
      },
      {
        title: "Seamless Migration",
        description: "Easy onboarding from Gorgias to Wilmo AI support",
      },
    ],

    guideContent: "gorgias",
    videoUrl: "https://www.loom.com/share/b451cf3bb4854395b516a01fe1a2074f",
  },
  {
    slug: "herodesk",
    name: "Herodesk",
    description: "Simple and powerful helpdesk solution",
    longDescription:
      "Connect your Herodesk account to Wilmo to synchronize all your tickets from Herodesk and have a seamless onboarding experience at Wilmo.",
    category: "migrations",
    iconName: "Headphones",
    logo: "/assets/integrations/herodesk-logo.webp",
    migration: true,
    features: [
      {
        title: "Ticket Sync",
        description: "Synchronize all past tickets from Herodesk to Wilmo",
      },
      {
        title: "Easy Setup",
        description: "Simple API key connection process",
      },
      {
        title: "Historical Data",
        description: "Import your support history for AI training",
      },
      {
        title: "Rate Limit Aware",
        description: "Optimized for Herodesk API rate limits",
      },
    ],

    guideContent: "herodesk",
    videoUrl: "https://www.loom.com/share/681939916b3649689a53c485cfd38e30",
  },
  {
    slug: "dixa",
    name: "Dixa",
    description: "Customer service platform integration",
    longDescription:
      "Connect your Dixa account to Wilmo to synchronize all your tickets and have a seamless onboarding experience. Import your historical support data to train your AI agent.",
    category: "migrations",
    iconName: "Headphones",
    logo: "/assets/integrations/dixa-icon-logo.png",
    migration: true,
    features: [
      {
        title: "Ticket Synchronization",
        description: "Import all past tickets from Dixa to Wilmo automatically",
      },
      {
        title: "User & Contact Sync",
        description:
          "Synchronize all users and contacts from your Dixa account",
      },
      {
        title: "Conversation History",
        description: "Import customer conversation history for context",
      },
      {
        title: "AI Training",
        description:
          "Use historical ticket data to train your AI support agent",
      },
    ],

    guideContent: null,
    videoUrl: null,
  },
  {
    slug: "freshdesk",
    name: "Freshdesk",
    description: "Cloud-based helpdesk integration",
    longDescription:
      "Connect your Freshdesk account to Wilmo to synchronize all your tickets and have a seamless onboarding experience. Import your historical support data to train your AI agent.",
    category: "migrations",
    iconName: "Headphones",
    logo: "/assets/integrations/freshdesk-icon-logo.png",
    migration: true,
    features: [
      {
        title: "Ticket Synchronization",
        description:
          "Import all past tickets from Freshdesk to Wilmo automatically",
      },
      {
        title: "User & Contact Sync",
        description:
          "Synchronize all users and contacts from your Freshdesk account",
      },
      {
        title: "Tag Migration",
        description:
          "Bring over all your ticket tags for consistent categorization",
      },
      {
        title: "AI Training",
        description:
          "Use historical ticket data to train your AI support agent",
      },
    ],

    guideContent: null,
    videoUrl: null,
  },

  // Shipping
  {
    slug: "shipmondo",
    name: "Shipmondo",
    description: "Multi-carrier shipping management",
    longDescription:
      "Connect your Shipmondo account to Wilmo to power automated customer support with order and shipping data. Get real-time access to shipment status and carrier information.",
    category: "shipping",
    iconName: "Truck",
    logo: "/assets/integrations/shipmondo-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Shipment Tracking",
        description: "Real-time shipping event history and status updates",
      },
      {
        title: "Carrier Information",
        description: "Access carrier and shipping service details",
      },
      {
        title: "Delivery Options",
        description: "Droppoints and delivery option information",
      },
      {
        title: "Order Data",
        description: "Access order event history and packaging details",
      },
    ],
    guideContent: "shipmondo",
    videoUrl: "https://www.loom.com/share/b7a66786a3874e22a1bba61fa36522ad",
  },
  {
    slug: "webshipper",
    name: "Webshipper",
    description: "Shipping automation and tracking",
    longDescription:
      "Connect your Webshipper account to Wilmo to power automated customer support with order and shipping data. Access shipment status, carrier information, and delivery options.",
    category: "shipping",
    iconName: "Truck",
    logo: "/assets/integrations/webshipper-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Order Tracking",
        description: "Order event history and status information",
      },
      {
        title: "Shipment Data",
        description: "Packaging and shipment provider information",
      },
      {
        title: "Delivery Details",
        description: "Droppoints, shipping rates, and delivery times",
      },
      {
        title: "Shipping Rates",
        description: "Access shipping rates and delivery time estimates",
      },
    ],
    guideContent: "webshipper",
    videoUrl: "https://www.loom.com/share/0cd84b922e0349e9bd4637eae30295a4",
  },
  {
    slug: "homerunner",
    name: "Homerunner",
    description: "Smart delivery solutions",
    longDescription:
      "Connect your Homerunner account to Wilmo to power automated customer support with shipping and logistics data. Track shipments and access carrier information.",
    category: "shipping",
    iconName: "Truck",
    logo: "/assets/integrations/homerunner-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Shipment Tracking",
        description: "Track shipment status and delivery updates",
      },
      {
        title: "Carrier Info",
        description: "Access carrier and delivery information",
      },
      {
        title: "Event History",
        description: "Complete shipping event history",
      },
      {
        title: "Delivery Updates",
        description: "Track delivery timestamps and location updates",
      },
    ],
    guideContent: "homerunner",
    videoUrl: "https://www.loom.com/share/94bd9261d3164ac882d4615c92af0380",
  },
  {
    slug: "postnord",
    name: "PostNord",
    description: "Nordic postal and logistics services",
    longDescription:
      "Connect PostNord to Wilmo to power automated customer support with shipping and tracking data. Get parcel tracking and delivery status for customer inquiries.",
    category: "shipping",
    iconName: "Package",
    logo: "/assets/integrations/postnord-logo.webp",
    migration: false,
    features: [
      {
        title: "Parcel Tracking",
        description: "Real-time parcel tracking and delivery status",
      },
      {
        title: "Event History",
        description: "Complete shipping event history",
      },
      {
        title: "Delivery Estimates",
        description: "Estimated delivery times for customers",
      },
      {
        title: "Status Updates",
        description: "Real-time parcel status and location updates",
      },
    ],
    guideContent: "postnord",
    videoUrl: "https://www.loom.com/share/b0d7095464c64d25a9b10ed0131781da",
  },
  {
    slug: "bring",
    name: "Bring",
    description: "Shipping and tracking integration",
    longDescription:
      "Connect Bring to Wilmo to power automated customer support with shipping and tracking data. Access parcel tracking and delivery updates.",
    category: "shipping",
    iconName: "Truck",
    logo: "/assets/integrations/bring-icon-logo.png",
    migration: false,
    features: [
      {
        title: "Parcel Tracking",
        description: "Shipping event history and status updates",
      },
      {
        title: "Delivery Updates",
        description: "Parcel tracking and delivery updates",
      },
      {
        title: "Delivery Estimates",
        description: "Delivery times and estimated arrivals",
      },
      {
        title: "Event History",
        description: "Complete shipping event history and status tracking",
      },
    ],
    guideContent: "bring",
    videoUrl: "https://www.loom.com/share/6a04f2169f7c4fd988be0bbb3c2a710f",
  },
  {
    slug: "dao",
    name: "DAO",
    description: "Danish delivery point network",
    longDescription:
      "Connect DAO to Wilmo to power automated customer support with parcel tracking and shipping data. Access pickup points and delivery information.",
    category: "shipping",
    iconName: "Package",
    logo: "/assets/integrations/dao-logo.webp",
    migration: false,
    features: [
      {
        title: "Parcel Tracking",
        description: "Track parcel status and delivery updates",
      },
      {
        title: "Pickup Points",
        description: "Access pickup points and delivery options",
      },
      {
        title: "Location Updates",
        description: "Delivery timestamps and location updates",
      },
      {
        title: "Delivery Estimates",
        description: "Shipping rates and estimated delivery times",
      },
    ],
    guideContent: "dao",
    videoUrl: "https://www.loom.com/share/8e91838ea4b34e1e8d44a5fc0af3571a",
  },
  {
    slug: "gls",
    name: "GLS",
    description: "European parcel delivery network",
    longDescription:
      "Connect your GLS account to Wilmo to power automated customer support with shipping data. Get shipping status and event information.",
    category: "shipping",
    iconName: "Package",
    logo: "/assets/integrations/gls-logo.webp",
    migration: false,
    features: [
      {
        title: "Shipping Status",
        description: "Shipping event history and status tracking",
      },
      {
        title: "Delivery Times",
        description: "Shipping rates and delivery time estimates",
      },
      {
        title: "Event History",
        description: "Complete shipping event history and tracking",
      },
      {
        title: "Carrier Details",
        description: "Carrier and shipping service information",
      },
    ],
    guideContent: "gls",
    videoUrl: "https://www.loom.com/share/f0133c3db6894e1ba3c39ab82437fda4",
  },
  {
    slug: "smartpack",
    name: "Smartpack",
    description: "Intelligent packaging solutions",
    longDescription:
      "Connect your SmartPack account to Wilmo to power automated customer support with warehouse, orders, products, shipping, and logistics data.",
    category: "shipping",
    iconName: "Package",
    logo: "/assets/integrations/smartpack-icon-logo.svg",
    migration: false,
    features: [
      {
        title: "Warehouse Info",
        description: "Access warehouse information and inventory",
      },
      {
        title: "Product Data",
        description: "Details, inventory, pricing, variants, and SKUs",
      },
      {
        title: "Order Management",
        description: "Shipping, carrier, and payment information",
      },
      {
        title: "Shipping Details",
        description: "Carrier, shipping, and delivery information",
      },
    ],
    guideContent: "smartpack",
    videoUrl: "https://www.loom.com/share/7a784ae407294b2ead0c3fb2d6309c13",
  },

  // Email
  {
    slug: "gmail",
    name: "Gmail",
    description: "Email integration for customer support",
    longDescription:
      "Forward emails from your Gmail account to your team's inbound address to automatically create tickets. Simple setup with automatic verification.",
    category: "email",
    iconName: "MessageSquare",
    logo: "/assets/integrations/gmail-logo.webp",
    migration: false,
    features: [
      {
        title: "Auto Ticket Creation",
        description: "Emails automatically converted to support tickets",
      },
      {
        title: "Auto Verification",
        description: "Automatic processing of Gmail verification emails",
      },
      {
        title: "Email Backup",
        description: "Keep original emails in Gmail as backup",
      },
      {
        title: "Fast Forwarding",
        description: "Emails typically forwarded within seconds",
      },
    ],

    guideContent: "gmail",
    videoUrl: "https://www.loom.com/share/bdcd3f5398f74451829d3a357edcf167",
  },
  {
    slug: "outlook",
    name: "Outlook",
    description: "Microsoft email channel integration",
    longDescription:
      "Set up email forwarding from Outlook to your team inbox. Supports Outlook.com, Microsoft 365, and Exchange with multiple setup options.",
    category: "email",
    iconName: "MessageSquare",
    logo: "/assets/integrations/outlook-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Multiple Setup Options",
        description: "Support for Outlook.com, Desktop, and Office 365",
      },
      {
        title: "Auto Ticket Creation",
        description: "Forwarded emails become support tickets",
      },
      {
        title: "Rule-Based Forwarding",
        description: "Create custom rules for email forwarding",
      },
      {
        title: "Multi-Account Support",
        description: "Forward from multiple Outlook accounts",
      },
    ],

    guideContent: "outlook",
    videoUrl: null,
  },

  // Warehouse
  {
    slug: "peakwms",
    name: "PeakWMS",
    description: "Warehouse and inventory management",
    longDescription:
      "Connect your PeakWMS account to Wilmo to power automated customer support with warehouse, inventory, orders, and logistics data.",
    category: "warehouse",
    iconName: "Warehouse",
    logo: "/assets/integrations/peakvms-icon-logo.png",
    migration: false,
    features: [
      {
        title: "Warehouse Management",
        description: "Access warehouse locations, zones, and stock levels",
      },
      {
        title: "Order Fulfillment",
        description: "Track order status, picking, and packing",
      },
      {
        title: "Inventory Data",
        description: "Stock quantities and product locations",
      },
      {
        title: "Shipping Info",
        description: "Shipping and delivery information access",
      },
    ],
    guideContent: "peakwms",
    videoUrl: "https://www.loom.com/share/959737786694443b8853d7bc3a1e8dba",
  },

  // Returns
  {
    slug: "returnflows",
    name: "Returnflows",
    description: "Streamlined returns processing",
    longDescription:
      "Connect your Returnflows account to Wilmo to power automated customer support with returns, exchanges, and claims data from your Shopify store.",
    category: "returns",
    iconName: "RotateCcw",
    logo: "/assets/integrations/returnflows-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Return Tracking",
        description: "Track return event history and status",
      },
      {
        title: "Exchange Management",
        description: "Handle exchanges and claims automatically",
      },
      {
        title: "Claims Processing",
        description: "Track and manage customer claims",
      },
      {
        title: "Return History",
        description: "Complete return event history and status tracking",
      },
    ],
    guideContent: "returnflows",
    videoUrl: "https://www.loom.com/share/e5a50170694b4cb6ada800b873b9ba6c",
  },
  {
    slug: "reversio",
    name: "Reversio",
    description: "Returns management platform",
    longDescription:
      "Connect your Reversio account to Wilmo to power automated customer support with returns, exchanges, and claims data.",
    category: "returns",
    iconName: "RotateCcw",
    logo: "/assets/integrations/reversio-icon-logo.webp",
    migration: false,
    features: [
      {
        title: "Return Status",
        description: "Track return event history and status",
      },
      {
        title: "Claims Handling",
        description: "Access returns, exchanges, and claims data",
      },
      {
        title: "Exchange Tracking",
        description: "Track exchanges and return processing status",
      },
      {
        title: "Return History",
        description: "Complete return event history and timeline",
      },
    ],
    guideContent: "reversio",
    videoUrl: "https://www.loom.com/share/c62bd46b5b0d45a5932eb2e37b574837",
  },
  {
    slug: "float",
    name: "Float",
    description: "Returns and claims analytics",
    longDescription:
      "Connect your Float account to Wilmo to power automated customer support with returns, exchanges, and claims data from Float Analytics.",
    category: "returns",
    iconName: "RotateCcw",
    logo: "/assets/integrations/float-logo.webp",
    migration: false,
    features: [
      {
        title: "Return Data",
        description: "Returns event history and status tracking",
      },
      {
        title: "Analytics Integration",
        description: "Access returns, exchanges, and claims analytics",
      },
      {
        title: "Exchange Tracking",
        description: "Track exchange requests and processing status",
      },
      {
        title: "Claims Support",
        description: "Handle customer claims efficiently",
      },
    ],
    guideContent: "float",
    videoUrl: "https://www.loom.com/share/047ab8877bd04bb1ae64cce6d9d381e7",
  },
];

// General guide video URLs (for non-integration guides)
export const guideVideos: Record<string, string> = {
  inbox: "https://www.loom.com/share/49de535b621545a3a3355d2fd204719f",
  "auto-reply": "https://www.loom.com/share/ae1d82d3a5fe4bd8af15ebf360991de9",
  "invite-team-member":
    "https://www.loom.com/share/c61d3c889ee64c17a4dea37543ce2187",
  signatures: "https://www.loom.com/share/677a805e277b46dfbd07a8220d9d1120",
  translation: "https://www.loom.com/share/9adc96cbfbac405bbfa7ab36620e3d87",
  tags: "https://www.loom.com/share/9b78b3ca2f8d4955a77d84079cad0cba",
  "external-email":
    "https://www.loom.com/share/a41596b1106a4cfd85e7e7ce08afef60",
};

export function getIntegrationBySlug(slug: string): Integration | undefined {
  return integrations.find((i) => i.slug === slug);
}

export function getVideoUrlBySlug(slug: string): string | null {
  // First check if it's an integration
  const integration = getIntegrationBySlug(slug);
  if (integration?.videoUrl) {
    return integration.videoUrl;
  }
  // Then check general guide videos
  return guideVideos[slug] || null;
}

export function getIntegrationsByCategory(
  category: IntegrationCategory | "all",
): Integration[] {
  if (category === "all") return integrations;
  return integrations.filter((i) => i.category === category);
}
