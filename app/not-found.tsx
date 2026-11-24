import { PageIntro } from "@/components/GridMarkers";
import { MagneticButton } from "@/components/MagneticButton";

export default function NotFound() {
  return (
    <PageIntro
      label="PAGE NOT FOUND"
      title="A different path?"
      accent="Let’s get you back."
      description="This preview page does not exist."
    >
      <div className="mt-8">
        <MagneticButton href="/" variant="orange" size="lg">
          Back to Home
        </MagneticButton>
      </div>
    </PageIntro>
  );
}
