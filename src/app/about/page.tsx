'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Sprout, GraduationCap, UserRoundPen, Briefcase, Rocket } from 'lucide-react';
import AnimatedText from '@/components/AnimatedText';
import Timeline from '@/components/Timeline';
import ParticleBackground from '@/components/ParticleBackground';

export default function About() {

  const timelineData = [
    {
      year: '2011–2012',
      title: 'The Spark — Modding Minecraft in Grade 3',
      company: 'Grade 3 Passion',
      icon: Heart,
      description:
        'Experimented with Minecraft mods to tweak game mechanics, sparking a lasting love for logic, design, and digital systems.'
    },
    {
      year: '2018',
      title: 'The Innovator — Arduino Hydroponic System',
      company: 'High School Eco Project',
      icon: Sprout,
      description:
        'Built an Arduino powered hydroponic system that monitored saturation level and adjusted water flow accordingly, earning a grant and proving how creativity, code, and sustainability fit together.'
    },
    {
      year: '2018–2025',
      title: 'Building the Foundation — BSc in Computer Science',
      company: 'Mount Royal University',
      icon: GraduationCap,
      description:
        'Deepened expertise in programming, algorithms, web development, and system architecture, learning how to turn ambitious ideas into scalable software.'
    },
    {
      year: '2022–Present',
      title: 'Web Development and DevTech Solutions',
      company: 'DevTech Solutions',
      icon: UserRoundPen,
      description:
        'Designed and built the DevTech Solutions website to showcase web services, with a focus on responsive design, branding, and clear content.'
    },
    {
      year: 'Aug 2025 – Feb 2026',
      title: 'Professional Growth — Computer Technician',
      company: 'ALTA E-Solutions',
      icon: Briefcase,
      description:
        'At Alta E-Solutions, I diagnosed and prepared equipment for refurbishment, built a Python/DuckDB reporting tool and a USB-based Windows Autopilot check, and deployed Snipe-IT with Docker for on-premises asset tracking.'
    },
    {
      year: 'Feb 2026 – Sept 2026',
      title: 'SP-04 Taxpayer Services Agent',
      company: 'Canada Revenue Agency',
      icon: Briefcase,
      description:
        'Answered taxpayer enquiries, researched accounts across internal systems, and explained tax, benefit, and account information.'
    },
    {
      year: 'Sept 2026 – Present',
      title: 'SP-03 Reassessment Processing Clerk',
      company: 'Canada Revenue Agency',
      icon: Briefcase,
      description:
        'Review reassessment requests and supporting documents, process or route cases, and prepare written responses when needed.'
    },
    {
      year: 'Future Goals',
      title: 'Looking Ahead — Innovating and Building the Future',
      company: 'Full-Stack Development Journey',
      icon: Rocket,
      description:
        'Continue evolving as a full-stack developer, exploring automation, AI, and creative problem solving to craft intuitive, scalable experiences.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen relative pt-20 pb-16">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <AnimatedText 
            text="About Me" 
            className="text-4xl md:text-5xl font-bold mb-8 text-center text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-teal-500 to-green-500"
          />

          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-12"
          >
            <Image
              src="/images/me.jpeg"
              alt="Cameron Hill"
              width={240}
              height={240}
              className="rounded-full border-4 border-white/10 shadow-xl shadow-blue-500/10 object-cover"
              priority
            />
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-16">
            <motion.div variants={itemVariants} className="prose dark:prose-invert max-w-none mb-12 backdrop-blur-sm bg-white/5 p-8 rounded-2xl border border-gray-800 space-y-6">
              <p className="text-lg leading-relaxed">
                I&apos;m a Calgary-based software developer with a Bachelor of Science in Computer Science, passionate about building clean, engaging, and efficient digital experiences. I specialize in creating scalable, user-centered applications that are both functional and enjoyable to use.
              </p>
              <p className="text-lg leading-relaxed">
                My experience spans frontend and backend technologies, where I&apos;ve contributed to projects that solve real-world challenges and improve user workflows. I&apos;m a continuous learner, always exploring new frameworks and tools to deliver modern, reliable solutions.
              </p>
              <p className="text-lg leading-relaxed">
                Outside work, I like working on cars, building custom electronics, and fixing things for friends and family. When I&apos;m not tinkering, I enjoy playing volleyball and getting outside with my dogs.
              </p>
              </motion.div>
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl font-bold mb-8 text-center">Professional Journey</h2>
                <Timeline items={timelineData} />
                <motion.p
                  variants={itemVariants}
                  className="mt-10 text-center text-gray-300 text-lg"
                >
                  From modding Minecraft to engineering automated systems and now building real world tech, my journey is built on curiosity, creativity, and continuous growth.
                </motion.p>
              </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
