import React, { useState, useEffect } from 'react';
import { ClipboardList, Send, CheckCircle2, History, Sparkles, FileText, ChevronUp, ChevronDown } from 'lucide-react';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000/api';

const ASSESSMENT_SUITES = {
  'ADL Assessment (3-Point)': {
    scaleType: '3-point',
    options: [
      { score: 0, label: '0 - Unable', color: 'hover:bg-red-50 hover:text-red-700 hover:border-red-300', active: 'bg-red-600 text-white border-red-600 shadow-md ring-2 ring-red-200' },
      { score: 1, label: '1 - Prompted', color: 'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300', active: 'bg-amber-500 text-white border-amber-500 shadow-md ring-2 ring-amber-200' },
      { score: 2, label: '2 - Independent', color: 'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300', active: 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-200' }
    ],
    domains: {
      'Brushing': [
        '1. Identification and holding brush on hands',
        '2. Use toothpaste or tooth powder brushes teeth',
        '3. Begins brushing and hand movements for cleaning teeth',
        '4. Gargling / spitting / rinsing'
      ],
      'Bathing': [
        '5. Baths independently',
        '6. Soaps and rinses face',
        '7. Dries entire body with towel after bath',
        '8. Washes, rinses and dries hair'
      ],
      'Grooming': [
        '9. Apply face powder / grooming face',
        '10. Combs hair including oiling',
        '11. Blows nose, wipes drooling using handkerchief',
        '12. Clean ears, using cotton buds or cloths',
        '13. Maintain self clean, odour-free and groomed'
      ],
      'Toileting': [
        '14. Going to the toilet independently',
        '15. Goes to the toilet when reminded',
        '16. Indicates by gestures / words when needed use the toilet',
        '17. Bowel control giving time enough to reach toilet after indication',
        '18. Removes clothing before sitting on toilet',
        '19. Sit on toilet for 30 sec',
        '20. Eliminates when sit on toilet bowel / bladder',
        '21. Flushes toilet after use',
        '22. Cleans self using water after elimination',
        '23. Close door of toilet for normal privacy'
      ],
      'Dressing': [
        '24. Replace clothing before leaving toilet',
        '25. Has bladder / bowel control during nights',
        '26. Washes and dries after toileting',
        '27. Dress self completely',
        '28. Offers little or no resistance while being dressed/undressed',
        '29. Extends or withdraws arms/legs as required while dressing',
        '30. Button / unbutton shirt / blouse / skirt',
        '31. Puts on dresses',
        '32. Zipping / unzipping',
        '33. Puts on underpants / removes underpants',
        '34. Wearing / removing ties, jewellery, belt self',
        '35. Puts shoes / socks on correct feet',
        '36. Ties bow knot with shoe lace',
        '37. Selecting dresses appropriate for season',
        '38. Choosing dress in correct size during shopping'
      ],
      'Eating': [
        '39. Feeding independently',
        '40. Mixtures food and eats with little/no spilling',
        '41. Eats food such as idly, dosa, poori using fingers for bites',
        '42. Uses spoon or hand to pick up and eat mixed foods',
        '43. Bites required amount of food items',
        '44. Chews solid food',
        '45. Swallows soft foods that do not require chewing',
        '46. Drinks without spilling',
        '47. Picks up a filled glass and drinks without spilling',
        '48. After eating, takes empty plates to trash can/wash basin',
        '49. While eating, politely asks for food to be passed',
        '50. Before and after having foods, washes hands and dries',
        '51. Choosing food for his/her own choice'
      ]
    }
  },

  'Academic Assessment (3-Point)': {
    scaleType: '3-point',
    options: [
      { score: 0, label: '0 - Unable', color: 'hover:bg-red-50 hover:text-red-700 hover:border-red-300', active: 'bg-red-600 text-white border-red-600 shadow-md' },
      { score: 1, label: '1 - Prompted', color: 'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300', active: 'bg-amber-500 text-white border-amber-500 shadow-md' },
      { score: 2, label: '2 - Independent', color: 'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300', active: 'bg-emerald-600 text-white border-emerald-600 shadow-md' }
    ],
    domains: {
      'Writing Skills': [
        '1. Grasps Chalks, Pencil, Crayons',
        '2. Scribbles with Pencil/Crayons',
        '3. Colours within given Diagram',
        '4. Joins Dots to form lines',
        '5. Traces given diagram',
        '6. Copies pencil lines (1, -, /)',
        '7. Traces circles and semi circles',
        '8. Traces geometric shapes',
        '9. Copies given figure',
        '10. Writes alphabet',
        '11. Two letter words',
        '12. Three letter words',
        '13. Copies name',
        '14. Writes address and phone number',
        '15. Copies paragraph readably with punctuation',
        '16. Writes dictated functional words',
        '17. Writes short dictated sentences',
        '18. Answers questions after reading paragraph',
        '19. Writes 5-line paragraph on topic',
        '20. Writes letter',
        '21. Fills application form'
      ],
      'Reading Skills': [
        '1. Looks at object when seated',
        '2. Turns book pages one at a time',
        '3. Matches 3D pictures with objects',
        '4. Sorts objects of 3 shapes',
        '5. Identifies primary colors',
        '6. Sorts pictures into categories',
        '7. Reads 3 letter words',
        '8. Arranges 5 jumbled story pictures',
        '9. Obeys functional signs (Stop, Exit, Push)',
        '10. Reads 2-word phrases',
        '11. Identifies cost from price tags',
        '12. Reads aloud 5-word sentences',
        '13. Reads sentence & answers questions',
        '14. Reads 5-line paragraph & answers questions',
        '15. Uses menu card at restaurant',
        '16. Reads story to others',
        '17. Reads books/newspapers for entertainment',
        '18. Reads story silently & states main idea',
        '19. Reads cooking recipe',
        '20. Follows written directions to assemble'
      ],
      'Numbers & Math': [
        '21. Orders objects by lining up/stacking',
        '22. Differentiates "more" vs "less"',
        '23. Separates 1 object upon request',
        '24. Points to "big / small"',
        '25. Points to "short / long / tall"',
        '26. Chooses objects up to 5',
        '27. Chooses objects up to 10',
        '28. Names number symbols 1 through 10',
        '29. Follows ordinal numbers (1st, 2nd, 3rd)',
        '30. Writes numbers 1 through 10',
        '31. Counts from 10 to 20',
        '32. Matches numbers 1-100 with objects',
        '33. Does single-digit 3-line addition',
        '34. Adds numbers with sums up to 10',
        '35. Subtracts single digit numbers',
        '36. 2-digit addition with carry over',
        '37. 2-digit subtraction with borrowing',
        '38. Does 2-operation calculations in shopping',
        '39. Recites multiplication tables 5 and 10',
        '40. Uses basic calculator'
      ],
      'Money & Time': [
        '41. Sorts coins from metal objects',
        '42. Selects rupee note from paper objects',
        '44. Uses money to buy items',
        '45. Identifies Rs 10, 20, 50, 100 notes',
        '46. Rank orders currency by value',
        '50. Exchanges mixed coins for Re 1/-',
        '51. Exchanges mixed coins for Rs 5/-',
        '52. Uses money for automated machines',
        '53. Exchanges mixed currency for Rs 50/-',
        '54. Saves money for purchase',
        '55. Counts change for Rs 5/- or less',
        '56. Gives adequate money up to Rs 20/-',
        '57. Counts change up to Rs 50/-',
        '58. Counts change up to Rs 100/-',
        '59. Compares cheap vs expensive prices',
        '60. Saves money in bank account',
        '61. Associates time of day with meal/bedtime',
        '62. Responds to "Now", "Later", "Wait"',
        '63. Answers morning/afternoon/night',
        '64. States own age',
        '65. Differentiates yesterday, today, tomorrow',
        '66. Names 7 days of week',
        '67. Answers current day and date',
        '68. Identifies clock hands and numbers',
        '69. Names 12 months of year',
        '70. Answers current month and year',
        '72. Identifies seasons of year',
        '74. Tells time by hour on analog clock',
        '76. Tells time by 30 minutes',
        '78. Meets scheduled bus on time',
        '80. Arrives on time for appointments'
      ]
    }
  },

  'Indian Functional BADL (5-Point Scale)': {
    scaleType: '5-point',
    options: [
      { score: 1, label: 'L1 - Severe Assist', color: 'hover:bg-red-50 hover:text-red-700', active: 'bg-red-600 text-white' },
      { score: 2, label: 'L2 - Major Assist', color: 'hover:bg-orange-50 hover:text-orange-700', active: 'bg-orange-500 text-white' },
      { score: 3, label: 'L3 - Mod Assist', color: 'hover:bg-amber-50 hover:text-amber-700', active: 'bg-amber-500 text-white' },
      { score: 4, label: 'L4 - Min Assist', color: 'hover:bg-blue-50 hover:text-blue-700', active: 'bg-blue-600 text-white' },
      { score: 5, label: 'L5 - Independent', color: 'hover:bg-emerald-50 hover:text-emerald-700', active: 'bg-emerald-600 text-white' }
    ],
    domains: {
      'Eating Practice': [
        '1a. Washing hands before and after food',
        '1b. Eat in preferred location',
        '1c. Use suitable utensils (plate/spoon/glass)',
        '1d. Serve food by self',
        '1e. Mixing food using hands/spoon',
        '1f. Bring food to mouth',
        '1g. Eat varying food consistencies',
        '1h. Consume liquid food of varying viscosity',
        '1i. Complete meal within 30 minutes',
        '1j. Oral care rinsing/gargling after food'
      ],
      'Bathing & Toileting': [
        '2a. Turn on/off tap or shower',
        '2b. Mix hot/cold water for temperature',
        '2c. Bath in preferred location (bathroom/well)',
        '2d. Bath in position (sitting/standing)',
        '2e. Scrub body with soap',
        '2f. Wash hair with shampoo',
        '2g. Dry body using towel',
        '3a. Undressing lower body for toilet',
        '3b. Squat on Indian toilet or commode',
        '3c. Perineal hygiene cleaning',
        '3d. Wash hands/feet after toilet',
        '3e. Use sanitary napkins during menses',
        '3f. Control of bowel/bladder during urgency'
      ],
      'Washing & Grooming': [
        '4a-f. Oral care (brushing, toothpaste, tongue cleaner)',
        '5a-c. Hand washing (wetting, soaping, rinsing, drying)',
        '6a-c. Feet washing (wetting, soaping, drying)',
        '7a-d. Face washing & drying',
        '8a-d. Nail trimming and disposal',
        '9a-f. Facial shaving & aftershave application',
        '10a-c. Body hair shaving/trimming',
        '11a-f. Hair grooming (combing, oiling, styling)',
        '12a-c. Female & Male cosmetic application',
        '13a-d. Wearing Indian ornaments, watch, belt',
        '14a. Application of face masks/turmeric unguents',
        '15a-f. BADL Transfers (squatting, 20-50m indoor, stairs)',
        '16a-f. Indian Clothing Recognition (Dhoti, Saree, Salwar)'
      ]
    }
  },

  'Physio Diagnostics (5-Point Scale)': {
    scaleType: '5-point',
    options: [
      { score: 1, label: 'L1 - Severe', color: 'hover:bg-red-50 hover:text-red-700', active: 'bg-red-600 text-white' },
      { score: 2, label: 'L2 - High Assist', color: 'hover:bg-orange-50 hover:text-orange-700', active: 'bg-orange-500 text-white' },
      { score: 3, label: 'L3 - Moderate', color: 'hover:bg-amber-50 hover:text-amber-700', active: 'bg-amber-500 text-white' },
      { score: 4, label: 'L4 - Mild Assist', color: 'hover:bg-blue-50 hover:text-blue-700', active: 'bg-blue-600 text-white' },
      { score: 5, label: 'L5 - Normal', color: 'hover:bg-emerald-50 hover:text-emerald-700', active: 'bg-emerald-600 text-white' }
    ],
    domains: {
      'Tone, Strength & Balance': [
        'Ashworth Muscle Tone Scale Evaluation',
        'Manual Muscle Testing (MMT) Strength',
        'Postural Alignment (Kyphosis/Lordosis/Scoliosis)',
        'Bony Deformity Screen (Genu Valgum/Varum/Equinus)',
        'Standing Balance independently',
        'Reaching forward while standing',
        'Pick up object from floor from standing position',
        'Turn 360 degrees without loss of balance',
        'Standing on single leg balance',
        'Finger to nose coordination test',
        'Rapid hand tapping coordination'
      ],
      'Range of Motion': [
        'Shoulder Flexion/Extension/Abduction (Right & Left)',
        'Elbow Flexion/Extension (Right & Left)',
        'Wrist Flexion/Extension (Right & Left)',
        'Hip Flexion/Extension/Abduction (Right & Left)',
        'Knee Flexion/Extension (Right & Left)',
        'Ankle Dorsiflexion & Plantar Flexion (Right & Left)'
      ],
      'Motor Milestones': [
        '0-3 Mo: Head control, supine-prone, sound tracking',
        '4-6 Mo: Rolling tummy to back, sitting with support',
        '7-12 Mo: Crawling, scooting, pulling to stand, pincer grasp',
        '1-5 Yr: Dynamic balance, walking forward/backward',
        '1-5 Yr: Running, stair climbing, ball kicking, tip-toe standing'
      ]
    }
  },

  'Speech & Language Assessment': {
    scaleType: '3-point',
    options: [
      { score: 0, label: '0 - Inadequate', color: 'hover:bg-red-50 hover:text-red-700', active: 'bg-red-600 text-white' },
      { score: 1, label: '1 - Emerging', color: 'hover:bg-amber-50 hover:text-amber-700', active: 'bg-amber-500 text-white' },
      { score: 2, label: '2 - Mastered', color: 'hover:bg-emerald-50 hover:text-emerald-700', active: 'bg-emerald-600 text-white' }
    ],
    domains: {
      'Oromotor & Expression': [
        'Oromotor: Tongue/lip strengthening, jaw movement, chewing, blowing, sucking',
        'Pre-Linguistic: Attention span, eye contact, sitting tolerance, imitation',
        'Functional Comm: Greetings, name response, commands, vocalization',
        'Lexicals: Body parts, family, fruits, veggies, colors, shapes, numbers, animals',
        'Concepts: Opposites, gender, body part functions, odd one out, emotions',
        'W.H. Questions: What, Where, Why, Who, When, Which',
        'MLU: 1 word, 2-3 words, phrases, sentences, narration',
        'Cognition: Math skills, logical thinking, puzzles, problem solving',
        'AAC Non-Verbal: Pointing, gestures, PECS picture exchange, sign language',
        'Hearing Impairment: Sound localization, discrimination, Ling six sounds'
      ]
    }
  },

  'IEP Rehabilitation Goals': {
    scaleType: '3-point',
    options: [
      { score: 0, label: '0 - Not Achieved', color: 'hover:bg-red-50 hover:text-red-700', active: 'bg-red-600 text-white' },
      { score: 1, label: '1 - In Progress', color: 'hover:bg-amber-50 hover:text-amber-700', active: 'bg-amber-500 text-white' },
      { score: 2, label: '2 - Goal Mastered', color: 'hover:bg-emerald-50 hover:text-emerald-700', active: 'bg-emerald-600 text-white' }
    ],
    domains: {
      '3-Month & Next Goals': [
        '1. Holding brush and applying toothpaste',
        '2. Brushing motions and mouth rinsing/gargling',
        '3. Bathing independently and drying body with towel',
        '4. Writing: Pencil grip, line tracing, alphabet formation',
        '5. Reading: Matching pictures, reading 2-3 letter words',
        '6. Numbers: Counting 1-20, identifying number symbols',
        '7. Money & Time: Currency note recognition, days of week',
        '8. Soaps and rinses face independently',
        '9. Washes, rinses, and dries hair',
        '10. Single-digit addition and subtraction in shopping',
        '11. Independent toilet transfers and hygiene',
        '12. 6-Month Planned Goals Review & Remarks'
      ]
    }
  }
};

export default function ParentFeedback() {
  const [selectedSuite, setSelectedSuite] = useState('ADL Assessment (3-Point)');
  const [selectedDomain, setSelectedDomain] = useState('Brushing');
  const [scores, setScores] = useState({});
  const [notes, setNotes] = useState('');
  const [feedbackHistory, setFeedbackHistory] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showLogs, setShowLogs] = useState(true);

  const activeSuite = ASSESSMENT_SUITES[selectedSuite];

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback`);
      if (res.ok) setFeedbackHistory(await res.json());
    } catch (err) {
      console.error('Error fetching feedback history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSuiteChange = (suiteKey) => {
    setSelectedSuite(suiteKey);
    const firstDomain = Object.keys(ASSESSMENT_SUITES[suiteKey].domains)[0];
    setSelectedDomain(firstDomain);
    setScores({});
  };

  const handleScoreSelect = (questionItem, scoreVal) => {
    setScores((prev) => ({
      ...prev,
      [questionItem]: prev[questionItem] === scoreVal ? null : scoreVal
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const evaluatedQuestions = Object.entries(scores).filter(([_, score]) => score !== null);

    if (evaluatedQuestions.length === 0) {
      return alert('Please select score ratings for at least one item before submitting.');
    }

    try {
      const requests = evaluatedQuestions.map(([item, score]) =>
        fetch(`${API_URL}/feedback`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            assessment_category: selectedSuite,
            domain_group: selectedDomain,
            question_item: item,
            scale_type: activeSuite.scaleType,
            score,
            notes
          })
        })
      );

      await Promise.all(requests);
      setScores({});
      setNotes('');
      setSubmitted(true);
      fetchHistory();
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      console.error('Failed to save assessment feedback:', err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 font-sans text-slate-800">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 shadow-xl flex items-center justify-between border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-5 relative z-10">
          <div className="p-4 bg-indigo-600/90 rounded-2xl text-white shadow-lg shadow-indigo-500/30">
            <ClipboardList className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                Parent Assessment Feedback
              </h1>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Multi-Domain Suite
              </span>
            </div>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Track home evaluation scores across ADL, Education, Indian BADL, Physio, and IEP goals.
            </p>
          </div>
        </div>
      </div>

      {/* Main Suite & Domain Workspace */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200/80 space-y-8">
        
        {submitted && (
          <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 p-4 rounded-2xl text-sm font-semibold flex items-center gap-3 shadow-sm animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            Assessment score entries recorded successfully! Updating progress logs...
          </div>
        )}

        {/* 1. Category Suite Tabs */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
            Select Assessment Category Suite
          </label>
          <div className="flex gap-2 border-b border-slate-100 pb-4 overflow-x-auto no-scrollbar">
            {Object.keys(ASSESSMENT_SUITES).map((suite) => (
              <button
                key={suite}
                type="button"
                onClick={() => handleSuiteChange(suite)}
                className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shadow-sm ${
                  selectedSuite === suite
                    ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-md scale-102'
                    : 'bg-slate-100/80 text-slate-600 hover:bg-slate-200/80'
                }`}
              >
                {suite}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Sub-Domain Pills */}
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
            Select Assessment Domain
          </label>
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {Object.keys(activeSuite.domains).map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setSelectedDomain(dom)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
                  selectedDomain === dom
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Question Cards List */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {activeSuite.domains[selectedDomain].map((question) => {
              const currentScore = scores[question];
              return (
                <div
                  key={question}
                  className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-slate-800 leading-relaxed block">
                      {question}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium block">
                      Category: {selectedSuite} &bull; Domain: {selectedDomain}
                    </span>
                  </div>

                  {/* Score Toggle Buttons */}
                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    {activeSuite.options.map((opt) => {
                      const isSelected = currentScore === opt.score;
                      return (
                        <button
                          key={opt.score}
                          type="button"
                          onClick={() => handleScoreSelect(question, opt.score)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                            isSelected
                              ? opt.active
                              : `bg-white text-slate-700 border-slate-200 ${opt.color}`
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Observational Notes & Save Button */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 space-y-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-indigo-600" /> Observation Notes & Home Progress Detail
              </label>
              <textarea
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes: Detail how the child performed these activities, assistance level needed, or sensory triggers..."
                className="w-full p-4 text-sm border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-200 active:scale-95"
              >
                <Send className="w-4 h-4" /> Save Assessment Feedback
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Submitted Progress Logs Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowLogs(!showLogs)}
          className="w-full p-6 bg-slate-50 hover:bg-slate-100/80 transition flex items-center justify-between text-left border-b border-slate-200/80"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-700">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Submitted Progress Logs
              </h2>
              <p className="text-xs text-slate-500">
                {feedbackHistory.length} total entries recorded in database
              </p>
            </div>
          </div>
          {showLogs ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
        </button>

        {showLogs && (
          <div className="p-6 max-h-96 overflow-y-auto space-y-3 divide-y divide-slate-100">
            {loading ? (
              <p className="text-sm text-slate-400 py-6 text-center font-medium">Loading history from database...</p>
            ) : feedbackHistory.length === 0 ? (
              <p className="text-sm text-slate-400 py-6 text-center font-medium">No assessment feedback records found.</p>
            ) : (
              feedbackHistory.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800">{item.question_item}</h4>
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="font-medium text-indigo-600">{item.assessment_category}</span>
                      <span>&bull;</span>
                      <span>{item.domain_group}</span>
                      <span>&bull;</span>
                      <span>{item.date}</span>
                    </div>
                    {item.observation_notes && (
                      <p className="text-xs text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100 mt-1">
                        "{item.observation_notes}"
                      </p>
                    )}
                  </div>
                  <span className="px-3 py-1 text-xs font-extrabold rounded-lg bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                    Score: {item.score}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

    </div>
  );
}