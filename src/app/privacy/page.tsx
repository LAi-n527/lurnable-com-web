import { LegalPage, legalMetadata } from "@/components/Legal";

export const metadata = legalMetadata("privacy");
export default function Page() {
  return <LegalPage doc="privacy" />;
}
