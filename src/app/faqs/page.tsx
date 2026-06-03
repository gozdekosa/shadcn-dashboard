import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const items = [
  {
    value: "billing",
    trigger: "How does billing work?",
    content:
      "We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.",
  },
  {
    value: "security",
    trigger: "Is my data secure?",
    content:
      "Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.",
  },
  {
    value: "integration",
    trigger: "What integrations do you support?",
    content:
      "We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.",
  },
]

const FaqsPage = () => {
  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-1 border">sdsd</div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-3 border">
        <Accordion
            type="single"
            collapsible
            className=" space-y-4"
            defaultValue="billing"
        >
          {items.map((item) => (
            <AccordionItem
              key={item.value}
              value={item.value}
              className="rounded-lg border px-4"
            >
              <AccordionTrigger>{item.trigger}</AccordionTrigger>
              <AccordionContent>{item.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}

export default FaqsPage