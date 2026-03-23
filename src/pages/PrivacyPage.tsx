import { Lock, Database, Eye, UserCheck, Bell, PhoneCall, Cookie, Share2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const sections = [
  {
    icon: Eye,
    title: '1. What Information We Collect',
    content: `When you use our services, we may collect the following personal data:\n\n• Identity data: first name, last name, username or similar identifier.\n• Contact data: billing address, delivery address, email address and telephone numbers.\n• Device data: information about your device including its IMEI or serial number.\n• Transaction data: details about payments to and from you and details of services you have purchased.\n• Technical data: internet protocol (IP) address, your login data, browser type and version.\n• Marketing data: your preferences in receiving marketing from us.\n\nWe do not collect any Special Categories of Personal Data about you (such as race, religion, health information, etc.).`
  },
  {
    icon: Database,
    title: '2. How We Use Your Data',
    content: `We will only use your personal data when the law allows us to. Most commonly, we will use your data in the following circumstances:\n\n• To process and deliver your repair order, including managing payments and collecting money owed.\n• To manage our relationship with you, including notifying you about changes to our terms or privacy policy.\n• To administer and protect our business and website.\n• To deliver relevant website content and advertisements to you.\n• To use data analytics to improve our website, products, services, marketing, and customer experience.\n• To make suggestions and recommendations to you about goods or services that may interest you.`
  },
  {
    icon: Share2,
    title: '3. Who We Share Your Data With',
    content: `We may share your personal data with the following third parties for the purposes of completing your repair:\n\n• Courier and logistics providers who handle postal repairs.\n• Payment processors who handle card transactions securely.\n• IT and system administration service providers.\n• Analytics providers such as Google Analytics.\n\nWe require all third parties to respect the security of your personal data and to treat it in accordance with the law. We do not allow our third-party service providers to use your personal data for their own purposes.`
  },
  {
    icon: Lock,
    title: '4. Data Security',
    content: `We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorised way, altered, or disclosed.\n\nIn addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know. They will only process your personal data on our instructions and they are subject to a duty of confidentiality.\n\nWe have put in place procedures to deal with any suspected personal data breach and will notify you and any applicable regulator of a breach where we are legally required to do so.`
  },
  {
    icon: UserCheck,
    title: '5. Your Legal Rights',
    content: `Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:\n\n• Request access to your personal data (commonly known as a "data subject access request").\n• Request correction of the personal data we hold about you.\n• Request erasure of your personal data.\n• Object to processing of your personal data.\n• Request restriction of processing your personal data.\n• Request transfer of your personal data.\n• Right to withdraw consent at any time.\n\nYou will not have to pay a fee to exercise any of the above rights. If you wish to exercise any of the rights set out above, please contact us.`
  },
  {
    icon: Cookie,
    title: '6. Cookies',
    content: `Our website uses cookies to distinguish you from other users of our website. This helps us to provide you with a good experience when you browse our website and also allows us to improve our site.\n\nWe use the following types of cookies:\n\n• Strictly necessary cookies: required for the operation of our website.\n• Analytical/performance cookies: allow us to recognise and count visitors and see how they move around our website.\n• Functionality cookies: recognise you when you return to our website.\n• Targeting cookies: record your visit to our website, the pages you have visited, and the links you have followed.\n\nYou can block cookies by activating the setting on your browser that allows you to refuse the setting of all or some cookies.`
  },
  {
    icon: Bell,
    title: '7. Marketing',
    content: `We strive to provide you with choices regarding certain personal data uses, particularly around marketing and advertising. You will receive marketing communications from us if you have requested information from us, purchased services from us, or provided us with your details and you have not opted out of receiving marketing.\n\nYou can ask us or third parties to stop sending you marketing messages at any time by emailing us at info@repairmyphonescreen.co.uk with the subject line "UNSUBSCRIBE".`
  },
  {
    icon: PhoneCall,
    title: '8. Contact Us',
    content: `If you have any questions about this privacy policy or our privacy practices, please contact our data privacy manager:\n\nEmail: info@repairmyphonescreen.co.uk\nPhone: 0333 224 4018\nAddress: Fonebox, 117 Friargate, Preston, PR1 2EE\n\nYou have the right to make a complaint at any time to the Information Commissioner's Office (ICO), the UK regulator for data protection issues (www.ico.org.uk).\n\nLast updated: March 2026`
  },
];

export default function PrivacyPage() {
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
            <Lock className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Privacy <span className="text-red-500">Policy</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            We are committed to protecting your privacy and ensuring your personal data is handled with the utmost care and transparency.
          </p>
        </div>
      </section>

      {/* GDPR Notice Banner */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            <span className="font-bold text-gray-900">GDPR Compliant.</span> We are committed to complying with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. You are in control of your data.
          </p>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 sm:py-24 flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            {sections.map((section) => (
              <div key={section.title} className="bg-gray-50 border border-gray-200 rounded-2xl p-7 sm:p-9 hover:border-red-200 transition-colors">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-11 h-11 bg-gray-900 rounded-xl flex items-center justify-center shrink-0">
                    <section.icon className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                </div>
                <div className="text-gray-600 leading-relaxed text-[15px] whitespace-pre-line pl-[60px]">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
