"use client";

import { TDItinerary } from "@/lib/detailed-itn.types";
import ItineraryPopup from "./itinerary-popup";
import ItineraryCardSkeleton from "./itinerary-card-skeleton";
import { TripTypes } from "../lib/itn.types";
import ItineraryCard from "./itinerary-card";

type Props = {
  itns: TDItinerary[];
  completed: boolean;
  tripType: TripTypes;
};

export default function ItinerariesList({
  itns,
  completed,
  tripType,
}: Props) {
  if (completed && itns.length === 0) return <div>No itineraries found</div>;

  return (
    <div className="flex min-h-screen flex-col gap-4 px-6 pt-3 lg:gap-5 lg:px-0 lg:pt-0">
      {itns.map((itn) => (
        <ItineraryPopup
          key={itn.id}
          itn={itn}
          trigger={<ItineraryCard itn={itn} />}
        />
      ))}
      {!completed &&
        Array.from({ length: 10 }).map((_, i) => (
          <ItineraryCardSkeleton key={i + 500} tripType={tripType} />
        ))}
    </div>
  );
}
