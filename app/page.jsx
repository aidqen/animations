import FeedbackComponentCSS from "@/components/FeedbackPopover";
import { HeightChangeAnimation } from "@/components/HeightChangeAnimation/HeightChangeAnimation";
import Image from "next/image";
import { SlidingCards } from "@/components/SlidingCards/index";

export default function Home() {
  return (
    <div className="h-screen w-screen flex items-center justify-center gap-[10%]">
      {/* <FeedbackComponentCSS /> */}
      {/* <HeightChangeAnimation /> */}
      <SlidingCards />
    </div>
  );
}
