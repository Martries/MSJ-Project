import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <header>
        <h1>
          Terms and Conditions for <em>My Science Journey</em> (MSJ)
        </h1>
      </header>

      <div className="container">
        <h1>Terms and Conditions </h1>

        <h2>1. Introduction</h2>
        <p>
          Welcome to <em>My Science Journey</em> (MSJ), an educational platform that showcases
          video interviews with scientists and academics, primarily from Africa and around the
          world. By accessing or using our website, you agree to be bound by the following
          Terms and Conditions. If you do not agree to these terms, please refrain from using
          the website.
        </p>

        <h2>2. Website Use</h2>
        <ul>
          <li>
            <strong>Eligibility:</strong> This website is available for use by anyone who has
            the legal capacity to enter into agreements. If you are under the age of 18, you
            may require your parent or guardian’s permission to use this website.
          </li>
          <li>
            <strong>Content:</strong> MSJ uploads videos, articles, and other materials for
            educational purposes. You may use this content for personal, non-commercial use
            only. Redistribution, reproduction, or commercial use of the content without prior
            written consent from MSJ is strictly prohibited.
          </li>
          <li>
            <strong>Prohibited Use:</strong> You agree not to misuse the website by
            transmitting any viruses, engaging in data scraping, hacking, or any activity that
            disrupts the normal functioning of the website or content generated or uploaded
            therefrom.
          </li>
        </ul>

        <h2>3. User-Generated Content</h2>
        <ul>
          <li>
            <strong>Comments and Contributions:</strong> Users may have the option to submit
            comments or participate in discussions. All contributions must be respectful, free
            from offensive, defamatory, or inappropriate content.
          </li>
          <li>
            <strong>Content Moderation:</strong> MSJ reserves the right to remove or edit any
            user-generated content that it deems inappropriate, harmful, or in violation of
            these terms, without prior notice.
          </li>
        </ul>

        <h2>4. Intellectual Property</h2>
        <ul>
          <li>
            <strong>Ownership:</strong> All intellectual property rights, including but not
            limited to content, videos, logos, design, and trademarks, are owned by MSJ or its
            licensors. You do not gain any ownership rights by using this website.
          </li>
          <li>
            <strong>Copyright Infringement:</strong> If you believe any content on MSJ
            infringes on your intellectual property rights, please contact us immediately, and
            we will investigate the claim.
          </li>
        </ul>

        <h2>5. Third-Party Links</h2>
        <p>
          MSJ may include links to third-party websites for informational purposes. We do not
          endorse or take responsibility for the content, privacy policies, or practices of
          third-party websites. Users should review the terms and policies of any third-party
          site they visit through MSJ.
        </p>

        <h2>6. Disclaimer</h2>
        <ul>
          <li>
            <strong>Content Accuracy:</strong> While we strive to provide accurate and
            up-to-date information, the content provided on MSJ is for general informational
            purposes only. We make no guarantees regarding the accuracy, completeness, or
            reliability of any content.
          </li>
          <li>
            <strong>No Warranty:</strong> MSJ is provided &quot;as-is&quot; without any
            warranties, either express or implied. We do not warrant that the website will be
            error-free, uninterrupted, or free from harmful components like viruses.
          </li>
        </ul>

        <h2>7. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, MSJ will not be liable for any indirect,
          incidental, or consequential damages arising from your use of, or inability to use,
          the website, even if we have been advised of the possibility of such damages.
        </p>

        <h2>8. Termination</h2>
        <p>
          MSJ reserves the right to terminate or suspend your access to the website at any
          time, without notice, for any reason, including but not limited to, violation of
          these Terms and Conditions.
        </p>

        <h2>9. Changes to Terms</h2>
        <p>
          We may update or modify these Terms and Conditions at any time. Your continued use of
          the website after any changes are made constitutes your acceptance of the revised
          terms.
        </p>

        <h2>10. Governing Law</h2>
        <p>
          These Terms and Conditions are governed by and construed in accordance with the laws
          of England. Any disputes arising from these terms will be subject to the exclusive
          jurisdiction of the courts in that region.
        </p>

        <h2>11. Contact Information</h2>
        <p>
          If you have any questions or concerns regarding these Terms and Conditions, please
          contact us.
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
