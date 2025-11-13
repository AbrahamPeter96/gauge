"use client";

import { useEffect } from "react";
import anime from "animejs";

export default function SphereAnimation() {
  useEffect(() => {
    function fitElementToParent(el: HTMLElement, padding = 0) {
      let timeout: NodeJS.Timeout | null = null;
      function resize() {
        if (timeout) clearTimeout(timeout);
        anime.set(el, { scale: 1 });
        const pad = padding;
        const parentEl = el.parentNode as HTMLElement;
        const elOffsetWidth = el.offsetWidth - pad;
        const parentOffsetWidth = parentEl.offsetWidth;
        const ratio = parentOffsetWidth / elOffsetWidth;
        timeout = setTimeout(() => {
          anime.set(el, { scale: ratio });
        }, 10);
      }
      resize();
      window.addEventListener("resize", resize);
    }

    const sphereEl = document.querySelector(".sphere-animation") as HTMLElement;
    const spherePathEls =
      sphereEl.querySelectorAll<SVGPathElement>(".sphere path");
    const pathLength = spherePathEls.length;
    const animations: anime.AnimeInstance[] = [];

    fitElementToParent(sphereEl);

    // ✅ Works fine now — anime() is a valid function
    const breathAnimation = anime({
      begin: function () {
        for (let i = 0; i < pathLength; i++) {
          animations.push(
            anime({
              targets: spherePathEls[i],
              stroke: {
                value: ["rgba(255,75,75,1)", "rgba(80,80,80,.35)"],
                duration: 500,
              },
              translateX: [2, -4],
              translateY: [2, -4],
              easing: "easeOutQuad",
              autoplay: false,
            })
          );
        }
      },
      update: function (ins: any) {
        animations.forEach((animation, i) => {
          const percent =
            (1 - Math.sin(i * 0.35 + 0.0022 * ins.currentTime)) / 2;
          animation.seek(animation.duration * percent);
        });
      },
      duration: Infinity,
      autoplay: false,
    });

    const introAnimation = anime.timeline({ autoplay: false }).add(
      {
        targets: spherePathEls,
        strokeDashoffset: {
          value: [anime.setDashoffset, 0],
          duration: 3900,
          easing: "easeInOutCirc",
          delay: anime.stagger(190, { direction: "reverse" }),
        },
        duration: 2000,
        delay: anime.stagger(60, { direction: "reverse" }),
        easing: "linear",
      },
      0
    );

    const shadowAnimation = anime({
      targets: "#sphereGradient",
      x1: "25%",
      x2: "25%",
      y1: "0%",
      y2: "75%",
      duration: 30000,
      easing: "easeOutQuint",
      autoplay: false,
    });

    introAnimation.play();
    breathAnimation.play();
    shadowAnimation.play();

    return () => window.removeEventListener("resize", () => {});
  }, []);

  return (
    <div className="flex justify-center items-center w-full h-screen">
      <div className="animation-wrapper relative w-1/2 pb-[50%]">
        <div className="sphere-animation absolute top-1/2 left-1/2 w-[580px] h-[580px] -translate-x-1/2 -translate-y-1/2">
          <svg
            className="sphere"
            viewBox="0 0 440 440"
            stroke="rgba(80,80,80,.35)"
          >
            <defs>
              <linearGradient
                id="sphereGradient"
                x1="5%"
                x2="5%"
                y1="0%"
                y2="15%"
              >
                <stop stopColor="#373734" offset="0%" />
                <stop stopColor="#242423" offset="50%" />
                <stop stopColor="#0D0D0C" offset="100%" />
              </linearGradient>
            </defs>

            {/* SVG paths here */}
          </svg>
        </div>
      </div>
    </div>
  );
}
