const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

const judgeRadio = (val, answer) => {
  return answer.indexOf(val) > -1
}

const judgeCheckbox = (val, answer) => {
  return (val.length === answer.length && Array.from(new Set([...val, ...answer])).length === answer.length)
}

module.exports = {
  formatTime,
  judgeRadio,
  judgeCheckbox
}
