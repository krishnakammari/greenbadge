import { PageHeader } from '../components/PageHeader';
import { COMPANY } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta('Privacy Policy', 'Privacy policy describing how GreenBadge handles candidate and client registration data.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Effective Date: 01 January 2026 • ${COMPANY.legalName} (Sample legal template)`}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-charcoal-700">
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">1. Information We Collect</h2>
            <p className="mt-2">
              When you register as a security guard candidate, request a corporate quotation, or contact our support desk, we may collect your name, +91 mobile number, email address, residential address, age, educational qualification, work experience, preferred location, uploaded photograph, and business security requirements.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">2. How We Use Your Data</h2>
            <p className="mt-2">
              Data is used strictly for recruitment evaluation, background verification workflows, preparing security deployment quotations, conducting site audits, customer support follow-ups, and statutory compliance under Indian law (including the Digital Personal Data Protection Act, 2023 guidelines).
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">3. Storage & Security</h2>
            <p className="mt-2">
              Submitted forms and documents are stored on access-controlled servers and accessible only to authorized GreenBadge management personnel through authenticated admin sessions. We do not sell personal data to third-party advertisers.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">4. Data Retention & Contact</h2>
            <p className="mt-2">
              To request correction or deletion of your submitted application or enquiry data, email <a href={`mailto:${COMPANY.email}`} className="font-semibold text-forest-800 underline">{COMPANY.email}</a> or write to our Hyderabad office at {COMPANY.address}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  usePageMeta('Terms & Conditions', 'Terms and conditions governing use of the GreenBadge website and security service enquiries.');

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description={`Effective Date: 01 January 2026 • ${COMPANY.legalName} (Sample legal template)`}
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-charcoal-700">
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">1. Website & Dummy Estimates Disclaimer</h2>
            <p className="mt-2">
              Indicative prices displayed in INR (₹) on this website are non-binding estimates for planning purposes. Binding commercial terms, shift hours, Telangana minimum wages, EPF/ESIC contributions, GST, and SLAs are finalized solely through a signed Service Level Agreement (SLA).
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">2. Guard Recruitment Terms</h2>
            <p className="mt-2">
              Submitting a Security Guard Registration form does not guarantee employment. Selection depends on physical fitness, document authenticity, Aadhaar KYC, and police verification clearance. GreenBadge charges zero fee from job applicants.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">3. Acceptable Use</h2>
            <p className="mt-2">
              Users agree to submit accurate contact information and refrain from uploading unlawful, malicious, or forged documents through any registration or enquiry form.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-charcoal-950">4. Jurisdiction</h2>
            <p className="mt-2">
              These terms are governed by the laws of India, with exclusive jurisdiction in the courts of Hyderabad, Telangana.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
