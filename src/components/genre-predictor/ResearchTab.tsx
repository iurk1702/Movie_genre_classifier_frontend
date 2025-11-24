import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Heatmap } from "./Heatmap";
import { ResearchHero } from "./ResearchHero";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import {
  BASELINE_COMPARISON,
  GENRE_METRICS,
  FAILURE_CASES,
  DATASET_STATS,
  LABEL_FREQUENCY,
  GENRE_CO_OCCURRENCE,
} from "@/data/mockData";

interface ResearchTabProps {
  onSwitchToTool?: () => void;
}

export const ResearchTab = ({ onSwitchToTool }: ResearchTabProps) => {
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
            <div className="text-3xl font-semibold text-primary mb-1">{DATASET_STATS.genres}</div>
            <div className="text-sm text-muted-foreground">Unique Genres</div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Label Frequency (Long-Tail)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={LABEL_FREQUENCY}>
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
            <div className="text-sm text-muted-foreground mb-2">Micro-F1</div>
            <div className="text-4xl font-semibold text-foreground mb-2">0.64</div>
            <div className="text-sm text-muted-foreground">
              Aggregates per-instance predictions (favors frequent genres)
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-sm text-muted-foreground mb-2">Macro-F1</div>
            <div className="text-4xl font-semibold text-foreground mb-2">0.42</div>
            <div className="text-sm text-muted-foreground">
              Averages per-genre performance (treats all genres equally)
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <h3 className="text-lg font-medium text-foreground mb-4">Per-Genre PR-AUC (Top 8)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium text-foreground">Genre</th>
                  <th className="text-center p-3 font-medium text-foreground">PR-AUC</th>
                  <th className="text-center p-3 font-medium text-foreground">Support</th>
                </tr>
              </thead>
              <tbody>
                {GENRE_METRICS.map((row) => (
                  <tr key={row.genre} className="border-b border-border last:border-0">
                    <td className="p-3 font-medium text-foreground">{row.genre}</td>
                    <td className="p-3 text-center text-foreground">{row.prAuc.toFixed(2)}</td>
                    <td className="p-3 text-center text-muted-foreground">{row.support}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
              True Co-Occurrence
            </h3>
            <Heatmap data={GENRE_CO_OCCURRENCE} size="small" />
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-base font-medium text-foreground mb-4">
              Predicted vs True (Miss Overlap)
            </h3>
            <Heatmap data={GENRE_CO_OCCURRENCE} size="small" />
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
