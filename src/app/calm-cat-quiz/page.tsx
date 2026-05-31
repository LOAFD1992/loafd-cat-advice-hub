'use client'

import { useState } from 'react'
import Link from 'next/link'

const steps = [
  {
    id: 'situation',
    question: "What best describes your situation?",
    options: [
      { label: "My cat seems stressed or anxious in general", value: 'stress', emoji: '😰' },
      { label: "There's a specific behaviour problem", value: 'behaviour', emoji: '😾' },
      { label: "Something has recently changed at home", value: 'change', emoji: '🏠' },
      { label: "I'm preparing for something coming up", value: 'preparing', emoji: '📅' },
      { label: "My cat is older and things are changing", value: 'senior', emoji: '👴' },
    ],
  },
  {
    id: 'detail',
    question: "Can you tell me a bit more?",
    branches: {
      stress: [
        { label: "Hiding, not coming out", value: 'hiding', emoji: '🙈' },
        { label: "Overgrooming or bald patches", value: 'grooming', emoji: '🪮' },
        { label: "Yowling at night", value: 'yowling', emoji: '🌙' },
        { label: "Clingy when I leave", value: 'separation', emoji: '😢' },
        { label: "General anxiety, multiple signs", value: 'general', emoji: '😟' },
      ],
      behaviour: [
        { label: "Peeing outside the litter tray", value: 'litter', emoji: '🚽' },
        { label: "Spraying on walls or furniture", value: 'spraying', emoji: '💦' },
        { label: "Scratching the furniture", value: 'scratching', emoji: '🛋️' },
        { label: "Fighting with another cat", value: 'fighting', emoji: '⚔️' },
        { label: "Hissing at me or other cats", value: 'hissing', emoji: '😤' },
      ],
      change: [
        { label: "We've moved house", value: 'moving', emoji: '📦' },
        { label: "New baby or family member", value: 'baby', emoji: '👶' },
        { label: "New dog in the house", value: 'dog', emoji: '🐶' },
        { label: "Getting a new cat or kitten", value: 'newcat', emoji: '🐱' },
        { label: "My routine has changed", value: 'routine', emoji: '⏰' },
      ],
      preparing: [
        { label: "Bonfire Night / fireworks coming up", value: 'fireworks', emoji: '🎆' },
        { label: "Expecting a new baby", value: 'newbaby', emoji: '🤰' },
        { label: "About to get a new cat", value: 'gettingcat', emoji: '🐾' },
        { label: "Planning a house move", value: 'planmove', emoji: '🗺️' },
        { label: "Going on holiday (cat staying home)", value: 'holiday', emoji: '✈️' },
      ],
      senior: [
        { label: "Yowling at night or seeming confused", value: 'cds', emoji: '🌙' },
        { label: "More anxious than before", value: 'senioranx', emoji: '😰' },
        { label: "Seems to be in pain or moving differently", value: 'pain', emoji: '🩺' },
        { label: "General age-related changes", value: 'ageing', emoji: '⌛' },
      ],
    },
  },
]

const recommendations: Record<string, { title: string; articles: { href: string; label: string }[] }> = {
  hiding: {
    title: "Your cat is hiding — here's where to start:",
    articles: [
      { href: '/cat-stress-anxiety/cat-hiding-behaviour', label: 'Cat Hiding: When It\'s Normal and When to Worry' },
      { href: '/cat-stress-anxiety/signs-of-stress-in-cats', label: 'Signs of Stress in Cats' },
      { href: '/cat-stress-anxiety/how-to-calm-a-stressed-cat', label: 'How to Calm a Stressed Cat' },
    ],
  },
  grooming: {
    title: "Overgrooming can have several causes — start here:",
    articles: [
      { href: '/cat-stress-anxiety/cat-overgrooming', label: 'Cat Overgrooming: Stress, Skin Problems, or Something Else?' },
      { href: '/cat-stress-anxiety/causes-of-cat-stress', label: 'What Causes Stress in Cats?' },
    ],
  },
  yowling: {
    title: "Night-time yowling has a few common causes:",
    articles: [
      { href: '/cat-stress-anxiety/cat-yowling-at-night', label: 'Why Does My Cat Yowl at Night?' },
      { href: '/senior-cats/cat-cognitive-dysfunction', label: 'Cat Cognitive Dysfunction (if senior cat)' },
    ],
  },
  separation: {
    title: "Separation anxiety in cats is real — here's how to help:",
    articles: [
      { href: '/cat-stress-anxiety/cat-separation-anxiety', label: 'Cat Separation Anxiety: Signs and Solutions' },
      { href: '/indoor-cat-enrichment/indoor-cat-enrichment-ideas', label: 'Indoor Cat Enrichment Ideas' },
    ],
  },
  general: {
    title: "For general cat anxiety, start with the foundations:",
    articles: [
      { href: '/cat-stress-anxiety/signs-of-stress-in-cats', label: 'Signs of Stress in Cats' },
      { href: '/cat-stress-anxiety/causes-of-cat-stress', label: 'What Causes Cat Stress?' },
      { href: '/cat-stress-anxiety/how-to-calm-a-stressed-cat', label: 'How to Calm a Stressed Cat' },
      { href: '/cat-calming-solutions/cat-calming-diffusers-guide', label: 'Cat Calming Diffusers Guide' },
    ],
  },
  litter: {
    title: "Litter tray problems — always check for medical causes first:",
    articles: [
      { href: '/litter-tray-problems/cat-peeing-outside-litter-tray', label: 'Cat Peeing Outside the Litter Tray' },
      { href: '/litter-tray-problems/litter-tray-setup-guide', label: 'The Perfect Litter Tray Setup' },
    ],
  },
  spraying: {
    title: "Spraying is a territorial behaviour — here's what to do:",
    articles: [
      { href: '/litter-tray-problems/cat-spraying-indoors', label: 'Cat Spraying Indoors: Why It Happens' },
      { href: '/litter-tray-problems/how-to-stop-cat-spraying', label: 'How to Stop Cat Spraying' },
    ],
  },
  scratching: {
    title: "Scratching furniture is redirectable — here's how:",
    articles: [
      { href: '/scratching-destructive-behaviour/why-cats-scratch-furniture', label: 'Why Do Cats Scratch Furniture?' },
      { href: '/scratching-destructive-behaviour/how-to-stop-cat-scratching-furniture', label: 'How to Stop Cat Scratching Furniture' },
      { href: '/scratching-destructive-behaviour/best-scratching-posts-uk', label: 'Best Scratching Posts for UK Cats' },
    ],
  },
  fighting: {
    title: "Cat fighting is stressful for everyone — start here:",
    articles: [
      { href: '/cat-fighting-multi-cat-homes/cats-fighting-each-other', label: 'Cats Fighting Each Other' },
      { href: '/cat-fighting-multi-cat-homes/play-vs-fighting-in-cats', label: 'Is My Cat Playing or Fighting?' },
      { href: '/cat-fighting-multi-cat-homes/resource-management-multi-cat-home', label: 'Resource Management in Multi-Cat Homes' },
    ],
  },
  hissing: {
    title: "Hissing is communication — here's what it means:",
    articles: [
      { href: '/cat-fighting-multi-cat-homes/cats-hissing-at-each-other', label: 'Cats Hissing at Each Other' },
      { href: '/cat-fighting-multi-cat-homes/multi-cat-household-problems', label: 'Multi-Cat Household Problems' },
    ],
  },
  moving: {
    title: "Moving house with cats — our complete guide:",
    articles: [
      { href: '/life-changes/moving-house-with-a-cat', label: 'Moving House with a Cat: Before, During, and After' },
      { href: '/cat-calming-solutions/cat-calming-diffusers-guide', label: 'Cat Calming Diffusers Guide' },
    ],
  },
  baby: {
    title: "Helping your cat adjust to a new baby:",
    articles: [
      { href: '/life-changes/cat-stress-new-baby', label: 'Cat Stress with a New Baby' },
    ],
  },
  dog: {
    title: "Introducing a dog to a cat requires care:",
    articles: [
      { href: '/life-changes/cat-stress-new-dog', label: 'Getting a Dog When You Have a Cat' },
      { href: '/life-changes/introducing-dog-to-cat', label: 'Introducing a Dog to a Cat: Step-by-Step' },
    ],
  },
  newcat: {
    title: "Introducing a new cat needs a careful approach:",
    articles: [
      { href: '/introducing-new-cats-kittens/introducing-new-cat-to-resident-cat', label: 'How to Introduce a New Cat: Step-by-Step' },
      { href: '/introducing-new-cats-kittens/scent-swapping-cats', label: 'Scent Swapping: How and Why' },
    ],
  },
  routine: {
    title: "Routine changes and cat stress:",
    articles: [
      { href: '/life-changes/cat-routine-changes', label: 'When Routine Changes Stress Your Cat' },
      { href: '/cat-stress-anxiety/causes-of-cat-stress', label: 'Common Causes of Cat Stress' },
    ],
  },
  fireworks: {
    title: "Prepare your cat for fireworks season:",
    articles: [
      { href: '/loud-noises-fireworks-travel/cat-scared-of-fireworks', label: 'Cat Scared of Fireworks: Complete UK Guide' },
      { href: '/cat-calming-solutions/feliway-review-uk', label: 'Feliway Review: Does It Work?' },
    ],
  },
  newbaby: {
    title: "Preparing your cat for a new baby:",
    articles: [
      { href: '/life-changes/cat-stress-new-baby', label: 'Cat Stress with a New Baby' },
    ],
  },
  gettingcat: {
    title: "Getting ready to introduce a new cat:",
    articles: [
      { href: '/introducing-new-cats-kittens/introducing-new-cat-to-resident-cat', label: 'How to Introduce a New Cat: Step-by-Step' },
      { href: '/introducing-new-cats-kittens/how-long-to-keep-cats-separated', label: 'How Long to Keep Cats Separated' },
    ],
  },
  planmove: {
    title: "Planning a house move? Prepare your cat in advance:",
    articles: [
      { href: '/life-changes/moving-house-with-a-cat', label: 'Moving House with a Cat: Complete Guide' },
    ],
  },
  holiday: {
    title: "Helping your cat while you're away:",
    articles: [
      { href: '/cat-stress-anxiety/cat-separation-anxiety', label: 'Cat Separation Anxiety' },
      { href: '/indoor-cat-enrichment/indoor-cat-enrichment-ideas', label: 'Indoor Cat Enrichment Ideas' },
    ],
  },
  cds: {
    title: "Night yowling in older cats is often cognitive — read this:",
    articles: [
      { href: '/senior-cats/cat-cognitive-dysfunction', label: 'Cat Cognitive Dysfunction: Signs & Management' },
      { href: '/cat-stress-anxiety/cat-yowling-at-night', label: 'Why Does My Cat Yowl at Night?' },
    ],
  },
  senioranx: {
    title: "Anxiety in older cats has specific causes:",
    articles: [
      { href: '/senior-cats/older-cat-anxiety', label: 'Anxiety in Older Cats' },
      { href: '/senior-cats/pain-in-older-cats', label: 'Pain in Older Cats: Signs Owners Miss' },
    ],
  },
  pain: {
    title: "Signs of pain in cats are often subtle — read this urgently:",
    articles: [
      { href: '/senior-cats/pain-in-older-cats', label: 'Pain in Older Cats: Signs You Might Be Missing' },
      { href: '/senior-cats/senior-cat-behaviour-changes', label: 'Senior Cat Behaviour Changes' },
    ],
  },
  ageing: {
    title: "Understanding age-related behaviour changes:",
    articles: [
      { href: '/senior-cats/senior-cat-behaviour-changes', label: 'Senior Cat Behaviour Changes: What\'s Normal' },
      { href: '/senior-cats/cat-cognitive-dysfunction', label: 'Cat Cognitive Dysfunction' },
    ],
  },
}

export default function QuizPage() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<string | null>(null)

  const currentStep = steps[step]

  function getOptions() {
    if (step === 0) return currentStep.options ?? []
    const branch = answers['situation']
    return (currentStep.branches as Record<string, typeof currentStep.options>)?.[branch] ?? []
  }

  function handleSelect(value: string) {
    const key = currentStep.id
    const newAnswers = { ...answers, [key]: value }
    setAnswers(newAnswers)

    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      setResult(value)
    }
  }

  function reset() {
    setStep(0)
    setAnswers({})
    setResult(null)
  }

  const rec = result ? recommendations[result] : null

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✨</div>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Find Your Advice</h1>
        <p style={{ color: '#5A6B61', fontSize: '0.95rem' }}>
          Answer two quick questions and we&rsquo;ll point you to the most relevant articles.
        </p>
      </div>

      {!result ? (
        <div>
          {/* Progress */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
            {steps.map((_, i) => (
              <div key={i} style={{
                flex: 1, height: '4px', borderRadius: '2px',
                backgroundColor: i <= step ? '#4A6B50' : '#E8E4DA',
                transition: 'background-color 0.3s'
              }} />
            ))}
          </div>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem', color: '#2C3E35' }}>
            {currentStep.question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {getOptions().map(opt => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1rem',
                  padding: '1rem 1.25rem', backgroundColor: 'white',
                  border: '1.5px solid #E8E4DA', borderRadius: '0.75rem',
                  cursor: 'pointer', textAlign: 'left', width: '100%',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  fontFamily: 'Georgia, serif'
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = '#4A6B50'
                  ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '0 2px 8px rgba(74,107,80,0.15)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = '#E8E4DA'
                  ;(e.currentTarget as HTMLButtonElement).style.boxShadow = 'none'
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{opt.emoji}</span>
                <span style={{ fontWeight: 500, fontSize: '0.95rem', color: '#2C3E35' }}>{opt.label}</span>
              </button>
            ))}
          </div>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              style={{ marginTop: '1.25rem', background: 'none', border: 'none', color: '#6B8F71', cursor: 'pointer', fontSize: '0.875rem', fontFamily: 'Georgia, serif' }}
            >
              ← Back
            </button>
          )}
        </div>
      ) : rec ? (
        <div>
          <div style={{ backgroundColor: '#EDF3EE', border: '1px solid #C8D8CA', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🐱</div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2C3E35', marginBottom: '1rem' }}>
              {rec.title}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {rec.articles.map(a => (
                <Link
                  key={a.href}
                  href={a.href}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    backgroundColor: 'white', border: '1px solid #D0E4D2', borderRadius: '0.625rem',
                    padding: '0.875rem 1rem', textDecoration: 'none', color: '#2C3E35'
                  }}
                >
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{a.label}</span>
                  <span style={{ color: '#4A6B50', fontSize: '1rem', fontWeight: 700 }}>→</span>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={reset}
              style={{
                padding: '0.625rem 1.25rem', border: '1.5px solid #4A6B50', backgroundColor: 'transparent',
                color: '#4A6B50', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600,
                fontFamily: 'Georgia, serif', fontSize: '0.875rem'
              }}
            >
              ← Start again
            </button>
            <Link href="/advice-hub" style={{
              padding: '0.625rem 1.25rem', backgroundColor: '#4A6B50',
              color: 'white', borderRadius: '0.5rem', textDecoration: 'none',
              fontWeight: 600, fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center'
            }}>
              Browse all articles →
            </Link>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#5A6B61' }}>We couldn&rsquo;t find a specific match — but our advice hub has everything.</p>
          <Link href="/advice-hub" style={{ color: '#4A6B50', fontWeight: 700 }}>Browse all articles →</Link>
        </div>
      )}
    </div>
  )
}
