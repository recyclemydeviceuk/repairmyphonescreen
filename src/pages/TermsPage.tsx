import { Scale, FileText, AlertCircle, Database, Globe, CheckCircle, PhoneCall } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const sections = [
  {
    id: '1',
    icon: FileText,
    title: '1. Agreement for Repair',
    content: [
      { sub: '1.1', text: 'The terms set out in these Conditions of Repair ("Agreement") shall apply to the service ("Service") we provide to repair your smartphone, tablet, computer and/or any accessories ("Device") on the service check-in form.' },
      { sub: '1.2', text: 'Reference to "us", "we" and "our" refer to Fone Box (Retail) Ltd and references to "you" and "your" are references to you ("Customer"), the person addressed on this form.' },
    ]
  },
  {
    id: '2',
    icon: Scale,
    title: '2. All Repairs (Unless Otherwise Stated)',
    content: [
      { sub: '2.1', text: 'This Agreement shall commence from the date you sign the service check-in form and shall continue until we have repaired or otherwise returned your Device, whichever is sooner, and received any payment due from you.' },
      { sub: '2.2', text: 'We shall make reasonable efforts to repair your Device subject to the availability of any parts required and/or the terms of any relevant guarantee or warranty. We shall perform the Service using our utmost care and skill.' },
      { sub: '2.3', text: 'We shall use high quality compatible parts for the repairs of all Devices.' },
      { sub: '2.4', text: 'We shall require the passcode of your Device in order to test the Device before and after the Service. Should you prefer to keep this information private, we can still proceed with an appointment, but will not be able to perform a full functional check on the Device until you return to the store, which can delay the provision of the Service, if any adjustments need to be made.' },
      { sub: '2.5', text: 'Any time estimate for completion of the service, which may be given to you, is an estimate only and does not form any obligation under the terms of this Agreement. We will aim to return your Device as soon as reasonably possible, however, any Board Level (Level 3) repairs (i.e. repairs to the logic board of the Device) may take at least 5 working days to be completed.' },
      { sub: '2.6', text: 'We shall notify you when the Device has been repaired and is available for collection from store. If the device has not been collected it will be transferred to our central warehouse for storage. Any delivery from central warehouse will be chargeable. If necessary, we shall send a reminder and the device will be recycled if not collected by day 56.' },
      { sub: '2.7', text: 'If we are unable to complete the Service for any reason, or the Service will incur further costs payable by you beyond that initially estimated by us, we will notify you immediately via telephone and/or email. If no fault is found on your Device or you do not accept our revised estimate, we will return your Device to you unrepaired and we reserve the right to charge you an inspection fee in accordance with our standard charges.' },
      { sub: '2.8', text: 'The cost of repair will be calculated where possible in accordance with our standard charges as published from time to time.' },
      { sub: '2.9', text: 'We shall be entitled to keep your Device until all charges payable have been paid. We may also charge an additional fee for storage of your Device.' },
      { sub: '2.10', text: "Use of our service may void your manufacturer's warranty. If you would like to avoid this, then please take your Device directly to the manufacturer. Please note, your manufacturer's warranty will not cover any accidental damage." },
      { sub: '2.11', text: 'Fone Box (Retail) Ltd may install warranty seals following the repair. Any tampering of the seals will void the Fone Box (Retail) Ltd warranty.' },
      { sub: '2.12', text: 'Our products and repairs are covered by the warranty terms outlined in our warranty policy.' },
      { sub: '2.13', text: 'The Warranty is linked to a specific device as identified by its unique IMEI or serial number and to a specific Customer as identified by the records on our system. It will cover the Customer for any re-occurrence of the original fault and for the part replaced/repaired only, however if additional faults arise, they will not be covered under the terms of this Warranty. Furthermore, the Warranty will not cover accidental damage, nor will the cover extend should the device change ownership.' },
      { sub: '2.14', text: 'We do not accept responsibility for any progression in damage where your Device has been repaired elsewhere prior to your repair at Fone Box (Retail) Ltd or any issues found in your Device (i.e. \'Touch Disease\', ripped flex) which were not evident upon initial inspection. Should any issues become evident, once the Device is opened, we will contact you via telephone/email.' },
      { sub: '2.15', text: 'We do not accept responsibility for any progression in damage for Devices that have been damaged by liquid. Opening the Device could set off further damage which in some cases may be very serious and irreparable.' },
      { sub: '2.16', text: 'We ask our Customers to monitor their Device post liquid damage repair, as unknown issues can arise soon after treatment for liquid damage, which are beyond our control.' },
      { sub: '2.17', text: 'Should your Device display any further issues relating to the liquid damage during the Warranty period, we will re-assess and re-quote for the work needed. We will also offer a full refund of all monies paid by you with respect to repairs carried out to your Device, excluding the £20 up-front cost, should you wish to take this option.' },
      { sub: '2.18', text: 'Following repair, any water proofing or resistance cannot be guaranteed.' },
    ]
  },
  {
    id: '3',
    icon: AlertCircle,
    title: '3. Liability',
    content: [
      { sub: '3.1', text: 'Our entire liability in respect of any single cause of action arising out of or in connection with this Agreement (whether for breach of contract, tort, including negligence, statute or otherwise at all) shall be limited, to the extent that the cause of action related to our supply of the Services, at our exclusive option to: (a) supplying the Services again; (b) payment of the cost of having the Services supplied again; or (c) repaying you any amount that you have paid in respect of the Services.' },
      { sub: '3.2', text: 'If your Device is damaged beyond economical repair as a direct result of a service or repair undertaken by Fone Box (Retail) Ltd, you are entitled to a fully functional refurbished device of equal value to your Device, based on its model and condition as received and with the original repair issue resolved. In order to receive a replacement device, full payment must have been received for the repair service and the relevant damaged device must be surrendered to Fone Box (Retail) Ltd.' },
      { sub: '3.3', text: 'Any data or information that you may have stored on the Device shall remain your sole responsibility and we accept no liability for loss or corruption of such data however caused and we therefore highly recommend that you back up your Device onto an external drive prior to commissioning our Service. It is your responsibility to keep a record of any such data.' },
      { sub: '3.4', text: 'Nothing in this clause 3 shall apply so as to limit or exclude our liability for: (a) death or personal injury resulting from our negligence; (b) breach of any terms implied by statute; (c) any claim arising under the Consumer Protection Act 1987; or (d) fraudulent misrepresentation.' },
      { sub: '3.5', text: 'In no circumstance shall we be liable to you for any indirect, special or consequential loss arising out of or in connection with this Agreement, including any loss of business, revenue, profits, anticipated saving, goodwill or any other indirect or consequential loss or damage of whatsoever nature howsoever arising.' },
      { sub: '3.6', text: 'We shall not be liable for any claim arising under this Agreement unless you give us written notice of the claim within three months of becoming aware of the circumstances giving rise to the claim or, if earlier, three months from the time you ought reasonably to have become aware of such circumstances.' },
      { sub: '3.7', text: 'If you use our "Central Workshop repair service", be aware we will be working on the component level of your logic board therefore, we can\'t guarantee a fix on the device. Due to the nature of the repair there is always a possibility that the damage may worsen to the stage where the device is BER (beyond economical repair). In these circumstances, we will refund all payments for this repair. We offer a 1-month warranty on Central Workshop repairs on work carried out.' },
    ]
  },
  {
    id: '4',
    icon: Database,
    title: '4. Data Protection',
    content: [
      { sub: '4.1', text: 'We ask for your name and address and the other details so that we can notify you when your Device has been repaired and provide you with an efficient after-sales service. We may also send you text messages and/or emails from time to time to alert you to new services and promotions. By signing the T&C and using these Services you consent to our use of your personal information as described. If you do not wish to receive such correspondence, please contact us to opt out.' },
    ]
  },
  {
    id: '5',
    icon: FileText,
    title: '5. General',
    content: [
      { sub: '5.1', text: 'We shall not be liable to you for any delay in our failure of performance of our obligations under this Agreement arising from any reason beyond our reasonable control.' },
      { sub: '5.2', text: 'Our failure to exercise or enforce our rights or the giving of any forbearance, delay or indulgence, will not be construed as a waiver of such rights under this Agreement or otherwise.' },
      { sub: '5.3', text: 'This Agreement sets out the entire agreement and understanding between you and us in connection with its subject matter.' },
      { sub: '5.4', text: 'This Agreement may not be amended, modified, varied or supplemented except in writing signed by or on behalf of you and us.' },
      { sub: '5.5', text: 'If any part of this Agreement is found to be void or unenforceable it will be severed from the rest of the Agreement so that it is effective to the extent that it shall not affect the validity of the balance of the Agreement, which shall remain valid and enforceable according to its terms.' },
      { sub: '5.6', text: 'Nothing in this Agreement shall confer on any third party any benefits under the provisions of the Contracts (Rights of Third Parties) Act 1999.' },
      { sub: '5.7', text: 'This Agreement shall be governed by the laws of England and Wales and shall be subject to the exclusive jurisdiction of the English Courts.' },
    ]
  },
  {
    id: '6',
    icon: Globe,
    title: '6. Website Terms & Conditions',
    content: [
      { sub: '6.0', text: "By continuing to browse and use this website you are agreeing to comply with and be bound by the following terms and conditions of use, which govern Fone Box (Retail) Ltd's relationship with you in relation to this website. The term 'Fone Box (Retail) Ltd' or 'us' or 'we' refers to the owner of the website. The term 'you' refers to the user or viewer of our website. We may modify this agreement at any time, and such modifications shall be effective immediately upon posting of the modified agreement on the site." },
      { sub: '6.1', text: 'The content of the pages of this website is for your general information and use only. It is subject to change without notice.' },
      { sub: '6.2', text: 'Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials found or offered on this website for any particular purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.' },
      { sub: '6.3', text: 'Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services or information available through this website meet your specific requirements.' },
      { sub: '6.4', text: 'This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance and graphics. Reproduction is prohibited other than in accordance with the copyright notice, which forms part of these terms and conditions.' },
      { sub: '6.5', text: 'All trademarks reproduced in this website, which are not the property of, or licensed to the operator, are acknowledged on the website.' },
      { sub: '6.6', text: 'Unauthorised use of this website may give rise to a claim for damages and/or be a criminal offence.' },
      { sub: '6.7', text: 'From time to time this website may also include links to other websites. These links are provided for your convenience to provide further information. They do not signify that we endorse the website(s). We have no responsibility for the content of the linked website(s).' },
      { sub: '6.8', text: 'Your use of this website and any dispute arising out of such use of the website is subject to the laws of England, Scotland and Wales.' },
      { sub: '6.9 – Indemnification', text: 'You agree to indemnify, defend and hold harmless Fone Box (Retail) Ltd, its officers, directors, employees, agents, licencors, suppliers and any third party information providers to the Service from and against all losses, expenses, damages and costs, including reasonable attorneys\' fees, resulting from any violation of this Agreement (including negligent or wrongful conduct) by you or any other person accessing the Service.' },
      { sub: '6.10 – Copyright & Licenses', text: 'The entire contents of the Site are protected by international copyright and trademark laws. The owner of the copyrights and trademarks are Fone Box (Retail) Ltd, its affiliates or other third party licencors. You may not modify, copy, reproduce, upload, post, transmit or distribute, in any manner, the material on the site. You may link to our website as long as you do so in a way that is fair and legal and does not damage our reputation. You may print and download portions of material from the different areas of the Site solely for your own non-commercial use.' },
      { sub: '6.11', text: 'This Agreement shall be governed by the laws of England and Wales and shall be subject to the exclusive jurisdiction of the English Courts.' },
    ]
  },
];

const summaryPoints = [
  "Use of our repair service will void your manufacturer's warranty.",
  "Any data or information stored on the Device shall remain your sole responsibility. We highly recommend that you back up your Device onto an external drive prior to your repair.",
  "We do not take responsibility for any progression in damage for Devices that have been damaged by liquid. Although unlikely, opening the Device could set off further damage.",
  "We shall offer 1-month warranty for liquid damage repairs. We will also offer a full refund, excluding the £20 up-front cost, should you wish to take this option.",
  "We do not take responsibility for any progression in damage where your Device has been repaired elsewhere prior to your repair at Fone Box (Retail) Ltd.",
  "At all times we will do our utmost to deliver on the quoted turn-around time, but in some incidences, for reasons out of our control, this cannot always be guaranteed.",
  "If you use our Central Workshop repair service please make sure you read clause 3.7.",
  "The warranty includes the repaired/replaced part(s) only and does not include further accidental or liquid damage. If your device is repaired by a 3rd party after our service, your warranty with Fone Box (Retail) Ltd will be voided.",
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex w-16 h-16 bg-red-600 rounded-2xl items-center justify-center mb-6 shadow-xl">
            <Scale className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Terms &amp; <span className="text-red-500">Conditions</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before using our services. By engaging with Repair My Phone Screen, you agree to be bound by these terms.
          </p>
        </div>
      </section>

      {/* Summary Box */}
      <section className="bg-amber-50 border-b border-amber-200 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-amber-900 mb-5 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            Summary Points – Key Things to Know
          </h2>
          <ul className="space-y-3">
            {summaryPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-amber-800 text-[15px]">
                <CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full T&C Sections */}
      <section className="py-16 sm:py-24 flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            {sections.map((section) => (
              <div key={section.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-7 sm:p-9 hover:border-red-200 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-11 h-11 bg-gray-900 rounded-xl flex items-center justify-center shrink-0">
                    <section.icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                </div>
                <div className="flex flex-col gap-4">
                  {section.content.map((item) => (
                    <div key={item.sub} className="flex gap-4">
                      <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-100 rounded-lg px-2 py-1 h-fit shrink-0 mt-0.5">{item.sub}</span>
                      <p className="text-gray-600 leading-relaxed text-[15px]">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 bg-gray-900 rounded-2xl p-8 text-center">
            <div className="inline-flex w-12 h-12 bg-red-600 rounded-xl items-center justify-center mb-4">
              <PhoneCall className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white text-xl font-bold mb-2">Have Questions?</h3>
            <p className="text-gray-300 mb-5">If you have any questions about these Terms & Conditions, please get in touch.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:03332244018" className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors">
                Call 0333 224 4018
              </a>
              <a href="mailto:info@repairmyphonescreen.co.uk" className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors">
                Email Us
              </a>
            </div>
            <p className="text-gray-500 text-sm mt-6">Last updated: March 2026</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
