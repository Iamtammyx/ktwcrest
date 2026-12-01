import type { StaticImageData } from "next/image";

import consultantClientConversation from "@/assets/photos/consultant-client-conversation.jpg";
import teamDiscussingChallenges from "@/assets/photos/team-discussing-challenges.jpg";
import workshopProcessFlipchart from "@/assets/photos/workshop-process-flipchart.jpg";
import collaborativeWorkingSession from "@/assets/photos/collaborative-working-session.jpg";
import consultantOnCall from "@/assets/photos/consultant-on-call.jpg";
import boardroomWorkingSession from "@/assets/photos/boardroom-working-session.jpg";
import productRoadmapWhiteboard from "@/assets/photos/product-roadmap-whiteboard.jpg";
import workflowStrategyWhiteboard from "@/assets/photos/workflow-strategy-whiteboard.jpg";
import colleaguesInConversation from "@/assets/photos/colleagues-in-conversation.jpg";
import professionalReading from "@/assets/photos/professional-reading.jpg";

/**
 * Photography used across the site. All images are from Unsplash under the
 * free Unsplash License (no Unsplash+ items), stored locally in
 * /assets/photos and served responsively through next/image.
 * `position` is the crop focal point used with object-fit: cover.
 */
export type Photo = {
  src: StaticImageData;
  alt: string;
  position: string;
  credit: { name: string; profile: string; photo: string };
};

const wocintech = {
  name: "Christina @ wocintechchat.com",
  profile: "https://unsplash.com/@wocintechchat",
};

export const photos = {
  hero: {
    src: consultantClientConversation,
    alt: "A woman explains a point to colleagues across a meeting table, notebook open in front of her",
    position: "52% 30%",
    credit: {
      name: "AllGo – An App For Plus Size People",
      profile: "https://unsplash.com/@canweallgo",
      photo: "https://unsplash.com/photos/ddkuU4eocK8",
    },
  },
  challenges: {
    src: teamDiscussingChallenges,
    alt: "Three colleagues in discussion around a meeting-room table with laptops",
    position: "50% 45%",
    credit: { ...wocintech, photo: "https://unsplash.com/photos/UcZcsHSp8o4" },
  },
  workshop: {
    src: workshopProcessFlipchart,
    alt: "A facilitator walks a team through a process map and prioritised notes on a flipchart",
    position: "38% 40%",
    credit: { ...wocintech, photo: "https://unsplash.com/photos/Q8IgAlmHAUA" },
  },
  team: {
    src: collaborativeWorkingSession,
    alt: "A mixed team working together around a conference table with laptops",
    position: "50% 40%",
    credit: {
      name: "Mapbox",
      profile: "https://unsplash.com/@mapbox",
      photo: "https://unsplash.com/photos/ZT5v0puBjZI",
    },
  },
  contact: {
    src: consultantOnCall,
    alt: "A professional speaking on the phone at her desk, laptop and notebook in front of her",
    position: "62% 32%",
    credit: {
      name: "Vitaly Gariev",
      profile: "https://unsplash.com/@silverkblack",
      photo: "https://unsplash.com/photos/n1yI8oExVns",
    },
  },
  services: {
    src: boardroomWorkingSession,
    alt: "A working session around a boardroom table, laptops open",
    position: "50% 48%",
    credit: { ...wocintech, photo: "https://unsplash.com/photos/rg1y72eKw6o" },
  },
  roadmap: {
    src: productRoadmapWhiteboard,
    alt: "A hand pointing to quarterly milestones on a product roadmap drawn on a whiteboard",
    position: "45% 50%",
    credit: {
      name: "Slidebean",
      profile: "https://unsplash.com/@slidebean",
      photo: "https://unsplash.com/photos/iW9oP7Ljkbg",
    },
  },
  workflow: {
    src: workflowStrategyWhiteboard,
    alt: "A man sketching a workflow strategy as a flow diagram on a whiteboard",
    position: "45% 40%",
    credit: {
      name: "Campaign Creators",
      profile: "https://unsplash.com/@campaign_creators",
      photo: "https://unsplash.com/photos/--kQ4tBklJI",
    },
  },
  careers: {
    src: colleaguesInConversation,
    alt: "Two colleagues in animated conversation in a bright office lounge",
    position: "52% 45%",
    credit: {
      name: "Iwaria Inc.",
      profile: "https://unsplash.com/@iwaria",
      photo: "https://unsplash.com/photos/U7zb_4mTVPQ",
    },
  },
  reading: {
    src: professionalReading,
    alt: "A professional reading in a quiet corner of an office",
    position: "50% 38%",
    credit: { ...wocintech, photo: "https://unsplash.com/photos/RvIDScoR4Dw" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
