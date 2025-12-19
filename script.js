const secondhand = document.getElementById('second-hand');
const minutehand = document.getElementById('minute-hand');
const hourhand = document.getElementById('hour-hand');

function clockTick (){
    const date =new Date();
    const seconds=date.getSeconds()/60;
    const minutes =(seconds+ date.getMinutes())/60;
    const hour  =(minutes + date.getHours())/12;


    rotateclockhand(secondHand,seconds);
    rotateclockhand(minuteHand,minutes);
    rotateclockhand(hourHand, hours);

}
function rotateClockHand(element,ritate){
    element.style.setProperty('--rotation' *360);
}
setInterval(clockTick,1000);