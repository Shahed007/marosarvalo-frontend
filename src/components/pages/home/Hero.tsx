import { Button, Typography } from "antd";
import Title from "antd/es/typography/Title";
import Image from "next/image";
import banner from "../../../../public/banner.png";

const Hero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-[80vh] md:min-h-[90vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={banner}
          alt="Hero background"
          fill
          priority
          className="object-cover object-center brightness-[0.8]"
        />
        {/* Overlay for better contrast */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 custom-container flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl flex flex-col items-center justify-center">
          {/* Title */}
          <Title
            className="!text-white !pb-5 !capitalize !text-[28px] sm:!text-[36px] md:!text-[48px] lg:!text-[64px] !font-bold leading-tight"
          >
            Transforming your care — We&apos;re here <br className="hidden sm:block" /> when you need us
          </Title>

          {/* Subtitle */}
          <Typography className="!text-white text-center !self-stretch pb-8 !text-[15px] sm:!text-[16px] md:!text-[18px] !font-normal leading-relaxed">
            Simplify appointments, enhance patient engagement, and boost efficiency <br />
            through a secure, integrated system.
          </Typography>

          {/* Button */}
          <Button style={{ all: "unset" }}>
            <span className="cursor-pointer inline-flex font-medium text-white items-center justify-center p-3 rounded-lg w-[180px] sm:w-[200px] md:w-[220px] border border-accent-2 hover:bg-accent-2/10 transition-all duration-300 hover:scale-105">
              Buy Subscription
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
