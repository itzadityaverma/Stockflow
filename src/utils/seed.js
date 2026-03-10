
import { uid, now } from "./helpers";

export const SEED_ORG = {
  id: "org_demo",
  name: "Demo Store",
};

export const SEED_USER = {
  id: "usr_demo",
  email: "demo@stockflow.io",
  password: "demo123",
  orgId: "org_demo",
  createdAt: now(),
};

export const SEED_PRODUCTS = [
  {
    id: uid(),
    orgId: "org_demo",
    name: "Wireless Keyboard",
    sku: "WK-001",
    description: "Compact Bluetooth keyboard",
    qty: 3,
    costPrice: 18.5,
    sellingPrice: 39.99,
    threshold: 5,
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: uid(),
    orgId: "org_demo",
    name: "USB-C Hub 7-in-1",
    sku: "UCH-007",
    description: "Multi-port hub with HDMI",
    qty: 12,
    costPrice: 22.0,
    sellingPrice: 54.99,
    threshold: 8,
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: uid(),
    orgId: "org_demo",
    name: "Mechanical Pen",
    sku: "MP-102",
    description: "",
    qty: 2,
    costPrice: 4.0,
    sellingPrice: 9.99,
    threshold: null,
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: uid(),
    orgId: "org_demo",
    name: "Monitor Stand",
    sku: "MS-200",
    description: "Adjustable aluminum stand",
    qty: 7,
    costPrice: 35.0,
    sellingPrice: 79.99,
    threshold: 5,
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: uid(),
    orgId: "org_demo",
    name: "Cable Organizer",
    sku: "CO-050",
    description: "Silicone cable clips pack",
    qty: 0,
    costPrice: 2.5,
    sellingPrice: 6.99,
    threshold: 3,
    createdAt: now(),
    updatedAt: now(),
  },
];
