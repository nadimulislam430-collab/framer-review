import { NextResponse } from "next/server";
import { AuditReportData } from "@/types";

export async function POST(req: Request) {
    try {
        const { url } = await req.json();

        if (!url) {
            return NextResponse.json({ error: "URL is required" }, { status: 400 });
        }

        // Simulate crawl/scan time
        await new Promise((resolve) => setTimeout(resolve, 2500));

        // Generate robust mock data covering all requirement categories
        const mockData: AuditReportData = {
            url,
            timestamp: new Date().toISOString(),
            metrics: {
                totalIssues: 12,
                criticalCount: 3,
                warningCount: 6,
                suggestionCount: 3,
                score: 74, // Simulated health score
            },
            issues: [
                {
                    id: "link-1",
                    category: "Links",
                    severity: "Critical",
                    title: "Broken Internal Link",
                    description: "A button linking to the 'Pricing' page is returning a 404 Not Found error. The destination URL does not exist.",
                    suggestion: "Update the button link to point to '/pricing' instead of the broken '/price' path.",
                    location: "Header Navigation > 'Pricing' Button",
                    snippetImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "link-2",
                    category: "Links",
                    severity: "Warning",
                    title: "Missing Hover State",
                    description: "Several footer text links lack a visual hover state, making them feel un-interactive.",
                    suggestion: "Add a hover color transition or underline to the footer link styles.",
                    location: "Footer > Legal Links",
                    snippetImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "typo-1",
                    category: "Typography",
                    severity: "Warning",
                    title: "Unlinked Text Style",
                    description: "Found an H2 element that has a manually defined font-size and weight, bypassing the global Typography styles.",
                    suggestion: "Select the text element and apply the predefined 'Heading 2' shared style from the Assets panel.",
                    location: "Homepage > 'Features' Section",
                    snippetImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "typo-2",
                    category: "Typography",
                    severity: "Critical",
                    title: "Custom Font File Used",
                    description: "A custom exported font file is being used instead of Framer's built-in Google/Custom font integration. This affects performance and violates template requirements.",
                    suggestion: "Remove the custom font file and use the native font picker or standard font uploads in Framer.",
                    location: "Global Typography Settings",
                    snippetImage: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "color-1",
                    category: "Colors",
                    severity: "Suggestion",
                    title: "Low Contrast Text",
                    description: "The contrast ratio between the sub-heading text (#777777) and the background (#000000) is 4.1:1, failing AAA accessibility standards.",
                    suggestion: "Lighten the sub-heading text color to at least #999999 to improve readability.",
                    location: "Hero Section > Subtitle",
                    snippetImage: "https://images.unsplash.com/photo-1505909182942-e2609aee3c74?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "space-1",
                    category: "Spacing",
                    severity: "Warning",
                    title: "Inconsistent Padding",
                    description: "A card element uses 23px padding instead of aligning with the project's 8px spacing scale.",
                    suggestion: "Adjust the padding to 24px to maintain rhythm and consistency with other cards.",
                    location: "Pricing Page > 'Pro' Card",
                    snippetImage: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "resp-1",
                    category: "Responsive",
                    severity: "Critical",
                    title: "Horizontal Overflow on Mobile",
                    description: "A fixed-width image in the About section causes horizontal scrolling on viewports under 400px wide.",
                    suggestion: "Change the image width to '100%' or 'Fill' and ensure the parent stack allows wrapping or clipping.",
                    location: "About Page > Team Photo",
                    snippetImage: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "resp-2",
                    category: "Responsive",
                    severity: "Warning",
                    title: "Stack Direction Not Responsive",
                    description: "A horizontal stack of 3 feature cards does not switch to a vertical stack on tablet/mobile breakpoints.",
                    suggestion: "Update the Stack properties to map Direction: Vertical on the Tablet and Mobile breakpoints.",
                    location: "Homepage > 'How it works'",
                    snippetImage: "https://images.unsplash.com/photo-1522542550221-3ec704bb9d6a?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "temp-1",
                    category: "Template",
                    severity: "Critical",
                    title: "Missing Custom 404 Page",
                    description: "The project uses the default browser 404 page. Framer templates require a designed, custom 404 error page.",
                    suggestion: "Create a new page named '404' and design an error layout that matches the template's branding.",
                    location: "Project Pages",
                    snippetImage: "https://images.unsplash.com/photo-1584824486509-112e4181f1ce?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "temp-2",
                    category: "Template",
                    severity: "Suggestion",
                    title: "Placeholder Text Detected",
                    description: "Found 'Lorem ipsum' filler text in a recent blog post CMS entry.",
                    suggestion: "Replace all placeholder text with realistic, functional demo content.",
                    location: "CMS > Blog Posts > Entry #3",
                    snippetImage: "https://images.unsplash.com/photo-1542435503-956c469f2043?auto=format&fit=crop&w=800&q=80",
                },
                {
                    id: "temp-3",
                    category: "Template",
                    severity: "Warning",
                    title: "Unused Assets",
                    description: "The project contains 4 large high-resolution images that are not placed on any page or component.",
                    suggestion: "Delete unused assets from the Assets panel to optimize the template file size.",
                    location: "Assets > Images",
                    snippetImage: "https://images.unsplash.com/photo-1606206873764-fd15e242df52?auto=format&fit=crop&w=800&q=80",
                }
            ]
        };

        return NextResponse.json(mockData);
    } catch (error) {
        return NextResponse.json({ error: "Failed to process scan" }, { status: 500 });
    }
}
