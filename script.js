// Fill in verified building bounds before submitting. Each bound uses decimal degrees.
const locations = [
  {name:'Arbor Grill', bounds:null},
  {name:'University Library', bounds:null},
  {name:'Student Recreation Center', bounds:null},
  {name:'Bayramian Hall', bounds:null},
  {name:'Jacaranda Hall', bounds:null}
];
let map, index, score, started, timer, rectangles=[];
const $ = id => document.getElementById(id);
function initMap(){
  map = new google.maps.Map($('map'), {
    center:{lat:34.2402,lng:-118.5295}, zoom:16,
    gestureHandling:'none', disableDefaultUI:true, disableDoubleClickZoom:true,
    keyboardShortcuts:false, clickableIcons:false,
    styles:[{featureType:'poi',elementType:'labels',stylers:[{visibility:'off'}]},{elementType:'labels.text',stylers:[{visibility:'off'}]}]
  });
  map.addListener('dblclick', answer);
  $('restart').addEventListener('click', reset);
  reset();
}
function elapsed(){return Math.floor((Date.now()-started)/1000);}
function update(){ $('stats').textContent=`Question ${Math.min(index+1,5)}/5 | Score ${score}/5 | ${elapsed()}s`; }
function reset(){
  clearInterval(timer); rectangles.forEach(r=>r.setMap(null)); rectangles=[];
  index=0;score=0;started=Date.now();$('history').replaceChildren();$('feedback').textContent='';
  $('question').textContent=`Where is ${locations[0].name}?`;
  $('setup').textContent=locations.some(l=>!l.bounds)?'Setup mode: double-click the map to collect coordinates. Add verified bounds in script.js.':'';
  showBest();update();timer=setInterval(update,1000);
}
function showBest(){try{$('best').textContent='Best score: '+(localStorage.getItem('csunBest')||'0')+'/5';}catch(e){$('best').textContent='High score unavailable';}}
function answer(event){
  if(index>=locations.length)return;
  const location=locations[index];
  if(!location.bounds){$('setup').textContent=`Coordinates: ${event.latLng.lat().toFixed(6)}, ${event.latLng.lng().toFixed(6)}`;return;}
  const correct=new google.maps.LatLngBounds({lat:location.bounds.south,lng:location.bounds.west},{lat:location.bounds.north,lng:location.bounds.east}).contains(event.latLng);
  if(correct)score++;
  const color=correct?'#16823e':'#c52233';
  rectangles.push(new google.maps.Rectangle({map,bounds:location.bounds,strokeColor:color,strokeWeight:2,fillColor:color,fillOpacity:.35,clickable:false}));
  const result=correct?'Correct!':'Incorrect.';
  $('feedback').textContent=result;$('feedback').className=correct?'correct':'wrong';
  const li=document.createElement('li');li.textContent=`${location.name}: ${result}`;li.className=$('feedback').className;$('history').append(li);
  index++;update();
  if(index===locations.length){clearInterval(timer);$('question').textContent=`Finished! ${score} correct, ${5-score} incorrect.`;try{localStorage.setItem('csunBest',String(Math.max(score,Number(localStorage.getItem('csunBest')||0))));}catch(e){}showBest();}
  else $('question').textContent=`Where is ${locations[index].name}?`;
}
window.initMap=initMap;
