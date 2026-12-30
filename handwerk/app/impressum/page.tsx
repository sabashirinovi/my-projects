import { LegalPage } from "../legal";
import { site } from "@/lib/content";

export const metadata = { title: "Legal notice" };

export default function Impressum() {
  return (
    <LegalPage title="Legal notice">
      <p>Placeholder – please replace with the company&apos;s real details.</p>
      <h2>Company information</h2>
      <p>Company name<br />Owner: First name Last name<br />{site.address}</p>
      <h2>Contact</h2>
      <p>Phone: {site.phone}<br />Email: {site.email}</p>
      <h2>Trade chamber &amp; professional title</h2>
      <p>Registered with the trade chamber …<br />Professional title: … (awarded in Germany)</p>
      <h2>VAT ID</h2>
      <p>DE …</p>
    </LegalPage>
  );
}
