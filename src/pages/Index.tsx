import { useState } from "react";
import { Navigation } from "@/components/genre-predictor/Navigation";
import { Hero } from "@/components/genre-predictor/Hero";
import { ToolTab } from "@/components/genre-predictor/ToolTab";
import { ResearchTab } from "@/components/genre-predictor/ResearchTab";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"tool" | "research">("research");

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === "tool" && <Hero />}
      {activeTab === "tool" ? <ToolTab /> : <ResearchTab onSwitchToTool={() => setActiveTab("tool")} />}
    </div>
  );
};

export default Index;
