import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function TermsAndConditions() {
  return (
    <>
      <Navbar />

      <section
        className="legal-page"
        style={{ paddingTop: "140px", paddingBottom: "40px" }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="display-5 fw-bold">Terms & Conditions</h1>
            <p className="text-muted">
              Last Updated: June 2026
            </p>
          </div>

          <div className="legal-content">

            <p>
              Welcome to Gardenova. These Terms and Conditions govern your access
              to and use of the Gardenova website, mobile application, and
              AI-powered garden care services.
            </p>

            <p>
              By accessing or using Gardenova, you agree to be bound by these
              Terms. If you do not agree, please do not use the Service.
            </p>

            <h3>1. About Gardenova</h3>
            <p>
              Gardenova is an AI-powered smart gardening platform that provides
              personalised garden planning, planting schedules, plant care
              reminders, plant identification, and AI-assisted garden advice.
            </p>

            <h3>2. Eligibility</h3>
            <p>
              You must be at least 13 years old to use Gardenova. If you are
              under 18, you must have parental or guardian consent.
            </p>

            <h3>3. Account Registration</h3>
            <ul>
              <li>Provide accurate registration information.</li>
              <li>Keep your account credentials secure.</li>
              <li>Notify us of any unauthorized account access.</li>
              <li>Accept responsibility for activities under your account.</li>
            </ul>

            <h3>4. Gardenova Services</h3>

            <h5>AI Garden Assistant</h5>
            <p>
              Recommendations are based on information provided by users and
              general horticultural knowledge. They are intended as guidance
              only.
            </p>

            <h5>Plant Identification & Diagnosis</h5>
            <p>
              AI-generated identification and diagnosis results are not
              guaranteed to be accurate.
            </p>

            <h5>Care Reminders</h5>
            <p>
              Notifications and reminders are provided as a convenience and may
              not account for all local environmental factors.
            </p>

            <h5>Early Access Program</h5>
            <p>
              Beta features may be incomplete, subject to change, or temporarily
              unavailable.
            </p>

            <h3>5. Subscription & Payments</h3>
            <ul>
              <li>Paid subscriptions are billed through Apple or Google.</li>
              <li>Subscriptions renew automatically unless cancelled.</li>
              <li>Refunds follow App Store and Play Store policies.</li>
              <li>Pricing may change with reasonable notice.</li>
            </ul>

            <h3>6. Acceptable Use</h3>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Service unlawfully.</li>
              <li>Upload harmful or offensive content.</li>
              <li>Reverse engineer or scrape the platform.</li>
              <li>Use bots or automated scripts.</li>
              <li>Share account credentials.</li>
              <li>Provide misleading information.</li>
            </ul>

            <h3>7. User Content</h3>
            <p>
              You retain ownership of content you submit, including photos,
              notes, and garden information. By uploading content, you grant
              Gardenova a non-exclusive license to process and use that content
              to provide and improve the Service.
            </p>

            <h3>8. Intellectual Property</h3>
            <p>
              All Gardenova branding, software, AI technology, content, and
              design elements remain the property of Gardenova or its licensors.
            </p>

            <h3>9. Disclaimer of Warranties</h3>
            <p>
              The Service is provided "as is" and "as available" without
              warranties of any kind. We do not guarantee uninterrupted service
              or gardening outcomes.
            </p>

            <h3>10. Limitation of Liability</h3>
            <p>
              Gardenova is not liable for indirect, incidental, or consequential
              damages, including plant loss, crop failure, or reliance on
              AI-generated recommendations.
            </p>

            <h3>11. Indemnification</h3>
            <p>
              You agree to indemnify and hold Gardenova harmless from claims,
              damages, or liabilities resulting from your use of the Service.
            </p>

            <h3>12. Third-Party Services</h3>
            <p>
              Gardenova may integrate with weather providers, plant databases,
              and other third-party services. We are not responsible for their
              content or practices.
            </p>

            <h3>13. Modifications to the Service</h3>
            <p>
              We may modify, suspend, or discontinue features at any time with
              reasonable notice.
            </p>

            <h3>14. Termination</h3>
            <p>
              We may suspend or terminate accounts that violate these Terms or
              discontinue the Service entirely.
            </p>

            <h3>15. Governing Law</h3>
            <p>
              These Terms are governed by applicable laws and disputes shall be
              resolved in the appropriate courts of jurisdiction.
            </p>

            <h3>16. Changes to These Terms</h3>
            <p>
              We may update these Terms periodically. Continued use of
              Gardenova constitutes acceptance of updated Terms.
            </p>

            <h3>17. Contact Us</h3>
            <p>
              For questions regarding these Terms:
            </p>

            <div className="mt-3">
              <strong>Gardenova</strong>
              <br />
              Website: gardenova.ai
              <br />
              Email: support@gardenova.ai
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}