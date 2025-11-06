"use client";

import type { JSX } from "react";
import { useMemo, useState, type FormEvent } from "react";
import { ArticlePreview } from "../components/ArticlePreview";
import { buildArticle } from "../lib/contentGenerator";

type FormState = {
  topic: string;
  primaryKeyword: string;
  secondaryKeywords: string;
  targetAudience: string;
  tone: string;
  articleLength: string;
  callToAction: string;
};

const defaultState: FormState = {
  topic: "",
  primaryKeyword: "",
  secondaryKeywords: "",
  targetAudience: "",
  tone: "Authoritative",
  articleLength: "1200 words",
  callToAction: ""
};

export default function Home(): JSX.Element {
  const [form, setForm] = useState<FormState>(defaultState);
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const article = useMemo(() => {
    if (!submitted) return null;
    const secondaryKeywords = submitted.secondaryKeywords
      .split(/[,\\n]/)
      .map((k) => k.trim())
      .filter(Boolean);
    const generated = buildArticle({
      topic: submitted.topic,
      primaryKeyword: submitted.primaryKeyword,
      secondaryKeywords,
      targetAudience: submitted.targetAudience,
      tone: submitted.tone,
      articleLength: submitted.articleLength,
      callToAction: submitted.callToAction
    });

    return {
      ...generated,
      secondaryKeywords
    };
  }, [submitted]);

  function handleChange(
    key: keyof FormState,
    value: string
  ): void {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.topic || !form.primaryKeyword || !form.targetAudience) {
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setSubmitted(form);
      setIsGenerating(false);
    }, 120);
  }

  function handleReset() {
    setForm(defaultState);
    setSubmitted(null);
  }

  return (
    <main>
      <div className="app-shell">
        <header className="header">
          <h1>Elite {form.primaryKeyword || "SEO"} Content Generator</h1>
          <p>
            Input your topic, primary keyword, audience profile, and preferred
            tone. The generator returns a researched outline and full article
            written for publication, primed for {form.targetAudience || "your"}{" "}
            readers, and ready to drive action.
          </p>
        </header>
        <div className="layout-grid">
          <section className="panel">
            <h2>Article Blueprint</h2>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="topic">Topic</label>
                <input
                  id="topic"
                  className="input"
                  placeholder="Example: Sustainable supply chain innovation"
                  value={form.topic}
                  onChange={(event) =>
                    handleChange("topic", event.target.value)
                  }
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="primaryKeyword">Primary Keyword (H1)</label>
                <input
                  id="primaryKeyword"
                  className="input"
                  placeholder="Example: sustainable supply chain"
                  value={form.primaryKeyword}
                  onChange={(event) =>
                    handleChange("primaryKeyword", event.target.value)
                  }
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="secondaryKeywords">
                  Secondary Keywords (comma separated)
                </label>
                <textarea
                  id="secondaryKeywords"
                  className="textarea"
                  placeholder="Example: ethical sourcing, circular logistics, carbon tracking"
                  value={form.secondaryKeywords}
                  onChange={(event) =>
                    handleChange("secondaryKeywords", event.target.value)
                  }
                />
              </div>
              <div className="input-group">
                <label htmlFor="targetAudience">Target Audience</label>
                <input
                  id="targetAudience"
                  className="input"
                  placeholder="Example: Operations leaders at mid-market retailers"
                  value={form.targetAudience}
                  onChange={(event) =>
                    handleChange("targetAudience", event.target.value)
                  }
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="tone">Tone of Voice</label>
                <select
                  id="tone"
                  className="select"
                  value={form.tone}
                  onChange={(event) => handleChange("tone", event.target.value)}
                >
                  <option>Authoritative</option>
                  <option>Friendly</option>
                  <option>Conversational</option>
                  <option>Bold</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="articleLength">Article Length Target</label>
                <input
                  id="articleLength"
                  className="input"
                  placeholder="Example: 1500 words"
                  value={form.articleLength}
                  onChange={(event) =>
                    handleChange("articleLength", event.target.value)
                  }
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="callToAction">Call to Action</label>
                <textarea
                  id="callToAction"
                  className="textarea"
                  placeholder="Example: Schedule a consultation to map your next quarter playbook."
                  value={form.callToAction}
                  onChange={(event) =>
                    handleChange("callToAction", event.target.value)
                  }
                />
              </div>
              <div className="actions">
                <button className="button" type="submit" disabled={isGenerating}>
                  {isGenerating ? "Generating..." : "Generate Article"}
                </button>
                <button
                  className="button"
                  type="button"
                  onClick={handleReset}
                  style={{
                    background: "rgba(148, 163, 184, 0.18)",
                    color: "#e2e8f0"
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
          </section>
          <section className="panel">
            <h2>Publication-Ready Output</h2>
            <ArticlePreview article={article} />
          </section>
        </div>
      </div>
    </main>
  );
}
