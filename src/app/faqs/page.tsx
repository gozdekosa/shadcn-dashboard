"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search } from "lucide-react"
import { useState } from "react"

const items = [
  {
    category: "General",
    value: "1",
    trigger: "How does billing work?",
    content:
      "We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.",
  },
  {
    category: "General",
    value: "2",
    trigger: "Is my data secure?",
    content:
      "Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.",
  },
  {
    category: "General",
    value: "3",
    trigger: "What integrations do you support?",
    content:
      "We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.",
  },
  {
    category: "Billing",
    value: "4",
    trigger: "How can I provide feedback?",
    content:
      "We welcome your feedback! You can share your suggestions and ideas through our feedback form, or by contacting our support team directly.",
  },
  {
    category: "Billing",
    value: "5",
    trigger: "How do I cancel my subscription?",
    content:
      "You can cancel your subscription at any time from your account settings. Cancellations take effect at the end of your current billing cycle.",
  },
  {
    category: "Billing",
    value: "6",
    trigger: "How can I get support?",
    content:
      "Our support team is available 24/7 via email and live chat. You can also access our comprehensive knowledge base and community forums for self-service options.",
  },
  {
    category: "Account",
    value: "7",
    trigger: "How can I provide feedback?",
    content:
      "We welcome your feedback! You can share your suggestions and ideas through our feedback form, or by contacting our support team directly.",
  },
  {
    category: "Account",
    value: "8",
    trigger: "How do I cancel my account?",
    content:
      "You can cancel your account at any time from your account settings. Cancellations take effect immediately.",
  },
]

const categories = [
  "All",
  ...new Set(items.map((item) => item.category)),
];

const FaqsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  return (
    <div className="container py-10 px-4">
      <div>
        <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
        <p className="text-muted-foreground mt-2">
          Find answers to common questions about our product, billing, and account management.
        </p>
      </div>
      <Tabs
        value={selectedCategory}
        onValueChange={setSelectedCategory}
        orientation="vertical"
        className="w-full grid grid-cols-4 gap-6 mt-8"
      >
        <div className="bg-primary-foreground p-4 rounded-lg col-span-1 border">
          <h1 className="text-xl font-bold mb-4">Categories</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search categories..."
              className="pl-9 py-5"
            />
          </div>
          
          <TabsList className="flex flex-col w-full h-auto space-x-0 space-y-2 mt-4 bg-transparent border-0">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="justify-start py-3 pl-3 hover:bg-neutral-100 hover:dark:bg-neutral-800 data-[state=active]:bg-neutral-100"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          
        </div>
        <div className="bg-primary-foreground p-4 rounded-lg col-span-3 border">
          <h1 className="text-xl font-bold mb-4">
            {selectedCategory} FAQs
            <span className="text-sm font-normal text-muted-foreground ml-1">
              ({items.filter(i => selectedCategory === "All" ? true : i.category === selectedCategory).length} questions)
            </span>
          </h1>
          <ScrollArea className="h-[400px] w-full pr-4">
          {categories.map((category) => (
            <TabsContent
              key={category}
              value={category}
            >
              <Accordion
                type="single"
                collapsible
                className="space-y-4"
              >
                {items
                  .filter(
                    (item) =>
                      category === "All"
                        ? true
                        : item.category === category
                  )
                  .map((item) => (
                    <AccordionItem
                      key={item.value}
                      value={item.value}
                      className="rounded-lg border px-4"
                    >
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex w-full items-center gap-2">
                          <span>{item.trigger}</span>

                          <Badge variant="outline">
                            {item.category}
                          </Badge>
                        </div>
                      </AccordionTrigger>

                      <AccordionContent>
                        {item.content}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>
            </TabsContent>
          ))}
          </ScrollArea>
        </div>
      </Tabs>
    </div>
  )
}

export default FaqsPage