import {audioTrack} from "./general/soundtrack.js"
import dayjs from 'https://esm.sh/dayjs@1.11.23';

audioTrack()

const timeList = [{
    title: "Time we've spent together^^",
    label1: "Years",
    label2: "Months",
    label3: "Weeks",
    label4: "Days",
    type: 'time-together'   
},
{
    title: "Until our next anniversary^^",
    label1: "Months",
    label2: "Weeks",
    label3: "Days",
    label4: "Hours",
    type: 'anniversary'   
},
{
    title: "Countdown to another month together^^",
    label1: "Days",
    label2: "Hours",
    label3: "Minutes",
    label4: "Seconds",
    type: 'monthsary'   
}]
const pageHTML = document.querySelector('.js-other-timeline')
function generateHTML() {
    let html = '';
    timeList.forEach((time) => {
        html  += `
        <section class="together-section">
        <p class="section-header">${time.title}</p>
        <div class="date-together">
          <div class="together-year">
            <div class="date-container time-container">
              <span class="year-date first-${time.type}"></span>
            </div>

            <span class="date-label">${time.label1}</span>
          </div>
          <div class="together-month">
            <div class="date-container time-container">
              <span class="year-date second-${time.type}"></span>
            </div>
            <span class="date-label">${time.label2}</span>
          </div>
          <div class="together-week">
            <div class="date-container time-container">
              <span class="year-date third-${time.type}"></span>
            </div>
            <span class="date-label">${time.label3}</span>
          </div>
          <div class="together-day">
            <div class="date-container time-container">
              <span class="year-date fourth-${time.type}"></span>
            </div>
            <span class="date-label">${time.label4}</span>
          </div>
        </div>
      </section>
        `
    })
    pageHTML.innerHTML = html
}
generateHTML()
function generateTimeline() {
  const relationshipStart = dayjs('2025-10-03')
const today = dayjs()
const formatToday = today.format('MMMM DD, YYYY')
const yearDiff = today.diff(relationshipStart, 'year')
const monthDiff = today.diff(relationshipStart, 'month') % 12
const dayDiff = today.diff(relationshipStart.add(yearDiff, 'year').add(monthDiff, 'month'), 'day')
const weekDiff = Math.floor(dayDiff/7)
const finalDayDiff = dayDiff % 7
const todayHTML = document.querySelector('.js-today')
const yearTogetherHTML = document.querySelector('.first-time-together')
const monthTogetherHTML = document.querySelector('.second-time-together')
const weekTogetherHTML = document.querySelector('.third-time-together')
const dayTogetherHTML = document.querySelector('.fourth-time-together')
const annivDate = relationshipStart.add(Number(yearDiff)+1, 'year')
const monthAnniv = annivDate.diff(today, 'month')
const annivDays = annivDate.diff(today.add(monthAnniv, 'month'), 'day')
const weekAnniv = Math.floor(annivDays/7)
const dayAnniv = annivDays % 7
const hourAnniv = annivDate.diff(today.add(monthAnniv, 'month').add(weekAnniv, 'week').add(dayAnniv, 'day'), 'hour') % 24
const annivMonthHTML = document.querySelector('.first-anniversary')
const annivWeekHTML = document.querySelector('.second-anniversary')
const annivDayHTML = document.querySelector('.third-anniversary')
const annivHourHTML = document.querySelector('.fourth-anniversary')
const monthsDiff = today.diff(relationshipStart, 'month')
const nextMonthsary = relationshipStart.add(monthsDiff+1, 'month')
const dayMonth = nextMonthsary.diff(today, 'day')
const hourMonth = nextMonthsary.diff(today, 'hour') % 24
const minuteMonth = nextMonthsary.diff(today, 'minute') % 60
const secondMonth = nextMonthsary.diff(today, 'second') % 60
const dayMonthHTML = document.querySelector('.first-monthsary')
const hourMonthHTML = document.querySelector('.second-monthsary')
const minuteMonthHTML = document.querySelector('.third-monthsary')
const secondMonthHTML = document.querySelector('.fourth-monthsary')


function generateTimeDiff() {
  todayHTML.innerHTML = formatToday
  yearTogetherHTML.innerHTML = yearDiff
  monthTogetherHTML.innerHTML = monthDiff
  weekTogetherHTML.innerHTML = weekDiff
  dayTogetherHTML.innerHTML = finalDayDiff
  annivMonthHTML.innerHTML = monthAnniv
  annivWeekHTML.innerHTML = weekAnniv
  annivDayHTML.innerHTML = dayAnniv
  annivHourHTML.innerHTML = hourAnniv
  dayMonthHTML.innerHTML = dayMonth
  hourMonthHTML.innerHTML = hourMonth
  minuteMonthHTML.innerHTML = minuteMonth
  secondMonthHTML.innerHTML = secondMonth
}
generateTimeDiff()
}
setInterval(() => {
  generateTimeline()
}, 1000)
