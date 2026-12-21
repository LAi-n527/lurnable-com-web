import { LegalPage, legalMetadata } from "@/components/Legal";

export const metadata = legalMetadata("cookies");
export default function Page() {
  return <LegalPage doc="cookies" />;
}
