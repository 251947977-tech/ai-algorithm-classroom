// Classroom simulation. x is temperature; y is cups sold.
const iceCreamDays = [[18,26],[20,34],[22,36],[24,46],[26,50],[28,57],[29,59]];
const sampleLines = {A:[34,58], B:[27,63]};
const stockDay = {temperature:30, actual:64};
const storageKeys = {passed:'dl-local-linreg', started:'dl-desktop-started', lesson:'dl-student-linreg-v1', groups:'dl-teacher-linreg-groups-v1'};
function predictCups([left,right], temperature) {
  return left+(right-left)*(temperature-18)/12;
}
function averageDistance(line) {
  return iceCreamDays.reduce((sum,[x,y])=>sum+Math.abs(y-predictCups(line,x)),0)/iceCreamDays.length;
}
function classroomRead(key) { try{return localStorage.getItem(key)}catch{return null} }
function classroomWrite(key,value) { try{localStorage.setItem(key,value);return true}catch{return false} }
function classroomJson(key,fallback) { try{return JSON.parse(classroomRead(key))??fallback}catch{return fallback} }
