import VideoFigure from '@/components/VideoFigure';
import PhotoFigure from '@/components/PhotoFigure';

const Week10 = () => {
  return (
    <main className="mx-auto w-full max-w-4xl p-4">
      <h3 className="text-2xl font-bold">Week 10: Motor-gascar: The Motor Adventure</h3>

      <PhotoFigure
        className="mt-8 w-3/5 md:w-3/5"
        src="/pcom/week_10/motor_set.png"
        alt="Motor set"
        caption="Motor set"
      />

      <article className="mt-10 space-y-8 leading-relaxed">
        <section>
          <h4 className="mb-3 text-xl font-bold">1. Understanding How a DC Motor Works</h4>
          <p>
            This week, I learned how to control a DC motor using Arduino. Unlike an LED, a motor requires more current
            to operate, so it cannot be powered directly by an Arduino GPIO pin.
          </p>
          <p className="mt-3">
            Instead, I learned to use a transistor as an electronic switch. The Arduino sends a control signal to the
            transistor, allowing current from an external power supply to flow through the motor. This also allows me to
            control the motor speed using PWM.
          </p>
        </section>

        <VideoFigure
          className="mt-8 w-3/5 md:w-3/5"
          src="/pcom/week_10/motor_speed.MOV"
          alt="motor speed control"
          caption="Motor speed control"
        />

        <section>
          <h4 className="mb-3 text-xl font-bold">2. Understanding the Motor Wiring</h4>

          <p>
            After understanding how a DC motor works, I started learning how to connect it to an Arduino circuit. Since
            a motor requires more current than an Arduino GPIO pin can provide, I used an NPN transistor as a switch and
            an external power supply to drive the motor.
          </p>

          <p className="mt-3">The basic connections are:</p>

          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>Motor positive (+):</strong> Connected to the positive terminal of the external power supply.
            </li>
            <li>
              <strong>Motor negative (-):</strong> Connected to the Collector of the NPN transistor.
            </li>
            <li>
              <strong>Emitter:</strong> Connected to GND.
            </li>
            <li>
              <strong>Base:</strong> Connected to an Arduino GPIO pin through a resistor.
            </li>
            <li>
              <strong>Common Ground:</strong> The negative terminal of the external power supply and Arduino GND must be
              connected together.
            </li>
          </ul>

          <p className="mt-3">
            I initially wondered why the motor&apos;s negative wire had to connect to the Collector instead of directly
            to GND. The reason is that the transistor works as a switch on the low side of the circuit. When the Arduino
            sends a HIGH signal to the Base, the transistor turns on, allowing current to flow from the external power
            supply, through the motor, and then through the Collector and Emitter to GND.
          </p>

          <p className="mt-3">
            When the Arduino sends a LOW signal, the transistor turns off and interrupts the current path. This is how
            the Arduino can control the motor without supplying the motor&apos;s operating current directly.
          </p>

          <h5 className="mt-5 mb-2 font-semibold">Why Do I Need a Resistor at the Base?</h5>

          <p>
            I also learned that I cannot connect the Arduino GPIO pin directly to the Base of a BJT transistor. The
            Base-Emitter junction behaves like a diode, so connecting it directly could allow too much current to flow
            from the Arduino pin.
          </p>

          <p className="mt-3">
            A resistor is placed between the Arduino GPIO pin and the Base to limit the Base current. This protects both
            the Arduino and the transistor from excessive current.
          </p>

          <h5 className="mt-5 mb-2 font-semibold">
            Why Do the Arduino and External Power Supply Need a Common Ground?
          </h5>

          <p>
            Another important concept I learned was common ground. At first, I did not understand why the negative
            terminal of the external battery also needed to connect to the breadboard&apos;s GND rail.
          </p>

          <p className="mt-3">
            The reason is that the Arduino and the external power supply need a shared voltage reference. Without a
            common ground, the Arduino&apos;s control signal would not have a reliable reference for the
            transistor&apos;s Base voltage.
          </p>

          <p className="mt-3">
            Connecting both grounds also completes the current path. The motor current flows from the external power
            supply&apos;s positive terminal, through the motor and transistor, and returns to the external power
            supply&apos;s negative terminal.
          </p>

          <p className="mt-3">
            This helped me understand that GND is not simply a place to connect unused wires. It is an essential part of
            the circuit and provides a common reference point for different components.
          </p>
        </section>

        <section>
          <h4 className="mb-3 text-xl font-bold">3. Why Does a DC Motor Need a Diode?</h4>
          <p>
            A DC motor contains coils, which behave like inductors. When the motor is switched off, the collapsing
            magnetic field can generate a sudden voltage spike called back EMF. This voltage spike may damage the
            transistor or other electronic components.
          </p>
          <p className="mt-3">
            To protect the circuit, I added a flyback diode in parallel with the motor. I used a 1N4001 diode, which has
            a black stripe marking its cathode.
          </p>
          <p className="mt-3">
            The cathode (striped side) connects to the motor&apos;s positive terminal, while the anode connects to the
            motor&apos;s negative terminal. I accidentally connected the diode in the wrong direction at first, which
            prevented the motor from working properly. This helped me understand why diode polarity matters.
          </p>
        </section>

        <section>
          <h4 className="mb-3 text-xl font-bold">4. Transistors vs. MOSFETs</h4>
          <p>I also learned the difference between a regular transistor (BJT) and a MOSFET.</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>BJT:</strong> A current-controlled device. A resistor is needed between the Arduino GPIO pin and
              the Base to limit the current and protect both the Arduino and the transistor.
            </li>
            <li>
              <strong>MOSFET:</strong> A voltage-controlled device. The Gate controls whether current can flow between
              the Drain and Source. It requires very little steady-state input current.
            </li>
          </ul>
          <p className="mt-3">
            I have IRFZ44 and P45NF06 MOSFETs, but I learned that not every MOSFET can be fully turned on by a
            low-voltage Arduino signal. It is important to check the datasheet and the Gate voltage requirements before
            choosing one.
          </p>
        </section>

        <VideoFigure
          className="mt-8 w-3/5 md:w-3/5"
          src="/pcom/week_10/motor_reverse.MOV"
          alt="motor reverse control"
          caption="Motor reverse control"
        />

        <section>
          <h4 className="mb-3 text-xl font-bold">5. Different Types of Motors</h4>
          <p>
            I explored three common types of motors and learned that each one is designed for different kinds of
            movement.
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-2">Motor Type</th>
                  <th className="p-2">How It Works</th>
                  <th className="p-2">Common Uses</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2 font-semibold">DC Motor</td>
                  <td className="p-2">Continuous rotation; speed can be controlled with PWM.</td>
                  <td className="p-2">Fans, wheels, pumps</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-semibold">Stepper Motor</td>
                  <td className="p-2">Moves in precise, discrete steps.</td>
                  <td className="p-2">3D printers, positioning systems</td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-semibold">Servo Motor</td>
                  <td className="p-2">Moves toward a target position using feedback.</td>
                  <td className="p-2">Robotic arms, joints</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-3">
            This comparison helped me understand that choosing a motor depends on the type of movement I want to create,
            rather than simply choosing one that can rotate.
          </p>
        </section>

        <section>
          <h4 className="mb-3 text-xl font-bold">6. Learning to Use a Motor Driver: TB6612FNG</h4>
          <p>
            I also explored the TB6612FNG motor driver, which uses an H-bridge circuit to control a DC motor. Unlike a
            single transistor, it allows me to control both the motor&apos;s direction and speed.
          </p>
          <p className="mt-3">I learned about several important pins:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong>PWMA:</strong> Controls motor speed using PWM.
            </li>
            <li>
              <strong>AIN1 / AIN2:</strong> Control motor direction.
            </li>
            <li>
              <strong>AO1 / AO2:</strong> Connect to the motor terminals.
            </li>
            <li>
              <strong>VM:</strong> Supplies power to the motor.
            </li>
            <li>
              <strong>VCC:</strong> Supplies power to the driver&apos;s logic circuit.
            </li>
            <li>
              <strong>GND:</strong> Ground connection.
            </li>
            <li>
              <strong>STBY:</strong> Enables the motor driver when set HIGH.
            </li>
          </ul>
          <p className="mt-3">
            One important concept I learned is common ground. The Arduino and the external motor power supply need to
            share a ground connection so that the control signals have the same voltage reference.
          </p>
        </section>

        <PhotoFigure
          className="mt-8 w-3/5 md:w-3/5"
          src="/pcom/week_10/capacitor.png"
          alt="Capacitor"
          caption="Decoupling capacitor"
        />

        <section>
          <h4 className="mb-3 text-xl font-bold">7. What Is a Decoupling Capacitor?</h4>
          <p>I also learned why a capacitor is often connected near the motor driver&apos;s power supply pins.</p>
          <p className="mt-3">
            When a motor starts or changes speed, it can suddenly draw more current. This may cause voltage fluctuations
            and electrical noise in the power supply. A decoupling capacitor helps stabilize the supply by providing a
            small amount of stored energy during these brief changes.
          </p>
          <p className="mt-3">
            In the circuit, I used an electrolytic capacitor across VM and GND. I also learned that capacitor polarity
            matters: the positive terminal connects to the positive supply, and the negative terminal connects to GND.
          </p>
          <p className="mt-3">
            A capacitor does not replace a proper power supply or voltage regulator, but it helps reduce sudden voltage
            fluctuations and noise.
          </p>
        </section>

        <PhotoFigure
          className="mt-8 w-3/5 md:w-3/5"
          src="/pcom/week_10/motor_driver.png"
          alt="Motor Driver"
          caption="Motor Driver"
        />

        <section>
          <h4 className="mb-3 text-xl font-bold">8. What I Learned</h4>
          <p>
            Before this week, I thought controlling a motor was simply about connecting two wires to a power source. Now
            I understand that there are several important components involved in controlling and protecting a motor
            circuit.
          </p>
          <p className="mt-3">
            I learned how transistors and MOSFETs work as switches, why a flyback diode is necessary, how different
            motor types produce different kinds of movement, and why external power and decoupling capacitors are
            important.
          </p>
          <p className="mt-3">
            I am especially interested in exploring how motors can be used in physical interactions and kinetic
            sculptures. Understanding these fundamentals gives me a better starting point for building more complex
            interactive prototypes.
          </p>
        </section>
      </article>
    </main>
  );
};

export default Week10;
