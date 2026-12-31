import Link from "next/link";
import Legal from "@/components/site/Legal";
import PageHead from "@/components/site/PageHead";

export const metadata = { title: "Privacy policy" };

const sections = [
  { id: "information-we-collect", title: "Information we collect" },
  { id: "how-we-use-your-information", title: "How we use your information" },
  { id: "data-confidentiality-and-security", title: "Data confidentiality and security" },
  { id: "your-rights-and-control-over-your-data", title: "Your rights and control over your data" },
  { id: "cookies-and-tracking-technologies", title: "Cookies and tracking technologies" },
  { id: "policy-updates", title: "Policy updates" },
  { id: "contact-us", title: "Contact us" },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHead title="Privacy policy" scene="lock">What we collect when you write to us, why we need it, and how to have it changed or removed.</PageHead>
      <Legal sections={sections}>
        <p>We take your privacy seriously and are committed to protecting your personal data. This page outlines what information we collect, how we use it, and how we ensure its confidentiality. By using our website, you agree to the terms of this policy.</p>
        <h2 id="information-we-collect">Information we collect</h2>
        <p>We collect certain personal information when you interact with us through our contact page. This includes:</p>
        <ul>
          <li><strong>Name:</strong> to personalize our communication with you.</li>
          <li><strong>Email address:</strong> to respond to your inquiries and keep you updated.</li>
          <li><strong>Phone number:</strong> to contact you if needed.</li>
          <li><strong>Message:</strong> any details you share regarding your stall or shop requirements.</li>
        </ul>
        <h2 id="how-we-use-your-information">How we use your information</h2>
        <p>The data you provide is used strictly for business communication and improving our services. Specifically, we use your information to:</p>
        <ul>
          <li>Respond to inquiries about stalls, shops, and exhibition arrangements.</li>
          <li>Offer personalized solutions based on your needs.</li>
          <li>Improve our website’s usability and customer support experience.</li>
        </ul>
        <p>We do <strong>not</strong> sell, trade, or rent your personal data to any third party.</p>
        <h2 id="data-confidentiality-and-security">Data confidentiality and security</h2>
        <p>We take strong measures to keep your information safe:</p>
        <ul>
          <li>Your details are securely stored and accessible only to authorized personnel.</li>
          <li>We use encryption and secure servers to prevent unauthorized access.</li>
          <li>Your data is only kept for as long as necessary to provide our services.</li>
        </ul>
        <h2 id="your-rights-and-control-over-your-data">Your rights and control over your data</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Request access to the personal data we hold about you.</li>
          <li>Ask for corrections to inaccurate information.</li>
          <li>Request deletion of your personal data if it is no longer required.</li>
          <li>Withdraw your consent at any time by contacting us.</li>
        </ul>
        <h2 id="cookies-and-tracking-technologies">Cookies and tracking technologies</h2>
        <p>Our website may use cookies to enhance user experience. Cookies help us understand user preferences and improve our services. You can disable cookies in your browser settings at any time.</p>
        <h2 id="policy-updates">Policy updates</h2>
        <p>We may update this privacy policy periodically to reflect changes in our practices. We encourage you to review this page regularly for any updates. The latest revision date will always be displayed.</p>
        <h2 id="contact-us">Contact us</h2>
        <p>If you have any questions regarding our privacy practices, you can reach us via our <Link href="/contact">contact page</Link>. We are committed to resolving any concerns promptly.</p>
      </Legal>
    </>
  );
}
