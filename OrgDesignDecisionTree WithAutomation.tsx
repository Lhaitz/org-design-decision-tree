import React, { useState } from 'react';
import { ChevronRight, RotateCcw, CheckCircle2, AlertCircle, HelpCircle, Zap } from 'lucide-react';

export default function OrgDesignDecisionTree() {
  const [currentNode, setCurrentNode] = useState('start');
  const [path, setPath] = useState([]);

  const nodes = {
    start: {
      question: 'Role Evaluation: Do You Need This Role?',
      context: 'Backfill or new position under consideration',
      subtext: 'Automation → Consolidation → COE. This decision tree evaluates roles through the lens of automation first, then organizational efficiency.',
      type: 'decision',
      options: [
        { text: 'Backfill an existing role', next: 'backfill' },
        { text: 'Create a new role', next: 'newRole' }
      ],
      guidance: 'Start by clarifying: Are you replacing someone who left, or adding a new headcount?'
    },

    backfill: {
      question: 'Is this backfill truly needed?',
      context: 'Replacing departing staff member',
      type: 'decision',
      options: [
        { text: 'Yes—workload/business case is clear', next: 'automationQuestion' },
        { text: 'No—function can be eliminated', next: 'eliminated' },
        { text: 'Unclear—need to analyze first', next: 'analyzeGap' }
      ],
      guidance: 'Before backfilling, assess: Did the departing person carry redundant accountability? Is the work actually strategic?'
    },

    newRole: {
      question: 'Does the work exist today?',
      context: 'Adding headcount for a new capability',
      type: 'decision',
      options: [
        { text: 'Yes—being done by someone else (overstretched)', next: 'automationQuestion' },
        { text: 'No—this is a new capability gap', next: 'validateGap' },
        { text: 'Unclear', next: 'analyzeGap' }
      ],
      guidance: 'New roles are often created when existing roles are stretched too thin.'
    },

    analyzeGap: {
      question: 'Consolidate the Analysis',
      context: 'Before deciding on a new hire or backfill',
      type: 'guidance',
      guidance: 'Document: (1) Current workload owner(s), (2) Time allocation today, (3) Business case, (4) Criticality/strategic value, (5) Process characteristics (manual, repeatable, data-driven?).',
      next: 'automationQuestion',
      action: 'Once clarity is established, assess automation potential'
    },

    validateGap: {
      question: 'Validate the New Capability Gap',
      context: 'Confirming business case for new function',
      type: 'guidance',
      guidance: 'Before creating a role, validate: (1) Strategic importance, (2) Market/competitive need, (3) Current impact, (4) Cost-benefit. Also: Could this be delivered via automation/AI instead?',
      next: 'automationQuestion',
      action: 'Once validated, assess automation potential'
    },

    automationQuestion: {
      question: 'Can This Work Be Automated, Augmented, or Eliminated Through Technology?',
      context: 'THE AUTOMATION LENS—evaluate before consolidation',
      type: 'decision',
      options: [
        { text: 'YES—this is highly automatable', next: 'automationYes' },
        { text: 'PARTIAL—some work can be automated; rest needs human', next: 'automationPartial' },
        { text: 'NO—this requires human judgment/expertise', next: 'combineExisting' },
        { text: 'UNCLEAR—need to assess feasibility', next: 'automationUnclear' }
      ],
      guidance: 'Think broadly: RPA, AI, data analytics, workflow automation, self-service portals. Examples: Invoice processing (RPA), GL posting (automation), expense categorization (AI), compliance reporting (rules engine).'
    },

    automationYes: {
      question: 'Invest in Automation, Not Headcount',
      context: 'Work is highly automatable',
      type: 'outcome',
      recommendation: 'Eliminate the role and invest in automation/technology',
      bullets: [
        'Reduces ongoing headcount cost',
        'Improves speed and consistency',
        'Frees up human capacity for higher-value work',
        'Builds automation capability for future use',
        'Plan: upfront automation cost vs. 2-3 year payback'
      ],
      next: 'end',
      nextText: 'Proceed with automation business case'
    },

    automationPartial: {
      question: 'Hybrid: Automation + Reduced Headcount',
      context: 'Some work automatable; remainder requires human attention',
      type: 'mixed',
      recommendation: 'Automate the repeatable portion; downsize role or consolidate remainder',
      bullets: [
        'Automate high-volume, repeatable work first',
        'Reduce headcount or shift to higher-value work',
        'Example: AP team of 4 → 1 role + RPA for 70% of invoices',
        'Timeline: Automation first (3-6 months), then right-size headcount',
        'Avoid: Creating role, then automating later (wastes hiring cost)'
      ],
      next: 'combineExisting',
      guidance: 'Automate first; then consolidate what remains'
    },

    automationUnclear: {
      question: 'Assess Automation Feasibility',
      context: 'Evaluating whether this work can be automated',
      type: 'guidance',
      guidance: 'Ask: Is this high-volume, repeatable? Rule-based or judgment-based? What\'s the current process? Cost/benefit vs. 2-year salary? Can we wait 6 months to automate?\n\nIf automation is viable → pursue it. If too complex or low priority → evaluate consolidation/COE.',
      next: 'combineExisting',
      action: 'Once automation assessment complete, evaluate consolidation'
    },

    combineExisting: {
      question: 'Can this role be combined with an existing position?',
      context: 'Consolidation assessment (after automation screening)',
      type: 'decision',
      options: [
        { text: 'Yes—reasonable scope and skill overlap', next: 'combineYes' },
        { text: 'No—too much scope or skill gap', next: 'whyCombineNo' },
        { text: 'Partial—can combine some duties', next: 'partialCombine' }
      ],
      guidance: 'After automation: Could this role roll under an existing manager or peer role? Would it overload that person?'
    },

    combineYes: {
      question: 'Role Consolidation Recommended',
      context: 'Addresses span/layer efficiency',
      type: 'outcome',
      recommendation: 'Consolidate the duties into an existing role',
      bullets: [
        'Reduces headcount need',
        'Simplifies reporting and accountability',
        'Improves span/layer metrics',
        'May require title or comp adjustment'
      ],
      next: 'end',
      nextText: 'Document decision and proceed'
    },

    partialCombine: {
      question: 'Partial Consolidation + Shared Services Assessment',
      context: 'Some duties consolidated, remainder evaluated for COE',
      type: 'mixed',
      recommendation: 'Consolidate what you can; evaluate remainder for shared services.',
      next: 'coeQuestion',
      guidance: 'Combine the consolidated duties with the person who will own them. For the remaining work, ask: Is this best served centrally?'
    },

    whyCombineNo: {
      question: 'Why Can\'t You Combine This Role?',
      context: 'Document the constraints',
      type: 'decision',
      options: [
        { text: 'Scope would overload existing role (span issue)', next: 'spanIssue' },
        { text: 'Skill/functional mismatch', next: 'skillMismatch' },
        { text: 'Compliance/control requirement (SOD)', next: 'complianceNeed' },
        { text: 'Other reason', next: 'otherConstraint' }
      ],
      guidance: 'Understanding the constraint shapes whether the role centralizes or stays distributed.'
    },

    spanIssue: {
      question: 'Span & Layer Concern',
      context: 'Role cannot be combined due to workload constraints',
      type: 'guidance',
      guidance: 'This is valid. Should this be a separate role (managed span), or centralize to shared services to reduce distributed overhead?',
      next: 'coeQuestion'
    },

    skillMismatch: {
      question: 'Functional Excellence / Skill Mismatch',
      context: 'Role requires specialized expertise not in combined home',
      type: 'guidance',
      guidance: 'This often indicates the role belongs in a Center of Excellence. Proceed to COE evaluation.',
      next: 'coeQuestion'
    },

    complianceNeed: {
      question: 'Compliance / Control Requirement',
      context: 'Role cannot be combined due to segregation of duties',
      type: 'guidance',
      guidance: 'Document the specific control requirement. Confirm with your control owner (audit, compliance).',
      next: 'coeQuestion'
    },

    otherConstraint: {
      question: 'Document the Constraint',
      context: 'Special circumstance preventing consolidation',
      type: 'guidance',
      guidance: 'Clearly articulate the reason. Use this to guide whether the role stays distributed or moves to shared services.',
      next: 'coeQuestion'
    },

    coeQuestion: {
      question: 'Should This Centralize to Shared Services / COE?',
      context: 'Evaluate centralization potential',
      type: 'decision',
      options: [
        { text: 'Yes—shared service or best-in-class function', next: 'coeYes' },
        { text: 'No—needs to stay embedded in business unit', next: 'coeNo' },
        { text: 'Unsure—help me think through this', next: 'coeUnsure' }
      ],
      guidance: 'Ask: Repeatable work? Scalable? Requires specialization? Would centralizing improve quality?'
    },

    coeUnsure: {
      question: 'COE Suitability Assessment',
      context: 'Evaluating centralization fit',
      type: 'guidance',
      guidance: 'Consider: Repeatability? Scalability? Specialization value? Control benefit? If mostly yes, proceed to COE. If mostly no, stay embedded.',
      next: 'coeQuestion'
    },

    coeYes: {
      question: 'Centralize to Shared Services / COE',
      context: 'Role evaluation for centralization',
      type: 'decision',
      options: [
        { text: 'COE model already exists', next: 'coeExists' },
        { text: 'No COE model yet', next: 'coeNew' }
      ],
      guidance: 'Does a COE already exist? If yes, assign to it. If no, is there enough volume (3+ roles) to justify building one?'
    },

    coeExists: {
      question: 'Assign to Existing COE',
      context: 'Role assignment to established shared services',
      type: 'outcome',
      recommendation: 'Assign the role to the existing COE / shared services team',
      bullets: [
        'Centralizes expertise and consistency',
        'Reduces distributed overhead',
        'Improves quality and control',
        'May require SLA / embedded partner model'
      ],
      next: 'validateOutcome',
      nextText: 'Validate span/layer impact'
    },

    coeNew: {
      question: 'Build New COE Model?',
      context: 'Considering center of excellence establishment',
      type: 'decision',
      options: [
        { text: 'Yes—multiple roles belong in a COE', next: 'buildCoeYes' },
        { text: 'No—not enough volume to justify', next: 'stayEmbedded' }
      ],
      guidance: 'COE justified when: (a) 3+ roles fit, (b) Coordination savings offset setup cost, (c) Leadership commitment exists.'
    },

    buildCoeYes: {
      question: 'Establish COE / Shared Services',
      context: 'Creating new shared services structure',
      type: 'outcome',
      recommendation: 'Build the COE with clear mandate, governance, and SLAs',
      bullets: [
        'Define COE scope and functions',
        'Establish governance',
        'Set SLAs for responsiveness',
        'Plan transition of existing roles',
        'Empower COE leader'
      ],
      next: 'validateOutcome',
      nextText: 'Review organizational design'
    },

    stayEmbedded: {
      question: 'Role Stays Embedded (Distributed)',
      context: 'Role remains within business unit',
      type: 'outcome',
      recommendation: 'Keep this role as a standalone, embedded position',
      bullets: [
        'Ensure span of control is manageable',
        'Evaluate consistency within function',
        'Consider informal COE / community of practice',
        'Document business case for distributed model'
      ],
      next: 'validateOutcome',
      nextText: 'Review organizational design'
    },

    coeNo: {
      question: 'Role Stays Embedded (Business-Unit Specific)',
      context: 'Centralization not appropriate',
      type: 'outcome',
      recommendation: 'This role remains embedded because it requires deep business context.',
      bullets: [
        'Reports to business unit leadership',
        'Maintain functional alignment to relevant COE if exists',
        'Evaluate span of control at manager level',
        'Document why it cannot centralize'
      ],
      next: 'validateOutcome',
      nextText: 'Review organizational design'
    },

    validateOutcome: {
      question: 'Organizational Design Validation',
      context: 'Final review before implementation',
      type: 'decision',
      options: [
        { text: 'This improves efficiency (automation/span/layer) ✓', next: 'approved' },
        { text: 'This increases spans or layers ✗', next: 'rethink' },
        { text: 'This is neutral / trade-off', next: 'tradeoff' }
      ],
      guidance: 'Does this improve efficiency? Support automation? Reduce spans? Simplify layers? If not, reconsider.'
    },

    approved: {
      question: 'Organizational Design Decision Approved',
      context: 'Role placement determined',
      type: 'outcome',
      recommendation: 'This role placement supports organizational efficiency.',
      bullets: [
        'Aligns with automation strategy',
        'Improves span/layer metrics',
        'Aligns with COE utilization strategy',
        'Ready for implementation'
      ],
      next: 'end',
      nextText: 'Proceed with implementation'
    },

    rethink: {
      question: 'Reconsider the Approach',
      context: 'Decision adds complexity or inefficiency',
      type: 'guidance',
      guidance: 'This decision creates inefficiency. Reconsider: Can you automate more? Consolidate further? Different span model? Different COE assignment?',
      next: 'start'
    },

    tradeoff: {
      question: 'Trade-Off Decision',
      context: 'Neutral span/layer impact but other benefits',
      type: 'outcome',
      recommendation: 'This is a trade-off. Ensure business case justifies organizational complexity.',
      bullets: [
        'Document the trade-off rationale',
        'Confirm leadership alignment',
        'Plan for monitoring and adjustment'
      ],
      next: 'end',
      nextText: 'Proceed'
    },

    eliminated: {
      question: 'Role Elimination Recommended',
      context: 'Work can be redistributed or eliminated',
      type: 'outcome',
      recommendation: 'This role is not needed.',
      bullets: [
        'Reduces headcount',
        'Simplifies organizational structure',
        'Improves span/layer metrics',
        'Plan for transition and reskilling'
      ],
      next: 'end',
      nextText: 'Proceed with transition plan'
    },

    end: {
      question: 'Decision Complete',
      type: 'end',
      message: 'Your organizational design decision has been documented. Priority: Automate → Consolidate → Centralize.'
    }
  };

  const handleNavigate = (next) => {
    setPath([...path, currentNode]);
    setCurrentNode(next);
  };

  const handleReset = () => {
    setCurrentNode('start');
    setPath([]);
  };

  const handleBack = () => {
    if (path.length > 0) {
      const newPath = path.slice(0, -1);
      setCurrentNode(path[path.length - 1]);
      setPath(newPath);
    }
  };

  const node = nodes[currentNode];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="border-b border-slate-200 bg-white sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Org Design Decision Tree</h1>
              <p className="text-sm text-slate-600 mt-1">Automation → Consolidation → COE utilization</p>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8 flex items-center gap-2">
          {currentNode === 'automationQuestion' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-sm font-bold border-2 border-yellow-400">
              <Zap size={16} /> 🔑 CRITICAL GATE
            </span>
          )}
          {node.type === 'decision' && currentNode !== 'automationQuestion' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-200">
              <HelpCircle size={14} /> Decision Point
            </span>
          )}
          {node.type === 'outcome' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-medium border border-green-200">
              <CheckCircle2 size={14} /> Recommendation
            </span>
          )}
          {node.type === 'guidance' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-sm font-medium border border-amber-200">
              <AlertCircle size={14} /> Guidance
            </span>
          )}
          {node.type === 'mixed' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-sm font-medium border border-purple-200">
              <HelpCircle size={14} /> Mixed Decision
            </span>
          )}
          {node.type === 'end' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium border border-slate-200">
              <CheckCircle2 size={14} /> Complete
            </span>
          )}
        </div>

        <h2 className="text-3xl font-bold text-slate-900 mb-2">{node.question}</h2>
        {node.context && <p className="text-slate-600 mb-6">{node.context}</p>}

        {currentNode === 'automationQuestion' && (
          <div className="bg-yellow-50 border-2 border-yellow-300 p-5 rounded-lg mb-8">
            <p className="text-yellow-900 font-semibold mb-2">🔑 This is the critical gate:</p>
            <p className="text-yellow-800">Before you hire, consolidate, or centralize—ask if you can automate. Automation is often cheaper, faster, and more scalable than headcount.</p>
          </div>
        )}

        {node.guidance && !node.type?.includes('decision') && (
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-lg mb-8">
            <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">{node.guidance}</p>
          </div>
        )}

        {node.type === 'decision' && node.guidance && currentNode !== 'automationQuestion' && (
          <p className="text-slate-700 mb-6 italic border-l-2 border-slate-300 pl-4">{node.guidance}</p>
        )}

        {node.type === 'decision' && node.guidance && currentNode === 'automationQuestion' && (
          <p className="text-slate-700 mb-6 border-l-2 border-yellow-300 pl-4 bg-yellow-50 py-3 px-3 rounded">{node.guidance}</p>
        )}

        {node.recommendation && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-6 rounded-lg mb-8">
            <p className="font-semibold text-green-900 mb-4">{node.recommendation}</p>
            {node.bullets && (
              <ul className="space-y-2">
                {node.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-800">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {node.message && (
          <div className="bg-slate-100 border border-slate-300 p-6 rounded-lg mb-8 text-slate-800 text-center">
            <p className="font-semibold">{node.message}</p>
          </div>
        )}

        <div className="space-y-3 mb-12">
          {node.options?.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleNavigate(option.next)}
              className="w-full group flex items-center justify-between p-4 bg-white border-2 border-slate-300 hover:border-blue-400 hover:bg-blue-50 rounded-lg transition-all duration-200 text-left"
            >
              <span className="font-medium text-slate-900 group-hover:text-blue-900">{option.text}</span>
              <ChevronRight className="text-slate-400 group-hover:text-blue-600 flex-shrink-0" size={20} />
            </button>
          ))}
        </div>

        {node.next && !node.options && (
          <button
            onClick={() => handleNavigate(node.next)}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors mb-6"
          >
            {node.action || node.nextText || 'Continue'}
          </button>
        )}

        <div className="flex gap-3 justify-between items-center pt-6 border-t border-slate-200">
          <button
            onClick={handleBack}
            disabled={path.length === 0}
            className="px-4 py-2 text-slate-700 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            ← Back
          </button>
          <div className="text-sm text-slate-600">Step {path.length + 1}</div>
          <button
            onClick={handleReset}
            className="px-4 py-2 text-slate-700 hover:text-slate-900 font-medium"
          >
            Start Over →
          </button>
        </div>
      </div>
    </div>
  );
}
