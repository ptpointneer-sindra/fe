import Calendar from "~/components/dashboard/kepala/Calendar"
import { Card } from "~/components/ui/card"
import { Badge } from "~/components/ui/badge";
import { Separator } from "~/components/ui/separator";

const KnowledgeBaseDetailPage = () => {
    return (
        <>
            <h1 className="font-[Poppins] text-[#1F2937] text-2xl md:text-3xl font-semibold mb-1">
                Manage Article
            </h1>
            <p className="font-[Poppins] text-[#4B5563] mb-6 md:mb-8">
                Approve or reject Article
            </p>
            <section className="w-full">
                <Card className="p-6 space-y-4">
                    {/* Title */}
                    <h1 className="text-2xl font-semibold">
                        Network Connectivity Troubleshooting Guide
                    </h1>

                    {/* Meta */}
                    <div className="text-sm text-muted-foreground space-x-2">
                        <span>Author: Arman Rizki</span>
                        <Separator orientation="vertical" className="inline h-4" />
                        <span>Published: 28 Oct 2025</span>
                        <Separator orientation="vertical" className="inline h-4" />
                        <span>Category: Network & Infrastructure</span>
                    </div>

                    <Separator />

                    {/* Intro */}
                    <p className="text-sm leading-relaxed">
                        This guide provides a step-by-step method for diagnosing and
                        resolving network connectivity issues in enterprise environments. It
                        helps technicians quickly identify root causes, verify configurations,
                        and restore network functionality with minimal downtime.
                    </p>

                    {/* Content */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="font-medium">1. Identify the Scope of the Problem</h2>
                            <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                <li>Local (affecting one workstation or device)</li>
                                <li>Global (affecting multiple users or departments)</li>
                            </ul>
                            <p className="text-sm mt-1">
                                Use network monitoring tools to confirm the impact area.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-medium">2. Verify Physical Connections</h2>
                            <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                <li>Ensure all Ethernet cables are properly connected.</li>
                                <li>Check switch port LEDs for link activity.</li>
                                <li>For Wi-Fi, confirm correct SSID and signal range.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-medium">3. Test Network Configuration</h2>
                            <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                <li>Run ipconfig or ifconfig to verify IP assignments.</li>
                                <li>Confirm gateway and DNS configuration.</li>
                                <li>Ping the gateway and 8.8.8.8 to check connectivity.</li>
                                <li>If IP works but domain fails, it’s likely a DNS issue.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-medium">4. Inspect Switch and Router Status</h2>
                            <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                <li>Log into switch or router interfaces.</li>
                                <li>
                                    Check VLAN configurations, port errors, and routing tables.
                                </li>
                                <li>Validate DHCP leases and interface states.</li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="font-medium">5. Troubleshoot Common Issues</h2>
                            <div className="h-10 mt-2 bg-muted rounded-md" />
                        </div>

                        <div>
                            <h2 className="font-medium">6. Escalation Procedure</h2>
                            <p className="text-sm mt-2">
                                If unresolved, document all steps, attach screenshots, and
                                escalate to Network Administration Team through an RFC form.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-medium">7. Preventive Recommendations</h2>
                            <ul className="mt-2 list-disc list-inside text-sm space-y-1">
                                <li>Perform quarterly network audits.</li>
                                <li>Keep firmware updated.</li>
                                <li>Use SNMP-based monitoring tools (PRTG, Zabbix).</li>
                                <li>
                                    Maintain an updated IP address map and topology diagram.
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex gap-2 mt-4 flex-wrap">
                        <Badge variant="outline">Network</Badge>
                        <Badge variant="outline">Troubleshooting</Badge>
                        <Badge variant="outline">Connectivity</Badge>
                        <Badge variant="outline">Technician Guide</Badge>
                    </div>
                </Card>
            </section>
        </>
    )
}

export default KnowledgeBaseDetailPage