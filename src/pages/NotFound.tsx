import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EditorialFrame } from "@/components/site/EditorialFrame";

export default function NotFound() {
  return <div className="page-stack page-stack-tight"><EditorialFrame label="404 / FIELD NOTE MISSING" annotation="the route did not resolve"><div className="not-found-inner"><p className="annotation">nothing here to verify</p><h1>This page went off the record.</h1><p>Try the work archive or head back to the beginning.</p><div className="hero-actions"><Link className="button button-primary" to="/">Back home <ArrowUpRight size={16} aria-hidden="true" /></Link><Link className="button button-secondary" to="/work">Browse work <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></EditorialFrame></div>;
}
