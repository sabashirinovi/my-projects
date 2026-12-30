import { LegalPage } from "../legal";

export const metadata = { title: "Privacy policy" };

export default function Datenschutz() {
  return (
    <LegalPage title="Privacy policy">
      <p>Placeholder – please replace with the company&apos;s complete privacy policy.</p>
      <h2>Hosting</h2>
      <p>This website is hosted by Vercel Inc. When you visit it, technically necessary data (e.g. IP address, time) is processed.</p>
      <h2>Contact form</h2>
      <p>The form opens your email client. No data is stored through this website.</p>
      <h2>Fonts</h2>
      <p>The fonts are served locally. No connection to Google is made.</p>
    </LegalPage>
  );
}
