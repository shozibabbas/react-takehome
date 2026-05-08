"use client";

import { cn } from "@/lib/utils";
import ItnCardMobile from "./itinerary-card.mobile";
import ItineraryCardDesktop from "./itinerary-card.desktop";
import { TDItinerary } from "@/lib/detailed-itn.types";
import { useMediaQuery } from "@base-ui/react/unstable-use-media-query";

type Props = React.ComponentPropsWithRef<"div"> & {
  itn: TDItinerary;
};

export default function ItineraryCard({
  itn,
  className,
  ref,
  ...props
}: Props) {
  const isDesktop = useMediaQuery("(min-width: 1024px)", {});

  return (
    <div ref={ref} className={cn(className)} {...props}>
      {isDesktop ? (
        <ItineraryCardDesktop itn={itn} />
      ) : (
        <ItnCardMobile itn={itn} />
      )}
    </div>
  );
}
