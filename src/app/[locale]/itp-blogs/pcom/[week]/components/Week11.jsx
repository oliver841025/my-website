import PhotoFigure from '@/components/PhotoFigure';

const Week11 = () => {
  return (
    <main className="mx-auto w-full max-w-4xl p-4">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">
          Week 11: Final Project — Concept Development and Discussion
        </h1>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Concept</h2>

          <p>
            I want to create a custom musical instrument that uses light sensor readings to generate
            sound. The idea is to explore how light can become a medium for musical performance,
            rather than something we simply see. In a way, I want to translate a visual experience
            into an auditory one.
          </p>

          <p>
            I also want to lower the barrier to playing a musical instrument. Anyone who can move a
            flashlight around should be able to play it, even without any musical background. As for
            the arrangement of the sensors and the way the instrument will be played, I am still
            exploring different possibilities.
          </p>

        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Technical Approach</h2>

          <p>
            On the technical side, I plan to borrow a Daisy Pod from Jeff for testing. It has a more
            comprehensive audio library, which could help me improve the sound quality and explore
            different tones.
          </p>

          <p>
            I also really like its physical appearance. It looks like a miniature control console
            for an experimental electronic musical instrument, which fits the overall direction of
            my project quite well.
          </p>
        </section>
        <PhotoFigure
            className="mt-80 w-3/5 md:w-3/5"
            src="/pcom/week_11/daisy_pod.png"
            alt="Daisy Pod"
            caption="Daisy Pod"
          />
      </div>
    </main>
  );
};

export default Week11;
