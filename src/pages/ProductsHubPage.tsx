import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle2, ExternalLink } from "lucide-react";
import { products } from "@/lib/content";
import { useConversation } from "@/components/conversion/ConversationContext";
import { EndToEndConversationBand } from "@/components/conversion/EndToEndConversationBand";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ProductsHubPage() {
  const { openConversation } = useConversation();
  const [filter, setFilter] = useState<"all" | "live" | "testing">("all");

  const filtered = products.filter((p) =>
    filter === "all" ? true : p.status === filter
  );

  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Products & AI Labs" }]}
          />
          <div className="space-y-3 max-w-3xl">
            <Badge variant="gold">Built &amp; Shipped by Samiir Halady</Badge>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy">
              Products &amp; <span className="text-gold">AI Labs</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Practical commercial SaaS platforms already in market, alongside
              active AI Labs products currently in testing. Want a custom build
              like these for your business? Let&apos;s talk.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              onClick={() => setFilter("all")}
            >
              All Products ({products.length})
            </Button>
            <Button
              variant={filter === "live" ? "default" : "outline"}
              onClick={() => setFilter("live")}
            >
              Live in Market (
              {products.filter((p) => p.status === "live").length})
            </Button>
            <Button
              variant={filter === "testing" ? "default" : "outline"}
              onClick={() => setFilter("testing")}
            >
              AI Labs · In Testing (
              {products.filter((p) => p.status === "testing").length})
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {filtered.map((product) => {
            const isReviewMitra = product.slug === "reviewmitra";
            const isVedicTiming = product.slug === "vedictiming";
            const cardAccent = isReviewMitra
              ? "border-t-4 border-t-[#E86A17]"
              : isVedicTiming
              ? "border-t-4 border-t-[#D98A16]"
              : product.status === "live"
              ? "border-t-4 border-t-navy"
              : "border-t-4 border-t-gold";
            const badgeAccent = isReviewMitra
              ? "bg-[#EBF7EE] text-[#1F6E33] border-[#B7E1C2]"
              : isVedicTiming
              ? "bg-[#FEF5E7] text-[#9A5B0A] border-[#F4D39B]"
              : "";
            const checkAccent = isReviewMitra
              ? "text-[#2F8F46]"
              : isVedicTiming
              ? "text-[#C27810]"
              : "text-gold-600";
            const primaryBtnAccent = isReviewMitra
              ? "bg-[#E86A17] hover:bg-[#CF5C12] text-white"
              : isVedicTiming
              ? "bg-[#0D2448] hover:bg-[#163464] text-white"
              : "";
            return (
            <Card
              key={product.slug}
              className={`flex flex-col justify-between bg-white ${cardAccent}`}
            >
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={product.status === "live" ? "live" : "testing"}
                      className={badgeAccent}
                    >
                      {product.status === "live" ? "Live in Market" : "In Testing"}
                    </Badge>
                    <Badge variant="outline">
                      {product.suite === "business"
                        ? "Business & Growth Suite"
                        : "Precision & Clarity Labs"}
                    </Badge>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {product.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3 pt-2">
                  <div className="space-y-1.5">
                    <CardTitle className="text-2xl">{product.name}</CardTitle>
                    <CardDescription className="text-slate-700 font-medium">
                      {product.tagline}
                    </CardDescription>
                  </div>
                  {product.logoUrl && (
                    <img
                      src={product.logoUrl}
                      alt={`${product.name} logo`}
                      className="h-14 w-auto max-w-[140px] rounded-xl bg-white p-1 border border-slate-200 object-contain shrink-0"
                    />
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.summary}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${checkAccent} shrink-0 mt-0.5`}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2.5">
                {product.directExternalLanding ? (
                  <>
                    <Button asChild className={primaryBtnAccent}>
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
                      variant="outline"
                      onClick={() =>
                        openConversation({
                          defaultTab: "book",
                          tidycalKey: product.tidycalKey,
                          contextTitle: product.name,
                          whatsappPrefill: product.whatsappPrefill,
                        })
                      }
                    >
                      <Calendar className="h-4 w-4 text-navy" />
                      Book Demo / Call
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild>
                      <Link to={`/products/${product.slug}`}>
                        Explore {product.name}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <a
                        href={product.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Live App
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </>
                )}
              </CardFooter>
            </Card>
            );
          })}
        </div>
      </section>

      <EndToEndConversationBand
        title="Interested in a Product Demo or Custom AI Build?"
        contextTitle="Products Hub"
      />
    </div>
  );
}
