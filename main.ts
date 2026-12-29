OLED.init(128, 64)
basic.forever(function () {
    OLED.writeStringNewLine("Hola ")
    basic.pause(100)
    OLED.writeNumNewLine(0)
    basic.pause(100)
    OLED.clear()
})
