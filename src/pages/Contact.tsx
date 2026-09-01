import { CalendarDays, ExternalLink, MessageCircle } from "lucide-react";
import { EditorialFrame } from "@/components/site/EditorialFrame";
import ContactForm from "@/components/ContactForm";
import { siteMeta } from "@/content/site";

export default function Contact() {
  return <div className="page-stack page-stack-tight"><EditorialFrame label="CONTACT" annotation="technical collaboration only"><div className="contact-page-grid"><div><p className="annotation">send a ship note</p><h1>What are you building?</h1><p className="contact-lede">Share the system, the sticking point, or the question you are carrying. I’ll read it as a technical context, not a funnel.</p><div className="contact-links"><a href={siteMeta.links.x} target="_blank" rel="noreferrer"><ExternalLink size={15} aria-hidden="true" /> X</a><a href={siteMeta.links.telegram} target="_blank" rel="noreferrer"><MessageCircle size={15} aria-hidden="true" /> Telegram</a><a href={siteMeta.links.calendly} target="_blank" rel="noreferrer"><CalendarDays size={15} aria-hidden="true" /> Book a technical call</a></div></div><ContactForm /></div></EditorialFrame></div>;
}
