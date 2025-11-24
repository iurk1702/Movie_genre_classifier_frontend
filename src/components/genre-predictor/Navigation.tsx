import { Github, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  activeTab: "tool" | "research";
  onTabChange: (tab: "tool" | "research") => void;
}

export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-lg font-semibold text-foreground">
              Genre Prediction from Dialogue
            </h1>
            
            <div className="hidden sm:flex space-x-1">
              <button
                onClick={() => onTabChange("research")}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "research"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Research / Method
              </button>
              <button
                onClick={() => onTabChange("tool")}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "tool"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Try the Tool
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="hidden sm:flex" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                Code
              </a>
            </Button>
            <Button variant="ghost" size="sm" className="hidden sm:flex" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <FileText className="h-4 w-4 mr-2" />
                Paper
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="sm:hidden flex space-x-1 pb-3">
          <button
            onClick={() => onTabChange("research")}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "research"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Research
          </button>
          <button
            onClick={() => onTabChange("tool")}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === "tool"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Tool
          </button>
        </div>
      </div>
    </nav>
  );
};
