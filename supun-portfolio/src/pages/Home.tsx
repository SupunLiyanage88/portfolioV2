import LiquidEther from "../component/Animations/LiquidEther";
import TextType from "../component/Animations/text/TextType";
import Navbar from "../component/Navbar";
import ProfilePic from "../assets/profilepic2.png";

function Home() {
  return (
    <>
      <div className="w-full h-screen bg-black relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
          <LiquidEther
            colors={["#5227ff", "#2b15d1", "#2ab7fe"]}
            mouseForce={20}
            cursorSize={100}
            isViscous={true}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={true}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={0}
            autoRampDuration={0.6}
          />
        </div>
        
        {/* Content Layer */}
        <div className="relative z-10">
          <Navbar />
          <div className="h-screen flex flex-col justify-center items-center text-center px-4">
          {/* Welcome text */}
          <div className="text-xl md:text-2xl lg:text-3xl text-white mb-12 max-w-3xl drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]">
            <TextType
              text={["High-Quality Code Meets Modern Design", "Crafting Scalable Systems with Precision", "Where Ideas Compile Into Reality"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="█"
              className="text-2xl md:text-3xl text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]"
            />
          </div>
          {/* Profile Pic */}
          <div className="w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img
              src={ProfilePic}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        </div>
      </div>
    </>
  );
}

export default Home;
