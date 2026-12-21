import { LegalPage, legalMetadata } from "@/components/Legal";

export const metadata = legalMetadata("terms");
export default function Page() {
  return <LegalPage doc="terms" />;
}
