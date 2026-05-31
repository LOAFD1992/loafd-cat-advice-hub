'use client'

import { useState } from 'react'
import Link from 'next/link'

const steps = [
  {
    id: 'situation',
    question: "What best describes your situation?",
    options: [
      { label: "My cat seems stressed or anxious", value: 'stress' },
      { label: "There is a specific behaviour problem", value: 'behaviour' },
      { label: "Something has recently changed at home", value: 'change' },
      { label: "I am preparing for something coming up", value: 'preparing' },
      { label: "My cat is older and things are changing", value: 'senior' },
    ],
  },
  {
    id: 'detail',
    question: "Can you be more specific?",
    branches: {
      stress: [
        { label: "Hiding or withdrawing", value: 'hiding' },
        { label: "Overgrooming or bald patches", value: 'grooming' },
        { label: "Yowling at night", value: 'yowling' },
        { label: "Anxious when I leave home", value: 'separation' },
        { label: "Multiple signs of anxiety", value: 'general' },
      ],
      behaviour: [
        { label: "Urinating outside the litter tray", value: 'litter' },
        { label: "Spraying on walls or furniture", value: 'spraying' },
        { label: "Scratching furniture", value: 'scratching' },
        { label: "Fighting with another cat", value: 'fighting' },
        { label: "Hissing at me or other cats", value: 'hissing' },
      ],
      change: [
        { label: "We have moved house", value: 'moving' },
        { label: "New baby or family member", value: 'baby' },
        { label: "New dog in the household", value: 'dog' },
        { label: "Getting a new cat or kitten", value: 'newcat' },
        { label: "My routine has changed", value: 'routine' },
      ],
      preparing: [
        { label: "Bonfire Night or fireworks", value: 'fireworks' },
        { label: "Expecting a new baby", value: 'newbaby' },
        { label: "About to get a new cat", value: 'gettingcat' },
        { label: "Planning a house move", value: 'planmove' },
        { label: "Going on holiday", value: 'holiday' },
      ],
      senior: [
        { label: "Yowling at night or seeming confused", value: 'cds' },
        { label: "More anxious than they used to be", value: 'senioranx' },
        { label: "Possible pain or mobility changes", value: 'pain' },
        { label: "General age-related changes", value: 'ageing' },
      ],
    },
  },
]

const recommendations: Record<string, { title: string; articles: { href: string; label: string }[] }> = {
  hiding: { title: "Your cat is hiding — start here:", articles: [
    { href: '/cat-stress-anxiety/cat-hiding-behaviour', label: 'Cat Hiding: When to Worry' },
    { href: '/cat-stress-anxiety/signs-of-stress-in-cats', label: 'Signs of Stress in Cats' },
    { href: '/cat-stress-anxiety/how-to-calm-a-stressed-cat', label: 'How to Calm a Stressed Cat' },
  ]},
  grooming: { title: "Overgrooming has several possible causes:", articles: [
    { href: '/cat-stress-anxiety/cat-overgrooming', label: 'Cat Overgrooming: Stress vs Medical Causes' },
    { href: '/cat-stress-anxiety/causes-of-cat-stress', label: 'What Causes Stress in Cats?' },
  ]},
  yowling: { title: "Night-time yowling — most common causes:", articles: [
    { href: '/cat-stress-anxiety/cat-yowling-at-night', label: 'Why Does My Cat Yowl at Night?' },
    { href: '/senior-cats/cat-cognitive-dysfunction', label: 'Cognitive Dysfunction in Older Cats' },
  ]},
  separation: { title: "Separation anxiety in cats is real:", articles: [
    { href: '/cat-stress-anxiety/cat-separation-anxiety', label: 'Cat Separation Anxiety' },
    { href: '/indoor-cat-enrichment/indoor-cat-enrichment-ideas', label: 'Indoor Enrichment Ideas' },
  ]},
  general: { title: "For general cat anxiety, start with the foundations:", articles: [
    { href: '/cat-stress-anxiety/signs-of-stress-in-cats', label: 'Signs of Stress in Cats' },
    { href: '/cat-stress-anxiety/causes-of-cat-stress', label: 'What Causes Cat Stress?' },
    { href: '/cat-stress-anxiety/how-to-calm-a-stressed-cat', label: 'How to Calm a Stressed Cat' },
    { href: '/cat-calming-solutions/cat-calming-diffusers-guide', label: 'Cat Calming Diffusers' },
  ]},
  litter: { title: "Litter tray problems — medical causes first:", articles: [
    { href: '/litter-tray-problems/cat-peeing-outside-litter-tray', label: 'Cat Peeing Outside the Litter Tray' },
    { href: '/litter-tray-problems/litter-tray-setup-guide', label: 'The Perfect Litter Tray Setup' },
  ]},
  spraying: { title: "Spraying is a territorial behaviour:", articles: [
    { href: '/litter-tray-problems/cat-spraying-indoors', label: 'Cat Spraying Indoors: Why It Happens' },
    { href: '/litter-tray-problems/how-to-stop-cat-spraying', label: 'How to Stop Cat Spraying' },
  ]},
  scratching: { title: "Scratching furniture — what actually helps:", articles: [
    { href: '/scratching-destructive-behaviour/why-cats-scratch-furniture', label: 'Why Cats Scratch Furniture' },
    { href: '/scratching-destructive-behaviour/how-to-stop-cat-scratching-furniture', label: 'How to Stop Cat Scratching Furniture' },
    { href: '/scratching-destructive-behaviour/best-scratching-posts-uk', label: 'Best Scratching Posts for UK Cats' },
  ]},
  fighting: { title: "Cat fighting — restore peace:", articles: [
    { href: '/cat-fighting-multi-cat-homes/cats-fighting-each-other', label: 'Cats Fighting Each Other' },
    { href: '/cat-fighting-multi-cat-homes/resource-management-multi-cat-home', label: 'Resource Management in Multi-Cat Homes' },
  ]},
  hissing: { title: "Hissing is communication — here is what it means:", articles: [
    { href: '/cat-fighting-multi-cat-homes/cats-hissing-at-each-other', label: 'Cats Hissing at Each Other' },
    { href: '/cat-fighting-multi-cat-homes/multi-cat-household-problems', label: 'Multi-Cat Household Problems' },
  ]},
  moving: { title: "Moving house with a cat:", articles: [
    { href: '/life-changes/moving-house-with-a-cat', label: 'Moving House with a Cat: Complete Guide' },
  ]},
  baby: { title: "Helping your cat adjust to a new baby:", articles: [
    { href: '/life-changes/cat-stress-new-baby', label: 'Cat Stress with a New Baby' },
  ]},
  dog: { title: "Introducing a dog when you have a cat:", articles: [
    { href: '/life-changes/cat-stress-new-dog', label: 'Getting a Dog When You Have a Cat' },
    { href: '/life-changes/introducing-dog-to-cat', label: 'Introducing a Dog to a Cat: Step-by-Step' },
  ]},
  newcat: { title: "Introducing a new cat:", articles: [
    { href: '/introducing-new-cats-kittens/introducing-new-cat-to-resident-cat', label: 'How to Introduce a New Cat' },
    { href: '/introducing-new-cats-kittens/scent-swapping-cats', label: 'Scent Swapping Explained' },
  ]},
  routine: { title: "Routine changes and cat stress:", articles: [
    { href: '/life-changes/cat-routine-changes', label: 'When Routine Changes Stress Your Cat' },
  ]},
  fireworks: { title: "Preparing for fireworks season:", articles: [
    { href: '/loud-noises-fireworks-travel/cat-scared-of-fireworks', label: 'Cat Scared of Fireworks: UK Guide' },
  ]},
  newbaby: { title: "Preparing your cat for a new baby:", articles: [
    { href: '/life-changes/cat-stress-new-baby', label: 'Cat Stress with a New Baby' },
  ]},
  gettingcat: { title: "Before your new cat arrives:", articles: [
    { href: '/introducing-new-cats-kittens/introducing-new-cat-to-resident-cat', label: 'How to Introduce a New Cat: Step-by-Step' },
    { href: '/introducing-new-cats-kittens/how-long-to-keep-cats-separated', label: 'How Long to Keep Cats Separated' },
  ]},
  planmove: { title: "Preparing for a house move:", articles: [
    { href: '/life-changes/moving-house-with-a-cat', label: 'Moving House with a Cat: Complete Guide' },
  ]},
  holiday: { title: "Helping your cat while you are away:", articles: [
    { href: '/cat-stress-anxiety/cat-separation-anxiety', label: 'Cat Separation Anxiety' },
    { href: '/indoor-cat-enrichment/indoor-cat-enrichment-ideas', label: 'Indoor Cat Enrichment Ideas' },
  ]},
  cds: { title: "Night-time yowling in older cats is often cognitive:", articles: [
    { href: '/senior-cats/cat-cognitive-dysfunction', label: 'Cat Cognitive Dysfunction: Signs and Management' },
    { href: '/cat-stress-anxiety/cat-yowling-at-night', label: 'Why Does My Cat Yowl at Night?' },
  ]},
  senioranx: { title: "Anxiety in older cats:", articles: [
    { href: '/senior-cats/older-cat-anxiety', label: 'Anxiety in Older Cats' },
    { href: '/senior-cats/pain-in-older-cats', label: 'Pain in Older Cats: Signs Owners Miss' },
  ]},
  pain: { title: "Signs of pain in cats — read this promptly:", articles: [
    { href: '/senior-cats/pain-in-older-cats', label: 'Pain in Older Cats: Signs You Might Be Missing' },
    { href: '/senior-cats/senior-cat-behaviour-changes', label: 'Senior Cat Behaviour Changes' },
  ]},
  ageing: { title: "Age-related behaviour changes:", articles: [
    { href: '/senior-cats/senior-cat-behaviour-changes', label: "Senior Cat Behaviour: What's Normal" },
    { href: '/senior-cats/cat-cognitive-dysfunction', label: 'Cat Cognitive Dysfunction' },
  ]},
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
    const newAnswers = { ...answers, [currentStep.id]: value }
    setAnswers(newAnswers)
    if (step < steps.length - 1) setStep(step + 1)
    else setResult(value)
  }

  const rec = result ? recommendations[result] : null

  return (
    <>
      {/* Page header */}
      <div style={{ backgroundColor: '#F8F6F2', borderBottom: '1px solid #E4E1DA', padding: '40px 24px 32px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '1.625rem', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: '8px' }}>
            Find your advice
          </h1>
          <p style={{ color: '#5C5C5C', fontSize: '0.9375rem', lineHeight: 1.65 }}>
            Answer two quick questions and we will point you to the most relevant articles.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 24px 60px' }}>
        {!result ? (
          <div>
            {/* Progress */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '32px' }}>
              {steps.map((_, i) => (
                <div key={i} style={{
                  flex: 1, height: '3px', borderRadius: '2px',
                  backgroundColor: i <= step ? '#1B3A2A' : '#E4E1DA',
                  transition: 'background-color 0.2s',
                }} />
              ))}
            </div>

            <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#9A9A9A', marginBottom: '10px' }}>
              Step {step + 1} of {steps.length}
            </p>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '20px', color: '#111111' }}>
              {currentStep.question}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {getOptions().map(opt => (
                <button
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '14px 18px',
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #E4E1DA',
                    borderRadius: '8px',
                    cursor: 'pointer', textAlign: 'left', width: '100%',
                    transition: 'border-color 0.15s, background-color 0.15s',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#1B3A2A'
                    ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F3F7F4'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#E4E1DA'
                    ;(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FFFFFF'
                  }}
                >
                  <span style={{ fontSize: '0.9375rem', fontWeight: 500, color: '#111111' }}>{opt.label}</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, color: '#9A9A9A' }}>
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              ))}
            </div>

            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                style={{
                  marginTop: '16px', background: 'none', border: 'none',
                  color: '#9A9A9A', cursor: 'pointer', fontSize: '0.875rem',
                  fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', gap: '4px',
                  padding: 0,
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back
              </button>
            )}
          </div>
        ) : rec ? (
          <div>
            <div style={{
              backgroundColor: '#F3F7F4',
              border: '1px solid #C8D8CA',
              borderRadius: '10px',
              padding: '24px',
              marginBottom: '20px',
            }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#2E5C42', marginBottom: '10px' }}>
                Recommended reading
              </p>
              <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: '#111111', marginBottom: '16px', letterSpacing: '-0.01em' }}>
                {rec.title}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {rec.articles.map(a => (
                  <Link
                    key={a.href}
                    href={a.href}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #D8E4DA',
                      borderRadius: '7px',
                      padding: '12px 16px',
                      textDecoration: 'none',
                      transition: 'border-color 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.borderColor = '#1B3A2A'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.borderColor = '#D8E4DA'}
                  >
                    <span style={{ fontWeight: 500, fontSize: '0.9rem', color: '#111111' }}>{a.label}</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0, color: '#2E5C42' }}>
                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                onClick={() => { setStep(0); setAnswers({}); setResult(null) }}
                style={{
                  padding: '10px 18px',
                  border: '1.5px solid #E4E1DA',
                  backgroundColor: 'transparent', color: '#5C5C5C',
                  borderRadius: '7px', cursor: 'pointer',
                  fontWeight: 500, fontSize: '0.875rem', fontFamily: 'Inter, sans-serif',
                }}
              >
                Start again
              </button>
              <Link href="/advice-hub" style={{
                padding: '10px 18px',
                backgroundColor: '#1B3A2A', color: '#FFFFFF',
                borderRadius: '7px', fontWeight: 500,
                fontSize: '0.875rem', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '6px',
              }}>
                Browse all articles
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ color: '#5C5C5C' }}>No specific match found. Browse our full advice hub.</p>
            <Link href="/advice-hub" style={{ color: '#1B3A2A', fontWeight: 600 }}>Browse all articles</Link>
          </div>
        )}
      </div>
    </>
  )
}
