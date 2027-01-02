import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { trackConversion } from "@/lib/analytics";
import { siteSettings } from "@/lib/content";
import { AscendingRedBrush } from "@/components/ui/AscendingRedBrush";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface MeetingInfo {
  label: string;
  subtitle: string;
  prepTip: string;
}

const MEETING_TYPES: Record<string, MeetingInfo> = {
  discovery: {
    label: "Free 30-Minute Discovery Call",
    subtitle: "Your complimentary strategy discovery session with Samiir Halady is confirmed.",
    prepTip:
      "Keep your website link and your single biggest marketing or AI goal handy so we make the most of our 30 minutes.",
  },
  quick: {
    label: "15-Minute Quick Call",
    subtitle: "Your 15-minute quick call with Samiir Halady is confirmed.",
    prepTip:
      "Have your key question ready so we can get straight to practical answers.",
  },
  reviewmitra: {
    label: "15-Minute ReviewMitra Demo",
    subtitle: "Your live ReviewMitra walkthrough is confirmed.",
    prepTip:
      "Keep your Google Business Profile or store name handy so we can show how automated reviews and AI replies work for your exact business.",
  },
  consulting: {
    label: "1-on-1 Paid Strategic Consulting Session",
    subtitle: "Your 60-minute deep-dive consulting session with Samiir Halady is confirmed.",
    prepTip:
      "Feel free to email any background notes, links, or questions beforehand to samiir@samiirhalady.com so we hit the ground running.",
  },
  followup: {
    label: "60-Minute Follow-Up Support Call",
    subtitle: "Your follow-up strategy session with Samiir Halady is confirmed.",
    prepTip:
      "Keep any active campaign updates, website changes, or questions handy before we join.",
  },
  solopreneur: {
    label: "Solopreneur 24x7 Digital Salesman Clarity Call",
    subtitle: "Your clarity and strategy call for The 24x7 Digital Salesman is confirmed.",
    prepTip:
      "Keep your logo, current links, and preferred launch timeline handy so we can finalize your plan quickly.",
  },
  networking: {
    label: "Business Networking 1-to-1",
    subtitle: "Your 1-to-1 networking meeting with Samiir Halady is confirmed.",
    prepTip:
      "Think of 1 or 2 ideal client introductions you are looking for so we can make our conversation genuinely valuable.",
  },
};

const DEFAULT_MEETING: MeetingInfo = {
  label: "Your Meeting",
  subtitle: "Your calendar booking with Samiir Halady is confirmed.",
  prepTip:
    "Please check your email inbox for the TidyCal calendar invite and meeting link.",
};

export function BookingConfirmedPage() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const rawType = (params.get("type") || "").trim().toLowerCase();
  const info = MEETING_TYPES[rawType] ?? DEFAULT_MEETING;
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    trackConversion("booking_confirmed", {
      meeting_type: rawType || "general",
    });
  }, [rawType]);

  return (
    <div className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Card className="border-t-4 border-t-navy bg-white shadow-sm text-center">
          <CardContent className="p-8 sm:p-10 space-y-5">
            <div className="h-14 w-14 rounded-full bg-navy-50 border border-navy-200 text-navy flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <Badge variant="goldSolid">Booking Confirmed</Badge>
              <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-navy">
                You Are <span className="text-gold">Booked In!</span>
              </h1>
              <AscendingRedBrush size="sm" align="center" />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-navy-900">
                <Calendar className="h-4 w-4 text-navy" />
                {info.label}
              </div>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto">
                {info.subtitle}
              </p>
            </div>

            <div className="rounded-xl border border-navy-200 bg-navy-50/70 p-4 sm:p-5 text-left space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-navy flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                Before We Meet
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {info.prepTip}
              </p>
              <p className="text-xs text-slate-500 pt-1">
                Need to reschedule or share files early? Reply to your calendar
                invite or email{" "}
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="font-semibold text-navy hover:underline"
                >
                  {siteSettings.email}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <Button asChild>
                <Link to="/tools/media-balance">
                  <BarChart3 className="h-4 w-4" />
                  Try the 10-Spoke Wheel Check
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/">
                  Back to Home
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
