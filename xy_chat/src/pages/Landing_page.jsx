import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { use } from "react";

function RobotModel() {
  const { scene } = useGLTF("/stylized_robot_0_9_max.glb");
  return <primitive object={scene} scale={2} position={[0, 0, 0]} />;
}

function LandingPage() {
  return (
    <div className="w-full h-screen overflow-y-scroll snap-y snap-mandatory">
      <div className="relative w-full h-screen overflow-hidden snap-start">
        <img
          src="codecov-svgrepo-com.svg"
          className="absolute top-[1%] left-[2%] md:top[2%] md:left-[2%] lg:top-[2%] lg:left-[.5%]  z-20 h-[5%] w-[10%] md:h-[10%] md:w-[10%] lg:w-[5%] lg:h-[10%]"
        ></img>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 20 }}
          className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] w-full h-full"
        >
          <ambientLight intensity={2} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <RobotModel />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
        </Canvas>
        <div className="absolute inset-x-0 bottom-[10%] flex flex-col items-center justify-center ">
          <div className="bg-white/0 backdrop-blur-lg rounded-2xl p-8 shadow-2xl text-center">
            <p className="text-white/80 mb-6 roboto ">
              Experience the future of messaging
            </p>
            <div className="flex justify-center gap-4">
              <button className="roboto bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300">
                Sign Up
              </button>
              <button className="roboto border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition duration-300">
                Log In
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="h-screen w-full snap-start bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white flex flex-col items-center justify-center p-6 gap-y-10">
        <div className="w-full h-[20%] flex flex-col justify-center items-center">
          <h1 className="text-2xl font-bold ">Welcome to XY Chat</h1>
          <p className="text-lg text-center max-w-2xl text-white/80">
            Connect with friends and family like never before.
          </p>
        </div>
        <div className="h-[60%] w-full ">
          <div className="grid grid-rows-3 h-full w-full gap-5">
            <div className="h-full w-full px-[20%] sm:px-[30%] md:px-[35%] lg:px-[40%]   rounded-2xl">
              <div className="h-full w-full flex flex-col items-center justify-center shadow-lg backdrop-blur-lg rounded-2xl bg-white/10 hover:bg-white/20 active:bg-white/20 transition duration-300">
                <img src="shield-check.svg" alt="" className="h-[60%] w-full" />
                <div className="text-white/80">Protected</div>
              </div>
            </div>
            <div className="h-full w-full px-[20%] sm:px-[30%] md:px-[35%] lg:px-[40%] rounded-2xl">
              <div className="h-full w-full flex flex-col items-center justify-center bg-white/10 shadow-lg backdrop-blur-lg rounded-2xl hover:bg-white/20  active:bg-white/20 transition duration-300">
                <img src="messages.svg" className="h-[60%] w-full" alt=""></img>
                <div className="text-white/80">Messaging</div>
              </div>
            </div>
            <div className="w-full h-full px-[20%] sm:px-[30%] md:px-[35%] lg:px-[40%] rounded-2xl">
              <div className="bg-white/10 h-full flex flex-col items-center justify-center w-full shadow-lg backdrop-blur-lg rounded-2xl hover:bg-white/20 active:bg-white/20 transition duration-300">
                <img
                  src="video-camera-alt.svg"
                  className="h-[60%] w-full"
                  alt=""
                ></img>
                <h1 className="text-white/80">Video Calls</h1>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[20%] w-full text-center px-[20%] sm:px-[30%] md:px-[35%] lg:px-[40%]">
          <div className="w-full h-full flex flex-col">
            <button className="text-red  bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-300 active:bg-yellow-300 transition duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
