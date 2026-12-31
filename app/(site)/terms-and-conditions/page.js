import Link from "next/link";
import PageHead from "@/components/site/PageHead";

export const metadata = { title: "Terms and conditions" };

export default function Terms() {
  return (
    <>
      <PageHead title="Terms and conditions" />
      <div className="wrap prose legal">
        <p>Welcome to StallCraft Designs. These Terms & Conditions govern your use of our website and services. By accessing our site, you agree to comply with these terms. If you do not agree, please do not use our services.</p>
        <h2>Use of our services</h2>
        <ul>
          <li>You must be at least 18 years old to use our services.</li>
          <li>Do not use our services for any illegal or unauthorized purpose.</li>
          <li>We reserve the right to modify, suspend, or discontinue any aspect of our services without prior notice.</li>
        </ul>
        <h2>Intellectual property</h2>
        <p>All content, including text, images, logos, and design elements, are the property of Stall Craft. Unauthorized reproduction, distribution, or modification is strictly prohibited.</p>
        <h2>Limitation of liability</h2>
        <p>We strive to provide accurate and up-to-date information. However, we do not guarantee the completeness or accuracy of any content. Stall Craft is not liable for any damages arising from the use of our website or services.</p>
        <h2>Termination</h2>
        <p>We reserve the right to terminate or suspend your access to our website if you violate these terms. This can occur without prior notice if we determine that your actions harm our services or other users.</p>
        <h2>Privacy policy</h2>
        <p>Your use of our services is also governed by our <Link href="/privacy-policy">privacy policy</Link>, which explains how we collect, use, and protect your personal data.</p>
        <h2>Changes to terms and conditions</h2>
        <p>We may update these Terms & Conditions periodically. Any changes will be reflected on this page. Continued use of our website after changes means you accept the updated terms.</p>
        <h2>Contact us</h2>
        <p>If you have any questions about these Terms & Conditions, please contact us via our <Link href="/contact">contact page</Link>.</p>
      </div>
    </>
  );
}
