import { useEffect } from "react";

export function BackgroundEffects() {
  useEffect(() => {
    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("in"), i * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Parallax orbs
    const orbs = document.querySelectorAll(".orb") as NodeListOf<HTMLElement>;
    let mouseX = 0,
      mouseY = 0,
      currentX = 0,
      currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId: number;
    const animate = () => {
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;
      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 0.5;
        orb.style.translate = `${currentX * depth}px ${currentY * depth}px`;
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Nav blur intensifies on scroll
    const nav = document.querySelector("nav.glass-nav") as HTMLElement;
    const handleScroll = () => {
      if (!nav) return;
      const y = window.scrollY;
      if (y > 20) {
        nav.style.background =
          "linear-gradient(135deg, rgba(20,18,40,0.55) 0%, rgba(20,18,40,0.35) 100%)";
      } else {
        nav.style.background = "";
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="bg-mesh" aria-hidden="true"></div>
      <div className="orb orb-1" aria-hidden="true"></div>
      <div className="orb orb-2" aria-hidden="true"></div>
      <div className="orb orb-3" aria-hidden="true"></div>
      <div className="grain" aria-hidden="true"></div>
    </>
  );
}
