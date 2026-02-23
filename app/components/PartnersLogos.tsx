import {
  FaMicrosoft,
  FaCloud,
  FaShieldAlt,
} from "react-icons/fa";
import {
  SiAmazonwebservices,
  SiCisco,
  SiFortinet,
  SiDatto,
} from "react-icons/si";
import { HiServer } from "react-icons/hi2";
import type { IconType } from "react-icons";

const PARTNERS: { name: string; Icon: IconType }[] = [
  { name: "Microsoft", Icon: FaMicrosoft },
  { name: "Azure", Icon: FaCloud },
  { name: "AWS", Icon: SiAmazonwebservices },
  { name: "Cisco", Icon: SiCisco },
  { name: "Kaseya", Icon: HiServer },
  { name: "Sophos", Icon: FaShieldAlt },
  { name: "Fortinet", Icon: SiFortinet },
  { name: "Datto", Icon: SiDatto },
];

export default function PartnersLogos() {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-8 sm:justify-start">
      {PARTNERS.map(({ name, Icon }) => (
        <div
          key={name}
          className="flex h-14 w-28 shrink-0 items-center justify-center rounded border border-neutral-200 bg-white text-neutral-500 transition-colors hover:border-neutral-300 hover:text-neutral-700"
          title={name}
        >
          <Icon className="h-8 w-8" aria-hidden />
        </div>
      ))}
    </div>
  );
}
