"use client";

import { motion } from "motion/react";

const nodes = [
  { x: "50%", y: "18%", main: true },
  { x: "30%", y: "38%" },
  { x: "70%", y: "38%" },
  { x: "50%", y: "45%" },
  { x: "20%", y: "65%" },
  { x: "40%", y: "65%" },
  { x: "60%", y: "65%" },
  { x: "80%", y: "65%" },
];


const lines = [
  "M500 150 L300 320",
  "M500 150 L700 320",
  "M500 150 L500 360",
  "M300 320 L200 520",
  "M300 320 L400 520",
  "M700 320 L600 520",
  "M700 320 L800 520",
];


export default function TechLeadershipNetwork() {

  return (

    <div
      className="
      pointer-events-none
      absolute
      inset-0
      overflow-hidden
      opacity-40
      "
    >


      {/* Connection System */}

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 800"
      >

        {lines.map((line,index)=>(

          <motion.path

            key={index}

            d={line}

            fill="none"

            stroke="rgba(34,211,238,0.35)"

            strokeWidth="2"

            animate={{
              opacity:[
                0.2,
                0.8,
                0.2
              ]
            }}

            transition={{
              duration:4,
              repeat:Infinity,
              delay:index*0.4
            }}

          />

        ))}


      </svg>



      {/* Leadership + Team Nodes */}

      {nodes.map((node,index)=>(


        <motion.div

          key={index}

          style={{
            left:node.x,
            top:node.y
          }}

          className={`
          absolute
          -translate-x-1/2
          rounded-full

          ${
            node.main
            ?
            "h-10 w-10 bg-cyan-300 shadow-[0_0_50px_rgba(34,211,238,1)]"
            :
            "h-4 w-4 bg-blue-300 shadow-[0_0_25px_rgba(96,165,250,1)]"
          }
          `}


          animate={{
            scale:[
              1,
              1.5,
              1
            ],
            opacity:[
              0.5,
              1,
              0.5
            ]
          }}

          transition={{
            duration:3,
            repeat:Infinity,
            delay:index*0.3
          }}

        />


      ))}




      {/* Moving Data Signal */}

      <motion.div

        className="
        absolute
        h-2
        w-2
        rounded-full
        bg-white
        shadow-[0_0_20px_white]
        "

        animate={{
          left:[
            "50%",
            "30%",
            "20%"
          ],

          top:[
            "18%",
            "38%",
            "65%"
          ]
        }}

        transition={{
          duration:5,
          repeat:Infinity,
          ease:"linear"
        }}

      />



      {/* Background Glow Core */}

      <motion.div

        className="
        absolute
        left-1/2
        top-[18%]
        -translate-x-1/2

        h-40
        w-40

        rounded-full

        bg-cyan-400/20

        blur-[80px]
        "

        animate={{
          scale:[
            1,
            1.3,
            1
          ]
        }}

        transition={{
          duration:5,
          repeat:Infinity
        }}

      />


    </div>

  );
}