import { Heatmap } from "./Heatmap";
import { GENRE_CO_OCCURRENCE, DATASET_STATS } from "@/data/mockData";

export const Hero = () => {
  return (
    <section className="py-12 sm:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title and summary */}
        <div className="max-w-4xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4 leading-tight">
            Predicting Multi-Label Movie Genres from Dialogue Signals
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Using dialogue-only features to predict multiple simultaneous genres and explain
            the linguistic patterns that distinguish—or conflate—genre categories.
          </p>
        </div>

        {/* Stats pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-lg bg-card border border-border">
            <span className="text-sm font-medium text-foreground">
              {DATASET_STATS.movies} movies
            </span>
            <span className="mx-2 text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">
              {(DATASET_STATS.utterances / 1000).toFixed(0)}k utterances
            </span>
          </div>
          <div className="inline-flex items-center px-4 py-2 rounded-lg bg-card border border-border">
            <span className="text-sm font-medium text-foreground">Multi-label classification</span>
          </div>
        </div>

        {/* Heatmap */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            True Genre Co-Occurrence Matrix
          </h2>
          <div className="bg-card border border-border rounded-lg p-4 sm:p-6 shadow-sm overflow-x-auto">
            <Heatmap data={GENRE_CO_OCCURRENCE} size="medium" />
          </div>
        </div>

        {/* Insight explanation */}
        <div className="max-w-4xl">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-medium text-foreground">Key insight:</span> Dialogue patterns
            strongly separate some genre pairs (Comedy/Horror: 8% overlap) but collapse on others
            (Thriller/Crime: 62% overlap) due to shared linguistic markers like imperatives, urgency,
            and high-arousal vocabulary.
          </p>
        </div>
      </div>
    </section>
  );
};
