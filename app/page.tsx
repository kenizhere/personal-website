import CircularGallery from "@/components/CircularGallery";
import GitHubBtn from "@/components/GitHubBtn";
import LinkedInBtn from "@/components/LinkedInBtn";
import ResumeDownloadBtn from "@/components/ResumeDownloadBtn";
import ViewPDF from "@/components/ViewPDF";
import Image from "next/image";
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import React from 'react'
import ViewPDFWrapper from "@/components/ViewPDFWrapper";




const page = () => {
  return (
    /* Flex container with column direction, centered items, minimum height of the screen, and padding on the y-axis
       py-2 adds padding of 0.5rem (8px) on the top and bottom*/
    <main className="">
      <section className="flex-row items-center justify-center px-4 py-2">
        <div className="text-center"> 
          <h1 className="mb-6">Hey, I'm just Ken</h1>
          <p className="text-lg max-w-lg mx-auto font-inter">
            Connect with me on LinkedIn or check out my GitHub for my latest projects and contributions.
          </p>
          <div className= "flex-row justify-center items-center space-x-5">
            <LinkedInBtn />
            <GitHubBtn />
            
          </div>
        </div>
        <div className="hide-on-mobile">
          <Image
            src="/images/ken-duong.png"
            alt="Ken Duong"
            width={550}
            height={550}
          />
        </div>
      </section>

      <section className="justify-center items-center px-4 py-2 bg-dark mt-20">
        <div className="text-white mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-8">About Me</h1>
          <p className="text-lg max-w-4xl">
            Hello! My name is Ken Duong, a junior majoring in Computer System Engineering at Arizona State University.
            I was born in <a href="https://awinterescape.com/ho-chi-minh-city-vietnam/" target="_blank" rel="noopener noreferrer"><span className="text-blue-500 font-bold hover:underline">Ho Chi Minh City</span></a>, Vietnam, the origin country of the famous dish “pho.” 
            I am excited about exploring many new things, especially visiting foreign countries and immersing myself in their cultures. 
            Going into a new environment helped me learn to adapt quickly and be ready and courageous when facing challenges.
            I am interested in everything related to music, such as concerts, genres like Hip-hop, R&B, and, most recently, alternative rock and pop punk. My favorite artists currently include Dog Park, Malcolm Todd, and Daniel Caesar. 
          </p>
        </div>

        <div className="relative h-[600px] w-full overflow-hidden">
          <CircularGallery
            bend={-0.8}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.09}
            // Optionally load a custom font for the labels.
            // Accepts a stylesheet URL (e.g. Google Fonts) or a direct font file.
            fontUrl="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
            font="bold 30px Montserrat"
            scrollSpeed={0.5}
            itemScale={1}
          />
        </div>
      </section>

      <section className="items-center justify-start py-2 px-4 bg-dark">
        <div className="w-full text-center text-white py-8 px-4">
          <h1 className="font-bold mb-20">Projects</h1>
          <details className="group border-b border-white/20 text-left">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 hover:text-blue-400 [&::-webkit-details-marker]:hidden">
              <h2 className="text-2xl md:text-3xl font-bold">Spain Beach Cleanup Robot</h2>
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="flex flex-col gap-12 md:flex-row justify-between items-start pt-2 pb-10">
              <div className="w-full md:flex-1 text-left">
                <p className="text-lg">
                  I am the electrical team&apos;s design lead of Spain Beach Cleanup Robot, a team working with faculty at the Universitat Politècnica de Catalunya (UPC) in Barcelona to build an autonomous beach-cleanup robot. As design lead, I also develop the robot's navigation and control software.
                </p>
                <ul className="list-['-_'] mt-5 pl-6 space-y-4 text-lg">
                  <li>
                    I am designing the ROS 2 motor-control layer on a Raspberry Pi to translate Nav2 velocity commands into real-time signals for our differential-drive hardware.
                  </li>
                  <li>
                    I am building coverage path-planning algorithms in Nav2 so the robot can autonomously sweep designated beach sections without missing spots and navigate around obstacles.
                  </li>
                  <li>
                    To test safely before hitting the sand, I built a Gazebo simulation integrating a custom URDF/Xacro model, 2D LiDAR, AMCL localization, and MPPI control.
                  </li>
                </ul>
                <h3 className="text-xl mt-8 mb-3 font-bold">Awards & Recognition</h3>
                <ul className="list-['-_'] pl-6 space-y-4 text-lg">
                  <li>
                    Won 2nd place and $1,000 at ASU&apos;s EPICS Elite competition.
                  </li>
                  <li>
                    Won $2,500 for our company, Shoreline Robotics LLC, at Demo Day, hosted by ASU&apos;s J. Orin Edson Entrepreneurship + Innovation Institute.
                  </li>
                  <li>
                    Received the Catalyst Award at the Generator Award event for making considerable progress on the project over the semester.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6 w-full md:w-1/2 max-w-[550px] items-center">
                <Image
                  src="/images/prototypepic.png"
                  alt="CAD model of the beach cleanup robot prototype"
                  width={600}
                  height={300}
                  className="w-3/4 h-auto"
                />
                <Image
                  src="/images/sbcwin-large.png"
                  alt="Three Spain Beach Cleanup Robot team members wearing medals"
                  width={784}
                  height={1036}
                  className="w-1/2 max-w-[300px] h-auto mx-auto"
                />
              </div>
            </div>
          </details>
          
          <details className="group border-b border-white/20 text-left">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 hover:text-blue-400 [&::-webkit-details-marker]:hidden">
              <h2 className="text-2xl md:text-3xl font-bold">FalseAlarm: Fact-Checking Chrome Extension</h2>
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="flex flex-col gap-12 md:flex-row justify-between items-start pt-2 pb-10">
              <div className="w-full md:flex-1 text-left">
                <p className="text-lg">
                  I co-developed FalseAlarm, a Chrome extension that finds questionable claims on webpages and highlights them in place with AI-generated verdicts, explanations, and source links. It won the MLH Build Your Hackathon A-Team with SpaceXSI Prize at SunHacks 2026.
                </p>
                <ul className="list-['-_'] mt-5 pl-6 space-y-4 text-lg">
                  <li>
                    I helped build the extension in TypeScript and Node.js, using the Gemini and Grok APIs.
                  </li>
                  <li>
                    I built a tiered fact-checking pipeline that extracts claims with Gemini, searches Google Scholar and OpenAlex, then falls back to Wikipedia, DuckDuckGo, and Grok web search.
                  </li>
                  <li>
                    To guard against made-up AI output, I added checks that each flagged claim actually appears on the page and that Grok&apos;s source links match its web search citations.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6 w-full md:w-1/2 max-w-[550px] items-center max-md:empty:hidden">
                {/* Add this project's two <Image /> tags here */}
              </div>
            </div>
          </details>

          <details className="group border-b border-white/20 text-left">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 hover:text-blue-400 [&::-webkit-details-marker]:hidden">
              <h2 className="text-2xl md:text-3xl font-bold">Sun Devil Rocketry: Website &amp; Flight Software GUI</h2>
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="flex flex-col gap-12 md:flex-row justify-between items-start pt-2 pb-10">
              <div className="w-full md:flex-1 text-left">
                <p className="text-lg">
                  I am a software developer on the avionics team at Sun Devil Rocketry, Arizona State University&apos;s student rocketry club. My role is building the dashboard the team uses to monitor flight telemetry, along with the club&apos;s public website.
                </p>
                <ul className="list-['-_'] mt-5 pl-6 space-y-4 text-lg">
                  <li>
                    I am contributing to a Next.js and TypeScript telemetry dashboard that connects to flight boards over serial and streams live sensor data using Server-Sent Events and Axios APIs.
                  </li>
                  <li>
                    I am building features for the React and Vite public website, including client-side routing, reusable navigation components, and project and member pages driven by typed JSON data.
                  </li>
                  <li>
                    To make both sites work on any device, I adapted their layouts for mobile, tablet, and desktop screens using flexbox and grid.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6 w-full md:w-1/2 max-w-[550px] items-center max-md:empty:hidden">
                {/* Add this project's two <Image /> tags here */}
              </div>
            </div>
          </details>

          <details className="group border-b border-white/20 text-left">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 hover:text-blue-400 [&::-webkit-details-marker]:hidden">
              <h2 className="text-2xl md:text-3xl font-bold">Autonomous Mobile Robot</h2>
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="flex flex-col gap-12 md:flex-row justify-between items-start pt-2 pb-10">
              <div className="w-full md:flex-1 text-left">
                <p className="text-lg">
                  For a class project, I programmed a two-wheel robot to drive itself through a maze and find its way to a chosen destination. I wrote the software in C on a Raspberry Pi Pico 2, integrating motor drivers, encoders, and ultrasonic, line, and color sensors.
                </p>
                <ul className="list-['-_'] mt-5 pl-6 space-y-4 text-lg">
                  <li>
                    I implemented PID speed control for each motor, using interrupt-driven encoder feedback to adjust PWM and keep the speed consistent across different surfaces.
                  </li>
                  <li>
                    I designed wall-following maze navigation using an ultrasonic sensor mounted on a servo.
                  </li>
                  <li>
                    To reach a selected destination, I built color-based path navigation that combines line sensors with an I2C color sensor.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6 w-full md:w-1/2 max-w-[550px] items-center max-md:empty:hidden">
                {/* Add this project's two <Image /> tags here */}
              </div>
            </div>
          </details>

          <details className="group border-b border-white/20 text-left">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 hover:text-blue-400 [&::-webkit-details-marker]:hidden">
              <h2 className="text-2xl md:text-3xl font-bold">LKConnections: Full-Stack E-Commerce Platform</h2>
              <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-180">▾</span>
            </summary>
            <div className="flex flex-col gap-12 md:flex-row justify-between items-start pt-2 pb-10">
              <div className="w-full md:flex-1 text-left">
                <p className="text-lg">
                  I am building a full-stack online store for LKConnections, a laptop retailer. My work covers the whole platform, from the database and API to the storefront customers see.
                </p>
                <ul className="list-['-_'] mt-5 pl-6 space-y-4 text-lg">
                  <li>
                    I am developing the listing, user, and order flows with Next.js API routes, MongoDB, and typed Mongoose data models.
                  </li>
                  <li>
                    I designed a responsive storefront in Tailwind CSS, with clear product layouts that make browsing and purchasing easier.
                  </li>
                  <li>
                    To showcase the laptops, I built an interactive WebGL image gallery with OGL and integrated Cloudinary for image uploads and optimized delivery.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6 w-full md:w-1/2 max-w-[550px] items-center max-md:empty:hidden">
                {/* Add this project's two <Image /> tags here */}
              </div>
            </div>
          </details>


        </div>
        
      </section>


      <section className="items-center justify-center py-2 px-4 bg-dark mt-20">
        <div className="text-center text-white py-8 px-4">
          <h1 className="font-bold mb-8">Resume</h1>
          <p className="text-lg mb-8 text-center">
            Here is my resume, detailing my experience and skills.
          </p>
          <ResumeDownloadBtn />
        </div>
        <div className="mt-8 hide-on-mobile">
          <ViewPDFWrapper filePath="/files/Duc Duy Lam (Ken) Duong_Resume (final).pdf"/>
        </div>
      </section>
    </main>
  )
}

export default page
