function f1() {
    let a = parseFloat(document.getElementById('inp1').value)
    let b = parseFloat(document.getElementById('inp2').value)
    let c = parseFloat(document.getElementById('inp3').value)
    let kW = a / 1000;               // Convert W → kW
    let costDay = kW * b * c;        // Cost per day
    let costMonth = costDay * 30;    // Cost per month
    let costYear = costDay * 365; 

    document.getElementById('res1').innerHTML = '' + costDay;
    document.getElementById('res2').innerHTML = '' + costMonth;
    document.getElementById('res3').innerHTML = '' + costYear;
}