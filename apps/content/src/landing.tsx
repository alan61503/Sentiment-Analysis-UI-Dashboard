import React from 'react';
import ReactDOMClient from 'react-dom/client';
import singleSpaReact from 'single-spa-react';
import './globals.css';

type ModelScore = {
  model: 'BERT' | 'VADER' | 'TextBlob';
  accuracy: number;
};

type DatasetResult = {
  dataset: string;
  size: string;
  domain: string;
  scores: ModelScore[];
};

type DatasetProfile = {
  id: string;
  label: string;
  description: string;
  datasets: DatasetResult[];
};

const mockDatasetProfiles: DatasetProfile[] = [
  {
    id: 'movie-social-commerce',
    label: 'Mixed Domains (Movies + Social + E-commerce)',
    description: 'Balanced mix of long reviews and short social posts.',
    datasets: [
      {
        dataset: 'IMDb Movie Reviews',
        size: '50,000 reviews',
        domain: 'Long-form movie sentiment',
        scores: [
          { model: 'BERT', accuracy: 94.2 },
          { model: 'VADER', accuracy: 83.9 },
          { model: 'TextBlob', accuracy: 80.6 },
        ],
      },
      {
        dataset: 'Twitter Airline Sentiment',
        size: '14,640 tweets',
        domain: 'Short social posts',
        scores: [
          { model: 'BERT', accuracy: 91.1 },
          { model: 'VADER', accuracy: 87.4 },
          { model: 'TextBlob', accuracy: 84.8 },
        ],
      },
      {
        dataset: 'Amazon Product Reviews',
        size: '120,000 reviews',
        domain: 'E-commerce feedback',
        scores: [
          { model: 'BERT', accuracy: 93.6 },
          { model: 'VADER', accuracy: 85.7 },
          { model: 'TextBlob', accuracy: 82.5 },
        ],
      },
    ],
  },
  {
    id: 'social-heavy',
    label: 'Social Media Heavy',
    description: 'Short and noisy user-generated text with hashtags and emojis.',
    datasets: [
      {
        dataset: 'Twitter Brand Mentions',
        size: '18,500 tweets',
        domain: 'Brand monitoring',
        scores: [
          { model: 'BERT', accuracy: 90.4 },
          { model: 'VADER', accuracy: 88.1 },
          { model: 'TextBlob', accuracy: 84.2 },
        ],
      },
      {
        dataset: 'Reddit Comments (Tech)',
        size: '32,100 comments',
        domain: 'Community conversations',
        scores: [
          { model: 'BERT', accuracy: 89.6 },
          { model: 'VADER', accuracy: 86.8 },
          { model: 'TextBlob', accuracy: 82.7 },
        ],
      },
      {
        dataset: 'YouTube Feedback',
        size: '27,900 comments',
        domain: 'Creator/content reactions',
        scores: [
          { model: 'BERT', accuracy: 88.9 },
          { model: 'VADER', accuracy: 85.9 },
          { model: 'TextBlob', accuracy: 81.6 },
        ],
      },
    ],
  },
  {
    id: 'review-heavy',
    label: 'Review Heavy',
    description: 'Long-form, structured product and service reviews.',
    datasets: [
      {
        dataset: 'Hotel Reviews',
        size: '65,200 reviews',
        domain: 'Hospitality experience',
        scores: [
          { model: 'BERT', accuracy: 94.7 },
          { model: 'VADER', accuracy: 84.6 },
          { model: 'TextBlob', accuracy: 81.2 },
        ],
      },
      {
        dataset: 'Electronics Reviews',
        size: '98,300 reviews',
        domain: 'Product quality feedback',
        scores: [
          { model: 'BERT', accuracy: 93.9 },
          { model: 'VADER', accuracy: 85.1 },
          { model: 'TextBlob', accuracy: 82.3 },
        ],
      },
      {
        dataset: 'App Store Reviews',
        size: '71,400 reviews',
        domain: 'Mobile app sentiment',
        scores: [
          { model: 'BERT', accuracy: 92.8 },
          { model: 'VADER', accuracy: 84.2 },
          { model: 'TextBlob', accuracy: 80.9 },
        ],
      },
    ],
  },
];

const pipelineSteps = [
  {
    title: 'Input → Dataset',
    description:
      'Upload CSV/JSON datasets with text and sentiment labels, or pick a benchmark dataset.',
  },
  {
    title: 'Process → BERT + VADER + TextBlob',
    description:
      'Run transformer-based, lexicon-based, and polarity-based sentiment models in one pipeline.',
  },
  {
    title: 'Output → Accuracy + Graphs + Comparison',
    description:
      'Generate accuracy metrics, visual performance charts, and model ranking for each dataset.',
  },
];

const modelCards = [
  {
    name: 'BERT',
    type: 'Transformer (Contextual Deep Learning)',
    strengths: 'Best contextual understanding and robust accuracy across complex text.',
  },
  {
    name: 'VADER',
    type: 'Lexicon + Rule-Based',
    strengths: 'Fast and effective for social media language, emojis, and punctuation cues.',
  },
  {
    name: 'TextBlob',
    type: 'Polarity/Subjectivity Analyzer',
    strengths: 'Simple baseline model and quick sentiment prototyping on clean text.',
  },
];

function getBestModel(scores: ModelScore[]): ModelScore {
  return scores.reduce((best, current) =>
    current.accuracy > best.accuracy ? current : best,
  );
}

function formatAccuracy(value: number): string {
  return `${value.toFixed(1)}%`;
}

function Landing(): React.JSX.Element {
  const [selectedProfileId, setSelectedProfileId] = React.useState<string>(
    mockDatasetProfiles[0]!.id,
  );
  const [mockUploadedFileName, setMockUploadedFileName] = React.useState<string>('');

  const selectedProfile =
    mockDatasetProfiles.find((profile) => profile.id === selectedProfileId) ??
    mockDatasetProfiles[0]!;
  const datasetResults = selectedProfile.datasets;

  const averageAccuracy = {
    BERT:
      datasetResults.reduce(
        (sum, result) =>
          sum + result.scores.find((score) => score.model === 'BERT')!.accuracy,
        0,
      ) / datasetResults.length,
    VADER:
      datasetResults.reduce(
        (sum, result) =>
          sum + result.scores.find((score) => score.model === 'VADER')!.accuracy,
        0,
      ) / datasetResults.length,
    TextBlob:
      datasetResults.reduce(
        (sum, result) =>
          sum + result.scores.find((score) => score.model === 'TextBlob')!.accuracy,
        0,
      ) / datasetResults.length,
  };

  const bestOverallModel =
    Object.entries(averageAccuracy).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'BERT';

  return (
    <main className="min-h-screen bg-muted/40 py-10 md:py-14">
      <div className="container px-4 md:px-6 space-y-10">
        <section className="rounded-xl border bg-background p-6 md:p-8 shadow-sm">
          <p className="text-sm font-medium text-primary">Sentiment Analysis UI Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            Input → Process → Output Dashboard
          </h1>
          <p className="mt-3 max-w-3xl text-muted-foreground md:text-lg">
            Compare BERT, VADER, and TextBlob across multiple datasets to identify the best
            sentiment model for each scenario.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {pipelineSteps.map((step) => (
              <article className="rounded-lg border bg-muted/40 p-4" key={step.title}>
                <h2 className="text-base font-semibold">{step.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-background p-6 md:p-8 shadow-sm" id="dataset-input">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="text-2xl font-bold">Dataset Input</h2>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Mock Input Mode
            </span>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border p-4">
              <label className="text-sm font-medium" htmlFor="mock-file-upload">
                Mock Upload (CSV/JSON)
              </label>
              <input
                className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                id="mock-file-upload"
                type="file"
                accept=".csv,.json"
                onChange={(event) => {
                  const selectedFile = event.target.files?.[0];
                  setMockUploadedFileName(selectedFile?.name ?? '');
                }}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                {mockUploadedFileName
                  ? `Mock file selected: ${mockUploadedFileName}`
                  : 'No file selected. Choose a mock file to simulate dataset input.'}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <label className="text-sm font-medium" htmlFor="mock-profile-select">
                Select Mock Dataset Profile
              </label>
              <select
                className="mt-2 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                id="mock-profile-select"
                value={selectedProfileId}
                onChange={(event) => setSelectedProfileId(event.target.value)}
              >
                {mockDatasetProfiles.map((profile) => (
                  <option key={profile.id} value={profile.id}>
                    {profile.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-muted-foreground">{selectedProfile.description}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {datasetResults.map((result) => (
              <article className="rounded-lg border p-4" key={result.dataset}>
                <h3 className="text-lg font-semibold">{result.dataset}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{result.domain}</p>
                <p className="mt-2 text-sm">
                  <span className="font-medium">Size:</span> {result.size}
                </p>
                <p className="mt-2 text-sm">
                  <span className="font-medium">Best model:</span>{' '}
                  {getBestModel(result.scores).model} ({formatAccuracy(getBestModel(result.scores).accuracy)})
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-background p-6 md:p-8 shadow-sm" id="model-process">
          <h2 className="text-2xl font-bold">Process: Model Layer</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {modelCards.map((model) => (
              <article className="rounded-lg border p-4" key={model.name}>
                <h3 className="text-lg font-semibold">{model.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{model.type}</p>
                <p className="mt-3 text-sm">{model.strengths}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-background p-6 md:p-8 shadow-sm" id="accuracy-graphs">
          <h2 className="text-2xl font-bold">Output: Accuracy Graphs</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Bar chart style view of per-dataset accuracy for BERT, VADER, and TextBlob.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {datasetResults.map((result) => (
              <article className="rounded-lg border p-4" key={`${result.dataset}-graph`}>
                <h3 className="font-semibold">{result.dataset}</h3>
                <div className="mt-4 space-y-3">
                  {result.scores.map((score) => (
                    <div key={`${result.dataset}-${score.model}`}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>{score.model}</span>
                        <span className="font-medium">{formatAccuracy(score.accuracy)}</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                        <div
                          aria-label={`${score.model} accuracy ${score.accuracy}`}
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${score.accuracy}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-xl border bg-background p-6 md:p-8 shadow-sm" id="model-comparison">
          <h2 className="text-2xl font-bold">Comparison: Which Model Is Best?</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Final ranking from aggregated performance over all selected datasets.
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-3 pr-4 font-semibold">Dataset</th>
                  <th className="py-3 pr-4 font-semibold">BERT</th>
                  <th className="py-3 pr-4 font-semibold">VADER</th>
                  <th className="py-3 pr-4 font-semibold">TextBlob</th>
                  <th className="py-3 pr-4 font-semibold">Best Model</th>
                </tr>
              </thead>
              <tbody>
                {datasetResults.map((result) => {
                  const bestModel = getBestModel(result.scores);
                  return (
                    <tr className="border-b" key={`${result.dataset}-row`}>
                      <td className="py-3 pr-4 font-medium">{result.dataset}</td>
                      <td className="py-3 pr-4">
                        {formatAccuracy(result.scores.find((score) => score.model === 'BERT')!.accuracy)}
                      </td>
                      <td className="py-3 pr-4">
                        {formatAccuracy(result.scores.find((score) => score.model === 'VADER')!.accuracy)}
                      </td>
                      <td className="py-3 pr-4">
                        {formatAccuracy(
                          result.scores.find((score) => score.model === 'TextBlob')!.accuracy,
                        )}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          {bestModel.model}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-lg border bg-muted/40 p-4">
            <p className="text-sm text-muted-foreground">Best overall model (average accuracy)</p>
            <p className="mt-1 text-lg font-semibold text-primary">
              {bestOverallModel} —{' '}
              {formatAccuracy(
                averageAccuracy[bestOverallModel as keyof typeof averageAccuracy],
              )}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export const { bootstrap, mount, unmount } = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: Landing,
  errorBoundary() {
    return <></>;
  },
});
