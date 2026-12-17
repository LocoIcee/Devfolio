'use client';
import { useEffect, useState } from 'react';
import AnimatedText from '@/components/AnimatedText';
import ProjectCard from '@/components/ProjectCard';
import BuildNote, { isBuildNote } from '@/components/BuildNote';
import ParticleBackground from '@/components/ParticleBackground';
import { motion } from 'framer-motion';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulated data fetch - in a real application, you would fetch from an API
  useEffect(() => {
    const fetchProjects = async () => {
      // This is sample data - replace with actual GitHub API calls if needed
      const dummyProjects: Project[] = [
        {
          id: 4,
          title: 'Audit Reporting Automation',
          description:
            'At Alta E-Solutions, I built a tool that matches audit and inventory CSVs by device serial number and generates a standardized report.',
          technologies: ['Python', 'DuckDB', 'CSV'],
          imageUrl: '',
          featured: true,
        },
        {
          id: 5,
          title: 'Home Lab Networking',
          description:
            'Researched and selected an Intel N150-based device for my home router, then installed and configured OPNsense on it. I set up Kea DHCP and Unbound DNS and troubleshot devices that connected to Wi-Fi but could not reach the internet.',
          technologies: ['OPNsense', 'Kea DHCP', 'Unbound DNS'],
          imageUrl: '',
          featured: true,
        },
        {
          id: 6,
          title: 'WLED Lighting and Custom PCB',
          description:
            'Built and installed two under-cabinet lighting units. I co-designed the custom PCB and ordered it from a manufacturer in China, selected a USB-C power bank that met the power requirements and addressable LED strips, and 3D-printed the enclosures and mounting brackets.',
          technologies: ['ESP32', 'WLED', 'Custom PCB', 'USB-C Power Delivery', '3D Printing'],
          imageUrl: '',
          featured: true,
        },
        {
          id: 7,
          title: 'Self-Hosted Home Assistant',
          description:
            'Set up Home Assistant on a Raspberry Pi 5. I worked on integrating door locks, lights, and RTSP cameras with Frigate, and tested alerts and a room dashboard built around day-to-day controls.',
          technologies: ['Home Assistant', 'Raspberry Pi 5', 'Frigate', 'RTSP'],
          imageUrl: '',
          featured: false,
        },
        {
          id: 8,
          title: 'Local AI Agent Setup',
          description:
            'Set up and tested local models with Ollama and experimented with Hermes agents for Home Assistant and OPNsense. I helped define what each agent could do and used an Obsidian vault as a shared reference for troubleshooting.',
          technologies: ['Ollama', 'Hermes', 'Obsidian', 'Docker'],
          imageUrl: '',
          featured: false,
        },
        {
          id: 9,
          title: 'PC Builds and Hardware Repair',
          description:
            'I built several gaming PCs for myself and friends and diagnosed motherboard issues on laptops. On a budget build using secondhand parts, I traced the problem to a bent contact inside the AM4 socket. I removed the socket cover, straightened the contact, and confirmed the PC worked after reassembly.',
          technologies: ['PC Assembly', 'AM4', 'Motherboard Diagnostics'],
          imageUrl: '',
          featured: false,
        },
        {
          id: 1,
          title: 'DevTech Solutions',
          description:
            'A responsive website I built to showcase DevTech Solutions and its web development services for small businesses.',
          technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
          imageUrl: '/images/devtechsolutions.png',
          demoUrl: 'https://devtechsolutions.ca',
          featured: false,
        },
        {
          id: 2,
          title: 'Almost Home Canine Rescue (AHCR)',
          description:
            'A React and Next.js website prototype I contributed to for Almost Home Canine Rescue.',
          technologies: ['Next.js', 'React'],
          imageUrl: '/images/ahcr.png',
          githubUrl: 'https://github.com/LocoIcee/AHCR',
          demoUrl: 'https://ahcr.vercel.app/',
          featured: false,
        },
        {
          id: 3,
          title: 'Yasinaslight.com',
          description:
            'Collaborative site remodel for an artist collective with responsive storytelling sections, rich media, and custom theming.',
          technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
          imageUrl: '/images/yasinaslight.png',
          githubUrl: 'https://github.com/LocoIcee/Yasinaslight',
          demoUrl: 'https://yasinaslight.vercel.app',
          featured: false,
        }
      ];
      
      setProjects(dummyProjects);
      setIsLoading(false);
    };
    
    fetchProjects();
  }, []);

  const buildNotes = projects.flatMap(project =>
    isBuildNote(project.id) ? [{ ...project, id: project.id }] : [],
  );
  const websites = projects.filter(project => !isBuildNote(project.id));
  const leadNotes = buildNotes.filter(project => project.featured)
    .sort((a, b) => Number(b.id === 6) - Number(a.id === 6));
  const otherNotes = buildNotes.filter(project => !project.featured);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen relative pt-20 pb-16">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedText 
          text="My Projects" 
          className="text-4xl md:text-5xl font-bold mb-8 text-center text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-teal-500 to-green-500"
        />
        
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="mx-auto max-w-6xl space-y-12">
            {buildNotes.length > 0 && (
              <section aria-labelledby="build-notes-title">
                <h2 id="build-notes-title" className="text-3xl font-semibold tracking-tight text-white">Build Notes</h2>
                <p className="mb-6 mt-2 text-sm text-slate-300">What I built, how I tested it, and what I learned.</p>
                <div className="space-y-4">
                  {leadNotes.map(project => <BuildNote key={project.id} {...project} />)}
                </div>
                {otherNotes.length > 0 && (
                  <div className="mt-8 space-y-3">
                    <h3 className="mb-4 text-lg font-semibold text-white">More technical projects</h3>
                    {otherNotes.map(project => <BuildNote key={project.id} {...project} />)}
                  </div>
                )}
              </section>
            )}
            {websites.length > 0 && (
              <section aria-labelledby="websites-title">
                <h2 id="websites-title" className="mb-5 text-3xl font-semibold tracking-tight text-white">Websites</h2>
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {websites.map(project => <ProjectCard key={project.id} project={project} />)}
                </motion.div>
              </section>
            )}
          </div>
        )}

        {!isLoading && projects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-400">No projects found.</p>
          </div>
        )}
        
                {!isLoading && projects.length < 4 && (
          <div className="mt-16 text-center text-gray-400 text-sm">
            More legacy and in-progress builds coming soon.
          </div>
        )}
      </div>
    </div>
  );
}
