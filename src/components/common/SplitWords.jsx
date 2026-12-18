import React from 'react'

// Wraps each word in its own mask so it can rise into view on its own.
// Pair with data-reveal='words' on the parent heading.
const SplitWords = ({ text }) => {
  const words = text.split(' ')
  return words.map((word, i) => (
    <React.Fragment key={i}>
      <span className='inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]'>
        <span className='split-word inline-block'>{word}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </React.Fragment>
  ))
}

export default SplitWords
