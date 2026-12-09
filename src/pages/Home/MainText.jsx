import React, { useMemo } from "react";
import AnimatedWord from "./AnimatedWord";
import styles from "./MainText.module.css";

const HERO_PARAGRAPH =
  "I connect process decisions with material quality in my R&D work. In my $(graphene and 2D materials) research, I combine $(process development), $(metrology), $(characterization), and $(computational modeling) to understand how processing shapes structure and quality. My work on $(Compressible Flow Exfoliation) explores scalable production, while $(commercialization) connects the research with industry needs.";

const MainText = ({ onWordClick, entrance }) => {
  const words = useMemo(() => {
    const parts = HERO_PARAGRAPH.split(/(\$\([^)]+\)|<[^>]+>)/g);
    const processedTokens = [];

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;

      const isTag =
        (part.startsWith("<") && part.includes(">")) ||
        (part.startsWith("$(") && part.includes(")"));

      if (isTag) {
        processedTokens.push({ type: "tag", content: part });
      } else {
        let text = part;
        if (processedTokens.length > 0 && processedTokens[processedTokens.length - 1].type === "tag") {
          const match = text.match(/^(\s*)([.,;:!?]+)/);
          if (match) {
            const punctuation = match[2];
            processedTokens[processedTokens.length - 1].content += punctuation;
            text = text.slice(match[0].length);
          }
        }

        const segments = text.split(/\s+/).filter((w) => w);
        for (const word of segments) {
          processedTokens.push({ type: "text", content: word });
        }
      }
    }

    return processedTokens.map((t) => {
      const token = t.content;
      if (token.startsWith("$(") && token.includes(")")) {
        const endIdx = token.indexOf(")");
        const content = token.slice(2, endIdx);
        const punctuation = token.slice(endIdx + 1);
        return `<${content.replace(/\s+/g, "-")}>${punctuation}`;
      }
      return token;
    });
  }, []);

  return (
    <div
      className={styles.container}
      data-page-entrance={entrance}
      data-page-entrance-ignore="true"
    >
      <p className={styles.paragraph}>
        {words.map((word, index) => (
          <AnimatedWord key={index} word={word} onClick={onWordClick} />
        ))}
      </p>
    </div>
  );
};

export default MainText;
