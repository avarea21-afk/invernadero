let contador = 0
function humedad () {
	
}
function control2 () {
	
}
function luminosidad () {
    contador = contador
    if (input.lightLevel() <= 127) {
        contador += 1
        basic.showIcon(IconNames.Chessboard)
    } else {
    	
    }
}
function temperatura () {
	
}
loops.everyInterval(1000, function () {
    control2()
    luminosidad()
    temperatura()
})
