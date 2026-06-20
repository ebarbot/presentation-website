"use client";

import { pipeline, cos_sim } from "@huggingface/transformers";
import { useState } from "react";

import { Layout } from "@/app/components/Layout";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import words from "./words.json";


type Proposition = {
  word: string;
  similarity: number;
};

export default function GuessTheWord() {
  const [secretWord, setSecretWord] = useState("");
  const [secretEmbedding, setSecretEmbedding] = useState<number[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [proposedWords, setProposedWords] = useState<Proposition[]>([]);
  const [success, setSuccess] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const getEmbedding = async (word: string) => {
    const extractor = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2",
    );
    const output = await extractor(word, { pooling: "mean", normalize: true });
    const embedding = output.tolist()[0];
    return embedding;
  };

  const startNewGame = async () => {
    setRevealed(false);
    const idx = Math.floor(Math.random() * words.words.length);
    const word = words.words[idx];
    setSecretWord(word);
    setSecretEmbedding(await getEmbedding(word));
    setSuccess(false);
    setProposedWords([]);
  };

  const handleSubmit = async () => {
    if (proposedWords.filter((prop) => prop.word == currentInput).length > 0) {
      setCurrentInput("");
      return;
    }
    if (currentInput == secretWord) {
      setSuccess(true);
      return;
    }
    const embedding = await getEmbedding(currentInput);
    const similarity = cos_sim(embedding, secretEmbedding);
    setProposedWords(
      [...proposedWords, { word: currentInput, similarity }].sort(
        (a, b) => b.similarity - a.similarity,
      ),
    );
    setCurrentInput("");
  };

  return (
    <Layout title="Embedding-based guessing game" menuSection="Simulations">
      <div className="flex flex-col gap-6">
        <div className="flex gap-5">
          <div className="flex flex-col gap-3">
            <div>
              <Button variant="orange" onClick={startNewGame}>
                Start new game
              </Button>
            </div>
            {(
              <div className="flex flex-col gap-3 items-start">
                <div className="flex gap-3 items-center">
                  <Input
                    value={currentInput}
                    className="w-70"
                    placeholder="Guess the word..."
                    onChange={(e) =>
                      setCurrentInput(e.target.value.toLowerCase())
                    }
                    disabled={ revealed || !secretWord }
                  />
                  <Button
                    variant="orange"
                    onClick={handleSubmit}
                    disabled={ revealed || !secretWord }
                  >
                    Submit
                  </Button>
                </div>
                {success && <p>Success! The word was {secretWord}</p>}
                {revealed ? (
                  <p>The secret word was {secretWord}</p>
                ) : (
                  <Button variant="orange" onClick={() => setRevealed(true)} disabled={!secretWord}>
                    Reveal the answer ?
                  </Button>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-1">
            {proposedWords.map((prop) => (
              <p key={prop.word} className="py-1 px-2 rounded-lg">
                {prop.word}: {(100 * prop.similarity).toFixed(1)}%
              </p>
            ))}
          </div>
        </div>
        <div className="p-3 flex flex-col gap-3">
          <h2 className="italic text-2xl">How does it work?</h2>
          <p>
            Each word is converted into an <i>embedding</i>, which is a vector
            representation of our word in a features space, and is computed by a
            language model.
          </p>
          <p>
            Then, to determine the similarity between two words, we compute the
            vector similarity between their embeddings.
          </p>
          <p>
            Typically we do this using <i>cosine similarity</i>, that focuses on
            the angle between the vectors.
          </p>
        </div>
      </div>
    </Layout>
  );
}
