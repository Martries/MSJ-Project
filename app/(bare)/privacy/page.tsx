import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <header>
        <h1>
          Privacy Policy for <em>My Science Journey</em> (MSJ)
        </h1>
      </header>

      <div className="container">
        <h2>1. Introduction</h2>
        <p>
          <em>My Science Journey</em> (MSJ) values your privacy and is committed to
          protecting your personal data. This Privacy Policy outlines how we collect, use,
          and safeguard your information when you use our website.
        </p>

        <h2>2. Information We Collect</h2>
        <ul>
          <li>
            <strong>Personal Information:</strong> When you visit or use our website, we may
            collect personal information such as your name, email address, or any other
            information you provide voluntarily, for example, when you sign up for
            newsletters or submit comments.
          </li>
          <li>
            <strong>Automatically Collected Information:</strong> We collect data such as IP
            address, browser type, and usage statistics via cookies and similar tracking
            technologies. This helps us improve the website and analyze user trends.
          </li>
          <li>
            <strong>Cookies:</strong> We may use cookies to enhance user experience, track
            visitor behavior, and store certain preferences. You may disable cookies through
            your browser settings, though this may affect some functionalities of the
            website.
          </li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>
            <strong>To Provide Services:</strong> We use your personal data to deliver the
            services and features offered on MSJ, such as sharing updates or responding to
            inquiries.
          </li>
          <li>
            <strong>Communication:</strong> We may use your email address to send you
            newsletters, updates, or promotional materials, provided you have opted in. You
            can opt out of these communications at any time by following the instructions in
            the email.
          </li>
          <li>
            <strong>Analytics:</strong> We use aggregated and anonymized data to improve the
            website, track usage patterns, and conduct analytics.
          </li>
        </ul>

        <h2>4. Sharing Your Information</h2>
        <ul>
          <li>
            <strong>Third-Party Service Providers:</strong> We may share your information
            with trusted third-party service providers who assist in operating the website,
            such as hosting providers or analytics platforms. These providers are required to
            maintain confidentiality and protect your data.
          </li>
          <li>
            <strong>Legal Compliance:</strong> We may disclose your personal information if
            required to do so by law or if we believe such action is necessary to comply with
            legal obligations, protect the safety of the public, or defend the rights of MSJ.
          </li>
        </ul>

        <h2>5. Data Security</h2>
        <p>
          We take reasonable technical and organizational measures to protect your personal
          information from unauthorized access, loss, or misuse. However, no method of
          transmission over the internet or electronic storage is entirely secure, and we
          cannot guarantee absolute security.
        </p>

        <h2>6. Data Retention</h2>
        <p>
          We will retain your personal information for as long as necessary to fulfill the
          purposes outlined in this Privacy Policy or as required by law. Once personal data
          is no longer needed, we will securely delete or anonymize it.
        </p>

        <h2>7. Your Rights</h2>
        <ul>
          <li>
            <strong>Access:</strong> You have the right to request access to the personal data
            we hold about you.
          </li>
          <li>
            <strong>Correction:</strong> You can request corrections to any inaccurate or
            incomplete personal data.
          </li>
          <li>
            <strong>Deletion:</strong> You may request the deletion of your personal data,
            subject to certain legal limitations.
          </li>
          <li>
            <strong>Opt-Out:</strong> You can unsubscribe from marketing communications at any
            time.
          </li>
        </ul>

        <h2>8. Children’s Privacy</h2>
        <p>
          Our website is not directed toward children under the age of 13, and we do not
          knowingly collect personal data from children. If we discover that we have collected
          data from a child under the age of 13, we will take immediate steps to delete it.
        </p>

        <h2>9. Changes to the Privacy Policy</h2>
        <p>
          We reserve the right to update or modify this Privacy Policy at any time. Any changes
          will be reflected on this page with the date of revision. Your continued use of the
          website constitutes your acceptance of the updated Privacy Policy.
        </p>

        <p>
          <em>
            By using MSJ, you agree to the terms outlined in both the Terms and Conditions and
            the Privacy Policy.
          </em>
        </p>
      </div>

      <footer>
        <p>
          &copy; 2024{" "}
          <Link href="/">
            <em>My Science Journey</em>
          </Link>
          . All rights reserved.
        </p>
      </footer>
    </>
  );
}
