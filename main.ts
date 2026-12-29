input.onButtonPressed(Button.A, function () {
    OLED.drawLine(
    0,
    0,
    128,
    64
    )
})
input.onButtonPressed(Button.B, function () {
	
})
OLED.init(128, 64)
basic.forever(function () {
    OLED.writeStringNewLine("HOLA MUNDO")
    basic.pause(2000)
    OLED.writeNumNewLine(1234567890)
    basic.pause(2000)
    OLED.clear()
})
