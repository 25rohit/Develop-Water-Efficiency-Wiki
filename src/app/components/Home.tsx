import { Link } from 'react-router';
import { Droplet, BookOpen, Calculator, Users, FileText, Brain, TrendingDown, Globe, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';

export function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Wiki Knowledge Base',
      description: 'Access peer-reviewed articles on water-saving techniques, irrigation methods, and conservation strategies.',
      link: '/wiki',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Calculator,
      title: 'Water Usage Calculator',
      description: 'Calculate your water consumption and discover potential savings with our interactive tools.',
      link: '/calculator',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Users,
      title: 'Community Forum',
      description: 'Share local knowledge, ask questions, and collaborate with water conservation experts worldwide.',
      link: '/community',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: FileText,
      title: 'Case Studies',
      description: 'Explore successful water conservation projects from around the globe with proven results.',
      link: '/case-studies',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Brain,
      title: 'AI-Powered Insights',
      description: 'Leverage machine learning algorithms to analyze water usage patterns and optimize conservation.',
      link: '/ai-insights',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const stats = [
    { value: '2.2B', label: 'People Facing Water Scarcity', icon: Globe },
    { value: '70%', label: 'Agricultural Water Usage', icon: Sprout },
    { value: '40%', label: 'Potential Water Savings', icon: TrendingDown },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-cyan-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                <Droplet className="w-16 h-16" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Digital Knowledge Platform for
              <br />
              Water Conservation
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Empowering communities worldwide with collaborative knowledge, AI-driven insights,
              and proven techniques to combat water scarcity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/wiki"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Explore Knowledge Base
              </Link>
              <Link
                to="/calculator"
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white/20"
              >
                Try Water Calculator
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-3">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive Platform Features
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to learn, share, and implement water-efficient techniques
            in agriculture and daily life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={feature.link}>
                  <Card className="h-full p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 hover:border-blue-200">
                    <div className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why AquaWiki Matters
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>The Problem:</strong> Water scarcity affects billions worldwide, yet
                  innovative conservation techniques remain siloed and inaccessible to those
                  who need them most.
                </p>
                <p>
                  <strong>Our Solution:</strong> A centralized, collaborative platform that breaks
                  down barriers to knowledge sharing. From precision irrigation in agriculture to
                  household conservation tips, we make proven water-saving methods accessible to all.
                </p>
                <p>
                  <strong>The Impact:</strong> By combining community wisdom with AI-driven analytics,
                  we're enabling evidence-based decisions that can reduce water consumption by up to 40%
                  in key sectors.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 bg-white">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Conservation Articles</div>
              </Card>
              <Card className="p-6 bg-white">
                <div className="text-3xl font-bold text-cyan-600 mb-2">1,200+</div>
                <div className="text-gray-600">Community Members</div>
              </Card>
              <Card className="p-6 bg-white">
                <div className="text-3xl font-bold text-teal-600 mb-2">150+</div>
                <div className="text-gray-600">Case Studies</div>
              </Card>
              <Card className="p-6 bg-white">
                <div className="text-3xl font-bold text-green-600 mb-2">25+</div>
                <div className="text-gray-600">Countries Represented</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join the Water Conservation Movement
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start exploring our knowledge base, share your expertise, and leverage AI
            to make data-driven decisions for a sustainable future.
          </p>
          <Link
            to="/community"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Join Community
          </Link>
        </Card>
      </section>
    </div>
  );
}
