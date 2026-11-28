import React from "react";
import PageLayout from "@/components/layout/PageLayout";

export default function PrivacyPolicy() {
  return (
    <PageLayout
      title="Privacy Policy"
      subtitle="Privacy Policy for Wonder Mega City - Your Data Security is Our Priority"
    >
      <div className="container-custom py-16 md:py-24">
        <div className="max-w-4xl mx-auto bg-card rounded-2xl p-8 md:p-12 shadow-sm border border-border/50">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">
              Introduction
            </h2>
            <p className="text-muted-foreground mb-6">
              Welcome to the Wonder Mega City website. We are committed to
              protecting your personal information and your right to privacy. If
              you have any questions or concerns about our policy, or our
              practices with regards to your personal information, please
              contact us.
            </p>

            <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">
              Information We Collect
            </h3>
            <p className="text-muted-foreground mb-4">
              We collect personal information that you voluntarily provide to us
              when expressing an interest in obtaining information about us or
              our products and services, when participating in activities on the
              specific website or otherwise contacting us.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Name and Contact Data (Phone Number, Email Address)</li>
              <li>Credentials</li>
              <li>Payment Data (if applicable)</li>
            </ul>

            <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">
              How We Use Your Information
            </h3>
            <p className="text-muted-foreground mb-4">
              We use personal information collected via our website for a
              variety of business purposes described below:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>To send you marketing and promotional communications.</li>
              <li>To send administrative information to you.</li>
              <li>To fulfill and manage your orders/requests.</li>
              <li>To deliver targeted advertising to you.</li>
            </ul>

            <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">
              Sharing Your Information
            </h3>
            <p className="text-muted-foreground mb-6">
              We only share information with your consent, to comply with laws,
              to provide you with services, to protect your rights, or to
              fulfill business obligations.
            </p>

            <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">
              Contact Us
            </h3>
            <p className="text-muted-foreground">
              If you have questions or comments about this policy, you may
              contact us using the information below:
            </p>
            <div className="mt-4 p-4 bg-muted/30 rounded-lg">
              <p className="font-semibold text-foreground">Wonder Mega City</p>
              <p className="text-muted-foreground">
                200 Ft Rd, near Wonder Residency, Alwar, Rajasthan
              </p>
              <p className="text-muted-foreground">
                Email: saagarbuildestate@gmail.com
              </p>
              <p className="text-muted-foreground">Phone: +91 99280 54031</p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
