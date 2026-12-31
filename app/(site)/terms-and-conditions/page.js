import Link from "next/link";
import Legal from "@/components/site/Legal";
import PageHead from "@/components/site/PageHead";

export const metadata = { title: "Terms and conditions" };

const sections = [
  { id: "use-of-our-services", title: "Use of our services" },
  { id: "intellectual-property", title: "Intellectual property" },
  { id: "limitation-of-liability", title: "Limitation of liability" },
  { id: "termination", title: "Termination" },
  { id: "privacy-policy", title: "Privacy policy" },
  { id: "changes-to-terms-and-conditions", title: "Changes to terms and conditions" },
  { id: "contact-us", title: "Contact us" },
];

export default function Terms() {
  return (
    <>
      <PageHead title="Terms and conditions" scene="stamp">The rules for using this website and our services.</PageHead>
      <Legal sections={sections}>
        <p>Welcome to StallCraft Designs. These Terms & Conditions govern your use of our website and services. By accessing our site, you agree to comply with these terms. If you do not agree, please do not use our services.</p>
        <h2 id="use-of-our-services">Use of our services</h2>
        <ul>
          <li>You must be at least 18 years old to use our services.</li>
          <li>Do not use our services for any illegal or unauthorized purpose.</li>
          <li>We reserve the right to modify, suspend, or discontinue any aspect of our services without prior notice.</li>
        </ul>
        <h2 id="intellectual-property">Intellectual property</h2>
        <p>All content, including text, images, logos, and design elements, are the property of Stall Craft. Unauthorized reproduction, distribution, or modification is strictly prohibited.</p>
        <h2 id="limitation-of-liability">Limitation of liability</h2>
        <p>We strive to provide accurate and up-to-date information. However, we do not guarantee the completeness or accuracy of any content. Stall Craft is not liable for any damages arising from the use of our website or services.</p>
        <h2 id="termination">Termination</h2>
        <p>We reserve the right to terminate or suspend your access to our website if you violate these terms. This can occur without prior notice if we determine that your actions harm our services or other users.</p>
        <h2 id="privacy-policy">Privacy policy</h2>
        <p>Your use of our services is also governed by our <Link href="/privacy-policy">privacy policy</Link>, which explains how we collect, use, and protect your personal data.</p>
        <h2 id="changes-to-terms-and-conditions">Changes to terms and conditions</h2>
        <p>We may update these Terms & Conditions periodically. Any changes will be reflected on this page. Continued use of our website after changes means you accept the updated terms.</p>
        <h2 id="contact-us">Contact us</h2>
        <p>If you have any questions about these Terms & Conditions, please contact us via our <Link href="/contact">contact page</Link>.</p>
      </Legal>
    </>
  );
}
