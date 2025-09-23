import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion'

type Props = {
  faqs: {
    id: string
    question: string
    answer: string
    draft: boolean
  }[]
  selectedCollection: string
}

// {
//   "id": 4,
//   "question": "How do I post a job listing?",
//   "answer": "Posting a job listing with Jobport is a straightforward process designed to help you attract the right talent efficiently. Whether you’re a small business or a large enterprise, our platform offers a user-friendly interface to showcase your job opportunities to a wide audience.",
//   "draft": false,
//   "publishedAt": null,
//   "slug": null,
//   "slugLock": true,
//   "updatedAt": "2025-09-19T07:36:28.866Z",
//   "createdAt": "2025-09-19T07:36:18.882Z",
//   "_status": "published"
// }

const FaqSection = ({ faqs }: Props) => {
  const filteredData = faqs.filter((faq) => !faq.draft)

  return (
    <div className="container flex flex-col justify-center items-center gap-10 py-4">
      <div
        className="max-w-3xl w-full animate-fade-in-up space-y-10"
        style={{
          animationDelay: `150ms`,
          animationFillMode: 'both',
        }}
      >
        <h2 className="text-center text-heading2 font-semibold">Frequently asked questions</h2>

        <div className="">
          <Accordion
            type="multiple"
            defaultValue={[filteredData[0]?.id?.toString() ?? '']}
            className="flex flex-col gap-2"
          >
            {filteredData &&
              filteredData.map((faq, idx) => (
                <AccordionItem key={idx} value={faq.id}>
                  <h3>
                    <AccordionTrigger className="w-full">{faq.question}</AccordionTrigger>
                  </h3>

                  <AccordionContent>
                    <h4 className="whitespace-break-spaces">{faq.answer}</h4>
                  </AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </div>
      </div>
    </div>
  )
}

export default FaqSection
