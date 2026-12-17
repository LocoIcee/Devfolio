'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectProps {
  project: {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    imageUrl: string;
    githubUrl?: string;
    demoUrl?: string;
    featured: boolean;
  };
}

export default function ProjectCard({ project }: ProjectProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
      }
    }
  };

  const projectImage = project.imageUrl?.trim() || '';
  const hasImage = Boolean(projectImage);

  if (!hasImage && !project.githubUrl && !project.demoUrl) {
    return (
      <motion.article
        ref={ref}
        variants={cardVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="flex h-full min-h-52 flex-col justify-between gap-5 rounded-xl border border-white/10 bg-slate-900/85 p-6"
      >
        <div>
          {project.featured && (
            <Badge className="mb-3 bg-teal-500/50 hover:bg-green-700">Featured</Badge>
          )}
          <h3 className="mb-2 text-xl font-bold text-white">{project.title}</h3>
          <p className="text-sm leading-relaxed text-gray-300">{project.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <Badge variant="outline" key={technology} className="bg-black/50 text-xs">
              {technology}
            </Badge>
          ))}
        </div>
      </motion.article>
    );
  }

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="group relative overflow-hidden rounded-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Project Image with overlay */}
      <div className="relative aspect-video overflow-hidden rounded-xl">
        {hasImage ? (
          <Image
            src={projectImage}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800 to-slate-950 transition-transform duration-500 group-hover:scale-105" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-transparent"></div>
        
        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-teal-500/50 hover:bg-green-700">Featured</Badge>
          </div>
        )}
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <motion.h3 
            className="text-xl font-bold text-white mb-2"
            animate={isHovered ? { y: 0 } : { y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>
          
          <motion.p 
            className={`text-sm text-gray-300 mb-4 ${hasImage ? 'line-clamp-2' : 'line-clamp-3'}`}
            animate={isHovered || !hasImage ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {project.description}
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-2 mb-4"
            animate={isHovered || !hasImage ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {project.technologies.slice(0, 4).map((tech, index) => (
              <Badge variant="outline" key={index} className="bg-black/50 text-xs">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 4 && (
              <Badge variant="outline" className="bg-black/50 text-xs">
                +{project.technologies.length - 4}
              </Badge>
            )}
          </motion.div>
          
          <motion.div
            className="flex flex-wrap gap-3"
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            {project.githubUrl && (
              <Button
                size="sm"
                variant="outline"
                className="bg-black/50 border-gray-700 hover:bg-blue-600 hover:border-blue-600 gap-2"
              >
                <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <FaGithub className="h-4 w-4" />
                  GitHub
                </Link>
              </Button>
            )}

            {project.demoUrl && (
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 gap-2">
                <Link href={project.demoUrl ?? '#'} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  View
                </Link>
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
