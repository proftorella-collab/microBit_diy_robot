radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        kitronik_servo_lite.turnRight(90)
    } else if (receivedNumber == 1) {
        kitronik_servo_lite.forward()
    } else if (receivedNumber == 2) {
        kitronik_servo_lite.turnLeft(90)
    } else if (receivedNumber == 3) {
        kitronik_servo_lite.stop()
    }
})
radio.setGroup(95)
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        radio.sendNumber(0)
    } else if (input.buttonIsPressed(Button.B)) {
        radio.sendNumber(1)
    } else if (input.buttonIsPressed(Button.AB)) {
        radio.sendNumber(2)
    } else {
        radio.sendNumber(3)
    }
})
