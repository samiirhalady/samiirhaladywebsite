import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getMasterclassBySlug } from "@/lib/content";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PromptBuilderForm } from "@/components/masterclass/PromptBuilderForm";

export function MasterclassPromptPage() {
  const { slug } = useParams<{ slug: string }>();
  const mc = getMasterclassBySlug(slug);

  if (!mc) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-navy">
          Prompt Builder Not Found
        </h1>
        <Button asChild>
          <Link to="/masterclasses">Back to Masterclasses</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/samiir-logo.jpg"
              alt="Samiir Halady"
              className="h-12 w-12 rounded-full object-contain bg-white border border-slate-200 p-0.5 shrink-0"
            />
            {mc.partnerLogo && (
              <>
                <span className="text-base font-bold text-slate-300">×</span>
                <img
                  src={mc.partnerLogo}
                  alt={mc.partnerName || "Partner Logo"}
                  className="h-11 sm:h-12 w-auto max-w-[210px] object-contain shrink-0"
                />
              </>
            )}
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to={`/masterclasses/${mc.slug}`}>
              <ArrowLeft className="h-4 w-4" />
              Event Details
            </Link>
          </Button>
        </div>

        <div className="space-y-2">
          <Badge variant="goldSolid" className="inline-flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5" />
            Live Session Tool
          </Badge>
          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-navy">
            Generate Your Custom{" "}
            <span className="text-gold">Google Antigravity Prompt</span>
          </h1>
          <AscendingRedBrush size="md" />
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Fill in your business details below. Your personalized copy-paste
            prompt will appear immediately on screen <strong>and</strong> be
            emailed to you in real time from{" "}
            <strong>samiir@samiirhalady.com</strong>.
          </p>
        </div>

        <PromptBuilderForm
          masterclassSlug={mc.slug}
          masterclassTitle={mc.title}
          partnerName={mc.partnerName}
        />
      </div>
    </div>
  );
}
