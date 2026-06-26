const text=document.getElementById("text");

const speakBtn=document.getElementById("speak");
const pauseBtn=document.getElementById("pause");
const resumeBtn=document.getElementById("resume");
const stopBtn=document.getElementById("stop");

const voiceSelect=document.getElementById("voices");

const rate=document.getElementById("rate");
const pitch=document.getElementById("pitch");

let voices=[];

function loadVoices(){

voices=speechSynthesis.getVoices();

voiceSelect.innerHTML="";

voices.forEach((voice,index)=>{

const option=document.createElement("option");

option.value=index;

option.text=voice.name+" ("+voice.lang+")";

voiceSelect.appendChild(option);

});

}

speechSynthesis.onvoiceschanged=loadVoices;

loadVoices();

speakBtn.onclick=()=>{

const speech=new SpeechSynthesisUtterance(text.value);

speech.voice=voices[voiceSelect.value];

speech.rate=rate.value;

speech.pitch=pitch.value;

speechSynthesis.speak(speech);

};

pauseBtn.onclick=()=>{

speechSynthesis.pause();

};

resumeBtn.onclick=()=>{

speechSynthesis.resume();

};

stopBtn.onclick=()=>{

speechSynthesis.cancel();

};