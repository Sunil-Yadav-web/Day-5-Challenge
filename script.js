const factorNumInput = document.querySelector('.factor-number')
const factorNumOutput = document.querySelector('.factor-number-output')
const sumFactorNumInput = document.querySelector('.sum-factor-number')
const sumFactorNumOutput = document.querySelector('.sum-factor-number-output')
const greatestFactorNumInput = document.querySelector('.greatest-factor-number')
const greatestFactorNumOutput = document.querySelector(
  '.greatest-factor-number-output'
)
const perfectNumberInput = document.querySelector('.perfect-number')
const perfectNumberOutput = document.querySelector('.perfect-number-output')
const hcfLcmNumberInput = document.querySelector('.hcf-lcm-number')
const hcfLcmNumberOutput = document.querySelector('.hcf-lcm-number-output')

function countFactorNumber(input) {
  let num = Number(input)
  let count = 0
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) count++
  }
  factorNumOutput.innerHTML = count
}

factorNumInput.addEventListener('input', (e) => {
  countFactorNumber(e.target.value)
})

function sumFactorNumber(input) {
  let num = Number(input)
  let count = 0
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) count += i
  }
  sumFactorNumOutput.innerHTML = count
}

sumFactorNumInput.addEventListener('input', (e) => {
  sumFactorNumber(e.target.value)
})

function greatestFactorNumber(input) {
  let num = Number(input)
  let count = 0
  for (let i = 1; i < num; i++) {
    if (num % i === 0) count = i
  }
  greatestFactorNumOutput.innerHTML = count
}

greatestFactorNumInput.addEventListener('input', (e) => {
  greatestFactorNumber(e.target.value)
})

function perfectNumber(input) {
  if (input === '') {
    perfectNumberOutput.innerHTML = ''
    return
  }
  let num = Number(input)
  let count = 0
  for (let i = 1; i < num; i++) {
    if (num % i === 0) {
      count += i
    }
  }
  if (count === num) {
    perfectNumberOutput.innerHTML = 'Perfect Number'
  } else {
    perfectNumberOutput.innerHTML = 'Not Perfect Number'
  }
}

perfectNumberInput.addEventListener('input', (e) => {
  perfectNumber(e.target.value)
})

function hcfLcmNumber(input) {
  let [a, b, c] = input.split(' ')
  if (!Boolean(a) ||!Boolean(b) || !Boolean(c)  ) {
    hcfLcmNumberOutput.innerHTML = ''
    return
  }
  let digitHCF = 1
  let digitLCM = Math.max(a, b, c)
  for (let i = 0; i <= Math.min(a, b, c); i++) {
    if (a % i === 0 && b % i === 0 && c % i === 0) {
      digitHCF = i
    }
  }
  while (true) {
    if (digitLCM % a === 0 && digitLCM % b === 0 && digitLCM % c === 0) {
      break
    }
    digitLCM++
  }
  hcfLcmNumberOutput.innerHTML = `HCF :${digitHCF} <br> LCM :${digitLCM}`
}

hcfLcmNumberInput.addEventListener('input', (e) => {
  hcfLcmNumber(e.target.value)
})
