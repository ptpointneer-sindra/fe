import PageHeaderSection from "~/components/layout/PageHeaderSection"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "~/components/ui/accordion"
import type { Route } from "./+types/privacy-policy";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "SINDRA - Privacy Policy" },
    { name: "description", content: "Servide Incident and Digital Response Application" },
  ];
}

const PrivaryPolicy = () => {
    return (
        <>
            <PageHeaderSection title="Privacy Policy" subtitle="Displays details of our privacy practices and data protection policy" />
            <section className="w-full py-24 text-accent font-[Instrument_Sans]">
                <div className="flex flex-col mx-auto max-w-6xl">
                    <h1 className="text-center text-4xl font-semibold">
                        Privacy Policy
                    </h1>
                    <p className="mt-16 text-lg">
                        SINDRA is committed to ensuring that your privacy and data security are protected. If we ask you to provide certain information by which you can be identified when using the SINDRA website or services, you can be assured that it will only be used in accordance with this privacy statement.
                        SINDRA may update this policy from time to time to reflect system improvements, organizational policy changes, or applicable legal requirements. Any changes to this policy will be published only on SINDRA’s official website and/or services. Users are encouraged to review this policy periodically to ensure they are aware of any updates or modifications.
                        This policy was last updated on October 7, 2025.
                    </p>
                    <Accordion
                        type="multiple"
                        className="w-full"
                    >
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="text-lg">What Information We Collect</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p className="text-lg">
                                    Our flagship product combines cutting-edge technology with sleek
                                    design. Built with premium materials, it offers unparalleled
                                    performance and reliability.
                                </p>
                                <p>
                                    Key features include advanced processing capabilities, and an
                                    intuitive user interface designed for both beginners and experts.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger className="text-lg">What We Do With Information We Gather</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger className="text-lg">Security</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4">
                            <AccordionTrigger className="text-lg">Links to Other Websites</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-5">
                            <AccordionTrigger className="text-lg">What We Use Cookies For</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-6">
                            <AccordionTrigger className="text-lg">Removing a Cookie</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-7">
                            <AccordionTrigger className="text-lg">Advertising</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-8">
                            <AccordionTrigger className="text-lg">Your Obligations</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-lg">
                                <p className="text-lg">
                                    As a SINDRA User, you have certain responsibilities toward other users and the integrity of the SINDRA system. Some of these obligations are established by applicable laws and institutional regulations, while others reflect standard principles of responsible and professional system use within the SINDRA environment.<br />
                                    a) You must, at all times, comply with the terms and conditions outlined in the current Privacy Policy and User Agreement. This includes respecting all intellectual property rights that may belong to third parties, such as documents, images, or system content.<br />
                                    b) You must not upload, share, or distribute any information or material that may be considered harmful, threatening, offensive, defamatory, discriminatory, or that may otherwise violate the principles, objectives, and integrity of the SINDRA platform.<br />
                                    c) You must not provide any information to SINDRA or to other users that could be harmful or detrimental to your personal, professional, or organizational reputation.<br />
                                    d) You are responsible for maintaining the confidentiality of your account credentials and must not share your password or access rights with others.<br />
                                    Any breach of these obligations may result in the restriction, suspension, or termination of your account at the discretion of the SINDRA system administrators.<br />
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </section>
        </>
    )
}

export default PrivaryPolicy