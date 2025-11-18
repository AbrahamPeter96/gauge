// app/legal/terms/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions - Gauge AI",
  description:
    "Review Gauge's terms and conditions governing the use of our website, products, and services. Understand your rights, responsibilities, and legal agreements when using Gauge AI solutions.",
  keywords:
    "terms and conditions, terms of service, user agreement, legal terms, website terms, service agreement, usage policy, legal agreement",
  openGraph: {
    title: "Terms and Conditions - Gauge AI",
    description:
      "Terms and conditions governing the use of Gauge's website, products, and services.",
    url: "https://gauge.to/terms",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Terms and Conditions - Gauge AI",
    description:
      "Legal terms and conditions for using Gauge AI solutions and services.",
  },
  alternates: {
    canonical: "https://gauge.to/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-12 gap-8">
          {/* Left Column (empty) */}
          <div className="col-span-3"></div>

          {/* Right Column */}
          <main className="col-span-9">
            <h1 className="text-5xl font-semibold mb-12">
              Gauge Website Terms and Conditions
            </h1>
            <p className="text-gray-400 text-medium mb-10 border-b border-gray-800 pb-6">
              Last Updated: August 25, 2021
            </p>

            <div className="prose prose-invert max-w-none space-y-12 text-base md:text-xl leading-relaxed">
              <p>
                Thanks for your interest in <strong>Gauge AI</strong> (
                <strong>“Gauge,” “we,” or “us”</strong>) and our website{" "}
                <a
                  href="https://Gauge.to"
                  className=" underline hover:text-blue-300"
                >
                  gauge.to
                </a>
                , as well as our related websites (collectively, our “Site”).
                These terms and conditions, together with Gauge’s{" "}
                <a
                  href="/legal/privacy"
                  className=" underline hover:text-blue-300"
                >
                  Privacy Policy
                </a>{" "}
                (together, these “Terms”), govern your access to and use of the
                Site. The Site software platform and services are subject to
                separate agreements. These Terms do not apply to Gauge’s{" "}
                <a
                  href="/legal/master-agreement"
                  className=" underline hover:text-blue-300"
                >
                  Gauge Master Software and Services Agreement
                </a>
                , the{" "}
                <a
                  href="/legal/end-user-terms"
                  className=" underline hover:text-blue-300"
                >
                  Gauge End User Terms and Conditions
                </a>
                , or other written agreements between you and Gauge.{" "}
              </p>

              <p>
                <strong>
                  BY CLICKING “AGREE,” OR BY OTHERWISE ACCESSING OR USING THE
                  SITE,
                </strong>{" "}
                you agree to be bound by these Terms, all applicable laws and
                regulations, and agree that you are responsible for compliance
                with applicable local law. If you are an entity, the individual
                accepting these Terms represents that they have the authority to
                bind the entity to these Terms. If you do not agree, do not use
                the Site.
              </p>

              <h2 className="text-2xl font-extrabold">1. Use License</h2>
              <p>
                Subject to your complete and ongoing compliance with these
                Terms, Gauge hereby grants you a non-exclusive,
                non-transferable, non-sublicensable, revocable, worldwide right
                to (a) access and use the Site, solely with supported browsers
                through the Internet for your own internal purposes. You may not
                permit the Site to be used by or for the benefit of unauthorized
                third parties. Nothing in these Terms will be construed to grant
                you any right to transfer or assign rights to access or use the
                Site. All rights not expressly granted to you are reserved by
                Gauge and its licensors. You may not (i) modify or make
                derivative works based upon the Sites; (ii) reverse engineer the
                Site or access the Sites in order to (a) build a competitive
                product or service, or (b) build a product using similar
                features, functions, or graphics of the Sites, or © copy any
                features, functions, or graphics of the Sites. You further
                acknowledge and agree that, as between the parties, Gauge owns
                all right, title, and interest in and to the Sites, including
                the visual interfaces, graphics, design, compilation,
                information, data, computer code (including source code or
                object code), products, software, services, and all other
                elements of the Site, and all intellectual property rights
                therein.
              </p>

              <h2 className="text-2xl font-extrabold">2. Feedback</h2>
              <p>
                If you choose to provide input and suggestions regarding
                problems with or proposed modifications or improvements to the
                Site (“Feedback”), then you hereby grant Gauge an unrestricted,
                perpetual, irrevocable, non-exclusive, fully paid, royalty-free
                right to exploit the Feedback in any manner and for any purpose,
                including to improve the Sites and create other products and
                services.
              </p>

              <h2 className="text-2xl font-extrabold">
                3. Third Party Software
              </h2>
              <p>
                The Site may include or incorporate third party software
                components that are generally available free of charge under
                licenses granting recipients broad rights to copy, modify, and
                distribute those components (“Third Party Components”). Although
                the Site is provided to you subject to these Terms, nothing in
                these Terms prevents, restricts, or is intended to prevent or
                restrict you from obtaining Third Party Components under the
                applicable third-party licenses or to limit your use of the
                Third Party Components under those third party licenses. The
                Site may also contain links to third party websites. Such linked
                websites are not under Gauge’s control, and Gauge is not
                responsible for their content.
              </p>

              <h2 className="text-2xl font-extrabold">4. Monitoring Content</h2>
              <p>
                Gauge does not control and does not have any obligation to
                monitor any content made available by third parties or the use
                of the Site by its users. You acknowledge and agree that Gauge
                reserves the right to, and may from time to time, monitor any
                and all information transmitted or received through the Site for
                operational or other purposes. If at any time Gauge chooses to
                monitor the content, Gauge still assumes no responsibility or
                liability for content or any loss or damage incurred as a result
                of the use of content. During monitoring, information may be
                examined, recorded, copied, and used in accordance with our
                Privacy Policy.
              </p>

              <h2 className="text-2xl font-extrabold">
                5. Term and Termination
              </h2>
              <p>
                These Terms are effective beginning when you accept these Terms
                or first access or use the Site, and ending when terminated as
                described below. If you violate any provision of these Terms,
                your authorization to access the Site and these Terms
                automatically terminate. In addition, Gauge may, at its sole
                discretion, terminate these Terms or suspend or terminate your
                access to the Site, at any time for any reason or no reason,
                with or without notice. You may terminate these Terms at any
                time by emailing legal@Gauge.com. Upon termination of these
                Terms: (a) your license rights will terminate and you must
                immediately cease all use of the Site. Sections 2, 6, 7, 8, and
                10 will survive.
              </p>

              <h2 className="text-2xl font-extrabold">6. Indemnification</h2>
              <p>
                To the fullest extent permitted by law, you agree to defend,
                hold harmless and indemnify Gauge and its officers, directors,
                employees, consultants, affiliates, subsidiaries and agents
                (together, the “Gauge Entities”) from and against any and all
                claims brought by a third party, and any related losses, costs,
                expenses, damages or other liabilities incurred arising from or
                related to: (a) your unauthorized use of, or misuse of, the
                Sites; (b) your breach of any provision of these Terms; © your
                violation of any applicable law or regulation; (d) your
                violation of any third party right, including any intellectual
                property right or publicity, confidentiality, other property, or
                privacy right; or (e) any dispute or issue between you and any
                third party. Any such indemnification will be conditioned on our
                notifying you in writing of any such claim, demand, action,
                cost, liability, loss or threat of any thereof. We reserve the
                right, at our own expense, to assume the exclusive defense and
                control of any matter otherwise subject to indemnification by
                (without limiting your indemnification obligations with respect
                to that matter), and in that case, you agree to cooperate with
                our defense of those claims. We reserve the right to report any
                wrongdoing of which we become aware to the applicable government
                agencies or otherwise.
              </p>

              <h2 className="text-2xl font-extrabold">7. Disclaimer</h2>
              <p>
                THE SITE AND ALL MATERIALS AND CONTENT ON AND AVAILABLE THROUGH
                THE SITE ARE PROVIDED “AS IS” AND ON AN “AS AVAILABLE” BASIS.
                Gauge makes no warranties, expressed or implied, and hereby
                disclaims and negates all other warranties, including without
                limitation, implied warranties or conditions of merchantability,
                fitness for a particular purpose, non-infringement of
                intellectual property or other violation of rights, and any
                warranty arising out of course of dealing, usage, or trade.
                Gauge does not warrant that the Site or any portion of the Site,
                or any materials or content offered through the Site, are
                accurate, complete, or current, or will be uninterrupted,
                secure, or free of errors, viruses, or other harmful components;
                and Gauge does not warrant that any of those issues will be
                corrected. Gauge may make changes to the Sites at any time
                without notice, including by limiting or discontinuing certain
                features of the Sites. Gauge does not, however, make any
                commitment to update the Sites. Gauge will have no liability for
                any change to the Site or any suspension or termination of your
                access to or use of the Site.
              </p>
              <p>
                THE LIMITATIONS, EXCLUSIONS, AND DISCLAIMS IN THIS SECTION APPLY
                TO THE FULLEST EXTENT PERMITTED BY LAW. Gauge does not disclaim
                any warranty or other right that Gauge is prohibited from
                disclaiming under applicable law.
              </p>

              <h2 className="text-2xl font-extrabold">
                8. Limitations of Liability
              </h2>
              <p>
                TO THE FULLEST EXTENT PERMITTED BY LAW, IN NO EVENT WILL Gauge
                OR ITS SUPPLIERS BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
                SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES (INCLUDING, WITHOUT
                LIMITATION, DAMAGES FOR LOSS OF DATA OR PROFIT, OR DUE TO
                BUSINESS INTERRUPTION,) ARISING OUT OF THE USE OR INABILITY TO
                USE THE SITE OR THE MATERIALS ON THE SITE, EVEN IF Gauge OR A
                Gauge AUTHORIZED REPRESENTATIVE HAS BEEN NOTIFIED ORALLY OR IN
                WRITING OF THE POSSIBILITY OF SUCH DAMAGE. TO THE FULLEST EXTENT
                PERMITTED BY LAW, THE AGGREGATE LIABILITY OF Gauge AND ITS
                SUPPLIERS TO YOU FOR ALL CLAIMS ARISING OUT OF OR RELATING TO
                THE USE OF OR INABILITY TO USE ANY PORTION OF THE SITE OR
                OTHERWISE UNDER THESE TERMS, WHETHER IN CONTRACT, TORT, OR
                OTHERWISE, IS LIMITED TO $100. Because some jurisdictions do not
                allow limitations on implied warranties, or limitations of
                liability for consequential or incidental damages, these
                limitations may not apply to you.
              </p>
              <p>
                Each provision of these Terms that provides for a limitation of
                liability, disclaimer of warranties, or exclusion of damages is
                intended to and does allocate the risks between the parties
                under these Terms. This allocation is an essential element of
                the basis of the bargain between the parties. Each of these
                provisions is severable and independent of all other provisions
                of these Terms. The limitations in this Section 8 will apply
                even if any limited remedy fails of its essential purpos
              </p>

              <h2 className="text-2xl font-extrabold">9. Modifications</h2>
              <p>
                Gauge may revise these Terms at any time without notice;
                provided that, if we make any material changes to these Terms,
                we will use commercially reasonable efforts to notify you. By
                continuing to use the Site, you are agreeing to be bound by the
                then current version of these Terms.
              </p>

              <h2 className="text-2xl font-extrabold">10. Governing Law</h2>
              <p>
                Any claim relating to the Sites or these Terms will be governed
                by the laws of the State of California without regard to its
                conflict of law provisions
              </p>

              <h2 className="text-2xl font-extrabold">11. Support</h2>
              <p>
                We are under no obligation to provide support for the Site. In
                instances where we may offer support, the support will be
                subject to published policies.
              </p>

              <h2 className="text-2xl font-extrabold">
                12. Contact Information
              </h2>
              <p>
                You may contact us by emailing us at{" "}
                <a
                  href="mailto:legal@gauge.to"
                  className="underline font-bold hover:underline"
                >
                  legal@gauge.to
                </a>
                .
              </p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
