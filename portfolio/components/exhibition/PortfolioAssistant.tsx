"use client";

import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { experience, languages, links, projects, roadVisionResults } from "@/data/exhibition";
import { handshakeReferenceNrmse, regressionNetResults } from "@/data/evidence";

type GuideLink = { href: string; label: string };
type Answer = { paragraphs: string[]; links: GuideLink[] };
type Exchange = { id: number; question: string; answer: Answer };

const suggestions = ["Engineering metrics", "Explore the projects", "Career highlights", "Spoken languages"];

const projectTopics = [
  { slug: "regressionnet", match: /\b(regression\s*net|regression|rdr|mutation testing)\b/ },
  { slug: "roadvision", match: /\b(road\s*vision|roads?|pavement|potholes?|ceymo|rdd2022|yolov11)\b/ },
  { slug: "handshake-eval", match: /\b(handshake|benchmarks?|nrmse|pass\s*k|numerical validation)\b/ },
  { slug: "wagon-vision", match: /\b(wagons?|trains?|rails?|railways?|freight)\b/ },
  { slug: "rag-chatbot", match: /\b(rag|chatbot|retrieval|vector store|document assistant|enterprise intelligence)\b/ },
];

const guideSections = {
  projects: { href: "/#work", label: "Explore the exhibits" },
  metrics: { href: "/#impact", label: "Engineering metrics" },
  experience: { href: "/#experience", label: "Experience" },
  languages: { href: "/#languages", label: "Languages" },
  credentials: { href: "/#credentials", label: "Certifications" },
  education: { href: "/#education", label: "Education" },
  research: { href: "/#research", label: "Publications and research" },
  awards: { href: "/#recognition", label: "Awards and achievements" },
  skills: { href: "/#skills", label: "Technical skills" },
  contact: { href: "/#contact", label: "Contact Vamshi" },
  community: { href: "/#community", label: "DevFest and community" },
};

function engineeringResults() {
  const { baselineRate, finalRate, passingTests, detectedRegressions, totalRegressions } = regressionNetResults;
  const roadResults = roadVisionResults.map(({ dataset, result }) => result.toFixed(2) + " on " + dataset).join(" and ");
  return {
    regressionnet: "The supplied profile reports pooled regression detection rising from " + baselineRate + "% to " + finalRate +
      "% in the Frontier Engineering Challenge, with " + passingTests + " passing tests and " + detectedRegressions +
      "/" + totalRegressions + " regression cases detected.",
    "handshake-eval": "The supplied profile reports about " + handshakeReferenceNrmse.toExponential() +
      " NRMSE for Handshake numerical reference validation.",
    roadvision: "The RoadVision repository reports YOLOv11 mAP@50 of " + roadResults + ".",
  };
}

function answerQuestion(question: string): Answer {
  const query = question.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const topic = projectTopics.find(({ match }) => match.test(query));
  const project = projects.find(({ slug }) => slug === topic?.slug);
  const results = engineeringResults();

  if (project) {
    const outcome = results[project.slug as keyof typeof results];
    return {
      paragraphs: [project.summary, outcome ?? "The case study walks through " + project.stages.map(([label]) => label.toLowerCase()).join(", ") + "."],
      links: [{ href: "/projects/" + project.slug + "/", label: project.title + " case study" }],
    };
  }

  if (/\b(metrics?|results?|scores?|accuracy|impact|numbers|outcomes?|performance)\b/.test(query) && !/\b(gre|duolingo|english|languages?)\b/.test(query)) {
    return { paragraphs: Object.values(results), links: [guideSections.metrics] };
  }
  if (/\b(languages?|speak|english|telugu|hindi|french|gujarati|kannada|tamil|urdu|duolingo)\b/.test(query)) {
    return {
      paragraphs: ["Vamshi lists " + languages.length + " languages: " +
        new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(languages.map(({ name }) => name)) + "."],
      links: [guideSections.languages],
    };
  }
  if (/\b(certifications?|certificates?|credentials?|oci|oracle|ccpa)\b/.test(query)) {
    return { paragraphs: ["Vamshi’s profile includes OCI Architect Associate and coursework in AI, cloud computing, data and privacy."], links: [guideSections.credentials] };
  }
  if (/\b(education|schools?|college|university|worldquant|degree|mba|sun[y]|gre|study|studied)\b/.test(query)) {
    return { paragraphs: ["Vamshi’s education spans data science and AI at SUNY Potsdam, financial engineering at WorldQuant University, and business analytics at Parul University."], links: [guideSections.education, guideSections.languages] };
  }
  if (/\b(research|publications?|papers?|preprint|published|osf|irjmets)\b/.test(query)) {
    return { paragraphs: ["Vamshi’s research covers vision-based road infrastructure assessment and how social media engagement shapes consumer behavior."], links: [guideSections.research] };
  }
  if (/\b(contact|email|hire|reach|linkedin|connect|github)\b/.test(query)) {
    return { paragraphs: ["You can get in touch with Vamshi by email or through his LinkedIn profile."], links: [{ href: links.email, label: "Email Vamshi" }, { href: links.linkedin, label: "LinkedIn" }, { href: links.github, label: "GitHub" }] };
  }
  if (/\b(devfest|community|networking|neo4j|vasundhara)\b/.test(query)) {
    return { paragraphs: ["Vamshi attended Google DevFest Hyderabad 2026 to connect with developers and explore AI, graph technology and developer experience."], links: [guideSections.community] };
  }
  if (/\b(awards?|honors?|honours?|grants?|olympiad|gold medal|achievements?)\b/.test(query)) {
    return { paragraphs: ["Vamshi’s recognition includes an i-Hub Gujarat Innovation Grant, a National Science Olympiad gold medal and Ureka Education Group’s Global Trainee in Finance honor."], links: [guideSections.awards] };
  }
  if (/\b(skills?|tools?|frameworks?|technologies|python|docker|stack)\b/.test(query)) {
    return { paragraphs: ["His toolkit spans responsible AI evaluation, agentic systems, computer vision, retrieval-augmented generation and MLOps."], links: [guideSections.skills] };
  }
  if (/\b(projects?|exhibits?|systems?)\b/.test(query)) {
    return {
      paragraphs: ["Explore five interactive exhibits covering freight inspection, road safety, agent evaluation, regression testing and document retrieval."],
      links: [guideSections.projects],
    };
  }
  if (/\b(work|worked|jobs?|experience|career|aispry|background|who|vamshi)\b/.test(query)) {
    const roles = experience.slice(0, 2).map(({ org, roles }) => org + " · " + roles[0][0] + " (" + roles[0][1] + ")");
    return { paragraphs: ["Recent professional experience includes " + roles.join(" and ") + "."], links: [guideSections.experience] };
  }
  return {
    paragraphs: ["I can help with portfolio topics such as projects, engineering metrics, experience, education, certifications, languages and contact. Try naming one of those topics."],
    links: [guideSections.projects, guideSections.contact],
  };
}

export function PortfolioAssistant() {
  const dialog = useRef<HTMLDialogElement>(null);
  const transcript = useRef<HTMLOListElement>(null);
  const nextExchange = useRef(0);
  const dialogId = useId();
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState<Exchange[]>([]);

  useEffect(() => {
    if (open && transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [history, open]);

  function ask(value: string) {
    const normalized = value.trim();
    if (!normalized) return;
    const exchange = { id: nextExchange.current++, question: normalized, answer: answerQuestion(normalized) };
    setHistory((previous) => [...previous.slice(-7), exchange]);
    setQuestion("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question);
  }

  return <>
    <button type="button" className="portfolio-guide-trigger" aria-controls={dialogId} aria-haspopup="dialog" aria-expanded={open}
      onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
      <MessageCircle size={20} aria-hidden="true" />
      <span>Ask the portfolio</span>
    </button>

    <dialog ref={dialog} id={dialogId} className="portfolio-guide-dialog" aria-labelledby={dialogId + "-title"}
      aria-describedby={dialogId + "-description"} onClose={() => setOpen(false)}>
      <div className="portfolio-guide">
        <header className="portfolio-guide-header">
          <MessageCircle className="portfolio-guide-emblem" size={23} aria-hidden="true" />
          <div>
            <h2 id={dialogId + "-title"}>Portfolio guide</h2>
            <p id={dialogId + "-description"}>Answers from this site. Messages stay in your browser.</p>
          </div>
          <button className="portfolio-guide-icon-button" type="button" aria-label="Close portfolio guide" onClick={() => dialog.current?.close()}>
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <div className="portfolio-guide-body">
          {history.length === 0 && <p className="portfolio-guide-intro">Ask about Vamshi’s work, engineering results, or background.</p>}
          <ol ref={transcript} className="portfolio-guide-transcript" role="log" aria-label="Portfolio guide conversation">
            {history.map(({ id, question: text, answer }) => <li className="portfolio-guide-exchange" key={id}>
              <p className="portfolio-guide-question"><span className="sr-only">Your question: </span>{text}</p>
              <div className="portfolio-guide-answer">
                {answer.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                <div className="portfolio-guide-links">
                  {answer.links.map(({ label, href }) => <a href={href} key={href} onClick={() => dialog.current?.close()}>
                    {label}<ArrowUpRight size={14} aria-hidden="true" />
                  </a>)}
                </div>
              </div>
            </li>)}
          </ol>

          {history.length === 0 && <div className="portfolio-guide-suggestions" aria-label="Suggested questions">
            {suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => ask(suggestion)}>{suggestion}</button>)}
          </div>}
        </div>

        <form className="portfolio-guide-form" onSubmit={submit}>
          <label htmlFor={dialogId + "-question"} className="sr-only">Ask about the portfolio</label>
          <input id={dialogId + "-question"} maxLength={190} placeholder="Ask about a project or metric" value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button className="portfolio-guide-icon-button portfolio-guide-send" type="submit" aria-label="Send question" disabled={!question.trim()}>
            <Send size={17} aria-hidden="true" />
          </button>
        </form>
      </div>
    </dialog>
  </>;
}
