input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    OLED.clear()
})
input.onButtonPressed(Button.A, function () {
    OLED.clear()
    OLED.drawRectangle(
    0,
    0,
    128,
    64
    )
})
input.onButtonPressed(Button.B, function () {
    OLED.clear()
    OLED.drawLine(
    0,
    0,
    128,
    0
    )
    basic.pause(500)
    OLED.drawLine(
    0,
    0,
    0,
    32
    )
})
OLED.init(128, 64)
OLED.writeStringNewLine("HOLA MUNDO")
basic.forever(function () {
	
})
