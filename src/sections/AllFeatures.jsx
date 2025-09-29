import FeatureSection from "../components/FeatureSection";
import iconImg from "../assets/icon1.png";
import phoneImg from "../assets/frame 22.png";
import featureImg2 from "../assets/frame 23.png";
import featureImg3 from "../assets/frame 24.png";

export default function AllFeatures() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-[1536px] mx-auto  px-6 md:px-12">
        {/* 🔹 Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4">
            Lorem Ipsum is simply dummy text of the printing.
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's
          </p>
        </div>

        {/* 🔹 Feature Blocks */}
        <div className="space-y-0">
          {/* Feature 1 */}
          <FeatureSection
            eyebrow="Lorem Ipsum is simply dummy text"
            subtext="Lorem Ipsum is simply dummy text"
            title={{
              highlight: "Lorem Ipsum",
              rest: " is simply dummy text of the printing.",
            }}
            body="KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS."
            iconImg={iconImg}
            iconBg="#08D3BB"
            featureImg={phoneImg}
            imageOn="right"
          />

          {/* Feature 2 */}
          <FeatureSection
            eyebrow="Lorem Ipsum is simply dummy text"
            subtext="Lorem Ipsum is simply dummy text"
            title={{
              highlight: "Lorem Ipsum",
              rest: " is simply dummy text of the printing.",
            }}
            body="KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS."
            iconImg={iconImg}
            iconBg="#1090CB"
            featureImg={featureImg2}
            imageOn="left"
          />

          {/* Feature 3 */}
          <FeatureSection
            eyebrow="Lorem Ipsum is simply dummy text"
            subtext="Lorem Ipsum is simply dummy text"
            title={{
              highlight: "Lorem Ipsum",
              rest: " is simply dummy text of the printing.",
            }}
            body="KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & iOS."
            iconImg={iconImg}
            iconBg="#9208D3"
            featureImg={featureImg3}
            imageOn="right"
            withCircle={true}
          />
        </div>
      </div>
    </section>
  );
}
