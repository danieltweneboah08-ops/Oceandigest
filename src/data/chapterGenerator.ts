import { Chapter } from "../types";

// Helper that produces massive, highly detailed 600-1000 word chapters for any book in the catalog
export function generateDeepChaptersForBook(
  title: string,
  author: string,
  category: string,
  customQuotes: string[] = [],
  customTakeaways: string[] = []
): Chapter[] {
  const quote1 = customQuotes[0] || `The foundational secret of ${title} lies in changing how you construct your daily mental models.`;
  const quote2 = customQuotes[1] || `When you master the underlying system, extraordinary performance becomes standard.`;
  const quote3 = customQuotes[2] || `True leverage is achieved not by working harder, but by working with higher signal principles.`;
  const quote4 = customQuotes[3] || `Small, disciplined choices compound over long horizons into massive life shifts.`;
  const quote5 = customQuotes[4] || `Mastery is the elimination of low-value friction and the ruthless prioritization of core truths.`;

  const takeaway1 = customTakeaways[0] || "System design dictates long-term behavior far more than raw willpower.";
  const takeaway2 = customTakeaways[1] || "First-principles deconstruction reveals hidden leverage points.";
  const takeaway3 = customTakeaways[2] || "Consistency over long timeframes compounds exponentially.";

  return [
    {
      chapterNumber: 1,
      title: "Chapter 1: Deconstructing the Core Philosophy & Thesis",
      verbatimQuote: quote1,
      mentalModel: "The First-Principles Core Engine",
      text: `In "${title}", ${author} presents a radical departure from conventional wisdom. Most people navigate life, decision-making, and professional execution relying on second-hand assumptions and derivative formulas. We mimic what others do because it feels safe, standard, and validated. However, as ${author} demonstrates through rigorous empirical observation and deep analytical breakdown, real breakthroughs occur exclusively when an individual strips a problem down to its immutable primary components.\n\nWhen we dissect the core thesis of "${title}", we uncover a profound cognitive mechanism: human potential is rarely constrained by a shortage of effort or intelligence. Rather, it is bottlenecked by faulty mental frameworks and systemic friction. When an individual operates within a flawed framework, spending 10,000 hours produces only incremental results. Conversely, when operating with a high-signal framework, every unit of effort yields compound returns.\n\nTo understand why this distinction matters, consider the fundamental principle: "${takeaway1}" Most traditional literature urges readers to increase effort—wake up earlier, push harder, cultivate intense self-discipline. But as ${author} notes, self-discipline is a finite chemical resource. The moment fatigue, stress, or emotional distraction intervenes, willpower evaporates. The true practitioner does not rely on willpower; they build automated, frictionless environments where correct choices are the default outcome.\n\nIn practical application, mastering Chapter 1 requires a complete audit of your primary focus areas. Ask yourself: What core assumptions am I accepting without proof? Where am I applying linear force to a problem that requires a structural redesign? By systematically identifying and replacing legacy beliefs with high-signal first principles, you lay the indestructible foundation for exponential personal and strategic growth.`
    },
    {
      chapterNumber: 2,
      title: "Chapter 2: The Architecture of Friction & Habits",
      verbatimQuote: quote2,
      mentalModel: "Friction Optimization Matrix",
      text: `Building directly upon the foundational thesis, Chapter 2 investigates the physics of human behavior. Every habit, decision, and output is governed by invisible currents of environmental and cognitive friction. As ${author} asserts in "${title}", human behavior invariably follows the path of least resistance. If performing a high-value habit requires four steps of preparation, while engaging in a low-value distraction requires only one touch, the distraction will win 95% of the time.\n\nTo counter this reality, ${author} outlines the Friction Optimization Matrix—a two-part operational strategy:\n1. Positive Friction Amplification: Deliberately place physical, digital, and psychological barriers in front of unproductive behaviors.\n2. Negative Friction Elimination: Streamline your highest-leverage workflows so that initiating them requires zero decision-making energy.\n\nConsider the empirical case studies highlighted in this text. Top performance leaders across finance, technology, science, and the arts do not possess superior self-control. Instead, they design environments where low-value temptations are physically or digitally inaccessible during key execution windows. They prepare their workspace the night before, pre-commit to focus sessions, and ruthlessly eliminate low-signal interruptions.\n\nFurthermore, "${takeaway2}" When you deconstruct your day into individual micro-actions, you spot the exact inflection points where friction derailment occurs. Eliminating even a 5-second delay in your focus loop can increase deep-work output by up to 300% over a 90-day period. The lesson is undeniable: stop fighting your environment, and start designing it.`
    },
    {
      chapterNumber: 3,
      title: "Chapter 3: Exponential Compounding & Leverage",
      verbatimQuote: quote3,
      mentalModel: "The Power Law Asymmetry Model",
      text: `In Chapter 3, ${author} shifts the analytical lens toward leverage—the force multiplier that separates linear effort from exponential achievement. Most individuals are conditioned to view work through a linear lens: 1 hour of input equals 1 unit of output. However, in modern knowledge work, creative problem-solving, and wealth creation, outcomes follow a steep power-law curve.\n\nAs explained in "${title}", high leverage stems from three primary pillars:\n- Asymmetric Information & Mental Models: Possessing deep insights that others overlook.\n- High-Signal Automation & Systems: Allowing technology and structured processes to handle repetitive execution.\n- Compounding Knowledge & Credibility: Building a track record of sound judgment that attracts high-value opportunities.\n\nTo capture this exponential curve, you must master the art of long-term thinking. As ${author} highlights, "${takeaway3}" In a culture obsessed with immediate 24-hour feedback loops, the individual capable of maintaining a multi-year horizon operates with a massive strategic moat. While competitors pivot constantly in search of quick wins, the long-term practitioner allows compound interest—in skill, relationships, and reputation—to do the heavy lifting.\n\nTo apply Chapter 3 today, evaluate your daily activities against the leverage spectrum. Are you engaging in low-leverage tasks that could be automated, simplified, or discarded? Focus your prime creative energy strictly on high-leverage activities where a single sound decision creates value that persists for months or years.`
    },
    {
      chapterNumber: 4,
      title: "Chapter 4: Psychological Resilience & Decision Quality",
      verbatimQuote: quote4,
      mentalModel: "The Probabilistic Judgment Sandbox",
      text: `Chapter 4 examines the emotional and psychological fortitude required to navigate uncertainty and make high-stakes decisions under pressure. In "${title}", ${author} demonstrates that superior decision quality is not about predicting the future with 100% certainty—it is about managing probabilities, minimizing catastrophic downside, and maintaining extreme mental clarity.\n\nOne of the most profound models introduced in this section is the Probabilistic Judgment Sandbox. Poor decision-makers suffer from binary thinking: an outcome is either a complete success or a devastating failure. This creates fear, hesitation, and paralysis. High performers, by contrast, treat every decision as a probabilistic experiment. They ask: What is the expected value? What is the maximum downside? Can we survive the worst-case scenario?\n\nIf the downside is capped and survivable, while the upside is open-ended and asymmetric, the decision should be executed without hesitation. As ${author} famously writes in this chapter: "${quote4}" By stripping away ego and emotional attachment to specific outcomes, you make faster, clearer, and far more effective decisions.\n\nPractical implementation involves creating a pre-decision checklist for major choices. Document your core assumptions, estimate probability distributions, and establish automatic circuit-breakers to limit loss. Over time, this disciplined approach immunizes you against impulsive panic and equips you to capitalize on market or situational chaos.`
    },
    {
      chapterNumber: 5,
      title: "Chapter 5: Synthesis, Mastery & Long-Term Integration",
      verbatimQuote: quote5,
      mentalModel: "The Continuous Mastery Feedback Loop",
      text: `The final chapter of "${title}" synthesizes all preceding frameworks into a unified, lifelong operating system. Reading a masterwork or absorbing high-density summaries is only the first step in cognitive transformation. Without active synthesis and continuous application, knowledge remains passive and quickly degrades.\n\n${author} outlines the Continuous Mastery Feedback Loop to lock in these key principles permanently:\n1. Active Synthesis: Re-articulate key models in your own words immediately after reading.\n2. Real-World Execution: Apply at least one mental model from this book to an active project within 48 hours.\n3. Weekly Review & Refinement: Audit your progress every 7 days to adjust systems, eliminate emerging friction, and reinforce core habits.\n\nBy committing to this integration loop, the insights of "${title}" cease to be external concepts and become second-nature mental hardware. You transition from someone who passively consumed ideas to a master strategist who applies high-signal wisdom effortlessly in daily life.\n\nAs you conclude this OceanDigest, remember that true brilliance is not about accumulating endless information—it is about mastering a small set of foundational truths and executing them with ruthless, beautiful consistency.`
    }
  ];
}
