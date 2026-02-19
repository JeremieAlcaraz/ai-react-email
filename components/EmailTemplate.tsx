import React from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Tailwind,
  Row,
  Column,
} from "@react-email/components";
import { FeatureItem, SoftNewsletterProps } from "../types";

const baseUrl = "https://example.com";

const defaultFeatures: FeatureItem[] = [
  {
    icon: "✨",
    title: "Inspiration",
    description: "Des idées fraîches pour booster votre créativité au quotidien.",
    linkText: "Lire l'article",
    linkUrl: "#",
  },
  {
    icon: "🎨",
    title: "Palette",
    description: "Découvrez nos nouvelles harmonies de couleurs pastel.",
    linkText: "Voir le guide",
    linkUrl: "#",
  },
  {
    icon: "🍵",
    title: "Pause",
    description: "Prenez 5 minutes pour respirer et vous recentrer.",
    linkText: "Écouter",
    linkUrl: "#",
  },
];

export const SoftNewsletter: React.FC<SoftNewsletterProps> = ({
  previewText = "Une petite note douce pour commencer la journée ☁️",
  features = defaultFeatures,
}) => {
  return (
    <Html>
      <Preview>{previewText}</Preview>
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                pastelBlue: "#E0F2FE", // blue-100
                pastelPink: "#FCE7F3", // pink-100
                softText: "#475569", // slate-600
                headingText: "#1E293B", // slate-800
                primary: "#38BDF8", // sky-400
              },
              spacing: {
                0: "0px",
                20: "20px",
                40: "40px",
              },
            },
          },
        }}
      >
        <Head />
        <Body className="bg-white my-auto mx-auto font-sans text-softText antialiased">
          {/* Main Container: Removed border and shadow for a cleaner look */}
          <Container className="my-[40px] mx-auto p-[20px] max-w-[600px]">
            
            {/* 1. Header Section */}
            <Section className="mt-[20px] mb-[30px]">
              <Text className="text-center text-xs tracking-widest text-slate-400 uppercase mb-4">
                Soft Productivity Studio
              </Text>
              <Heading className="text-[28px] font-normal text-center p-0 my-[20px] mx-0 text-slate-800 tracking-tight">
                Une petite note douce <span className="text-3xl align-middle">☁️</span>
              </Heading>
              <Text className="text-center text-[15px] leading-[24px] text-slate-500 max-w-[480px] mx-auto">
                Bienvenue dans votre bulle de calme hebdomadaire. Voici quelques trouvailles pour adoucir votre productivité.
              </Text>
            </Section>

            {/* 2. Hero Section: Removed border, simplified to a soft color block */}
            <Section className="my-[20px]">
              <div className="w-full rounded-[24px] bg-[#F8FAFC] overflow-hidden">
                {/* Gradient Stripe */}
                <div className="h-[8px] w-full bg-gradient-to-r from-[#BAE6FD] to-[#FBCFE8]" />
                
                <div className="p-[32px] text-center">
                  <div className="inline-block bg-[#E0F2FE] text-[#0284C7] text-[10px] font-bold px-3 py-1 rounded-full mb-4 tracking-wide uppercase">
                    Nouveautés
                  </div>
                  <Heading className="text-[22px] font-semibold text-slate-800 m-0 mb-[16px]">
                    L'art de la pause intentionnelle
                  </Heading>
                  <Text className="text-[15px] leading-[26px] text-slate-600 mb-[24px]">
                    Nous oublions souvent que le repos fait partie intégrante du travail. Découvrez comment structurer vos pauses pour rester créatif sans vous épuiser.
                  </Text>
                  
                  <div className="flex justify-center items-center gap-4">
                    <Button
                      className="bg-[#BAE6FD] text-[#0369A1] rounded-full text-[14px] font-semibold no-underline px-6 py-3 shadow-sm hover:bg-[#7dd3fc] transition-colors"
                      href={`${baseUrl}/article`}
                    >
                      Lire l'article
                    </Button>
                  </div>
                </div>
              </div>
            </Section>

            {/* 3. Feature Blocks: Removed card borders, now clean columns */}
            <Section className="my-[40px]">
              <Row>
                {features.map((item, index) => (
                  <Column key={index} className="w-full sm:w-1/3 px-[8px] mb-[24px] sm:mb-0 align-top">
                    <div className="text-center h-full px-[4px]">
                      <div className="text-[24px] mb-[12px] bg-[#F1F5F9] w-[56px] h-[56px] leading-[56px] rounded-full mx-auto">
                        {item.icon}
                      </div>
                      <Text className="text-[16px] font-semibold text-slate-800 m-0 mb-[8px]">
                        {item.title}
                      </Text>
                      <Text className="text-[14px] leading-[22px] text-slate-500 m-0 mb-[12px]">
                        {item.description}
                      </Text>
                      <Link
                        href={item.linkUrl}
                        className="text-[13px] font-medium text-[#DB2777] no-underline hover:opacity-80 border-b border-[#FBCFE8]"
                      >
                        {item.linkText}
                      </Link>
                    </div>
                  </Column>
                ))}
              </Row>
            </Section>

            {/* 4. Quote Section: Removed border-dashed, cleaner look */}
            <Section className="my-[30px]">
              <div className="bg-[#FFF1F2] rounded-[20px] p-[32px] text-center">
                <Text className="text-[18px] text-[#BE123C] italic font-serif m-0 leading-relaxed">
                  "La douceur est une force qui s'ignore."
                </Text>
                <div className="mt-4 text-[11px] text-[#FB7185] font-bold tracking-widest uppercase">
                  — Note du jour
                </div>
              </div>
            </Section>

            {/* 5. Footer */}
            <Section className="mt-[50px] border-t border-slate-100 pt-[30px]">
              <div className="text-center mb-[20px]">
                <Link href="#" className="text-slate-400 text-[12px] mx-3 no-underline hover:text-slate-600 font-medium">
                  Instagram
                </Link>
                <Link href="#" className="text-slate-400 text-[12px] mx-3 no-underline hover:text-slate-600 font-medium">
                  Twitter
                </Link>
                <Link href="#" className="text-slate-400 text-[12px] mx-3 no-underline hover:text-slate-600 font-medium">
                  Website
                </Link>
              </div>
              <Text className="text-center text-[11px] text-slate-300 leading-[18px]">
                © 2024 Soft Productivity Studio.<br />
                <Link href="#" className="text-slate-300 hover:text-slate-500 underline decoration-slate-200">Se désabonner</Link>
              </Text>
            </Section>

          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default SoftNewsletter;