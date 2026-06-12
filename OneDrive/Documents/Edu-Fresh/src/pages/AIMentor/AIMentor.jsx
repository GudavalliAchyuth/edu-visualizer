import { useState } from "react";
import { askMentor } from "../../services/mentorService";

export default function AIMentor() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {

    if (!question.trim()) return;

    setLoading(true);

    try {

      const data =
        await askMentor(question);

      setAnswer(data.answer);

    } catch {

      setAnswer(
        "Unable to contact AI Mentor."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        AI Mentor
      </h1>

      <textarea
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        placeholder="Ask any DSA question..."
        className="
        w-full
        h-40
        p-4
        rounded-lg
        bg-slate-800
        text-white
        "
      />

      <button
        onClick={handleAsk}
        className="
        mt-4
        px-6
        py-3
        rounded-lg
        bg-cyan-500
        "
      >
        Ask Mentor
      </button>

      {loading && (
        <p className="mt-4">
          Thinking...
        </p>
      )}

      {answer && (
        <div
          className="
          mt-6
          p-4
          rounded-lg
          bg-slate-900
          "
        >
          {answer}
        </div>
      )}

    </div>
  );
}