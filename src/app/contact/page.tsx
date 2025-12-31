import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/elons.jfif" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Elon Reeve Musk is a businessman and entrepreneur known for his leadership of Tesla, SpaceX, X, and xAI. Musk has been the wealthiest person in the world since 2021; as of December 2025, Forbes estimates his net worth to be around US$754 billion. Wikipedia
Born: June 28, 1971 (age 54 years), Pretoria, South Africa
Net worth: 733.5 billion USD (2025) Forbes
Children: Vivian Jenna Wilson, Nevada Alexander Musk, Saxon Musk, Kai Musk, Griffin Musk, Damian Musk, Romulus Musk.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
    ELON MUSK
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        owner of 600billion dollar company Tesla
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page