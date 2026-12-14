'use strict';

const sportsRecords = [[20,100],[22,114],[24,119],[24,128],[26,136],[28,145],[30,163]];
const sportsLines = {
  A:{slope:6,intercept:-20},
  B:{slope:4,intercept:26}
};
const sportsHoldout = {temperature:27,actual:151};
const sportsForecast = {expected:29,hot:34};
function sportsPredict(line,temperature) {
  const {slope,intercept} = sportsLines[line];
  return slope*temperature + intercept;
}
function sportsMeanAbsoluteError(line) {
  const total = sportsRecords.reduce((sum,[temperature,actual])=>sum+Math.abs(sportsPredict(line,temperature)-actual),0);
  return total/sportsRecords.length;
}
