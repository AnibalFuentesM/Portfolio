import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, BarChart2, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-main selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6">
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-secondary">
            <BarChart2 size={20} strokeWidth={3} />
          </div>
          Sagepoint Analytics
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="#" className="text-sm font-medium text-primary transition-colors">Portfolio</a>
          <a href="#" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Services</a>
        </nav>
        <a 
          href="mailto:info@sagepoint-analytics.com" 
          className="px-5 py-2.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-secondary transition-all font-medium text-sm flex items-center gap-2"
        >
          <Mail size={16} />
          <span className="hidden sm:inline">Contact Us</span>
        </a>
      </div>
    </header>
  );
}

function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filters = ['All Projects', 'Financial Services', 'Retail Analytics', 'Public Sector'];

  const projects = [
    {
      id: 1,
      title: "Capital Flow Optimizer",
      category: "Financial Services",
      description: "An algorithmic engine designed to predict liquidity gaps and automate treasury rebalancing for Tier-1 banks.",
      image: "https://picsum.photos/seed/finance/800/600",
      tall: false,
    },
    {
      id: 2,
      title: "Neural Inventory Shield",
      category: "Retail Analytics",
      description: "Leveraging computer vision to reduce shrinkage and optimize stock levels in real-time across luxury retail networks.",
      image: "https://picsum.photos/seed/retail/800/600",
      tall: false,
    },
    {
      id: 3,
      title: "Civic Resilience Framework",
      category: "Public Sector",
      description: "A data-driven infrastructure planning tool used by city planners to simulate climate impact on urban utility grids.",
      image: "https://picsum.photos/seed/architecture/800/1200",
      tall: true,
    },
    {
      id: 4,
      title: "Quantum Risk Modeling",
      category: "Financial Services",
      description: "Next-generation risk assessment framework utilizing non-linear data sets for emerging market debt analysis.",
      image: "https://picsum.photos/seed/data/800/600",
      tall: false,
    },
    {
      id: 5,
      title: "Water Grid Intelligence",
      category: "Public Sector",
      description: "Predictive maintenance system for municipal water supplies, reducing leak-related waste by 40% annually.",
      image: "https://picsum.photos/seed/network/800/600",
      tall: false,
    }
  ];

  const filteredProjects = activeFilter === 'All Projects' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">Our Portfolio</h1>
        <p className="text-lg text-text-muted max-w-2xl leading-relaxed">
          A curation of strategic interventions and data-driven solutions across complex industry landscapes.
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-col md:flex-row md:items-center gap-4 mb-12"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-text-muted mr-2">Filter by Sector:</span>
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter 
                  ? 'bg-primary/20 text-primary border border-primary/30' 
                  : 'bg-surface-light text-text-main border border-white/5 hover:bg-surface hover:border-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              key={project.id}
              className={`group flex flex-col bg-surface rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors duration-300 ${
                project.tall && activeFilter === 'All Projects' ? 'lg:row-span-2' : ''
              }`}
            >
              <div className={`relative overflow-hidden ${project.tall && activeFilter === 'All Projects' ? 'flex-grow min-h-[300px] lg:min-h-[500px]' : 'h-64'}`}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-background/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow bg-surface relative z-10">
                <span className="text-tertiary text-xs font-bold uppercase tracking-widest mb-3 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:text-tertiary transition-colors mt-auto w-fit"
                >
                  View Case Study <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Load More */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 flex justify-center"
      >
        <button className="px-8 py-4 rounded-full bg-surface-light border border-white/5 text-primary font-medium hover:bg-surface hover:border-primary/30 transition-all flex items-center gap-2">
          Load More Archives
        </button>
      </motion.div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-display font-bold text-white text-lg">
          Sagepoint Analytics.
        </div>
        
        <div className="flex gap-8 text-sm font-medium text-text-muted">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
        </div>
        
        <div className="text-xs text-text-muted font-mono">
          © {new Date().getFullYear()} Sagepoint Analytics. Data-Driven Excellence.
        </div>
      </div>
    </footer>
  );
}

