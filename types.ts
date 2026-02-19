export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
  linkText: string;
  linkUrl: string;
}

export interface SoftNewsletterProps {
  previewText?: string;
  features?: FeatureItem[];
}