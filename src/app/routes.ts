import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { WikiKnowledgeBase } from "./components/WikiKnowledgeBase";
import { WaterCalculator } from "./components/WaterCalculator";
import { CommunityForum } from "./components/CommunityForum";
import { CaseStudies } from "./components/CaseStudies";
import { AIInsights } from "./components/AIInsights";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "wiki", Component: WikiKnowledgeBase },
      { path: "calculator", Component: WaterCalculator },
      { path: "community", Component: CommunityForum },
      { path: "case-studies", Component: CaseStudies },
      { path: "ai-insights", Component: AIInsights },
      { path: "*", Component: NotFound },
    ],
  },
]);
