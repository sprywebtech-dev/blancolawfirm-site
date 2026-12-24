/** Questions on the Services page. The FAQPage schema is built from this same list, so they always match. */
export type Faq = { question: string; answer: string };

export const SERVICE_FAQS: Faq[] = [
  {
    question: 'What types of cases does The Blanco Law Firm handle?',
    answer:
      'We focus on catastrophic personal injury: traumatic brain injuries, spinal cord injuries and wrongful death, including those caused by vehicle accidents, bus crashes, truck collisions and motorcycle accidents. We also help veterans and their families with Camp Lejeune Justice Act cases. If you are not sure whether your situation fits, call us and we will talk it through.',
  },
  {
    question: 'How much does it cost to hire the firm?',
    answer:
      'Your consultation and case analysis are free. We work on a contingency fee, which means that you do not owe any legal fees unless you prevail. We will explain the fee agreement, including how case costs are handled, before you sign anything.',
  },
  {
    question: 'How long do I have to file a personal injury claim in California?',
    answer:
      'In many California personal injury cases the deadline to file a lawsuit is two years from the date of the injury. Some deadlines are much shorter: a claim against a government agency usually has to be presented within six months. Exceptions apply, and other states have their own rules, so speak with an attorney as soon as you can.',
  },
  {
    question: 'What if a brain injury was diagnosed as "mild"?',
    answer:
      'There is nothing “mild” about a traumatic head injury. It can lead to long-lasting consequences that initially go unnoticed. Keep your medical appointments, write down any changes in memory, mood, sleep or concentration, and contact us so we can look at the full impact on you and your family.',
  },
  {
    question: 'Where is your office, and can you come to me?',
    answer:
      'Our office is at 535 N. Brand Boulevard, Suite 700, in Glendale, California. If your medical condition keeps you from traveling, we can come to visit you. You can also reach us by phone at 661-810-2027.',
  },
  {
    question: 'Do you take cases outside California?',
    answer:
      'Alejandro Blanco’s practice is based in California, and he works with trial lawyers across the country. We team with firms in states including Texas, Arizona, Louisiana, Alabama and Florida. Contact us with the details of your case and we will tell you how we can help.',
  },
];
