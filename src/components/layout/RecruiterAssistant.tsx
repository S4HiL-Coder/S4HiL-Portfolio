
import { useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';

import {
  ArrowUpRight,
  MessageCircle,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

import '../../styles/recruiter-assistant.css';

const base = import.meta.env.BASE_URL;

type Answer = {
  answer: string;
  link?: {
    label: string;
    href: string;
  };
};

type FAQ = Answer & {
  question: string;
  pattern: RegExp;
  suggested?: boolean;
};

type ChatTurn = {
  id: number;
  question: string;
  response: Answer;
};

const knowledge: FAQ[] = [
  {
    question: 'What is SET DRIP?',
    pattern: /\bset[\s-]*drip\b|\bsetdrip\.shop\b|streetwear|e[\s-]*commerce|gym wear/i,
    answer:
      'SET DRIP is a Shopify-powered gym wear and streetwear storefront. Sahil worked on the branded shopping experience, theme customization and Liquid-based customer notifications.',
    link: {
      label: 'Explore SET DRIP',
      href: `${base}?project=set-drip`,
    },
  },
  {
    question: 'Tell me about Gym Automation System.',
    pattern: /gym|membership|renewal/i,
    answer:
      'Gym Automation System focuses on digitizing gym administration and automating repetitive business workflows. Its demonstration is ready.',
    link: {
      label: 'Explore Gym Automation',
      href: `${base}?project=gym-automation`,
    },
  },
  {
    question: 'What is SpendSync?',
    pattern: /spendsync|expense|finance|budget/i,
    answer:
      'SpendSync is an intelligent personal and shared expense management application currently in development. Planned features include expense tracking, secure accounts, shared spaces, budgets and cross-device synchronization.',
    link: {
      label: 'Explore SpendSync',
      href: `${base}?project=spendsync`,
    },
  },
  {
    question: 'What is ARIS AI?',
    pattern: /\baris\b|desktop assistant/i,
    answer:
      'ARIS AI is a planned intelligent desktop assistant for Mac and PC, focused on voice interaction, task automation and cross-device synchronization.',
    link: {
      label: 'Explore ARIS AI',
      href: `${base}?project=aris-ai`,
    },
  },
  {
    question: 'Show me your projects.',
    pattern: /projects?|portfolio|selected work|demo/i,
    suggested: true,
    answer:
      'Sahil has four featured projects:\n\n01. Gym Automation System — Demo ready.\n02. SpendSync — In development.\n03. ARIS AI — Coming soon.\n04. SET DRIP — Storefront developed.',
    link: {
      label: 'View selected projects',
      href: '#work',
    },
  },
  {
    question: 'What is your professional experience?',
    pattern: /experience|internship|drip district|shopify|liquid/i,
    suggested: true,
    answer:
      'Sahil completed a three-month Shopify Web Development internship at Drip District from 18 May to 18 August 2026. His experience includes storefront development, responsive interfaces, website optimization and SEO.',
    link: {
      label: 'View professional experience',
      href: '#experience',
    },
  },
  {
    question: 'What is your education?',
    pattern: /education|college|school|university|bca|degree|graduation|hsc|ssc|pcm/i,
    suggested: true,
    answer:
      'Sahil is pursuing BCA specializing in Cloud Virtualization at D Y Patil International University, Pune, with expected graduation in May 2027.\n\nHe completed his 12th in Science (PCM) at Pemraj Sarda College and his 10th at Renuka English Medium School.',
    link: {
      label: 'View academic journey',
      href: '#education',
    },
  },
  {
    question: 'What certifications do you have?',
    pattern: /certificat|coursera|credential|michigan/i,
    answer:
      'Sahil has completed two Coursera certifications:\n\n• Introduction to Security Principles in Cloud Computing — Google Cloud.\n\n• Beyond the Sustainable Development Goals — University of Michigan.',
    link: {
      label: 'View certifications',
      href: '#certifications',
    },
  },
  {
    question: 'Can I download your résumé?',
    pattern: /resume|résumé|\bcv\b/i,
    answer:
      'Yes. You can download Sahil’s professional résumé using the Résumé button in the main navigation.',
    link: {
      label: 'Return to navigation',
      href: '#home',
    },
  },
  {
    question: 'Where can I find your GitHub?',
    pattern: /github|repositories|repository|source code/i,
    answer:
      'You can explore Sahil’s development work on his public GitHub profile.',
    link: {
      label: 'GitHub profile',
      href: 'https://github.com/S4HiL-Coder',
    },
  },
  {
    question: 'Where can I find your LinkedIn?',
    pattern: /linkedin/i,
    answer:
      'Connect with Sahil on LinkedIn for professional opportunities.',
    link: {
      label: 'LinkedIn profile',
      href: 'https://www.linkedin.com/in/sahilshah212006',
    },
  },
  {
    question: 'Are you available for hiring?',
    pattern: /hire|hiring|available|availability|job|employment|opportunit|contact|recruit/i,
    suggested: true,
    answer:
      'Sahil is open to internships, full-time opportunities and relevant technical roles, particularly AI & Automation, Full-Stack Development and Software Development.',
    link: {
      label: 'Contact Sahil',
      href: '#contact',
    },
  },
  {
    question: 'What are your technical skills?',
    pattern: /skills?|technolog|stack|programming|react|python|cloud|devops|developer|automation|frontend|full.stack|database|\bai\b/i,
    suggested: true,
    answer:
      'Sahil’s technical focus areas are:\n\n• AI & Automation\n• Full-Stack Development\n• Frontend Development\n• Cloud & DevOps\n• Software Engineering\n\nThese include demonstrated skills, academic exposure and ongoing learning.',
    link: {
      label: 'Explore technical capabilities',
      href: '#capabilities',
    },
  },
  {
    question: 'Who is Sahil?',
    pattern: /who|about|yourself|introduction/i,
    answer:
      'Sahil Mukesh Shah, professionally branded as S4HiL, is a BCA undergraduate and independent developer interested in AI, automation and full-stack applications.',
    link: {
      label: 'About Sahil',
      href: '#about',
    },
  },
  {
    question: 'Where are you located?',
    pattern: /location|located|city|pune|based/i,
    answer:
      'Sahil is based in Pune, Maharashtra, India.',
    link: {
      label: 'Get in touch',
      href: '#contact',
    },
  },
];

const fallback: Answer = {
  answer:
    'I can answer questions about Sahil’s projects, technical skills, education, experience, certifications and hiring availability. For anything more specific, please contact Sahil directly.',
  link: {
    label: 'Get in touch',
    href: '#contact',
  },
};

export function RecruiterAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatTurn[]>([]);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Focus assistant heading when opened */

  useEffect(() => {
    if (open) {
      headingRef.current?.focus();
    }
  }, [open]);

  /* Scroll to the newest message */

  useEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() => {
      const container = messagesRef.current;

      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [open, messages.length]);

  function closeAssistant() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  /* Append messages instead of replacing them */

  function ask(value: string) {
    const clean = value.trim();

    if (!clean) return;

    const exact = knowledge.find(
      (item) =>
        item.question.toLowerCase() ===
        clean.toLowerCase(),
    );

    const match =
      exact ??
      knowledge.find(
        (item) => item.pattern.test(clean),
      );

    const response = match ?? fallback;

    setMessages((previous) => [
      ...previous,
      {
        id: previous.length + 1,
        question: clean,
        response,
      },
    ]);

    setQuestion('');
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    ask(question);
    inputRef.current?.focus();
  }

  function clearChat() {
    setMessages([]);
    setQuestion('');

    if (messagesRef.current) {
      messagesRef.current.scrollTop = 0;
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>,
  ) {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      closeAssistant();
    }
  }

  return (
    <div
      className="recruiter-assistant"
      onKeyDown={handleKeyDown}
      data-lenis-prevent=""
    >
      {open && (
        <section
          id="recruiter-panel"
          className="recruiter-panel"
          aria-labelledby="recruiter-heading"
        >
          {/* Fixed header */}

          <header className="recruiter-header">
            <div className="recruiter-avatar">
              <Sparkles
                size={21}
                aria-hidden="true"
              />
            </div>

            <div className="recruiter-header-text">
              <h2
                ref={headingRef}
                tabIndex={-1}
                id="recruiter-heading"
              >
                Ask S4HiL
              </h2>

              <span>
                <i className="recruiter-online-dot" />
                Portfolio assistant
              </span>
            </div>

            {messages.length > 0 && (
              <button
                type="button"
                className="recruiter-icon-button"
                aria-label="Clear conversation"
                title="Clear conversation"
                onClick={clearChat}
              >
                <Trash2 size={17} />
              </button>
            )}

            <button
              type="button"
              className="recruiter-icon-button"
              aria-label="Close portfolio assistant"
              onClick={closeAssistant}
            >
              <X size={20} />
            </button>
          </header>

          {/* Independently scrollable chat */}

          <div
            className="recruiter-messages"
            ref={messagesRef}
            data-lenis-prevent=""
            tabIndex={0}
            role="region"
            aria-label="Conversation history"
          >
            <div className="recruiter-message">
              <span className="recruiter-message-name">
                S4HiL / ASSISTANT
              </span>

              <p>
                Hey! I'm Sahil's portfolio assistant.
                Ask me about his projects, skills,
                education, experience or hiring
                availability.
              </p>
            </div>

            {/* Suggested questions */}

            <div className="recruiter-suggestions">
              <span className="recruiter-small-label">
                SUGGESTED QUESTIONS
              </span>

              {knowledge
                .filter((item) => item.suggested)
                .map((item) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => ask(item.question)}
                  >
                    {item.question}

                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                    />
                  </button>
                ))}
            </div>

            {/* Complete conversation history */}

            <div
              className="recruiter-conversation"
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="Chat messages"
            >
              {messages.map((message) => (
                <div
                  className="recruiter-chat-turn"
                  key={message.id}
                >
                  <div className="recruiter-user-message">
                    <span className="recruiter-user-label">
                      YOU
                    </span>

                    {message.question}
                  </div>

                  <div className="recruiter-message">
                    <span className="recruiter-message-name">
                      S4HiL / ASSISTANT
                    </span>

                    <p>{message.response.answer}</p>

                    {message.response.link && (
                      <a
                        className="recruiter-response-link"
                        href={message.response.link.href}
                        target={
                          message.response.link.href.startsWith('https://')
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          message.response.link.href.startsWith('https://')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        onClick={() => setOpen(false)}
                      >
                        {message.response.link.label}

                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fixed bottom message input */}

          <form
            className="recruiter-form"
            onSubmit={handleSubmit}
          >
            <input
              ref={inputRef}
              type="text"
              value={question}
              maxLength={250}
              aria-label="Ask a portfolio question"
              placeholder="Ask about Sahil..."
              autoComplete="off"
              onChange={(event) =>
                setQuestion(event.target.value)
              }
            />

            <button
              type="submit"
              disabled={!question.trim()}
              aria-label="Send question"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="recruiter-disclaimer">
            Portfolio information · Rule-based assistant
          </div>
        </section>
      )}

      {/* Floating assistant toggle */}

      <button
        ref={toggleRef}
        type="button"
        className="recruiter-toggle"
        aria-expanded={open}
        aria-controls={
          open ? 'recruiter-panel' : undefined
        }
        onClick={() => {
          if (open) {
            closeAssistant();
          } else {
            setOpen(true);
          }
        }}
      >
        {open ? (
          <X size={21} aria-hidden="true" />
        ) : (
          <MessageCircle
            size={21}
            aria-hidden="true"
          />
        )}

        <span>
          {open ? 'Close' : 'Ask S4HiL'}
        </span>
      </button>
    </div>
  );
}
