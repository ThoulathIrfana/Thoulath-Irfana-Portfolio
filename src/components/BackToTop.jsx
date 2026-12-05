import { useState, useEffect } from "react";

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener(
        "scroll",
        toggleVisibility
      );
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="
            fixed
            bottom-6
            left-6
            z-50
            bg-gradient-to-br
            from-[#a970ff]
            to-[#659bff]
            text-[#08091b]
            w-12
            h-12
            rounded-full
            shadow-lg
            transition-all
            duration-300
            hover:scale-110
          "
        >
          ↑
        </button>
      )}
    </>
  );
}

export default BackToTop;