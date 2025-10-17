import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How can I get involved with your initiatives?",
    answer: "There are many ways to participate! You can volunteer at local events, join our community programs, make a donation, or simply spread awareness about our mission. Subscribe to our newsletter to stay updated on upcoming opportunities.",
  },
  {
    question: "Where do donations go?",
    answer: "Every donation directly supports our environmental and community projects. We maintain full transparency with quarterly impact reports showing exactly how funds are allocated across tree planting, renewable energy installations, education programs, and community development.",
  },
  {
    question: "Do you work internationally?",
    answer: "Yes! We currently operate in 25 countries across six continents. While each region has unique challenges, our approach is globally informed and locally implemented, working closely with community leaders to ensure cultural sensitivity and maximum impact.",
  },
  {
    question: "How do you measure your impact?",
    answer: "We use comprehensive metrics including carbon emissions reduced, trees planted and surviving, communities served, educational programs delivered, and long-term sustainability indicators. Our annual impact report provides detailed data and third-party verified results.",
  },
  {
    question: "Can organizations partner with you?",
    answer: "Absolutely! We welcome partnerships with businesses, nonprofits, educational institutions, and government agencies. Corporate partnerships can include sponsorships, employee volunteer programs, or joint initiatives. Contact us to discuss collaboration opportunities.",
  },
  {
    question: "What makes your approach different?",
    answer: "We combine cutting-edge technology with grassroots community engagement. Our solutions are data-driven yet human-centered, scalable yet locally adapted. We focus on creating sustainable systems rather than one-time interventions, ensuring lasting impact.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our work
          </p>
        </div>

        <div className="max-w-3xl mx-auto animate-fade-in-up">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-2 rounded-lg px-6 hover:border-primary/50 transition-colors duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
