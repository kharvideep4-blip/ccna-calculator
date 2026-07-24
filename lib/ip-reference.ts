// Static reference data for classful IPv4 addressing — private/public/reserved
// ranges per class. This is deliberately separate from lib/subnet.ts (which does
// live calculation) since this is just a lookup table for the reference page.

export interface PrivateRangeEntry {
  cidr: string; // e.g. "10.0.0.0/8"
  range: string; // e.g. "10.0.0.0 – 10.255.255.255"
  blocks: string; // how many blocks of the classful size this private range contains
}

export interface ClassReferenceEntry {
  ipClass: "A" | "B" | "C" | "D" | "E";
  firstOctetRange: [number, number];
  defaultMask: string | null;
  defaultCidr: number | null;
  networkBits: number | null;
  hostBits: number | null;
  hostsPerNetwork: string | null;
  totalNetworks: string | null;
  privateRanges: PrivateRangeEntry[];
  publicRangeNote: string;
  reservedNote: string | null;
  purpose: string;
}

export const CLASS_REFERENCE: ClassReferenceEntry[] = [
  {
    ipClass: "A",
    firstOctetRange: [1, 126],
    defaultMask: "255.0.0.0",
    defaultCidr: 8,
    networkBits: 8,
    hostBits: 24,
    hostsPerNetwork: "16,777,214 usable hosts",
    totalNetworks: "126 usable networks (1–126; 0 and 127 are reserved)",
    privateRanges: [
      {
        cidr: "10.0.0.0/8",
        range: "10.0.0.0 – 10.255.255.255",
        blocks: "1 full Class A network (all of it, reserved entirely for private use)",
      },
    ],
    publicRangeNote:
      "Every other Class A network — 1.0.0.0 through 9.255.255.255 and 11.0.0.0 through 126.255.255.255 — is publicly routable and assigned to organizations/ISPs.",
    reservedNote:
      "127.0.0.0/8 is reserved for loopback (127.0.0.1 = localhost) and isn't assigned to any host, public or private, even though it falls in the Class A first-octet range.",
    purpose: "Huge networks — a handful of orgs get 16.7M host addresses each.",
  },
  {
    ipClass: "B",
    firstOctetRange: [128, 191],
    defaultMask: "255.255.0.0",
    defaultCidr: 16,
    networkBits: 16,
    hostBits: 16,
    hostsPerNetwork: "65,534 usable hosts",
    totalNetworks: "16,384 networks (128.0–191.255)",
    privateRanges: [
      {
        cidr: "172.16.0.0/12",
        range: "172.16.0.0 – 172.31.255.255",
        blocks: "16 Class B-sized (/16) networks",
      },
    ],
    publicRangeNote:
      "128.0.0.0 – 172.15.255.255 and 172.32.0.0 – 191.255.255.255 are publicly routable.",
    reservedNote:
      "169.254.0.0/16 (APIPA / link-local) falls inside the Class B range but is neither public nor manually-assigned private — hosts self-assign it when DHCP fails.",
    purpose: "Medium-to-large networks — 65,534 hosts each.",
  },
  {
    ipClass: "C",
    firstOctetRange: [192, 223],
    defaultMask: "255.255.255.0",
    defaultCidr: 24,
    networkBits: 24,
    hostBits: 8,
    hostsPerNetwork: "254 usable hosts",
    totalNetworks: "2,097,152 networks (192.0.0–223.255.255)",
    privateRanges: [
      {
        cidr: "192.168.0.0/16",
        range: "192.168.0.0 – 192.168.255.255",
        blocks: "256 Class C-sized (/24) networks",
      },
    ],
    publicRangeNote:
      "192.0.0.0 – 192.167.255.255 and 192.169.0.0 – 223.255.255.255 are publicly routable (the most common classful size, used widely by ISPs and small orgs).",
    reservedNote: null,
    purpose: "Small networks — 254 hosts each, the most common classful size.",
  },
  {
    ipClass: "D",
    firstOctetRange: [224, 239],
    defaultMask: null,
    defaultCidr: null,
    networkBits: null,
    hostBits: null,
    hostsPerNetwork: null,
    totalNetworks: null,
    privateRanges: [],
    publicRangeNote:
      "Not applicable — Class D isn't allocated to individual hosts or organizations at all.",
    reservedNote: "Entirely reserved for IP multicast group addresses (e.g. routing protocols, streaming).",
    purpose: "Reserved for multicast groups, not individual hosts.",
  },
  {
    ipClass: "E",
    firstOctetRange: [240, 255],
    defaultMask: null,
    defaultCidr: null,
    networkBits: null,
    hostBits: null,
    hostsPerNetwork: null,
    totalNetworks: null,
    privateRanges: [],
    publicRangeNote: "Not applicable — Class E has never been released for general use.",
    reservedNote:
      "Reserved for experimental/future use. 255.255.255.255 (limited broadcast) sits at the very top of this range.",
    purpose: "Reserved for experimental/research use.",
  },
];

export interface SpecialRangeEntry {
  cidr: string;
  name: string;
  note: string;
}

/** Other well-known reserved ranges that don't map to a single class, or that
 *  cut across class boundaries — the kind of thing that trips people up in
 *  real deployments (CGNAT, loopback, link-local, documentation ranges, etc). */
export const SPECIAL_RANGES: SpecialRangeEntry[] = [
  { cidr: "0.0.0.0/8", name: '"This network"', note: "Used as a source address before a host has an IP (e.g. DHCP discovery)." },
  { cidr: "10.0.0.0/8", name: "Private (Class A)", note: "RFC 1918 private range." },
  { cidr: "100.64.0.0/10", name: "Carrier-Grade NAT (CGNAT)", note: "RFC 6598 — used by ISPs between customer routers and their NAT, not on the public internet." },
  { cidr: "127.0.0.0/8", name: "Loopback", note: "127.0.0.1 = localhost." },
  { cidr: "169.254.0.0/16", name: "Link-local (APIPA)", note: "Self-assigned when DHCP fails." },
  { cidr: "172.16.0.0/12", name: "Private (Class B)", note: "RFC 1918 private range." },
  { cidr: "192.0.2.0/24", name: "Documentation (TEST-NET-1)", note: "Reserved for examples/docs, never routed." },
  { cidr: "192.168.0.0/16", name: "Private (Class C)", note: "RFC 1918 private range." },
  { cidr: "224.0.0.0/4", name: "Multicast (Class D)", note: "Routing protocols, streaming groups." },
  { cidr: "240.0.0.0/4", name: "Reserved (Class E)", note: "Experimental — not usable." },
  { cidr: "255.255.255.255/32", name: "Limited broadcast", note: "Broadcasts to every host on the local network segment." },
];
