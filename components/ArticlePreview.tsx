import React from "react";

type ArticleSection = {
  title: string;
  summary: string;
  subsections: { title: string; content: string }[];
};

type Article = {
  title: string;
  intro: string;
  sections: ArticleSection[];
  conclusion: string;
  cta: string;
  metadata: {
    estimatedWordCount: number;
    personaNote: string;
  };
  secondaryKeywords: string[];
};

export function ArticlePreview({
  article
}: {
  article: Article | null;
}): React.JSX.Element {
  if (!article) {
    return (
      <div className="empty-state">
        Feed the generator with a topic, your core keyword, and the voice you
        want. You&apos;ll receive a publication-ready piece with a complete
        outline, section hierarchy, and ending call to action tailored for your
        readers.
      </div>
    );
  }

  return (
    <article className="article-output">
      <div>
        <h1>{article.title}</h1>
        <div className="meta-info">
          <span className="meta-pill">
            ≈ {article.metadata.estimatedWordCount.toLocaleString()} words
          </span>
          <span className="meta-pill">{article.metadata.personaNote}</span>
        </div>
        {article.secondaryKeywords.length > 0 && (
          <div>
            {article.secondaryKeywords.map((keyword) => (
              <span key={keyword} className="keyword-chip">
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>
      <p>{article.intro}</p>
      {article.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.summary}</p>
          {section.subsections.map((sub) => (
            <div key={sub.title}>
              <h3>{sub.title}</h3>
              <p>{sub.content}</p>
            </div>
          ))}
        </section>
      ))}
      <section>
        <h2>Conclusion</h2>
        <p>{article.conclusion}</p>
      </section>
      <section>
        <h2>Next Action</h2>
        <p>{article.cta}</p>
      </section>
    </article>
  );
}

