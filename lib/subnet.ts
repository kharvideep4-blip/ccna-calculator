// Core IPv4 subnetting logic. Pure functions only — no side effects,
// so this file can be unit tested and reused anywhere on the client.

export interface SubnetResult {
  ip: string;
  cidr: number;
  subnetMask: string;
  wildcardMask: string;
  blockSize: number;
  networkAddress: string;
  broadcastAddress: string;
  firstHost: string;
  lastHost: string;
  totalAddresses: number;
  usableHosts: number;
  networkBits: number;
  hostBits: number;
  ipBinary: string; // 32 chars, no dots
  maskBinary: string; // 32 chars, no dots
}

export interface CalcStep {
  step: number;
  title: string;
  explanation: string;
  detail: string;
}

export interface CalcExplanation {
  interestingOctetIndex: number; // 0-3
  blockSize: number;
  blocks: Array<[number, number]>;
  chosenBlock: [number, number];
  steps: CalcStep[];
}

export type IPClass = "A" | "B" | "C" | "D" | "E";

export interface IPClassInfo {
  ipClass: IPClass;
  firstOctetRange: [number, number];
  defaultMask: string | null; // null for D/E, which have no classful mask
  defaultCidr: number | null;
  networkBitsClassful: number | null;
  hostBitsClassful: number | null;
  purpose: string;
  isPrivate: boolean;
  isLoopback: boolean;
  isLinkLocal: boolean;
  privateRange: string | null;
}

/** Validate a dotted-decimal IPv4 address string (accepts leading zeros like "192.168.001.1"). */
export function isValidIPv4(ip: string): boolean {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => {
    if (!/^\d{1,3}$/.test(p)) return false;
    const n = Number(p);
    return n >= 0 && n <= 255;
  });
}

export function isValidCidr(cidr: number): boolean {
  return Number.isInteger(cidr) && cidr >= 0 && cidr <= 32;
}

export function ipToInt(ip: string): number {
  const octets = ip.trim().split(".").map(Number);
  return (
    ((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0
  );
}

export function intToIp(int: number): string {
  return [24, 16, 8, 0].map((shift) => (int >>> shift) & 255).join(".");
}

export function intToOctets(int: number): number[] {
  return [24, 16, 8, 0].map((shift) => (int >>> shift) & 255);
}

export function cidrToMaskInt(cidr: number): number {
  if (cidr === 0) return 0;
  return (0xffffffff << (32 - cidr)) >>> 0;
}

export function cidrToMask(cidr: number): string {
  return intToIp(cidrToMaskInt(cidr));
}

export function toBinary32(int: number): string {
  return (int >>> 0).toString(2).padStart(32, "0");
}

/** Groups a 32-char binary string into 4 dot-separated octets, e.g. "11000000.10101000.00000001.10000010" */
export function binaryWithDots(bin32: string): string {
  return [bin32.slice(0, 8), bin32.slice(8, 16), bin32.slice(16, 24), bin32.slice(24, 32)].join(".");
}

export function calculateSubnet(ip: string, cidr: number): SubnetResult {
  const ipInt = ipToInt(ip);
  const maskInt = cidrToMaskInt(cidr);
  const networkInt = (ipInt & maskInt) >>> 0;
  const wildcardInt = (~maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;

  const totalAddresses = Math.pow(2, 32 - cidr);
  const hostBits = 32 - cidr;
  const networkBits = cidr;

  let usableHosts: number;
  let firstHostInt: number;
  let lastHostInt: number;

  if (cidr === 32) {
    usableHosts = 1;
    firstHostInt = networkInt;
    lastHostInt = networkInt;
  } else if (cidr === 31) {
    // Point-to-point link, RFC 3021: both addresses usable, no network/broadcast concept
    usableHosts = 2;
    firstHostInt = networkInt;
    lastHostInt = broadcastInt;
  } else {
    usableHosts = totalAddresses - 2;
    firstHostInt = networkInt + 1;
    lastHostInt = broadcastInt - 1;
  }

  // Interesting-octet block size (classic CCNA "magic number" method)
  const maskOctets = intToOctets(maskInt);
  let interestingOctetIndex = maskOctets.findIndex((o) => o !== 255);
  if (interestingOctetIndex === -1) interestingOctetIndex = 3; // /32 edge case
  const maskValueAtOctet = maskOctets[interestingOctetIndex];
  const blockSize = maskValueAtOctet === 0 ? 256 : 256 - maskValueAtOctet;

  return {
    ip,
    cidr,
    subnetMask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    blockSize,
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstHost: intToIp(firstHostInt),
    lastHost: intToIp(lastHostInt),
    totalAddresses,
    usableHosts: Math.max(usableHosts, 0),
    networkBits,
    hostBits,
    ipBinary: toBinary32(ipInt),
    maskBinary: toBinary32(maskInt),
  };
}

/**
 * Builds the classic CCNA "magic number" step-by-step walkthrough:
 * find the interesting octet, compute block size, list blocks, find which
 * block the IP falls in, then derive network/broadcast/first/last host.
 */
export function buildExplanation(ip: string, cidr: number, result: SubnetResult): CalcExplanation {
  const ipOctets = ip.trim().split(".").map(Number);
  const maskOctets = result.subnetMask.split(".").map(Number);

  let interestingOctetIndex = maskOctets.findIndex((o) => o !== 255);
  if (interestingOctetIndex === -1) interestingOctetIndex = 3;

  const blockSize = result.blockSize;
  const blocks: Array<[number, number]> = [];
  for (let start = 0; start < 256; start += blockSize) {
    blocks.push([start, Math.min(start + blockSize - 1, 255)]);
  }

  const ipValueAtOctet = ipOctets[interestingOctetIndex];
  const chosenBlock =
    blocks.find(([lo, hi]) => ipValueAtOctet >= lo && ipValueAtOctet <= hi) ?? blocks[0];

  const octetNames = ["1st", "2nd", "3rd", "4th"];

  const steps: CalcStep[] = [
    {
      step: 1,
      title: "Convert CIDR to a subnet mask",
      explanation: `/${cidr} means the first ${cidr} bits of the address are network bits. Filling those bits with 1s (and the rest with 0s) gives the subnet mask.`,
      detail: `/${cidr}  →  ${result.subnetMask}`,
    },
    {
      step: 2,
      title: "Find the block size",
      explanation: `Look at the ${octetNames[interestingOctetIndex]} octet of the mask, the one that isn't 255 or 0 — that's the "interesting octet". Subtract its value from 256 to get the block size, the gap between each subnet.`,
      detail: `256 - ${maskOctets[interestingOctetIndex]} = ${blockSize}`,
    },
    {
      step: 3,
      title: "List the blocks",
      explanation: `Starting from 0, count up in steps of ${blockSize} in the ${octetNames[interestingOctetIndex]} octet until you reach 255. Each range is one subnet.`,
      detail: blocks.map(([lo, hi]) => `${lo}-${hi}`).join("\n"),
    },
    {
      step: 4,
      title: "Locate the IP address",
      explanation: `Take the ${octetNames[interestingOctetIndex]} octet of the given IP address (${ipValueAtOctet}) and find which block it falls into.`,
      detail: `${ip}  belongs to  ${chosenBlock[0]}-${chosenBlock[1]}`,
    },
    {
      step: 5,
      title: "Network address",
      explanation: `The network address is the start of that block. Every octet before the interesting octet stays the same as the IP; every octet after it becomes 0.`,
      detail: result.networkAddress,
    },
    {
      step: 6,
      title: "Broadcast address",
      explanation: `The broadcast address is the end of that block. Octets before the interesting octet stay the same; octets after it become 255.`,
      detail: result.broadcastAddress,
    },
    {
      step: 7,
      title: "First usable host",
      explanation: `The first usable host is always one address after the network address.`,
      detail: result.firstHost,
    },
    {
      step: 8,
      title: "Last usable host",
      explanation: `The last usable host is always one address before the broadcast address.`,
      detail: result.lastHost,
    },
  ];

  return { interestingOctetIndex, blockSize, blocks, chosenBlock, steps };
}

/**
 * Classic classful addressing lookup, purely from the first octet — this predates
 * CIDR and is unrelated to the /prefix the user picks in the calculator above.
 * Still core CCNA / networking-fundamentals material, so it's calculated separately.
 */
export function classifyIP(ip: string): IPClassInfo {
  const octets = ip.trim().split(".").map(Number);
  const first = octets[0];
  const second = octets[1] ?? 0;

  let ipClass: IPClass;
  let firstOctetRange: [number, number];
  let defaultMask: string | null;
  let defaultCidr: number | null;
  let networkBitsClassful: number | null;
  let hostBitsClassful: number | null;
  let purpose: string;

  if (first === 127) {
    ipClass = "A";
    firstOctetRange = [1, 126];
    defaultMask = "255.0.0.0";
    defaultCidr = 8;
    networkBitsClassful = 8;
    hostBitsClassful = 24;
    purpose =
      'Reserved for loopback testing (127.0.0.1 = "localhost") — technically inside the Class A range but never assigned to hosts.';
  } else if (first >= 1 && first <= 126) {
    ipClass = "A";
    firstOctetRange = [1, 126];
    defaultMask = "255.0.0.0";
    defaultCidr = 8;
    networkBitsClassful = 8;
    hostBitsClassful = 24;
    purpose = "Huge networks — a handful of orgs get 16.7M host addresses each (first bit of the octet is always 0).";
  } else if (first >= 128 && first <= 191) {
    ipClass = "B";
    firstOctetRange = [128, 191];
    defaultMask = "255.255.0.0";
    defaultCidr = 16;
    networkBitsClassful = 16;
    hostBitsClassful = 16;
    purpose = "Medium-to-large networks — 65,534 hosts each (first two bits of the octet are always 10).";
  } else if (first >= 192 && first <= 223) {
    ipClass = "C";
    firstOctetRange = [192, 223];
    defaultMask = "255.255.255.0";
    defaultCidr = 24;
    networkBitsClassful = 24;
    hostBitsClassful = 8;
    purpose = "Small networks — 254 hosts each, the most common classful size (first three bits are always 110).";
  } else if (first >= 224 && first <= 239) {
    ipClass = "D";
    firstOctetRange = [224, 239];
    defaultMask = null;
    defaultCidr = null;
    networkBitsClassful = null;
    hostBitsClassful = null;
    purpose = "Reserved for multicast groups, not individual hosts (first four bits are always 1110).";
  } else {
    ipClass = "E";
    firstOctetRange = [240, 255];
    defaultMask = null;
    defaultCidr = null;
    networkBitsClassful = null;
    hostBitsClassful = null;
    purpose = "Reserved for experimental/research use (first four bits are always 1111).";
  }

  const isLoopback = first === 127;
  const isLinkLocal = first === 169 && second === 254;

  let isPrivate = false;
  let privateRange: string | null = null;
  if (first === 10) {
    isPrivate = true;
    privateRange = "10.0.0.0/8";
  } else if (first === 172 && second >= 16 && second <= 31) {
    isPrivate = true;
    privateRange = "172.16.0.0/12";
  } else if (first === 192 && second === 168) {
    isPrivate = true;
    privateRange = "192.168.0.0/16";
  }

  return {
    ipClass,
    firstOctetRange,
    defaultMask,
    defaultCidr,
    networkBitsClassful,
    hostBitsClassful,
    purpose,
    isPrivate,
    isLoopback,
    isLinkLocal,
    privateRange,
  };
}

/** Generates a random private-range IPv4 + a beginner-friendly CIDR for practice mode. */
export function generatePracticeQuestion(): { ip: string; cidr: number } {
  const cidrs = [24, 25, 26, 27, 28, 29, 30];
  const cidr = cidrs[Math.floor(Math.random() * cidrs.length)];
  const octet2 = [0, 1, 2, 10, 16, 20, 30].concat([Math.floor(Math.random() * 254) + 1])[
    Math.floor(Math.random() * 8)
  ];
  const ip = [
    192,
    168,
    Math.max(1, Math.min(254, octet2)),
    Math.floor(Math.random() * 254) + 1,
  ].join(".");
  return { ip, cidr };
}
