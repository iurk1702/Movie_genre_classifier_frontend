import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle } from "lucide-react";
import { EXAMPLE_DIALOGUES, MOCK_PREDICTION } from "@/data/mockData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const ToolTab = () => {
  const [dialogue, setDialogue] = useState("");
  const [predictions, setPredictions] = useState<typeof MOCK_PREDICTION | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handlePredict = () => {
    setIsLoading(true);
    // Mock prediction - in production, this would call an API
    setTimeout(() => {
      setPredictions(MOCK_PREDICTION);
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    if (predictions && resultsRef.current) {
      // Smooth scroll to results with offset for fixed nav
      const yOffset = -80;
      const element = resultsRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, [predictions]);

  const loadExample = (example: string) => {
    setDialogue(example);
    setPredictions(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Section A: Dialogue Input */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Enter Dialogue</h2>
        <div className="space-y-4">
          <Textarea
            value={dialogue}
            onChange={(e) => setDialogue(e.target.value)}
            placeholder="Paste a short scene or conversation (5–30 lines)..."
            className="min-h-[200px] font-mono text-sm bg-card border-border"
          />
          
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadExample(EXAMPLE_DIALOGUES.comedyRomance)}
            >
              Comedy-Romance Example
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadExample(EXAMPLE_DIALOGUES.crimeThriller)}
            >
              Crime-Thriller Example
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadExample(EXAMPLE_DIALOGUES.scifiAction)}
            >
              Sci-Fi-Action Example
            </Button>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={handlePredict} 
              disabled={!dialogue || isLoading} 
              className="bg-primary hover:bg-primary-hover"
            >
              {isLoading ? "Analyzing..." : "Predict Genres"}
            </Button>
            <Button variant="outline" onClick={() => { setDialogue(""); setPredictions(null); }}>
              Clear
            </Button>
          </div>
        </div>
      </section>

      {predictions && (
        <>
          {/* Section B: Predictions */}
          <section ref={resultsRef} className="scroll-mt-20">
            <div className="bg-accent-subtle border-l-4 border-accent rounded-lg p-4 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <p className="text-sm font-medium text-accent">
                ✓ Analysis complete — Results below
              </p>
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Multi-Label Predictions</h2>
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-center text-sm text-muted-foreground mb-4">
                <div className="flex-1 h-px bg-border" />
                <span className="px-3">Threshold: 0.50</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {predictions.genres.map((genre) => (
                <div
                  key={genre.name}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <span className="font-medium text-foreground w-24">{genre.name}</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-xs">
                      <div
                        className={`h-full ${
                          genre.aboveThreshold ? "bg-primary" : "bg-accent"
                        }`}
                        style={{ width: `${genre.probability * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground w-16 text-right">
                      {(genre.probability * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        genre.confidence === "High"
                          ? "bg-success/10 text-success"
                          : genre.confidence === "Medium"
                          ? "bg-accent-subtle text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {genre.confidence}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        genre.aboveThreshold
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {genre.aboveThreshold ? "Above" : "Below"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section C: Explainability */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Why These Predictions?</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {Object.entries(predictions.explanations).map(([genre, explanation]) => (
                <AccordionItem
                  key={genre}
                  value={genre}
                  className="bg-card border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline">
                    Why {genre}?
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4 pt-2">
                    <div>
                      <h4 className="text-sm font-medium text-success mb-2">
                        Top Contributing Phrases
                      </h4>
                      <div className="space-y-2">
                        {explanation.positive.map((item) => (
                          <div
                            key={item.phrase}
                            className="flex items-center justify-between text-sm"
                          >
                            <span className="font-mono text-foreground">"{item.phrase}"</span>
                            <span className="text-muted-foreground">
                              +{item.weight.toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {explanation.negative && explanation.negative.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-error mb-2">
                          Phrases Pushing Away
                        </h4>
                        <div className="space-y-2">
                          {explanation.negative.map((item) => (
                            <div
                              key={item.phrase}
                              className="flex items-center justify-between text-sm"
                            >
                              <span className="font-mono text-foreground">"{item.phrase}"</span>
                              <span className="text-muted-foreground">
                                {item.weight.toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Section D: Similar Movies */}
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Similar Movies by Dialogue Style
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {predictions.similarMovies.map((movie) => (
                <div
                  key={movie.title}
                  className="bg-card border border-border rounded-lg p-4 space-y-2"
                >
                  <h3 className="font-medium text-foreground">{movie.title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {movie.genres.map((genre) => (
                      <span
                        key={genre}
                        className="text-xs px-2 py-1 rounded-full bg-accent-subtle text-accent"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Similarity: {(movie.similarity * 100).toFixed(0)}%
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section E: Disclaimer */}
          <section>
            <div className="bg-highlight-subtle border border-highlight/20 rounded-lg p-6 flex gap-4">
              <AlertCircle className="h-5 w-5 text-highlight flex-shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm">
                <p className="font-medium text-foreground">
                  Ethical & Practical Considerations
                </p>
                <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                  <li>Genres are subjective and labels are often noisy</li>
                  <li>Dialogue represents only one signal—plot, visuals, and music matter too</li>
                  <li>Probabilistic output reflects uncertainty; not definitive classifications</li>
                  <li>Not suitable for real studio production decisions without human review</li>
                </ul>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
