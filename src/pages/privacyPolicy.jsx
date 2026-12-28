import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PrivacyPolicy() {
    return (
        <> 
        <Navbar />

            
           <section
        className="legal-page"
        style={{ paddingTop: "140px", paddingBottom: "40px" }}
      >
                <div className="container">
                    <div className="text-center mb-5">
                        <h1 className="display-5 fw-bold">Privacy Policy</h1>
                        <p className="text-muted">
                            Last Updated: June 2026
                        </p>
                    </div>

                    <div className="legal-content">

                        <p>
                            Gardenova is an AI-powered smart gardening application that helps users
                            plan, grow, and care for their gardens automatically. We are committed
                            to protecting your personal information.
                        </p>

                        <p>
                            This Privacy Policy explains what data we collect, how we use it,
                            and your rights regarding that data. By using Gardenova, you agree
                            to the collection and use of your information in accordance with
                            this policy.
                        </p>

                        <h3>1. Information We Collect</h3>

                        <h5>a. Information You Provide</h5>
                        <ul>
                            <li>Name and email address</li>
                            <li>Username and password</li>
                            <li>Profile photo (optional)</li>
                            <li>Garden details, plant types, and preferences</li>
                            <li>Plant photos uploaded for AI diagnosis</li>
                            <li>Questions submitted through the AI assistant</li>
                        </ul>

                        <h5>b. Information Collected Automatically</h5>
                        <ul>
                            <li>Device information</li>
                            <li>IP address and approximate location</li>
                            <li>Usage and interaction data</li>
                            <li>Error logs and crash reports</li>
                            <li>Push notification preferences</li>
                        </ul>

                        <h5>c. Location Data</h5>
                        <p>
                            We use location data to provide local planting schedules,
                            weather-aware reminders, and seasonal recommendations.
                        </p>

                        <h5>d. Payment Data</h5>
                        <p>
                            Premium subscription payments are processed through Apple App Store
                            or Google Play Store. We do not store payment card information.
                        </p>

                        <h3>2. How We Use Your Information</h3>

                        <ul>
                            <li>Create and manage your account</li>
                            <li>Provide AI-powered gardening recommendations</li>
                            <li>Generate care schedules and reminders</li>
                            <li>Diagnose plant health issues</li>
                            <li>Improve and personalize the service</li>
                            <li>Provide customer support</li>
                            <li>Send optional marketing communications</li>
                            <li>Prevent fraud and comply with legal obligations</li>
                        </ul>

                        <h3>3. How We Share Your Information</h3>

                        <ul>
                            <li>
                                Service providers such as hosting, analytics, and email
                                providers.
                            </li>
                            <li>
                                AI processing partners for plant identification and diagnosis.
                            </li>
                            <li>Legal authorities when required by law.</li>
                            <li>Business transfers such as mergers or acquisitions.</li>
                            <li>Other purposes with your explicit consent.</li>
                        </ul>

                        <h3>4. Cookies and Tracking Technologies</h3>

                        <p>
                            Gardenova uses cookies and similar technologies for essential site
                            functionality, analytics, performance monitoring, and user
                            preferences.
                        </p>

                        <h3>5. Data Retention</h3>

                        <p>
                            We retain personal information while your account remains active or
                            as necessary to provide our services. Deleted accounts are
                            generally removed within 30 days unless retention is legally
                            required.
                        </p>

                        <h3>6. Data Security</h3>

                        <p>
                            We use industry-standard safeguards including HTTPS/TLS encryption,
                            secure cloud infrastructure, and access controls to protect your
                            information.
                        </p>

                        <h3>7. Children's Privacy</h3>

                        <p>
                            Gardenova is not intended for children under 13 years of age. We
                            do not knowingly collect personal information from children.
                        </p>

                        <h3>8. Your Privacy Rights</h3>

                        <ul>
                            <li>Access your personal information</li>
                            <li>Correct inaccurate information</li>
                            <li>Request deletion of your data</li>
                            <li>Request data portability</li>
                            <li>Opt out of marketing communications</li>
                            <li>Withdraw consent where applicable</li>
                        </ul>

                        <h3>9. International Data Transfers</h3>

                        <p>
                            Your information may be stored and processed in countries outside
                            your own. Appropriate safeguards are applied when transferring
                            data internationally.
                        </p>

                        <h3>10. Third-Party Links</h3>

                        <p>
                            Our website may contain links to third-party services. We are not
                            responsible for their privacy practices and encourage you to review
                            their policies.
                        </p>

                        <h3>11. Changes to This Policy</h3>

                        <p>
                            We may update this Privacy Policy from time to time. Material
                            changes will be communicated through the app or by email.
                        </p>

                        <h3>12. Contact Us</h3>

                        <p>
                            If you have questions regarding this Privacy Policy, contact us:
                        </p>

                        <div className="mt-3">
                            <strong>Gardenova</strong>
                            <br />
                            Website: <a href="https://www.gardenova.ai" target="_blank" rel="noopener noreferrer">gardenova.ai</a>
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
