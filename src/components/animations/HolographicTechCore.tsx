"use client";

import { motion } from "motion/react";

export default function HolographicTechCore() {
  return (
    <div
      className="
      pointer-events-none
      absolute
      left-1/2
      top-32
      -translate-x-1/2

      h-[500px]
      w-[500px]

      opacity-60
      "
    >

      {/* Outer rotating ring */}

      <motion.div
        animate={{
          rotate:360,
        }}
        transition={{
          duration:30,
          repeat:Infinity,
          ease:"linear",
        }}

        className="
        absolute
        inset-0

        rounded-full

        border
        border-cyan-300/20

        shadow-[0_0_80px_rgba(34,211,238,0.15)]
        "
      />


      {/* Second hologram ring */}

      <motion.div

        animate={{
          rotate:-360,
        }}

        transition={{
          duration:20,
          repeat:Infinity,
          ease:"linear",
        }}

        className="
        absolute

        left-12
        top-12

        h-[400px]
        w-[400px]

        rounded-full

        border
        border-blue-300/20

        "
      />



      {/* Core Energy */}

      <motion.div

        animate={{
          scale:[
            1,
            1.15,
            1
          ],

          opacity:[
            0.5,
            0.9,
            0.5
          ]
        }}

        transition={{
          duration:4,
          repeat:Infinity,
          ease:"easeInOut"
        }}

        className="
        absolute

        left-1/2
        top-1/2

        h-40
        w-40

        -translate-x-1/2
        -translate-y-1/2

        rounded-full

        bg-gradient-to-r
        from-cyan-400
        via-blue-400
        to-indigo-500

        blur-2xl
        "
      />



      {/* Core Center */}

      <motion.div

        animate={{
          scale:[
            1,
            1.3,
            1
          ]
        }}

        transition={{
          duration:3,
          repeat:Infinity,
        }}

        className="
        absolute

        left-1/2
        top-1/2

        h-16
        w-16

        -translate-x-1/2
        -translate-y-1/2

        rounded-full

        bg-white

        shadow-[0_0_50px_rgba(255,255,255,0.9)]
        "
      />



      {/* Floating Data Points */}

      {
        Array.from({length:12}).map((_,index)=>(

          <motion.div

            key={index}

            className="
            absolute

            h-2
            w-2

            rounded-full

            bg-cyan-200

            shadow-[0_0_15px_rgba(34,211,238,1)]
            "

            style={{
              left:`${10+Math.random()*80}%`,
              top:`${10+Math.random()*80}%`,
            }}

            animate={{

              y:[
                0,
                -30,
                0
              ],

              opacity:[
                0.2,
                1,
                0.2
              ]

            }}

            transition={{

              duration:
                3 + index * 0.4,

              repeat:Infinity,

              delay:index*0.2

            }}

          />

        ))
      }


    </div>
  );
}