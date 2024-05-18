import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

// CHATGPT PROMPT TO GENERATE YOUR PRIVACY POLICY — replace with your own data 👇

// 1. Go to https://chat.openai.com/
// 2. Copy paste bellow
// 3. Replace the data with your own (if needed)
// 4. Paste the answer from ChatGPT directly in the <pre> tag below

// You are an excellent lawyer.

// I need your help to write a simple privacy policy for my website. Here is some context:
// - Website: https://myexpertiz.com
// - Name: MyExpertiz
// - Email: myexpertiz@example.com
// - Description: A platform for job seekers to get their next job easily by creating curated resume and present expertise on professional forums
// - User data collected: name, email, payment information, web cookies, IP address, browser type, device information, work history, education, skills, and certifications, etc., site interaction and information on forums interation
// - Personal data collection: name, email, payment information, IP address, browser type, device information, work history, education, skills, and certifications, etc., site interaction and information on forums interation
// - Non-personal data collection: web cookies
// - Purpose of Data Collection: Order processing, create resume, and present expertise
// - Data sharing: we may share the data with any other parties
// - Children's Privacy: we do not collect any data from children
// - Updates to the Privacy Policy: users will be updated by email
// - Contact information: no-reply@myexpertiz.com

// Please write a simple privacy policy for my site. Add the current date.  Do not add or explain your reasoning. Answer:

export const metadata = getSEOTags({
  title: `Privacy Policy | ${config.appName}`,
  canonicalUrlRelative: "/privacy-policy",
});

const PrivacyPolicy = () => {
  return (
    <main className="max-w-xl mx-auto">
      <div className="p-5">
        <Link href="/" className="btn btn-ghost">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M15 10a.75.75 0 01-.75.75H7.612l2.158 1.96a.75.75 0 11-1.04 1.08l-3.5-3.25a.75.75 0 010-1.08l3.5-3.25a.75.75 0 111.04 1.08L7.612 9.25h6.638A.75.75 0 0115 10z"
              clipRule="evenodd"
            />
          </svg>{" "}
          Back
        </Link>
        <h1 className="text-3xl font-extrabold pb-6">
          Privacy Policy for {config.appName}
        </h1>

        <pre
          className="leading-relaxed whitespace-pre-wrap"
          style={{ fontFamily: "sans-serif" }}
        >
          {`Effective Date: May, 18th 2024

MyExpertiz ("us", "we", or "our") operates the website https://myexpertiz.com (the "Service").

This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service.

Information We Collect

We collect several different types of information for various purposes to provide and improve our Service to you.

Personal Data

While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:

Name
Email address
Payment information
IP address
Browser type
Device information
Work history
Education
Skills and certifications
Site interaction and information on forums interaction
Non-Personal Data

We may also collect information that is not personally identifiable ("Non-Personal Data"). Non-personal data may include, but is not limited to:

Web cookies
Use of Data

MyExpertiz uses the collected data for various purposes:

To provide and maintain our Service
To process orders
To create resumes
To present expertise
To communicate with you
To update you on our latest services and products
To improve our Service
Data Sharing

We may share your data with any other parties.

Children's Privacy

Our Service does not address anyone under the age of 18 ("Children").

We do not knowingly collect personally identifiable information from children under 18. If you are a parent or guardian and you are aware that your child has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers.

Updates to This Privacy Policy

We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.

Contact Us

If you have any questions about this Privacy Policy, please contact us at no-reply@myexpertiz.com.

By using MyExpertiz, you consent to the terms of this Privacy Policy.`}
        </pre>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
