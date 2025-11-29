import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Heatmap } from "./Heatmap";
import { ResearchHero } from "./ResearchHero";
import { Button } from "@/components/ui/button";
import { ArrowRight, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  getResearchOverview,
  getGenreDistribution,
  getGenreCooccurrence,
  getModelPerformance,
  type ResearchOverview,
  type GenreDistributionData,
  type GenreCooccurrenceData,
  type ModelPerformanceData,
} from "@/services/api";
import {
  BASELINE_COMPARISON,
  FAILURE_CASES,
  DATASET_STATS,
} from "@/data/mockData";

interface ResearchTabProps {
  onSwitchToTool?: () => void;
}

export const ResearchTab = ({ onSwitchToTool }: ResearchTabProps) => {
  const [overview, setOverview] = useState<ResearchOverview | null>(null);
  const [genreDistribution, setGenreDistribution] = useState<GenreDistributionData | null>(null);
  const [genreCooccurrence, setGenreCooccurrence] = useState<GenreCooccurrenceData | null>(null);
  const [modelPerformance, setModelPerformance] = useState<ModelPerformanceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [overviewData, distributionData, cooccurrenceData, performanceData] = await Promise.all([
          getResearchOverview().catch(() => null),
          getGenreDistribution().catch(() => null),
          getGenreCooccurrence().catch(() => null),
          getModelPerformance().catch(() => null),
        ]);

        if (overviewData) setOverview(overviewData);
        if (distributionData) setGenreDistribution(distributionData);
        if (cooccurrenceData) setGenreCooccurrence(cooccurrenceData);
        if (performanceData) setModelPerformance(performanceData);
      } catch (error) {
        toast({
          title: "Error loading research data",
          description: error instanceof Error ? error.message : "Failed to load data",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [toast]);

  // Transform genre distribution data for chart
  const labelFrequency = genreDistribution
    ? genreDistribution.genres.map((genre, idx) => ({
        genre,
        count: genreDistribution.counts[idx],
      }))
    : [];

  // Transform genre co-occurrence for heatmap
  // Use matrix format if available, otherwise fall back to genre_pairs
  const genreCooccurrenceData = genreCooccurrence && genreCooccurrence.matrix && genreCooccurrence.genres
    ? genreCooccurrence.genres.map((genre, idx) => {
        const row: Record<string, number> = { genre };
        genreCooccurrence.genres!.forEach((otherGenre, otherIdx) => {
          row[otherGenre] = genreCooccurrence.matrix![idx][otherIdx];
        });
        return row;
      })
    : genreCooccurrence && genreCooccurrence.genre_pairs
    ? (() => {
        // Fallback: extract unique genres from genre_pairs
        const uniqueGenres = Array.from(new Set(genreCooccurrence.genre_pairs.flat()));
        return uniqueGenres.map((genre) => {
          const row: Record<string, number> = { genre };
          uniqueGenres.forEach((otherGenre) => {
            const pairIndex = genreCooccurrence!.genre_pairs.findIndex(
              (pair) => 
                (pair[0] === genre && pair[1] === otherGenre) ||
                (pair[0] === otherGenre && pair[1] === genre)
            );
            row[otherGenre] = pairIndex >= 0 
              ? (genreCooccurrence!.counts[pairIndex] || 0) 
              : genre === otherGenre ? 100 : 0;
          });
          return row;
        });
      })()
    : [];

  // Transform model performance metrics
  const genreMetrics = modelPerformance?.per_genre_metrics
    ? Object.entries(modelPerformance.per_genre_metrics)
        .map(([genre, metrics]) => ({
          genre,
          prAuc: metrics.f1 || metrics.precision || 0,
          support: metrics.support || 0,
        }))
        .sort((a, b) => b.prAuc - a.prAuc)
    : [];

  if (isLoading) {
    return (
      <>
        <ResearchHero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </>
    );
  }

  return (
    <>
      <ResearchHero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Section 1: Problem Framing */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Problem Framing</h2>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-start">
            <span className="text-primary mr-2">•</span>
            <span>Multi-label classification with long-tail imbalance and noisy ground truth</span>
          </li>
          <li className="flex items-start">
            <span className="text-primary mr-2">•</span>
            <span>
              Dialogue-only prediction is significantly harder than plot summaries (lacks narrative
              context)
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-primary mr-2">•</span>
            <span>Goal: Interpret linguistic signals and map genre overlap patterns</span>
          </li>
        </ul>
      </section>

      {/* Section 2: Dataset Overview */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-6">Dataset Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-semibold text-primary mb-1">
              {DATASET_STATS.movies}
            </div>
            <div className="text-sm text-muted-foreground">Movies</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-semibold text-primary mb-1">
              {DATASET_STATS.characters.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Characters</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-semibold text-primary mb-1">
              {(DATASET_STATS.utterances / 1000).toFixed(0)}k
            </div>
            <div className="text-sm text-muted-foreground">Utterances</div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-3xl font-semibold text-primary mb-1">
              {genreDistribution?.genres.length || DATASET_STATS.genres}
            </div>
            <div className="text-sm text-muted-foreground">Unique Genres</div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Label Frequency (Long-Tail)</h3>
          {labelFrequency.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={labelFrequency}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="genre"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground">Data not available</p>
          )}
        </div>
      </section>

      {/* Section 3: Baseline Ladder */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Baseline Ladder</h2>
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 font-medium text-foreground">Model</th>
                <th className="text-center p-4 font-medium text-foreground">Micro-F1</th>
                <th className="text-center p-4 font-medium text-foreground">Macro-F1</th>
                <th className="text-left p-4 font-medium text-foreground">Notes</th>
              </tr>
            </thead>
            <tbody>
              {BASELINE_COMPARISON.map((row, idx) => (
                <tr
                  key={row.model}
                  className={`border-b border-border last:border-0 ${
                    idx === BASELINE_COMPARISON.length - 1 ? "bg-primary/5" : ""
                  }`}
                >
                  <td className="p-4 font-medium text-foreground">{row.model}</td>
                  <td className="p-4 text-center text-foreground">{row.microF1.toFixed(2)}</td>
                  <td className="p-4 text-center text-foreground">{row.macroF1.toFixed(2)}</td>
                  <td className="p-4 text-muted-foreground">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: Evaluation Suite */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Evaluation Suite (Multi-Label)
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-sm text-muted-foreground mb-2">F1 Score</div>
            <div className="text-4xl font-semibold text-foreground mb-2">
              {modelPerformance?.f1_score?.toFixed(2) || "N/A"}
            </div>
            <div className="text-sm text-muted-foreground">
              Overall model performance metric
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-sm text-muted-foreground mb-2">Precision</div>
            <div className="text-4xl font-semibold text-foreground mb-2">
              {modelPerformance?.precision?.toFixed(2) || "N/A"}
            </div>
            <div className="text-sm text-muted-foreground">
              Accuracy of positive predictions
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Per-Genre F1 Scores (Top 8)</h3>
          {genreMetrics.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3 font-medium text-foreground">Genre</th>
                    <th className="text-center p-3 font-medium text-foreground">F1 Score</th>
                    <th className="text-center p-3 font-medium text-foreground">Support</th>
                  </tr>
                </thead>
                <tbody>
                  {genreMetrics.slice(0, 8).map((row) => (
                    <tr key={row.genre} className="border-b border-border last:border-0">
                      <td className="p-3 font-medium text-foreground">{row.genre}</td>
                      <td className="p-3 text-center text-foreground">{row.prAuc.toFixed(2)}</td>
                      <td className="p-3 text-center text-muted-foreground">{row.support}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted-foreground">Performance data not available</p>
          )}
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">Why the gap?</span> Micro-F1 is higher
          because it rewards correct predictions on frequent genres (Drama, Comedy). Macro-F1
          averages all genres equally, exposing poor performance on rare genres (Horror, SciFi)
          where training data is sparse and linguistic signals overlap with other categories.
        </p>
      </section>

      {/* Section 5: Error Anatomy */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-6">Error Anatomy</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-base font-medium text-foreground mb-4">
              True Co-Occurrence (Counts)
            </h3>
            {genreCooccurrenceData.length > 0 ? (
              <Heatmap data={genreCooccurrenceData} size="small" />
            ) : (
              <p className="text-muted-foreground text-sm">Co-occurrence data not available</p>
            )}
            <p className="text-xs text-muted-foreground mt-3">
              Shows how often genres appear together in the dataset
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-base font-medium text-foreground mb-4">
              Genre Relationships (Normalized)
            </h3>
            {genreCooccurrence && genreCooccurrence.matrix && genreCooccurrence.genres ? (
              (() => {
                // Create normalized version (percentages) for better visualization
                const normalizedData = genreCooccurrence.genres.map((genre, idx) => {
                  const row: Record<string, number> = { genre };
                  const maxValue = Math.max(...genreCooccurrence.matrix![idx]);
                  genreCooccurrence.genres!.forEach((otherGenre, otherIdx) => {
                    const value = genreCooccurrence.matrix![idx][otherIdx];
                    // Normalize to 0-100 scale for better visualization
                    row[otherGenre] = maxValue > 0 ? Math.round((value / maxValue) * 100) : 0;
                  });
                  return row;
                });
                return <Heatmap data={normalizedData} size="small" />;
              })()
            ) : genreCooccurrenceData.length > 0 ? (
              <Heatmap data={genreCooccurrenceData} size="small" />
            ) : (
              <p className="text-muted-foreground text-sm">Data not available</p>
            )}
            <p className="text-xs text-muted-foreground mt-3">
              Model struggles most where true overlap is high (Thriller/Crime, Action/Thriller)
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">Representative Failure Cases</h3>
          {FAILURE_CASES.map((failure, idx) => (
            <div key={idx} className="bg-card border border-border rounded-lg p-6 space-y-3">
              <div className="flex items-start justify-between">
                <h4 className="font-medium text-foreground">{failure.title}</h4>
                <div className="flex gap-2 text-xs">
                  <span className="px-2 py-1 rounded bg-success/10 text-success">
                    True: {failure.trueGenres.join(", ")}
                  </span>
                  <span className="px-2 py-1 rounded bg-error/10 text-error">
                    Pred: {failure.predictedGenres.join(", ")}
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{failure.diagnosis}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: What Worked / What Didn't */}
      <section>
        <h2 className="text-2xl font-semibold text-foreground mb-6">What Worked / What Didn't</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-success mb-4">✓ What Worked</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="text-success mr-2">•</span>
                <span>
                  One-vs-Rest Logistic Regression with sparse bag-of-words/TF-IDF features
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-success mr-2">•</span>
                <span>Interpretable linear weights allow phrase-level explainability</span>
              </li>
              <li className="flex items-start">
                <span className="text-success mr-2">•</span>
                <span>Handles multi-label naturally with independent binary classifiers</span>
              </li>
            </ul>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-medium text-error mb-4">✗ What Didn't Work</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="text-error mr-2">•</span>
                <span>
                  Metadata concatenation (director, year) caused overfitting on rare genres
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-error mr-2">•</span>
                <span>Naive Bayes struggled with overlapping genres (violates independence)</span>
              </li>
              <li className="flex items-start">
                <span className="text-error mr-2">•</span>
                <span>Random Forest overfits on imbalanced data, hard to interpret</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 7: Limitations + Future Work */}
      <section className="pb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-4">Limitations & Future Work</h2>
        <div className="space-y-6">
          <div className="bg-highlight-subtle border border-highlight/20 rounded-lg p-6">
            <h3 className="text-base font-medium text-foreground mb-3">Current Limitations</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="text-highlight mr-2">•</span>
                <span>
                  Movie-level train/test split (not utterance-level) to avoid data leakage, but
                  limits dataset size
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-highlight mr-2">•</span>
                <span>Rare genres severely underrepresented (Horror: 72, Fantasy: 45 movies)</span>
              </li>
              <li className="flex items-start">
                <span className="text-highlight mr-2">•</span>
                <span>
                  Ignores visual/audio signals and narrative arc—dialogue is incomplete context
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-base font-medium text-foreground mb-3">Planned Next Steps</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="text-accent mr-2">→</span>
                <span>Per-genre threshold tuning (instead of global 0.5) to improve macro-F1</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">→</span>
                <span>
                  Transformer baseline (BERT/RoBERTa) for comparison, though less interpretable
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">→</span>
                <span>
                  Hierarchical aggregation from utterance → scene → movie for better structure
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-2">→</span>
                <span>Data augmentation for rare genres via synthetic dialogue generation</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center pb-16">
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold text-foreground mb-3">
            Ready to test it yourself?
          </h3>
          <p className="text-muted-foreground mb-6">
            Try the interactive tool with your own dialogue samples
          </p>
          <Button 
            onClick={onSwitchToTool}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Try the Tool
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
      </div>
    </>
  );
};
