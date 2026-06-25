import { createBrowserRouter } from "react-router-dom";
import { LandingPage } from "@/pages/LandingPage";
import { SetupPage } from "@/pages/SetupPage";
import { InterviewSessionPage } from "@/pages/InterviewSessionPage";
import { FeedbackPage } from "@/pages/FeedbackPage";
import { HistoryPage } from "@/pages/HistoryPage";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { FeaturesPage } from "@/pages/FeaturesPage";
import { HowItWorksPage } from "@/pages/HowItWorksPage";
import { OpenSourcePage } from "@/pages/OpenSourcePage";
import { InstallPage } from "@/pages/InstallPage";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/features", element: <FeaturesPage /> },
  { path: "/how-it-works", element: <HowItWorksPage /> },
  { path: "/open-source", element: <OpenSourcePage /> },
  { path: "/install", element: <InstallPage /> },
  { path: "/setup", element: <SetupPage /> },
  { path: "/interview", element: <InterviewSessionPage /> },
  { path: "/feedback/:id", element: <FeedbackPage /> },
  { path: "/history", element: <HistoryPage /> },
  { path: "/history/:id", element: <FeedbackPage /> },
  { path: "/analytics", element: <AnalyticsPage /> },
  { path: "*", element: <NotFoundPage /> },
]);
