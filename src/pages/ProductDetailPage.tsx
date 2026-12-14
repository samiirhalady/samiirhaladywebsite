import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Video,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { getProductBySlug } from "@/lib/content";
import { useConversation } from "@/components/conversion/ConversationContext";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { openConversation } = useConversation();

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-heading text-3xl font-bold text-navy">
          Product Not Found
        </h1>
        <Button asChild>
          <Link to="/products">Back to All Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy"
          >
            <ArrowLeft className="h-4 w-4" />
            All Products &amp; AI Labs
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={product.status === "live" ? "live" : "testing"}>
              {product.status === "live"
                ? "Live in Market"
                : "AI Labs · In Testing"}
            </Badge>
            <Badge variant="outline">{product.category}</Badge>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {product.logoUrl && (
              <img
                src={product.logoUrl}
                alt={`${product.name} logo`}
                className="h-16 w-auto max-w-[180px] rounded-xl bg-white p-1.5 border border-slate-200 object-contain shadow-sm shrink-0"
              />
            )}
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy">
              {product.name}
            </h1>
          </div>
          <p className="text-lg sm:text-xl font-medium text-slate-700 max-w-3xl">
            {product.tagline}
          </p>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            {product.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              onClick={() =>
                openConversation({
                  defaultTab: "book",
                  tidycalKey: product.tidycalKey,
                  contextTitle: product.name,
                  whatsappPrefill: product.whatsappPrefill,
                })
              }
            >
              <Calendar className="h-4 w-4" />
              {product.primaryCtaLabel}
            </Button>

            <Button size="lg" variant="outline" asChild>
              <a
                href={product.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {product.name}
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>

            <Button
              type="button"
              size="lg"
              variant="ghost"
              onClick={() =>
                openConversation({
                  defaultTab: "whatsapp",
                  tidycalKey: product.tidycalKey,
                  contextTitle: product.name,
                  whatsappPrefill: product.whatsappPrefill,
                })
              }
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Key Highlights &amp; Capabilities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {product.highlights.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Who It Is Built For</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2.5">
                {product.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-navy shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{useCase}</span>
                  </div>
                ))}
              </div>

              {product.status === "testing" && (
                <div className="rounded-lg border border-gold-200 bg-gold-50 p-4 space-y-2">
                  <div className="text-xs font-bold uppercase text-gold-700">
                    Active Beta Program
                  </div>
                  <p className="text-xs text-navy-900">
                    {product.name} is actively being tested. Try the live app
                    and share quick feedback directly with Samiir.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      openConversation({
                        defaultTab: "review",
                        tidycalKey: product.tidycalKey,
                        contextTitle: `${product.name} Beta Feedback`,
                        whatsappPrefill: product.whatsappPrefill,
                      })
                    }
                  >
                    <Video className="h-3.5 w-3.5" />
                    Send Feedback Note
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <EndToEndConversationBand
        title={`Want a Walkthrough or Have Questions on ${product.name}?`}
        contextTitle={product.name}
        tidycalKey={product.tidycalKey}
        whatsappPrefill={product.whatsappPrefill}
      />
    </div>
  );
}
